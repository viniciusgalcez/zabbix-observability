NOME = "fila"
DESCRICAO = "Fila do Zabbix server (itens internos zabbix[queue...])"


def coletar(api):
    its = api.call("item.get", {
        "output": ["key_", "lastvalue"], "search": {"key_": "zabbix[queue"},
        "monitored": True, "selectHosts": ["host"]})
    return {"itens": [{"host": i["hosts"][0]["host"] if i["hosts"] else "?",
                       "chave": i["key_"], "valor": i["lastvalue"]} for i in its]}


def _num(v):
    try:
        return int(float(v))
    except (TypeError, ValueError):
        return None


def metricas(d):
    m = {}
    for i in d["itens"]:
        n = _num(i["valor"])
        if n is None:
            continue
        if i["chave"] == "zabbix[queue]":
            m["fila_total"] = n
        elif i["chave"] == "zabbix[queue,10m]":
            m["fila_mais_de_10m"] = n
    return m


def resumo(d):
    L = ["## Fila do server", ""]
    L += [f"- {i['host']} · `{i['chave']}` = {i['valor']}" for i in d["itens"]] or ["- sem itens zabbix[queue…] monitorados"]
    return L + [""]
