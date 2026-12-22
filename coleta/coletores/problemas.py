from collections import Counter
from datetime import datetime

from zbx_client import em_lotes

NOME = "problemas"
DESCRICAO = "Problemas abertos por severidade, idade, reconhecimento e host de origem"

SEV = {0: "Não classificada", 1: "Informação", 2: "Atenção", 3: "Média", 4: "Alta", 5: "Desastre"}


def coletar(api):
    ps = api.call("problem.get", {
        "output": ["eventid", "objectid", "name", "severity", "clock", "acknowledged", "suppressed"],
        "source": 0, "object": 0, "sortfield": ["eventid"], "sortorder": "ASC"})
    host_por_trigger = {}
    for lote in em_lotes({p["objectid"] for p in ps}):
        for t in api.call("trigger.get", {"triggerids": lote, "output": ["triggerid"],
                                          "selectHosts": ["host"], "preservekeys": False}):
            host_por_trigger[t["triggerid"]] = t["hosts"][0]["host"] if t["hosts"] else "?"
    return {"coletado_ts": int(datetime.now().timestamp()), "problemas": [{
        "eventid": p["eventid"], "nome": p["name"], "severidade": int(p["severity"]),
        "inicio": int(p["clock"]), "reconhecido": p["acknowledged"] == "1",
        "suprimido": p["suppressed"] == "1",
        "host": host_por_trigger.get(p["objectid"], "?")} for p in ps]}


def _antigos(d, dias):
    return sum(d["coletado_ts"] - p["inicio"] > dias * 86400 for p in d["problemas"])


def metricas(d):
    ps = d["problemas"]
    m = {"problemas_total": len(ps), "problemas_suprimidos": sum(p["suprimido"] for p in ps),
         "problemas_reconhecidos": sum(p["reconhecido"] for p in ps),
         "problemas_mais_de_30d": _antigos(d, 30)}
    c = Counter(p["severidade"] for p in ps)
    for k in range(6):
        m[f"problemas_sev{k}_{SEV[k].lower().replace(' ', '_').replace('ç', 'c').replace('ã', 'a').replace('é', 'e')}"] = c.get(k, 0)
    return m


def ids(d):
    return {p["eventid"]: f"[{SEV[p['severidade']]}] {p['host']} · {p['nome']}" for p in d["problemas"]}


def resumo(d):
    ps = d["problemas"]
    c = Counter(p["severidade"] for p in ps)
    L = ["## Problemas abertos", "",
         f"- Total: {len(ps)} · suprimidos: {sum(p['suprimido'] for p in ps)} · "
         f"reconhecidos: {sum(p['reconhecido'] for p in ps)} · com mais de 30 dias: {_antigos(d, 30)}", "",
         "| Severidade | Qtde |", "| --- | --- |"]
    L += [f"| {SEV[k]} | {c.get(k, 0)} |" for k in range(6)]
    graves = [p for p in ps if p["severidade"] >= 4]
    if graves:
        L += ["", "**Alta e Desastre**", ""]
        L += [f"- {datetime.fromtimestamp(p['inicio']).isoformat(timespec='minutes')} · {SEV[p['severidade']]} · "
              f"{p['host']} · {p['nome']}" + (" (ack)" if p["reconhecido"] else "") for p in graves]
    L += ["", "**Mais antigos**", ""]
    L += [f"- {datetime.fromtimestamp(p['inicio']).isoformat(timespec='minutes')} · {SEV[p['severidade']]} · "
          f"{p['host']} · {p['nome']}" for p in sorted(ps, key=lambda p: p["inicio"])[:10]]
    return L + [""]
