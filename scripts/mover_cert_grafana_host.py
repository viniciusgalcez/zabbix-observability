import sys, os, json, requests, io, warnings, datetime, time
warnings.filterwarnings("ignore")
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8")

API = "https://172.17.2.51/api_jsonrpc.php"
TOKEN = os.environ["CAPRI_ZBX_API_TOKEN"]

def zbx(method, params):
    r = requests.post(API, json={"jsonrpc": "2.0", "method": method, "params": params, "id": 1},
                      headers={"Authorization": f"Bearer {TOKEN}"}, verify=False, timeout=30)
    result = r.json()
    if "error" in result:
        raise Exception(f"API error: {result['error']}")
    return result["result"]

HOST_DEPS     = "11015"
HOST_GRAFANA  = "11136"
ITEM_MESTRE_DEPS = "135094"   # web.certificate.get — armazena Unix timestamp
ITEM_CALC_GRF    = "135449"   # Calculado no Grafana (retorna 20813 — errado)

# 1. Criar item dependente no Deps que calcula DIAS corretamente via JS
print("=== 1. Criar item dependente de dias no host Deps ===")
dep_exist = zbx("item.get", {
    "output": ["itemid"],
    "hostids": [HOST_DEPS],
    "filter": {"key_": "grafana.ssl.dias_expiracao"}
})
if dep_exist:
    item_dias_deps_id = dep_exist[0]["itemid"]
    print(f"  Já existe: {item_dias_deps_id}")
else:
    dep_dias = zbx("item.create", {
        "hostid": HOST_DEPS,
        "name": "Grafana - SSL: dias para expirar",
        "key_": "grafana.ssl.dias_expiracao",
        "type": 18,            # Dependent
        "master_itemid": ITEM_MESTRE_DEPS,
        "value_type": 3,       # Unsigned int
        "units": "dias",
        "delay": "0",
        "history": "90d",
        "trends": "365d",
        "preprocessing": [{
            "type": 21,        # JavaScript
            "params": "var expiry = parseInt(value);\nvar now = Math.floor(Date.now() / 1000);\nvar dias = Math.floor((expiry - now) / 86400);\nreturn dias > 0 ? dias : 0;",
            "error_handler": 0,
            "error_handler_params": ""
        }]
    })
    item_dias_deps_id = dep_dias["itemids"][0]
    print(f"  Criado: {item_dias_deps_id}")

# 2. Atualizar item calculado no Grafana para usar o item de dias do Deps
print(f"\n=== 2. Atualizar item calculado no Grafana ({ITEM_CALC_GRF}) ===")
zbx("item.update", {
    "itemid": ITEM_CALC_GRF,
    "params": "last(/Deps/grafana.ssl.dias_expiracao)"
})
print(f"  Formula atualizada: last(/Deps/grafana.ssl.dias_expiracao)")

# 3. Verificar/recriar triggers no Grafana
print(f"\n=== 3. Verificar triggers no Grafana ===")
t_all = zbx("trigger.get", {
    "output": ["triggerid", "description", "priority", "value", "expression"],
    "hostids": [HOST_GRAFANA],
    "search": {"description": "Certificado SSL"},
    "searchWildcardsEnabled": True
})
print(f"  Triggers encontradas: {len(t_all)}")

# Buscar por triggerids específicos
t_spec = zbx("trigger.get", {
    "output": ["triggerid", "description", "priority", "value"],
    "triggerids": ["68160", "68161"]
})
print(f"  68160, 68161: {len(t_spec)}")
for t in t_spec:
    print(f"    [{t['triggerid']}] {t['description']} | prio={t['priority']}")

# 4. Forçar coleta do mestre e aguardar
print(f"\n=== 4. Forçando coleta ===")
task = zbx("task.create", {"type": 6, "request": {"itemid": ITEM_MESTRE_DEPS}})
print(f"  Task: {task}")
print("  Aguardando 25s...")
time.sleep(25)

# 5. Verificar resultado
print("\n=== RESULTADO ===")
items = zbx("item.get", {
    "output": ["itemid", "name", "lastvalue", "lastclock", "state", "error"],
    "itemids": [ITEM_MESTRE_DEPS, item_dias_deps_id, ITEM_CALC_GRF]
})
for it in items:
    ts = int(it["lastclock"]) if it["lastclock"] else 0
    dt = datetime.datetime.fromtimestamp(ts).strftime("%Y-%m-%d %H:%M:%S") if ts else "nunca"
    print(f"[{it['itemid']}] {it['name']}")
    print(f"  state={it['state']} | last={dt} | error={it['error'] or '(ok)'}")
    print(f"  valor: {it['lastvalue']}")
    if it["itemid"] == ITEM_MESTRE_DEPS and it["lastvalue"]:
        exp_ts = int(it["lastvalue"])
        exp_dt = datetime.datetime.utcfromtimestamp(exp_ts).strftime("%Y-%m-%d %H:%M UTC")
        dias = (exp_ts - int(time.time())) // 86400
        print(f"  → Expira: {exp_dt} (em ~{dias} dias)")
    print()

# 6. Status das triggers no Grafana
print("=== Triggers no host Grafana ===")
t_all_final = zbx("trigger.get", {
    "output": ["triggerid", "description", "priority", "value"],
    "hostids": [HOST_GRAFANA]
})
pmap = {"0": "OK", "1": "PROBLEMA"}
prio = {"2": "Aviso", "4": "Alta"}
for t in t_all_final:
    print(f"  [{t['triggerid']}] [{prio.get(t['priority'],'?')}] {t['description']} → {pmap.get(t['value'],'?')}")
