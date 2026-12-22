#!/usr/bin/env python3
"""Baseline de saúde do Zabbix (Zabbix 8.0) — SOMENTE LEITURA.

Coleta: versão da API, hosts (total/ativos/desativados/indisponíveis), proxies
(estado, versão, último acesso), itens não suportados (por erro e por host),
triggers em estado unknown, problemas abertos por severidade e fila do server.

Credenciais: lidas de variáveis de ambiente (nunca gravadas em arquivo/saída):
  CAPRI_ZBX_API_TOKEN   token de API (obrigatório)
  CAPRI_ZBX_API_URL     padrão: https://172.17.2.51/api_jsonrpc.php
  CAPRI_ZBX_VERIFY_TLS  "1" para validar o certificado (padrão: não valida,
                        conforme o ambiente atual do servidor)

Uso:
  $env:CAPRI_ZBX_API_TOKEN = "<token>"   # PowerShell, só na sessão atual
  python scripts/coleta_baseline_saude.py [--saida docs/coletas]

Saída: <saida>/baseline-saude-AAAAMMDD-HHMM.md e .json
"""
import argparse
import json
import os
import ssl
import sys
import urllib.request
from collections import Counter
from datetime import datetime
from pathlib import Path

URL_PADRAO = "https://172.17.2.51/api_jsonrpc.php"
SEVERIDADES = {0: "Não classificada", 1: "Informação", 2: "Atenção",
               3: "Média", 4: "Alta", 5: "Desastre"}
PROXY_ESTADO = {0: "Desconhecido", 1: "Offline", 2: "Online"}
PROXY_COMPAT = {0: "Indefinida", 1: "Atual", 2: "Desatualizada", 3: "Não suportada"}


class Api:
    def __init__(self, url, token, verificar_tls):
        self.url, self.token, self._id = url, token, 0
        self.ctx = ssl.create_default_context()
        if not verificar_tls:
            self.ctx.check_hostname = False
            self.ctx.verify_mode = ssl.CERT_NONE

    def call(self, metodo, params=None):
        # Trava de segurança: apenas leitura.
        if not (metodo.endswith(".get") or metodo == "apiinfo.version"):
            raise RuntimeError(f"método não permitido (somente leitura): {metodo}")
        self._id += 1
        corpo = json.dumps({"jsonrpc": "2.0", "method": metodo,
                            "params": params if params is not None else {},
                            "id": self._id}).encode()
        cab = {"Content-Type": "application/json-rpc"}
        if metodo != "apiinfo.version":
            cab["Authorization"] = f"Bearer {self.token}"
        req = urllib.request.Request(self.url, data=corpo, headers=cab)
        with urllib.request.urlopen(req, context=self.ctx, timeout=120) as r:
            resp = json.load(r)
        if "error" in resp:
            e = resp["error"]
            raise RuntimeError(f"{metodo}: {e.get('message')} — {e.get('data')}")
        return resp["result"]


def coletar(api):
    d = {"coletado_em": datetime.now().isoformat(timespec="seconds"), "avisos": []}

    def seguro(chave, fn):
        try:
            d[chave] = fn()
        except Exception as ex:  # registra a falha em vez de inventar dado
            d[chave] = None
            d["avisos"].append(f"{chave}: {ex}")

    seguro("versao_api", lambda: api.call("apiinfo.version"))

    # Hosts
    def hosts():
        lst = api.call("host.get", {
            "output": ["hostid", "host", "status", "monitored_by", "proxyid"],
            "selectInterfaces": ["type", "available"]})
        ativos = [h for h in lst if h["status"] == "0"]
        # interface.available: 0 desconhecido, 1 disponível, 2 indisponível
        indisp = [h["host"] for h in ativos
                  if any(i["available"] == "2" for i in h["interfaces"])]
        return {"total": len(lst), "ativos": len(ativos),
                "desativados": len(lst) - len(ativos),
                "com_interface_indisponivel": sorted(indisp),
                "por_proxyid": dict(Counter(h["proxyid"] for h in ativos))}
    seguro("hosts", hosts)

    seguro("proxies", lambda: api.call("proxy.get", {
        "output": ["proxyid", "name", "operating_mode", "state", "lastaccess",
                   "version", "compatibility"]}))

    # Itens não suportados (ativos, em hosts monitorados)
    def nao_suportados():
        its = api.call("item.get", {
            "output": ["itemid", "name", "key_", "error"],
            "filter": {"state": 1, "status": 0}, "monitored": True,
            "selectHosts": ["host"]})
        total_its = api.call("item.get", {"countOutput": True,
                                          "filter": {"status": 0}, "monitored": True})
        por_erro = Counter((i["error"] or "")[:160] for i in its)
        por_host = Counter(i["hosts"][0]["host"] if i["hosts"] else "?" for i in its)
        return {"total_itens_ativos": int(total_its), "nao_suportados": len(its),
                "top_erros": por_erro.most_common(15),
                "top_hosts": por_host.most_common(15)}
    seguro("itens_nao_suportados", nao_suportados)

    seguro("triggers_unknown", lambda: int(api.call("trigger.get", {
        "countOutput": True, "monitored": True, "filter": {"state": 1}})))

    # Problemas abertos
    def problemas():
        ps = api.call("problem.get", {
            "output": ["eventid", "name", "severity", "clock", "acknowledged",
                       "suppressed"], "source": 0, "object": 0,
            "sortfield": ["eventid"], "sortorder": "ASC"})
        sev = Counter(int(p["severity"]) for p in ps)
        antigos = [{"name": p["name"], "severity": int(p["severity"]),
                    "desde": datetime.fromtimestamp(int(p["clock"])).isoformat(timespec="minutes")}
                   for p in sorted(ps, key=lambda p: int(p["clock"]))[:10]]
        return {"total": len(ps),
                "por_severidade": {SEVERIDADES[k]: sev.get(k, 0) for k in range(6)},
                "suprimidos": sum(p["suppressed"] == "1" for p in ps),
                "reconhecidos": sum(p["acknowledged"] == "1" for p in ps),
                "mais_antigos": antigos}
    seguro("problemas", problemas)

    # Fila do server (item interno do próprio Zabbix server, se existir)
    def fila():
        its = api.call("item.get", {
            "output": ["name", "key_", "lastvalue"],
            "search": {"key_": "zabbix[queue"}, "monitored": True,
            "selectHosts": ["host"]})
        return [{"host": i["hosts"][0]["host"] if i["hosts"] else "?",
                 "key": i["key_"], "valor": i["lastvalue"]} for i in its[:10]]
    seguro("fila_server", fila)
    return d


