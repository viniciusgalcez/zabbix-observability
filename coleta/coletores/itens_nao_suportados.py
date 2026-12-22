from collections import Counter

NOME = "itens_nao_suportados"
DESCRICAO = "Itens ativos em estado não suportado, com host, chave e mensagem de erro"


def coletar(api):
    its = api.call("item.get", {
        "output": ["itemid", "name", "key_", "error"],
        "filter": {"state": 1, "status": 0}, "monitored": True,
        "selectHosts": ["hostid", "host"]})
    total = int(api.call("item.get", {"countOutput": True, "filter": {"status": 0}, "monitored": True}))
    return {"itens_ativos": total, "itens": [{
        "itemid": i["itemid"], "nome": i["name"], "chave": i["key_"],
        "host": i["hosts"][0]["host"] if i["hosts"] else "?",
        "erro": " ".join((i["error"] or "").split())[:300]} for i in its]}


def metricas(d):
    n = len(d["itens"])
    return {"itens_ativos": d["itens_ativos"], "itens_nao_suportados": n,
            "itens_nao_suportados_pct": round(100 * n / d["itens_ativos"], 2) if d["itens_ativos"] else 0}


def ids(d):
    return {i["itemid"]: f"{i['host']} · {i['chave']}" for i in d["itens"]}


def resumo(d):
    m = metricas(d)
    L = ["## Itens não suportados", "",
         f"- {m['itens_nao_suportados']} de {m['itens_ativos']} itens ativos ({m['itens_nao_suportados_pct']}%)", "",
         "**Top erros**", ""]
    L += [f"- {q}× {e or '(sem mensagem)'}" for e, q in Counter(i["erro"][:160] for i in d["itens"]).most_common(15)]
    L += ["", "**Top hosts**", ""]
    L += [f"- {q}× {h}" for h, q in Counter(i["host"] for i in d["itens"]).most_common(15)]
    return L + [""]
