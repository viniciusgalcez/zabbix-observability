import os, sys, json, urllib.request, ssl, io, datetime
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", errors="replace")

TOKEN = os.environ["CAPRI_ZBX_API_TOKEN"]
URL_API = "https://172.17.2.51/api_jsonrpc.php"
CTX = ssl.create_default_context(); CTX.check_hostname = False; CTX.verify_mode = ssl.CERT_NONE

def zbx(method, params):
    body = json.dumps({"jsonrpc":"2.0","method":method,"params":params,"id":1}).encode()
    req = urllib.request.Request(URL_API, body, {"Content-Type":"application/json","Authorization":f"Bearer {TOKEN}"})
    with urllib.request.urlopen(req, context=CTX) as r:
        resp = json.loads(r.read())
        if "error" in resp:
            raise RuntimeError(f"Erro {method}: {resp['error']}")
        return resp["result"]

HOSTID = "11136"           # Grafana
GRUPO_CERT = "55"          # Certificados SSL
GRAFANA_HOST = "172.17.2.53"
GRAFANA_PORT = "3000"

ts = datetime.datetime.now().strftime("%Y%m%d-%H%M")

# --- 1. Adicionar host ao grupo Certificados SSL ---
print("=== 1. Adicionando Grafana ao grupo 'Certificados SSL' ===")
# Buscar grupos atuais do host
h = zbx("host.get", {
    "output": ["hostid"],
    "selectHostGroups": "extend",
    "hostids": HOSTID
})[0]
grupos_atuais = [{"groupid": hg["groupid"]} for hg in h.get("hostgroups", [])]
gids_atuais = {hg["groupid"] for hg in h.get("hostgroups", [])}

if GRUPO_CERT not in gids_atuais:
    grupos_novos = grupos_atuais + [{"groupid": GRUPO_CERT}]
    zbx("host.update", {"hostid": HOSTID, "groups": grupos_novos})
    print(f"  → Grafana adicionado ao grupo 'Certificados SSL' (id={GRUPO_CERT})")
else:
    print("  → Grafana já estava no grupo 'Certificados SSL'")

# --- 2. Criar item mestre: web.certificate.get ---
print("\n=== 2. Criando item mestre: web.certificate.get ===")
# Buscar interfaceid do host
ifaces = zbx("hostinterface.get", {"output": "extend", "hostids": HOSTID, "filter": {"type": 1}})
interfaceid = ifaces[0]["interfaceid"] if ifaces else None
print(f"  Interface agent: id={interfaceid}")

# Verificar se já existe
itens_existentes = zbx("item.get", {
    "output": ["itemid","key_"],
    "hostids": HOSTID,
    "filter": {"key_": f"web.certificate.get[{GRAFANA_HOST},{GRAFANA_PORT}]"}
})
if itens_existentes:
    item_mestre_id = itens_existentes[0]["itemid"]
    print(f"  → Item mestre já existe (id={item_mestre_id})")
else:
    res = zbx("item.create", {
        "hostid": HOSTID,
        "name": "Certificado SSL: dados brutos",
        "key_": f"web.certificate.get[{GRAFANA_HOST},{GRAFANA_PORT}]",
        "type": 0,           # Zabbix agent
        "interfaceid": interfaceid,
        "value_type": 4,     # Text
        "delay": "1h",
        "history": "7d",
        "trends": "0",
        "description": "Coleta dados do certificado SSL do Grafana via web.certificate.get"
    })
    item_mestre_id = res["itemids"][0]
    print(f"  → Item mestre criado (id={item_mestre_id})")

# --- 3. Item dependente: dias para expirar ---
print("\n=== 3. Criando item dependente: dias para expirar ===")
key_dias = f"cert.expiry.days[grafana]"
itens_dias = zbx("item.get", {"output": ["itemid"], "hostids": HOSTID, "filter": {"key_": key_dias}})
if itens_dias:
    item_dias_id = itens_dias[0]["itemid"]
    print(f"  → Item de dias já existe (id={item_dias_id})")