def pct(a, b):
    return f"{100 * a / b:.1f}%" if b else "n/d"


def markdown(d):
    L = [f"# Baseline de saúde do Zabbix — {d['coletado_em']}", "",
         "> Coleta somente leitura via API. Valores refletem o instante da coleta; "
         "o que não foi possível coletar aparece em **Avisos** (não foi estimado).", "",
         f"- Versão da API: `{d['versao_api']}`", ""]
    h = d["hosts"]
    if h:
        L += ["## Hosts", "",
              f"- Total: {h['total']} · ativos: {h['ativos']} · desativados: {h['desativados']}",
              f"- Ativos com interface indisponível: {len(h['com_interface_indisponivel'])} "
              f"({pct(len(h['com_interface_indisponivel']), h['ativos'])} dos ativos)"]
        for n in h["com_interface_indisponivel"][:30]:
            L.append(f"  - {n}")
        L.append("")
    if d["proxies"]:
        L += ["## Proxies", "", "| Proxy | Estado | Versão | Compatibilidade | Último acesso |",
              "| --- | --- | --- | --- | --- |"]
        for p in d["proxies"]:
            v = int(p["version"] or 0)
            ver = f"{v // 10000}.{v // 100 % 100}.{v % 100}" if v else "desconhecida"
            la = int(p["lastaccess"] or 0)
            L.append(f"| {p['name']} | {PROXY_ESTADO.get(int(p['state']), p['state'])} | {ver} | "
                     f"{PROXY_COMPAT.get(int(p['compatibility']), p['compatibility'])} | "
                     f"{datetime.fromtimestamp(la).isoformat(timespec='seconds') if la else 'nunca'} |")
        L.append("")
    n = d["itens_nao_suportados"]
    if n:
        L += ["## Itens não suportados", "",
              f"- {n['nao_suportados']} de {n['total_itens_ativos']} itens ativos "
              f"({pct(n['nao_suportados'], n['total_itens_ativos'])})",
              f"- Triggers em estado unknown: {d['triggers_unknown']}", "",
              "**Top erros**", ""]
        L += [f"- {q}× {e or '(sem mensagem)'}" for e, q in n["top_erros"]]
        L += ["", "**Top hosts**", ""]
        L += [f"- {q}× {hn}" for hn, q in n["top_hosts"]]
        L.append("")
    p = d["problemas"]
    if p:
        L += ["## Problemas abertos", "",
              f"- Total: {p['total']} · suprimidos: {p['suprimidos']} · reconhecidos: {p['reconhecidos']}", "",
              "| Severidade | Qtde |", "| --- | --- |"]
        L += [f"| {k} | {v} |" for k, v in p["por_severidade"].items()]
        L += ["", "**Mais antigos**", ""]
        L += [f"- {a['desde']} · {SEVERIDADES[a['severity']]} · {a['name']}" for a in p["mais_antigos"]]
        L.append("")
    if d["fila_server"]:
        L += ["## Fila (zabbix[queue…])", ""]
        L += [f"- {f['host']} · `{f['key']}` = {f['valor']}" for f in d["fila_server"]]
        L.append("")
    if d["avisos"]:
        L += ["## Avisos (coletas que falharam)", ""] + [f"- {a}" for a in d["avisos"]] + [""]
    return "\n".join(L)


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--saida", default="docs/coletas")
    a = ap.parse_args()
    token = os.environ.get("CAPRI_ZBX_API_TOKEN", "").strip()
    if not token:
        sys.exit("Defina CAPRI_ZBX_API_TOKEN no ambiente (o token não é lido de arquivos).")
    api = Api(os.environ.get("CAPRI_ZBX_API_URL", URL_PADRAO).strip(), token,
              os.environ.get("CAPRI_ZBX_VERIFY_TLS") == "1")
    dados = coletar(api)
    pasta = Path(a.saida)
    pasta.mkdir(parents=True, exist_ok=True)
    base = pasta / f"baseline-saude-{datetime.now():%Y%m%d-%H%M}"
    base.with_suffix(".json").write_text(json.dumps(dados, ensure_ascii=False, indent=2), "utf-8")
    base.with_suffix(".md").write_text(markdown(dados), "utf-8")
    print(f"Gerado: {base}.md / .json")
    if dados["avisos"]:
        print("Avisos:", *dados["avisos"], sep="\n - ")


if __name__ == "__main__":
    main()
