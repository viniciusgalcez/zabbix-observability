"""Cliente mínimo da API do Zabbix 8.0 — SOMENTE LEITURA.

Credenciais vêm exclusivamente do ambiente (nunca de arquivo, nunca gravadas):
  CAPRI_ZBX_API_TOKEN   token de API (obrigatório)
  CAPRI_ZBX_API_URL     padrão: https://172.17.2.51/api_jsonrpc.php
  CAPRI_ZBX_VERIFY_TLS  "1" para validar o certificado (padrão: não valida,
                        igual ao ambiente atual do servidor)
"""
import json
import os
import ssl
import urllib.request

URL_PADRAO = "https://172.17.2.51/api_jsonrpc.php"


class ErroApi(RuntimeError):
    pass


class Api:
    def __init__(self, url=None, token=None, verificar_tls=None):
        self.url = (url or os.environ.get("CAPRI_ZBX_API_URL") or URL_PADRAO).strip()
        self.token = (token or os.environ.get("CAPRI_ZBX_API_TOKEN") or "").strip()
        if verificar_tls is None:
            verificar_tls = os.environ.get("CAPRI_ZBX_VERIFY_TLS") == "1"
        self._id = 0
        self.ctx = ssl.create_default_context()
        if not verificar_tls:
            self.ctx.check_hostname = False
            self.ctx.verify_mode = ssl.CERT_NONE

    def call(self, metodo, params=None):
        # Trava de segurança: apenas leitura.
        if not (metodo.endswith(".get") or metodo == "apiinfo.version"):
            raise ErroApi(f"método não permitido (somente leitura): {metodo}")
        if metodo != "apiinfo.version" and not self.token:
            raise ErroApi("CAPRI_ZBX_API_TOKEN não definido no ambiente")
        self._id += 1
        corpo = json.dumps({"jsonrpc": "2.0", "method": metodo,
                            "params": {} if params is None else params,
                            "id": self._id}).encode()
        cab = {"Content-Type": "application/json-rpc"}
        if metodo != "apiinfo.version":
            cab["Authorization"] = f"Bearer {self.token}"
        req = urllib.request.Request(self.url, data=corpo, headers=cab)
        with urllib.request.urlopen(req, context=self.ctx, timeout=120) as r:
            resp = json.load(r)
        if "error" in resp:
            e = resp["error"]
            raise ErroApi(f"{metodo}: {e.get('message')} — {e.get('data')}")
        return resp["result"]


def em_lotes(seq, n=500):
    seq = list(seq)
    for i in range(0, len(seq), n):
        yield seq[i:i + n]
