"""Corrige severidade Alta -> Media nos triggers HK SD-WAN e define {$SITE} nos firewalls.

Autorizado em 2026-12-22. Backup em zabbix-requests/ antes de qualquer alteração.
"""
import json, os, sys, ssl, urllib.request
from datetime import datetime
from pathlib import Path

URL = "https://172.17.2.51/api_jsonrpc.php"
SEV = {0:'Nao classif', 1:'Info', 2:'Aviso', 3:'Media', 4:'Alta', 5:'Desastre'}

# {$SITE} derivado do prefixo do hostname
SITE_MAP = {
    'BGP-CPD-FW01': 'BGP',
    'SCL-CPD-FW01': 'SCL',
    'SPO-CPD-FW01': 'SPO',
    'FIA-CPD-FW01': 'FIA',
    'DEN-CPD-FW01': 'DEN',
    'BRA-CPD-FW01': 'BRA',
}


def api(metodo, params, token):
    ctx = ssl.create_default_context()
    ctx.check_hostname = False
    ctx.verify_mode = ssl.CERT_NONE
    corpo = json.dumps({"jsonrpc": "2.0", "method": metodo, "params": params, "id": 1}).encode()
    cab = {"Content-Type": "application/json-rpc"}
    if metodo != "apiinfo.version":
        cab["Authorization"] = "Bearer " + token
    with urllib.request.urlopen(
            urllib.request.Request(URL, data=corpo, headers=cab), context=ctx, timeout=120) as r:
        resp = json.load(r)
    if "error" in resp:
        raise RuntimeError(f"{metodo}: {resp['error'].get('message')} — {resp['error'].get('data')}")
    return resp["result"]


def salvar_backup(pasta, nome, dados):
    pasta.mkdir(parents=True, exist_ok=True)
    arq = pasta / nome
    arq.write_text(json.dumps(dados, ensure_ascii=False, indent=2), "utf-8")
    print("  backup: " + str(arq))


def main():
    token = os.environ.get("CAPRI_ZBX_API_TOKEN", "").strip()
    if not token:
        sys.exit("CAPRI_ZBX_API_TOKEN não definido")

    pasta_bkp = Path("zabbix-requests")
    ts = datetime.now().strftime("%Y%m%d-%H%M")

    # ---- 1. Busca triggers HK Alta ----
    print("\n=== 1. Buscando triggers HK em Alta ===")
    triggers = api("trigger.get", {
        "output": ["triggerid", "description", "priority", "event_name", "flags", "templateid"],
        "selectHosts": ["hostid", "host"],
        "filter": {"priority": 4},
        "search": {"description": "HK"},
        "searchCaseInsensitive": False
    }, token)
    print("  encontrados: " + str(len(triggers)))

    salvar_backup(pasta_bkp, f"hk_sdwan_antes_{ts}.json", triggers)

    # ---- 2. Muda severidade Alta(4) -> Media(3) ----
    print("\n=== 2. Mudando severidade Alta -> Media ===")
    ids = [t["triggerid"] for t in triggers]
    erros_sev = []
    ok_sev = 0

    # Atualiza um a um (alguns podem ser LLD e rejeitar em lote)
    for t in triggers:
        tid = t["triggerid"]
        try:
            api("trigger.update", {"triggerid": tid, "priority": 3}, token)
            ok_sev += 1
        except Exception as e:
            erros_sev.append({"triggerid": tid, "desc": t["description"], "erro": str(e)})

    print(f"  OK: {ok_sev} | Erros: {len(erros_sev)}")
    if erros_sev:
        for e in erros_sev:
            print("  ERRO [" + e["triggerid"] + "] " + e["desc"][:80])
            print("    " + e["erro"])

    # ---- 3. Define {$SITE} nos 6 firewalls ----
    print("\n=== 3. Definindo {$SITE} nos firewalls ===")

    # Coleta hostids dos firewalls
    hosts = api("host.get", {
        "output": ["hostid", "host"],
        "filter": {"host": list(SITE_MAP.keys())}
    }, token)
    print("  firewalls encontrados: " + str(len(hosts)))

    resultados_macro = []
    for h in hosts:
        hid = h["hostid"]
        hname = h["host"]
        valor = SITE_MAP.get(hname)
        if not valor:
            print("  SKIP " + hname + " (sem mapeamento)")
            continue

        # Verifica se {$SITE} já existe
        macros = api("usermacro.get", {
            "output": ["hostmacroid", "macro", "value"],
            "hostids": [hid],
            "filter": {"macro": "{$SITE}"}
        }, token)

        if macros:
            mid = macros[0]["hostmacroid"]
            valor_atual = macros[0]["value"]
            if valor_atual == valor:
                print("  OK (já correto) " + hname + " {$SITE}=" + valor)
                resultados_macro.append({"host": hname, "acao": "sem_alteracao", "valor": valor})
            else:
                api("usermacro.update", {"hostmacroid": mid, "value": valor}, token)
                print("  ATUALIZADO " + hname + " {$SITE}: '" + valor_atual + "' -> '" + valor + "'")
                resultados_macro.append({"host": hname, "acao": "atualizado",
                                         "de": valor_atual, "para": valor})
        else:
            api("usermacro.create", {"hostid": hid, "macro": "{$SITE}", "value": valor}, token)
            print("  CRIADO " + hname + " {$SITE}=" + valor)
            resultados_macro.append({"host": hname, "acao": "criado", "valor": valor})

    # ---- 4. Verificação final ----
    print("\n=== 4. Verificação final ===")
    depois = api("trigger.get", {
        "output": ["triggerid", "priority"],
        "filter": {"priority": 4},
        "search": {"description": "HK"},
        "searchCaseInsensitive": False
    }, token)
    print("  triggers HK ainda em Alta(4): " + str(len(depois)))
    media_ok = api("trigger.get", {
        "output": ["triggerid"],
        "triggerids": ids,
        "filter": {"priority": 3}
    }, token)
    print("  triggers HK agora em Media(3): " + str(len(media_ok)))

    # Salva resultado
    resultado = {
        "executado_em": ts,
        "severidade": {"antes": 4, "depois": 3, "ok": ok_sev, "erros": erros_sev},
        "macros_site": resultados_macro,
        "verificacao": {"ainda_alta": len(depois), "agora_media": len(media_ok)}
    }
    salvar_backup(pasta_bkp, f"hk_sdwan_resultado_{ts}.json", resultado)

    print("\n=== Resumo ===")
    print(f"  Severidade Alta->Media: {ok_sev}/{len(triggers)} OK")
    print(f"  Macros {{$SITE}}: {len(resultados_macro)} hosts processados")
    if erros_sev:
        print("  ATENÇÃO: " + str(len(erros_sev)) + " triggers com erro — verifique o backup")


if __name__ == "__main__":
    main()
