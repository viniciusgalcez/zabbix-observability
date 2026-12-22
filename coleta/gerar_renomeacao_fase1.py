# -*- coding: utf-8 -*-
"""Fase 1 do Plano B — gera a proposta de renomeação das triggers Internet/VPN.

SOMENTE LEITURA: não altera nada no Zabbix. Gera um CSV de aprovação com
nome atual → proposto + tags propostas, para o time validar antes de aplicar.

Uso:
  CAPRI_ZBX_API_TOKEN=... python gerar_renomeacao_fase1.py
Saída: docs/execucao/renomeacao-fase1-proposta.csv
"""
import csv
import os
import sys
from datetime import datetime

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from zbx_client import Api

SITE_POR_PREFIXO = {  # prefixo do host → site (taxonomia de 22/10)
    "SPO": "SPO", "SCL": "SCL", "BGP": "BGP", "BRA": "BRAS",
    "FIA": "FIA", "DEN": "DENIM", "AZU": "AZURE",
}

def site_do_host(host):
    p = host.split("-")[0].upper()
    return SITE_POR_PREFIXO.get(p)

def proposta(desc):
    """Normaliza para o formato canônico. Retorna (novo_nome, mudou, motivo)."""
    nome = desc.strip()
    if nome.startswith("Vpn"):
        dom, resto = "Vpn", nome[3:].strip()
    else:
        dom, resto = "Internet", nome[8:].strip()
    # separador único: um hífen só (" - "); remove travessões e hifens duplicados
    resto = resto.replace("—", "-").replace("–", "-")
    while "--" in resto:
        resto = resto.replace("--", "-")
    if " - " in resto:
        alvo, sintoma = resto.rsplit(" - ", 1)
        motivo = ""
    else:
        alvo, sintoma = resto, ""
        motivo = "sem sintoma"
    novo = f"{dom} {alvo.strip()} - {sintoma.strip()}" if sintoma else f"{dom} {alvo.strip()}"
    mudou = novo != nome
    return novo, mudou, motivo


def main():
    api = Api()
    ts = api.call("trigger.get", {
        "output": ["triggerid", "description", "priority"], "filter": {"status": 0},
        "monitored": True, "selectTags": ["tag", "value"], "selectHosts": ["host"],
        "limit": 100000})
    alvo = [t for t in ts if t["description"].startswith(("Internet", "Vpn"))]

    linhas, mudancas = [], 0
    for t in sorted(alvo, key=lambda x: (x["hosts"][0]["host"] if x["hosts"] else "?", x["description"])):
        host = t["hosts"][0]["host"] if t["hosts"] else "?"
        novo, mudou, motivo = proposta(t["description"])
        tags = {x["tag"]: x["value"] for x in t["tags"]}
        site = site_do_host(host)
        tags_propostas = dict(tags)
        if site and "site" not in tags_propostas:
            tags_propostas["site"] = site
        if mudou or ("site" not in tags):
            mudancas += 1
        linhas.append({
            "triggerid": t["triggerid"], "host": host,
            "severidade": t["priority"],
            "nome_atual": t["description"],
            "nome_proposto": novo,
            "mudou_nome": "sim" if mudou else "",
            "motivo": motivo,
            "tags_atuais": ";".join(f"{k}={v}" for k, v in sorted(tags.items())),
            "site_proposto": site or "",
            "link_operadora_preencher": "",  # o time completa ISP1/ISP2 + operadora
        })

    saida = os.path.join(os.path.dirname(os.path.abspath(__file__)),
                         "..", "docs", "execucao",
                         f"renomeacao-fase1-proposta-{datetime.now():%Y%m%d}.csv")
    os.makedirs(os.path.dirname(saida), exist_ok=True)
    with open(saida, "w", newline="", encoding="utf-8-sig") as fh:
        w = csv.DictWriter(fh, fieldnames=list(linhas[0]))
        w.writeheader()
        w.writerows(linhas)
    print(f"triggers Internet/VPN: {len(linhas)} · propostas de mudança: {mudancas}")
    print(saida)


if __name__ == "__main__":
    main()
