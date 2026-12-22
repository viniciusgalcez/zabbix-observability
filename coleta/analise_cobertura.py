# -*- coding: utf-8 -*-
"""Análise de cobertura de monitoramento — SOMENTE LEITURA.

Cruza hosts, templates, itens, triggers e ações para apontar:
  1. hosts ativos sem template (não recebem itens/triggers padrão)
  2. hosts ativos sem nenhuma trigger
  3. hosts cujas triggers existem mas nenhuma é de severidade >= Atenção
  4. hosts ativos sem itens
  5. triggers sem ação de notificação associada (grupo de hosts sem cobertura de alerta)
  6. itens desativados por host (dado coletado mas não monitorado)

Uso:
  python analise_cobertura.py [--saida caminho.md]
"""
import argparse
import os
import sys
from collections import Counter, defaultdict
from datetime import datetime

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from zbx_client import Api

# Severidades: 0 Não classificada, 1 Informação, 2 Atenção, 3 Média, 4 Alta, 5 Desastre


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--saida", default=None)
    args = ap.parse_args()
    api = Api()

    hosts = api.call("host.get", {
        "output": ["hostid", "host", "status"],
        "selectHostGroups": ["name"],
        "selectParentTemplates": ["templateid", "host"],
        "filter": {"status": "0"}})
    por_id = {h["hostid"]: h for h in hosts}

    # Triggers por host
    trig_por_host = defaultdict(list)
    for lote_ids in [list(por_id)[i:i+500] for i in range(0, len(por_id), 500)]:
        ts = api.call("trigger.get", {
            "hostids": lote_ids, "output": ["triggerid", "priority"],
            "filter": {"status": 0}, "monitored": True,
            "selectHosts": ["hostid"]})
        for t in ts:
            for h in t.get("hosts", []):
                trig_por_host[h["hostid"]].append(int(t["priority"]))

    # Itens por host
    itens_por_host = defaultdict(lambda: {"total": 0, "ativos": 0, "desativados": 0})
    for lote_ids in [list(por_id)[i:i+500] for i in range(0, len(por_id), 500)]:
        its = api.call("item.get", {
            "hostids": lote_ids, "output": ["itemid", "status", "hostid"],
            "webitems": True,
            "filter": {"type": [0, 2, 3, 7, 9, 10, 11, 15, 18]}})  # inclui web (9) e calculados (15)
        for i in its:
            d = itens_por_host[i["hostid"]]
            d["total"] += 1
            if i["status"] == "0":
                d["ativos"] += 1
            else:
                d["desativados"] += 1

    # Ações de notificação ativas e a quais grupos/hosts se aplicam
    acoes = api.call("action.get", {
        "output": ["actionid", "name", "status", "eventsource", "filter"],
        "filter": {"eventsource": 0, "status": 0}})
    grupos_cobertos, hosts_cobertos = set(), set()
    for a in acoes:
        f = a.get("filter", {}) or {}
        for cond in f.get("conditions", []):
            if cond.get("conditiontype") == "0":   # host group
                grupos_cobertos.add(cond["value"])
            elif cond.get("conditiontype") == "1":  # host
                hosts_cobertos.add(cond["value2"] if "value2" in cond else cond["value"])

    linhas = [f"# Cobertura de monitoramento — {datetime.now():%Y-%m-%d %H:%M}", ""]

    sem_template = [h for h in hosts if not h["parentTemplates"]]
    sem_trigger = [h["host"] for h in hosts if not trig_por_host.get(h["hostid"])]
    sem_alerta = [h["host"] for h in hosts
                  if trig_por_host.get(h["hostid"]) and max(trig_por_host[h["hostid"]]) < 2]
    sem_item = [h["host"] for h in hosts if itens_por_host[h["hostid"]]["ativos"] == 0]
    grupos_nomes = set()
    for h in hosts:
        for g in h["hostgroups"]:
            grupos_nomes.add(g["name"])
    grupos_fora = sorted(grupos_nomes - grupos_cobertos) if grupos_cobertos else []

    linhas += ["## 1. Hosts ativos sem template", "",
               f"- {len(sem_template)} de {len(hosts)} ativos", ""]
    linhas += [f"- {h['host']} ({', '.join(g['name'] for g in h['hostgroups'])})"
               for h in sorted(sem_template, key=lambda x: x["host"])] or ["- nenhum"]

    linhas += ["", "## 2. Hosts ativos sem nenhuma trigger", "",
               f"- {len(sem_trigger)}", ""] + [f"- {h}" for h in sorted(sem_trigger)[:60]] or ["- nenhum"]

    linhas += ["", "## 3. Hosts com triggers, mas nenhuma >= Atenção", "",
               f"- {len(sem_alerta)}", ""] + [f"- {h}" for h in sorted(sem_alerta)[:60]] or ["- nenhum"]

    linhas += ["", "## 4. Hosts ativos sem item ativo", "",
               f"- {len(sem_item)}", ""] + [f"- {h}" for h in sorted(sem_item)[:60]] or ["- nenhum"]

    linhas += ["", "## 5. Ações de notificação ativas", "",
               f"- {len(acoes)} ações ativas de disparo de problema", ""]
    for a in sorted(acoes, key=lambda x: x["name"]):
        conds = a.get("filter", {}).get("conditions", []) or []
        escopo = ", ".join(
            (f"grupo {por_id.get('','')}" if c.get("conditiontype") == "0"
             else f"host {c.get('value','')}" if c.get("conditiontype") == "1"
             else f"cond {c.get('conditiontype')}")
            for c in conds) or "sem filtro (todos os eventos)"
        linhas.append(f"- {a['name']}: {escopo}")

    linhas += ["", "## 6. Itens desativados por host (top 20)", ""]
    des = sorted(((h["host"], itens_por_host[h["hostid"]]["desativados"]) for h in hosts),
                 key=lambda x: -x[1])
    linhas += [f"- {n}: {q}" for n, q in des if q][:20]

    texto = "\n".join(linhas)
    saida = args.saida or os.path.join(os.path.dirname(os.path.abspath(__file__)),
                                       "..", "docs", "coletas",
                                       f"cobertura-{datetime.now():%Y%m%d-%H%M}.md")
    with open(saida, "w", encoding="utf-8") as fh:
        fh.write(texto)
    print(saida)


if __name__ == "__main__":
    main()
