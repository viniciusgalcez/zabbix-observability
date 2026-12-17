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

- Os demais proxies (`SPO-SRV-V04`, `SCL-SRV-V08`) também têm itens ICMP —
  se algum saturar, mesma correção (`StartPingers` proporcional à carga,
  ~1 pinger a cada 60-70 itens).
- Verificação rápida: item `process.icmp_pinger.avg.busy` do host do proxy.
