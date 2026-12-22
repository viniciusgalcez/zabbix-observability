"""Expande a nomenclatura para todos os triggers de agent.

- Templates de Active checks (22662 Linux, 22663 Windows):
  'Agent sem resposta (active checks) - {HOST.NAME}'
- Triggers 'App agente - indisponível' (39):
  'Agent indisponível - {HOST.NAME}'
"""

import json
import os
import ssl
import sys
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "coleta"))
from zbx_client import Api  # noqa: E402

api = Api()
TOKEN = os.environ["CAPRI_ZBX_API_TOKEN"].strip()
CTX = ssl.create_default_context()
CTX.check_hostname = False
CTX.verify_mode = ssl.CERT_NONE
URL = "https://172.17.2.51/api_jsonrpc.php"
EVENCE = os.path.join(ROOT, "docs", "execucao", "ampliacao-agent-20261222.json")

NEW_ACTIVE = "Agent sem resposta (active checks) - {HOST.NAME}"
NEW_AGENTE = "Agent indisponível - {HOST.NAME}"


def write(method, params):
    body = json.dumps({"jsonrpc": "2.0", "method": method, "params": params, "id": 1}).encode()
    req = urllib.request.Request(
        URL,
        data=body,
        headers={"Content-Type": "application/json-rpc", "Authorization": f"Bearer {TOKEN}"},
    )
    with urllib.request.urlopen(req, context=CTX, timeout=60) as r:
        resp = json.load(r)
    if "error" in resp:
        raise RuntimeError(f"{method}: {resp['error'].get('message')} — {resp['error'].get('data')}")
    return resp["result"]


def main():
    resultado = {"templates_active_checks": [], "app_agente": [], "erros": []}

    # 1) templates de Active checks
    for tid in ["22662", "22663"]:
        try:
            write("trigger.update", {"triggerid": tid, "description": NEW_ACTIVE, "event_name": NEW_ACTIVE})
            t = api.call("trigger.get", {"output": ["triggerid", "description", "event_name"], "triggerids": [tid]})
            resultado["templates_active_checks"].append({"triggerid": tid, "ok": True, "atual": t})
        except RuntimeError as exc:
            resultado["erros"].append({"triggerid": tid, "erro": str(exc)})

    # verificação de herança em hosts de exemplo
    herdados = []
    for tid in ["48782", "41121", "37968", "53876"]:
        t = api.call("trigger.get", {"output": ["triggerid", "description", "event_name", "templateid"], "triggerids": [tid]})
        herdados.extend(t)
    resultado["exemplos_herança"] = herdados

    # 2) App agente - indisponível
    agentes = api.call("trigger.get", {
        "output": ["triggerid", "description", "templateid", "status", "value"],
        "selectHosts": ["host", "name"],
        "search": {"description": "App agente"},
    })
    for t in agentes:
        try:
            write("trigger.update", {"triggerid": t["triggerid"], "description": NEW_AGENTE, "event_name": NEW_AGENTE})
            resultado["app_agente"].append({"triggerid": t["triggerid"], "ok": True})
        except RuntimeError as exc:
            resultado["erros"].append({"triggerid": t["triggerid"], "erro": str(exc)})

    # verificação final dos App agente
    ids = [t["triggerid"] for t in agentes]
    divergencias = []
    for i in range(0, len(ids), 50):
        for x in api.call("trigger.get", {"output": ["triggerid", "description", "event_name"], "triggerids": ids[i:i + 50]}):
            if x["description"] != NEW_AGENTE or x.get("event_name") != NEW_AGENTE:
                divergencias.append(x)
    resultado["app_agente_divergencias"] = divergencias

    with open(EVENCE, "w", encoding="utf-8") as f:
        json.dump(resultado, f, ensure_ascii=False, indent=1)
    print("templates active checks:", len(resultado["templates_active_checks"]))
    print("app agente atualizados:", sum(1 for r in resultado["app_agente"] if r["ok"]), "/", len(resultado["app_agente"]))
    print("erros:", resultado["erros"])
    print("divergencias app agente:", len(divergencias))
    print("exemplos herança:", json.dumps(herdados, ensure_ascii=False))
    print("evidência:", EVENCE)


main()
