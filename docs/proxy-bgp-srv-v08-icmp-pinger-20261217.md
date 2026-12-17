# Proxy BGP-SRV-V08 — saturação de icmp pinger (>95%)

**Data:** 2026-12-17
**Sintoma:** alerta "Zabbix proxy: Utilization of icmp pinger processes over 95%"
ativo por 2h39 no proxy BGP-SRV-V08 (172.18.2.51, Ubuntu 24.04, modo ativo).

## Causa raiz

- O proxy processa **393 itens ICMP** (`icmpping*`) de ~150 hosts, mas rodava
  com **1 único processo icmp pinger** (`StartPingers=1`, padrão do conf) e
  `Timeout=3` — qualquer alvo lento/sem resposta consumia os 3s do único
  processo e a utilização ia a >95%.

## Correção aplicada

- `/etc/zabbix/zabbix_proxy.conf`: `StartPingers=1` → `StartPingers=6`
  (backup: `/etc/zabbix/zabbix_proxy.conf.bak_20261217_pingers`).
- `systemctl restart zabbix-proxy` às 18:18 UTC — 6 processos `icmp pinger`
  confirmados no log.

## Resultado

- Utilização caiu de >95% para **~26%** em menos de 5 min.
- Alerta fechado (trigger 48717, value=0) validado via API.

## Observações

- **Correção estendida aos demais proxies em 17/12 à tarde:**
  - `SPO-SRV-V04` (172.17.2.54, 57 itens ICMP): `StartPingers=2` — aplicado e
    validado (2 processos em execução).
  - `BGP-SRV-V08` (172.18.2.51, 393 itens): `StartPingers=6` — validado (6 processos).
  - `SCL-SRV-V08` (172.16.2.51, 362 itens ICMP): **pendente** — o sshd só aceita
    chave pública (senha recusada para administrator e root, direto e via .51/BGP).
    Aplicar `StartPingers=6` quando houver acesso (usuário a informar o caminho).
- Regra adotada: ~1 pinger para cada 60-70 itens ICMP.
- Verificação rápida: item `process.icmp_pinger.avg.busy` do host do proxy,
  ou `ps aux | grep "[i]cmp pinger" | wc -l` no servidor do proxy.