else:
    res = zbx("item.create", {
        "hostid": HOSTID,
        "name": "Certificado SSL: dias para expirar",
        "key_": key_dias,
        "type": 18,          # Dependent
        "master_itemid": item_mestre_id,
        "value_type": 3,     # Numeric unsigned
        "units": "dias",
        "history": "90d",
        "trends": "365d",
        "preprocessing": [
            {
                "type": 21,  # JavaScript (Zabbix 8.0)
                "params": (
                    "var cert = JSON.parse(value);\n"
                    "var expiry = cert.x509.not_after.timestamp;\n"
                    "var now = Math.floor(Date.now() / 1000);\n"
                    "return Math.floor((expiry - now) / 86400);"
                ),
                "error_handler": 0,
                "error_handler_params": ""
            }
        ],
        "description": "Dias restantes até a expiração do certificado SSL do Grafana"
    })
    item_dias_id = res["itemids"][0]
    print(f"  → Item de dias criado (id={item_dias_id})")

# --- 4. Item dependente: assunto (CN) ---
print("\n=== 4. Criando item dependente: assunto (CN) ===")
key_cn = f"cert.subject.cn[grafana]"
itens_cn = zbx("item.get", {"output": ["itemid"], "hostids": HOSTID, "filter": {"key_": key_cn}})
if itens_cn:
    print(f"  → Item CN já existe (id={itens_cn[0]['itemid']})")
else:
    res = zbx("item.create", {
        "hostid": HOSTID,
        "name": "Certificado SSL: assunto (CN)",
        "key_": key_cn,
        "type": 18,
        "master_itemid": item_mestre_id,
        "value_type": 1,     # Character
        "history": "7d",
        "trends": "0",
        "preprocessing": [
            {
                "type": 12,  # JSONPath
                "params": "$.x509.subject.common_name",
                "error_handler": 0,
                "error_handler_params": ""
            }
        ]
    })
    print(f"  → Item CN criado (id={res['itemids'][0]})")

# --- 5. Triggers ---
print("\n=== 5. Criando triggers de alerta ===")

# Trigger: Alta — < 7 dias
trig_alta = zbx("trigger.get", {
    "output": ["triggerid"],
    "hostids": HOSTID,
    "search": {"description": "Certificado SSL do Grafana expira em menos de 7 dias"}
})
if trig_alta:
    print(f"  → Trigger Alta já existe")
else:
    res = zbx("trigger.create", {
        "description": "Certificado SSL do Grafana expira em menos de 7 dias",
        "expression": f"last(/Grafana/cert.expiry.days[grafana])<7",
        "priority": 4,       # Alta
        "manual_close": 0,
        "tags": [{"tag": "certificado", "value": "grafana"}]
    })
    print(f"  → Trigger Alta criada (id={res['triggerids'][0]})")

# Trigger: Aviso — < 30 dias
trig_warn = zbx("trigger.get", {
    "output": ["triggerid"],
    "hostids": HOSTID,
    "search": {"description": "Certificado SSL do Grafana expira em menos de 30 dias"}
})
if trig_warn:
    print(f"  → Trigger Aviso já existe")
else:
    res = zbx("trigger.create", {
        "description": "Certificado SSL do Grafana expira em menos de 30 dias",
        "expression": f"last(/Grafana/cert.expiry.days[grafana])<30 and last(/Grafana/cert.expiry.days[grafana])>=7",
        "priority": 2,       # Aviso
        "manual_close": 0,
        "tags": [{"tag": "certificado", "value": "grafana"}]
    })
    print(f"  → Trigger Aviso criada (id={res['triggerids'][0]})")

# --- 6. Verificação final ---
print("\n=== VERIFICAÇÃO FINAL ===")
itens_final = zbx("item.get", {
    "output": ["itemid","name","key_","type","state"],
    "hostids": HOSTID,
    "search": {"key_": "cert"},
    "searchWildcardsEnabled": True
})
for it in itens_final:
    print(f"  [{it['itemid']}] {it['name']} | key={it['key_']}")

triggers_final = zbx("trigger.get", {
    "output": ["triggerid","description","priority"],
    "hostids": HOSTID,
    "search": {"description": "Certificado SSL"}
})
for t in triggers_final:
    prioridades = {0:"Info",1:"Info",2:"Aviso",3:"Média",4:"Alta",5:"Desastre"}
    print(f"  [{t['triggerid']}] [{prioridades.get(int(t['priority']),'?')}] {t['description']}")

print("\n✅ Monitoramento de certificado SSL do Grafana configurado.")
