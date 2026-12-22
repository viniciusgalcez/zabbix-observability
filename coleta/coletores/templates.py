NOME = "templates"
DESCRICAO = "Templates e quantos hosts usam cada um (apoia a revisão dos templates Role-)"


def coletar(api):
    ts = api.call("template.get", {"output": ["templateid", "host"], "selectHosts": "count"})
    return {"templates": [{"templateid": t["templateid"], "nome": t["host"],
                           "hosts": int(t["hosts"])} for t in ts]}


def metricas(d):
    t = d["templates"]
    return {"templates_total": len(t), "templates_sem_host": sum(x["hosts"] == 0 for x in t),
            "templates_role": sum(x["nome"].startswith("Role -") for x in t)}


def resumo(d):
    t = d["templates"]
    m = metricas(d)
    L = ["## Templates", "",
         f"- Total: {m['templates_total']} · sem nenhum host: {m['templates_sem_host']} · "
         f"agregadores `Role -`: {m['templates_role']}", "", "**Role- e hosts vinculados**", ""]
    L += [f"- {x['nome']}: {x['hosts']}" for x in sorted(t, key=lambda x: x["nome"]) if x["nome"].startswith("Role -")]
    return L + [""]
