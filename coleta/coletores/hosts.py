NOME = "hosts"
DESCRICAO = "Inventário de hosts: status, proxy, grupos, templates e disponibilidade das interfaces"


def coletar(api):
    lst = api.call("host.get", {
        "output": ["hostid", "host", "status", "proxyid"],
        "selectInterfaces": ["type", "available"],
        "selectHostGroups": ["name"],
        "selectParentTemplates": ["name"]})
    hosts = []
    for h in lst:
        # interface.available: 0 desconhecido, 1 disponível, 2 indisponível
        hosts.append({
            "hostid": h["hostid"], "host": h["host"],
            "ativo": h["status"] == "0", "proxyid": h["proxyid"],
            "grupos": sorted(g["name"] for g in h["hostgroups"]),
            "templates": sorted(t["name"] for t in h["parentTemplates"]),
            "interface_indisponivel": any(i["available"] == "2" for i in h["interfaces"]),
        })
    return {"hosts": hosts}


def metricas(d):
    h = d["hosts"]
    ativos = [x for x in h if x["ativo"]]
    return {"hosts_total": len(h), "hosts_ativos": len(ativos),
            "hosts_desativados": len(h) - len(ativos),
            "hosts_interface_indisponivel": sum(x["interface_indisponivel"] for x in ativos),
            "hosts_sem_template": sum(not x["templates"] for x in ativos)}


def ids(d):
    return {x["hostid"]: x["host"] for x in d["hosts"] if x["ativo"] and x["interface_indisponivel"]}


def resumo(d):
    m = metricas(d)
    L = ["## Hosts", "",
         f"- Total: {m['hosts_total']} · ativos: {m['hosts_ativos']} · desativados: {m['hosts_desativados']}",
         f"- Ativos sem template: {m['hosts_sem_template']}",
         f"- Ativos com interface indisponível: {m['hosts_interface_indisponivel']}"]
    L += [f"  - {x['host']}" for x in d["hosts"] if x["ativo"] and x["interface_indisponivel"]][:30]
    return L + [""]
