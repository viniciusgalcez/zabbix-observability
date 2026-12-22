# -*- coding: utf-8 -*-
"""Runner da coleta: executa coletores, grava snapshot, histórico e relatório.

SOMENTE LEITURA — todos os métodos usados são .get / apiinfo.version.
"""
import argparse
import csv
import json
import os
import sys
from datetime import datetime

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from zbx_client import Api
from coletores import ORDEM, carregar

DIR_SAIDA = os.path.join(os.path.dirname(os.path.abspath(__file__)),
                         "..", "docs", "coletas")
HISTORICO = "historico-metricas.csv"


def snapshot_anterior(dir_snap, atual):
    """Snapshot JSON mais recente anterior ao atual (para diff novo/resolvido)."""
    if not os.path.isdir(dir_snap):
        return None
    cand = [f for f in os.listdir(dir_snap) if f.endswith(".json") and f < atual + ".json"]
    if not cand:
        return None
    with open(os.path.join(dir_snap, max(cand)), encoding="utf-8") as fh:
        return json.load(fh)


def gravar_historico(caminho, stamp, metricas):
    campos = ["execucao"] + sorted(metricas)
    existe = os.path.exists(caminho)
    with open(caminho, "a", newline="", encoding="utf-8") as fh:
        w = csv.writer(fh)
        if not existe:
            w.writerow(campos)
        w.writerow([stamp] + [metricas.get(c, "") for c in campos[1:]])


def main():
    ap = argparse.ArgumentParser(description="Coleta de dados do Zabbix (somente leitura)")
    ap.add_argument("--coletores", nargs="*", help="subconjunto (padrão: todos)")
    ap.add_argument("--listar", action="store_true", help="lista os coletores e sai")
    ap.add_argument("--sem-relatorio", action="store_true", help="grava só o snapshot JSON")
    args = ap.parse_args()

    mods = carregar(args.coletores)
    if args.listar:
        for m in mods:
            print(f"{m.NOME:22s} {m.DESCRICAO}")
        return

    api = Api()
    stamp = datetime.now().strftime("%Y%m%d-%H%M")
    dir_snap = os.path.join(DIR_SAIDA, "snap")
    os.makedirs(dir_snap, exist_ok=True)

    snap, metricas, avisos = {"execucao": stamp, "coletores": {}}, {}, []
    for m in mods:
        try:
            dados = m.coletar(api)
            snap["coletores"][m.NOME] = dados
            metricas.update({f"{m.NOME}_{k}": v for k, v in m.metricas(dados).items()})
        except Exception as e:  # coletor que falha não derruba a execução
            avisos.append(f"{m.NOME}: {e}")
            snap["coletores"][m.NOME] = {"erro": str(e)}

    arq_snap = os.path.join(dir_snap, f"{stamp}.json")
    with open(arq_snap, "w", encoding="utf-8") as fh:
        json.dump(snap, fh, ensure_ascii=False, indent=1)
    gravar_historico(os.path.join(DIR_SAIDA, HISTORICO), stamp, metricas)

    if not args.sem_relatorio:
        L = [f"# Coleta {stamp}", "",
             f"- API: {api.url}", f"- Snapshot: snap/{stamp}.json",
             f"- Métricas: {HISTORICO}", ""]
        if avisos:
            L += ["## Avisos (coletores que falharam)", ""] + [f"- {a}" for a in avisos] + [""]
        anterior = snapshot_anterior(dir_snap, stamp)
        for m in mods:
            dados = snap["coletores"].get(m.NOME, {})
            if "erro" in dados:
                continue
            if anterior and hasattr(m, "ids"):
                antes = m.ids(anterior["coletores"].get(m.NOME, {}))
                agora = m.ids(dados)
                novos = sorted(set(agora) - set(antes))
                resolvidos = sorted(set(antes) - set(agora))
                if novos or resolvidos:
                    L += [f"### {m.NOME} — diferenças vs. execução anterior", ""]
                    L += [f"- novos: {', '.join(agora[i] for i in novos) or 'nenhum'}",
                          f"- saíram: {', '.join(antes[i] for i in resolvidos) or 'nenhum'}", ""]
            L += m.resumo(dados)
        arq_md = os.path.join(DIR_SAIDA, f"coleta-{stamp}.md")
        with open(arq_md, "w", encoding="utf-8") as fh:
            fh.write("\n".join(L))
        print(arq_md)

    print(arq_snap)


if __name__ == "__main__":
    main()
