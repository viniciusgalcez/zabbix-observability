from collections import Counter

NOME = "triggers_unknown"
DESCRICAO = "Triggers ativas em estado unknown (não avaliáveis), com host e erro"


def coletar(api):
    ts = api.call("trigger.get", {
        "output": ["triggerid", "description", "error"], "monitored": True,
        "filter": {"state": 1}, "selectHosts": ["host"]})
    return {"triggers": [{
        "triggerid": t["triggerid"], "descricao": t["description"],
        "host": t["hosts"][0]["host"] if t["hosts"] else "?",
        "erro": " ".join((t["error"] or "").split())[:300]} for t in ts]}


def metricas(d):
    return {"triggers_unknown": len(d["triggers"])}


def ids(d):
    return {t["triggerid"]: f"{t['host']} · {t['descricao']}" for t in d["triggers"]}


def resumo(d):
    L = ["## Triggers em estado unknown", "", f"- Total: {len(d['triggers'])}", "", "**Top hosts**", ""]
    L += [f"- {q}× {h}" for h, q in Counter(t["host"] for t in d["triggers"]).most_common(10)]
    return L + [""]
