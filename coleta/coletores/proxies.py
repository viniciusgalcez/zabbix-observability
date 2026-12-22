from datetime import datetime

NOME = "proxies"
DESCRICAO = "Proxies: estado, versão, compatibilidade e último acesso"

ESTADO = {0: "Desconhecido", 1: "Offline", 2: "Online"}
COMPAT = {0: "Indefinida", 1: "Atual", 2: "Desatualizada", 3: "Não suportada"}


def _versao(v):
    v = int(v or 0)
    return f"{v // 10000}.{v // 100 % 100}.{v % 100}" if v else "desconhecida"


def coletar(api):
    ps = api.call("proxy.get", {"output": [
        "proxyid", "name", "operating_mode", "state", "lastaccess", "version", "compatibility"]})
    return {"proxies": [{
        "proxyid": p["proxyid"], "nome": p["name"],
        "modo": "ativo" if p["operating_mode"] == "0" else "passivo",
        "estado": int(p["state"]), "compatibilidade": int(p["compatibility"]),
        "versao": _versao(p["version"]), "ultimo_acesso": int(p["lastaccess"] or 0)} for p in ps]}


def metricas(d):
    p = d["proxies"]
    return {"proxies_total": len(p),
            "proxies_nao_online": sum(x["estado"] != 2 for x in p),
            "proxies_compat_nao_atual": sum(x["compatibilidade"] != 1 for x in p)}


def ids(d):
    return {x["proxyid"]: x["nome"] for x in d["proxies"] if x["estado"] != 2}


def resumo(d):
    L = ["## Proxies", "", "| Proxy | Modo | Estado | Versão | Compatibilidade | Último acesso |",
         "| --- | --- | --- | --- | --- | --- |"]
    for p in d["proxies"]:
        la = datetime.fromtimestamp(p["ultimo_acesso"]).isoformat(timespec="seconds") \
            if p["ultimo_acesso"] else "nunca"
        L.append(f"| {p['nome']} | {p['modo']} | {ESTADO.get(p['estado'], p['estado'])} | "
                 f"{p['versao']} | {COMPAT.get(p['compatibilidade'], p['compatibilidade'])} | {la} |")
    return L + [""]
