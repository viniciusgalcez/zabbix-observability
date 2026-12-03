# Inventario de informacoes nas portas (SW e FW)

Gerado em 2026-12-02T15:15:43.066Z — fonte Zabbix IF-MIB + uplinks.json + neighbors-uplinks.json.

## Resumo por host

| Host | Role | Modelo | Chassis | No Zabbix | Com OperStatus | Com alias | Extra fisicas | Logicas |
|---|---|---|---:|---:|---:|---:|---:|---:|
| BGP-CPD-SW01 | sw | CBS350-48P-4X | 60 | 38 | 25 | 25 | 21 | 21 |
| BGP-ACA-SW01 | sw | CBS350-48P-4X | 52 | 32 | 21 | 21 | 17 | 12 |
| BGP-CPD-FW01 | fw | FG-90G | 14 | 5 | 5 | 2 | 16 | 32 |
| DEN-CPD-FW01 | fw | FG-40F | 7 | 5 | 5 | 5 | 0 | 12 |

## O que da para trazer

### Tip (hover chassis) — sem nova coleta

- Catalogo fisico: tipo, media, velocidade nominal, PoE catalogado, shared media (FG-90G)
- Alias / vizinho / kind / peerIf a partir de `uplinks.json` e alias SNMP no nome do item
- LAG (PoN): membros e destino no texto do alias SNMP

### Tabela live Grafana (host `$host`) — itens ja existem

| Campo | Filtro Zabbix tipico | SW | FW |
|---|---|---|---|
| Operational status | `/^Interface .*Operational status$/` | sim (ifs descobertas) | sim |
| Speed | `/^Interface .*: Speed$/` | sim | sim |
| Bits received/sent | `/^Interface .*Bits (received|sent)$/` | sim | sim |
| Errors / discards | `packets with errors` / `discarded` | sim | sim |
| Duplex | `Duplex status` | sim | nao (amostra) |

### Indisponivel agora

- PoE live (Watts) — zero itens nos hosts amostrados
- LLDP/CDP live — zero itens
- LED do chassis ligado a ifOperStatus — painel Text/HTML nao consulta Zabbix por porta
- ifOperStatus em **todas** as portas gi — so nas descobertas (muitas com alias; vazias ficam sem dado)

## Proximo passo UI (fixado)

1. Enriquecer tips SW/FW com **Vizinho / Alias / LAG** do JSON + alias SNMP.
2. Adicionar painel **Tabela de interfaces** nos dashboards frontais com filtro `Interface .* (Operational status|Speed|Bits received|Bits sent|errors)` e host `$host`.
3. Nao pintar LED com estado inventado; tip `state` so muda quando houver OperStatus mapeado para aquela ifName.

## BGP-CPD-SW01 (CBS350-48P-4X)

hostid=10790 · ifs Zabbix=80 · chassis no Zabbix=38/60

### Portas do chassis

| ifName | zabbixIf | alias | metrics | tip | tabela | no Zabbix |
|---|---|---|---|---|---|---|
| gi1/0/1 | gi1/0/1 | - | duplex | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | duplex | sim |
| gi1/0/2 | gi1/0/2 | BGP-QUA-AP01 | operStatus, bitsIn, bitsOut, speed, duplex, errIn, errOut | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut, duplex, errors | sim |
| gi1/0/3 | gi1/0/3 | - | duplex | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | duplex | sim |
| gi1/0/4 | gi1/0/4 | - | duplex | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | duplex | sim |
| gi1/0/5 | gi1/0/5 | Roteador Vivo | operStatus, bitsIn, bitsOut, speed, duplex, errIn, errOut | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut, duplex, errors | sim |
| gi1/0/6 | gi1/0/6 | BGP-CPD-UPS01 | operStatus, bitsIn, bitsOut, speed, duplex, errIn, errOut | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut, duplex, errors | sim |
| gi1/0/7 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/8 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/9 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/10 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/11 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/12 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/13 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/14 | gi1/0/14 | BGP-CPD-ST01 | operStatus, bitsIn, bitsOut, speed, duplex, errIn, errOut | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut, duplex, errors | sim |
| gi1/0/15 | gi1/0/15 | - | duplex | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | duplex | sim |
| gi1/0/16 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/17 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/18 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/19 | gi1/0/19 | BGP-SRV-FAD01 | operStatus, bitsIn, bitsOut, speed, errIn, errOut | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut, errors | sim |
| gi1/0/20 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/21 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/22 | gi1/0/22 | - | duplex | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | duplex | sim |
| gi1/0/23 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/24 | gi1/0/24 | - | duplex | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | duplex | sim |
| gi1/0/25 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/26 | gi1/0/26 | - | duplex | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | duplex | sim |
| gi1/0/27 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/28 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/29 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/30 | gi1/0/30 | LINK_HOSTFIBER | operStatus, bitsIn, bitsOut, speed, errIn, errOut | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut, errors | sim |
| gi1/0/31 | gi1/0/31 | - | duplex | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | duplex | sim |
| gi1/0/32 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/33 | gi1/0/33 | BGP-TRN-AP03 | operStatus, bitsIn, bitsOut, speed, errIn, errOut | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut, errors | sim |
| gi1/0/34 | gi1/0/34 | BGP-RES-CTR13 | operStatus, bitsIn, bitsOut, speed, duplex, errIn, errOut | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut, duplex, errors | sim |
| gi1/0/35 | gi1/0/35 | - | duplex | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | duplex | sim |
| gi1/0/36 | gi1/0/36 | BGP-QLD-TERM01 | operStatus, bitsIn, bitsOut, speed, duplex, errIn, errOut | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut, duplex, errors | sim |
| gi1/0/37 | gi1/0/37 | BGP-MAN-PB01 | operStatus, bitsIn, bitsOut, speed, duplex, errIn, errOut | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut, duplex, errors | sim |
| gi1/0/38 | gi1/0/38 | BGP-TRN-AP02 | operStatus, bitsIn, bitsOut, speed, duplex, errIn, errOut | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut, duplex, errors | sim |
| gi1/0/39 | gi1/0/39 | BGP-MAN-AP01 | operStatus, bitsIn, bitsOut, speed, duplex, errIn, errOut | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut, duplex, errors | sim |
| gi1/0/40 | gi1/0/40 | - | duplex | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | duplex | sim |
| gi1/0/41 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/42 | gi1/0/42 | LAN2 Firewall 02 | operStatus, bitsIn, bitsOut, speed, errIn, errOut | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut, errors | sim |
| gi1/0/43 | gi1/0/43 | BGP-QLD-PB01 | operStatus, bitsIn, bitsOut, speed, duplex, errIn, errOut | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut, duplex, errors | sim |
| gi1/0/44 | gi1/0/44 | LAN1 Firewall 02 | operStatus, bitsIn, bitsOut, speed, errIn, errOut | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut, errors | sim |
| gi1/0/45 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/46 | gi1/0/46 | - | duplex | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | duplex | sim |
| gi1/0/47 | gi1/0/47 | Uplink BGP-CPD-SW02 - gi2/0/24 | operStatus, bitsIn, bitsOut, speed, errIn, errOut | alias, peer, peerIf, kind | operStatus, speed, bitsIn, bitsOut, errors | sim |
| gi1/0/48 | gi1/0/48 | - | duplex | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | duplex | sim |
| te1/0/1 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| te1/0/2 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| te1/0/3 | te1/0/3 | Uplink BGP-CPD-SW03 - te1/0/23 | operStatus, bitsIn, bitsOut, speed, duplex, errIn, errOut | alias, peer, peerIf, kind | operStatus, speed, bitsIn, bitsOut, duplex, errors | sim |
| te1/0/4 | te1/0/4 | - | duplex | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | duplex | sim |
| te2/0/1 | te2/0/1 | Uplink BGP-CPD-SW02 - te1/0/1 | operStatus, bitsIn, bitsOut, speed, errIn, errOut | alias, peer, peerIf, kind | operStatus, speed, bitsIn, bitsOut, errors | sim |
| te2/0/2 | te2/0/2 | Uplink BGP-PRT-SW01 - te1/0/1 | operStatus, bitsIn, bitsOut, speed, duplex, errIn, errOut | alias, peer, peerIf, kind | operStatus, speed, bitsIn, bitsOut, duplex, errors | sim |
| te2/0/3 | te2/0/3 | Uplink BGP-ADM-SW01 - te1/0/1 | operStatus, bitsIn, bitsOut, speed, duplex, errIn, errOut | alias, peer, peerIf, kind | operStatus, speed, bitsIn, bitsOut, duplex, errors | sim |
| te2/0/4 | te2/0/4 | Uplink BGP-EXP-SW01 - te1/0/1 | operStatus, bitsIn, bitsOut, speed, duplex, errIn, errOut | alias, peer, peerIf, kind | operStatus, speed, bitsIn, bitsOut, duplex, errors | sim |
| te3/0/1 | te3/0/1 | Uplink BGP-CPD-SW02 - te1/0/2 | operStatus, bitsIn, bitsOut, speed, errIn, errOut | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut, errors | sim |
| te3/0/2 | te3/0/2 | Uplink BGP-PRT-SW01 - te1/0/2 | operStatus, bitsIn, bitsOut, speed, errIn, errOut | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut, errors | sim |
| te3/0/3 | te3/0/3 | Uplink BGP-ADM-SW01 - te1/0/2 | operStatus, bitsIn, bitsOut, speed, errIn, errOut | alias, peer, peerIf, kind | operStatus, speed, bitsIn, bitsOut, errors | sim |
| te3/0/4 | te3/0/4 | Uplink BGP-EXP-SW01 - te1/0/2 | operStatus, bitsIn, bitsOut, speed, errIn, errOut | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut, errors | sim |

### Interfaces extras no Zabbix (amostra / lista)

| ifName | scope | alias | metrics |
|---|---|---|---|
| Po2 | zabbix-physical-extra | Uplink BGP-CPD-SW02 - gi1/0/24, gi2/0/24 | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| Po3 | zabbix-physical-extra | LAG_LAN_FW1 | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| Po4 | zabbix-physical-extra | LAG_WAN_FW1 | operStatus, bitsIn, bitsOut, speed, duplex, errIn, errOut |
| Po5 | zabbix-physical-extra | LAG_LAN_FW2 | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| Po6 | zabbix-physical-extra | LAG_WAN_FW2 | operStatus, bitsIn, bitsOut, speed, duplex, errIn, errOut |
| Po7 | zabbix-physical-extra | LAG_LAN_FW1 | operStatus, bitsIn, bitsOut, speed, duplex, errIn, errOut |
| Po8 | zabbix-physical-extra | LAG_LAN_FW2 | operStatus, bitsIn, bitsOut, speed, duplex, errIn, errOut |
| te2/0/5 | zabbix-physical-extra | Uplink BGP-REV-SW01 - te1/0/1 | operStatus, bitsIn, bitsOut, speed, duplex, errIn, errOut |
| te2/0/6 | zabbix-physical-extra | Uplink BGP-ACA-SW01 - te1/0/1 | operStatus, bitsIn, bitsOut, speed, duplex, errIn, errOut |
| te2/0/7 | zabbix-physical-extra | Uplink BGP-TEC-SW02 - te1/0/1 | operStatus, bitsIn, bitsOut, speed, duplex, errIn, errOut |
| te2/0/8 | zabbix-physical-extra | Uplink BGP-TEC-SW01 - te1/0/1 | operStatus, bitsIn, bitsOut, speed, duplex, errIn, errOut |
| te2/0/9 | zabbix-physical-extra | Uplink BGP-TEC-SW03 - te1/0/1 | operStatus, bitsIn, bitsOut, speed, duplex, errIn, errOut |
| te2/0/10 | zabbix-physical-extra | Uplink BGP-TEC-SW04 - te1/0/1 | operStatus, bitsIn, bitsOut, speed, duplex, errIn, errOut |
| te2/0/11 | zabbix-physical-extra | - | duplex |
| te2/0/13 | zabbix-physical-extra | - | duplex |
| te3/0/5 | zabbix-physical-extra | Uplink BGP-REV-SW01 - te1/0/2 | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| te3/0/6 | zabbix-physical-extra | Uplink BGP-ACA-SW01 - te1/0/2 | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| te3/0/7 | zabbix-physical-extra | Uplink BGP-TEC-SW01 - te1/0/2 | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| te3/0/8 | zabbix-physical-extra | Uplink BGP-TEC-SW02 - te1/0/2 | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| te3/0/9 | zabbix-physical-extra | Uplink BGP-TEC-SW03 - te1/0/2 | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| te3/0/10 | zabbix-physical-extra | Uplink BGP-TEC-SW04 - te1/0/2 | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| 1 | zabbix-logical | - | bitsIn, bitsOut, errIn, errOut |
| 2 | zabbix-logical | - | bitsIn, bitsOut, errIn, errOut |
| 4 | zabbix-logical | - | bitsIn, bitsOut, errIn, errOut |
| 6 | zabbix-logical | - | bitsIn, bitsOut, errIn, errOut |
| 8 | zabbix-logical | - | bitsIn, bitsOut, errIn, errOut |
| 10 | zabbix-logical | - | bitsIn, bitsOut, errIn, errOut |
| 14 | zabbix-logical | - | bitsIn, bitsOut, errIn, errOut |
| 23 | zabbix-logical | - | bitsIn, bitsOut, errIn, errOut |
| 50 | zabbix-logical | - | bitsIn, bitsOut, errIn, errOut |
| 51 | zabbix-logical | - | bitsIn, bitsOut, errIn, errOut |
| 52 | zabbix-logical | - | bitsIn, bitsOut, errIn, errOut |
| 53 | zabbix-logical | - | bitsIn, bitsOut, errIn, errOut |
| 70 | zabbix-logical | - | bitsIn, bitsOut, errIn, errOut |
| 100 | zabbix-logical | - | bitsIn, bitsOut, errIn, errOut |
| 112 | zabbix-logical | - | bitsIn, bitsOut, errIn, errOut |
| 114 | zabbix-logical | - | bitsIn, bitsOut, errIn, errOut |
| 115 | zabbix-logical | - | bitsIn, bitsOut, errIn, errOut |
| 200 | zabbix-logical | - | bitsIn, bitsOut, errIn, errOut |
| 310 | zabbix-logical | - | bitsIn, bitsOut, errIn, errOut |
| loopback1 | zabbix-logical | - | bitsIn, bitsOut, errIn, errOut |
| stack-port | zabbix-logical | - | bitsIn, bitsOut, errIn, errOut |

## BGP-ACA-SW01 (CBS350-48P-4X)

hostid=10732 · ifs Zabbix=61 · chassis no Zabbix=32/52

### Portas do chassis

| ifName | zabbixIf | alias | metrics | tip | tabela | no Zabbix |
|---|---|---|---|---|---|---|
| gi1/0/1 | gi1/0/1 | BGP-ACA-AP01 | operStatus, bitsIn, bitsOut, speed, duplex | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut, duplex | sim |
| gi1/0/2 | gi1/0/2 | - | duplex | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | duplex | sim |
| gi1/0/3 | gi1/0/3 | BGP-EXP-AP08 | operStatus, bitsIn, bitsOut, speed | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut | sim |
| gi1/0/4 | gi1/0/4 | BGP-ACA-REP01 | operStatus, bitsIn, bitsOut, speed | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut | sim |
| gi1/0/5 | gi1/0/5 | BGP-EXP-AP07 | operStatus, bitsIn, bitsOut, speed, duplex | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut, duplex | sim |
| gi1/0/6 | gi1/0/6 | - | duplex | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | duplex | sim |
| gi1/0/7 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/8 | gi1/0/8 | BGP-QUA-AP02 | operStatus, bitsIn, bitsOut, speed, duplex | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut, duplex | sim |
| gi1/0/9 | gi1/0/9 | - | duplex | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | duplex | sim |
| gi1/0/10 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/11 | gi1/0/11 | BGP-PCP-COLOR01 | operStatus, bitsIn, bitsOut, speed | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut | sim |
| gi1/0/12 | gi1/0/12 | - | duplex | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | duplex | sim |
| gi1/0/13 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/14 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/15 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/16 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/17 | gi1/0/17 | BGP-ACA-UPS01 | operStatus, bitsIn, bitsOut, speed, duplex | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut, duplex | sim |
| gi1/0/18 | gi1/0/18 | BGP-QLD-TERM02 | operStatus, bitsIn, bitsOut, speed | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut | sim |
| gi1/0/19 | gi1/0/19 | - | duplex | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | duplex | sim |
| gi1/0/20 | gi1/0/20 | BGP-EXP-AP09 | operStatus, bitsIn, bitsOut, speed, duplex | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut, duplex | sim |
| gi1/0/21 | gi1/0/21 | - | duplex | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | duplex | sim |
| gi1/0/22 | gi1/0/22 | BGP-PCP-AP01 | operStatus, bitsIn, bitsOut, speed, duplex | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut, duplex | sim |
| gi1/0/23 | gi1/0/23 | BGP-ACA-REP01 | operStatus, bitsIn, bitsOut, speed, duplex | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut, duplex | sim |
| gi1/0/24 | gi1/0/24 | BGP-EXP-AP10 | operStatus, bitsIn, bitsOut, speed, duplex | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut, duplex | sim |
| gi1/0/25 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/26 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/27 | gi1/0/27 | - | duplex | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | duplex | sim |
| gi1/0/28 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/29 | gi1/0/29 | BGP-REV-TERM03 | operStatus, bitsIn, bitsOut, speed | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut | sim |
| gi1/0/30 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/31 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/32 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/33 | gi1/0/33 | BGP-PCP-TERM01 | operStatus, bitsIn, bitsOut, speed, duplex | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut, duplex | sim |
| gi1/0/34 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/35 | gi1/0/35 | BGP-REV-AP01 | operStatus, bitsIn, bitsOut, speed, duplex | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut, duplex | sim |
| gi1/0/36 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/37 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/38 | gi1/0/38 | - | duplex | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | duplex | sim |
| gi1/0/39 | gi1/0/39 | BGP-REV-TERM04 | operStatus, bitsIn, bitsOut, speed | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut | sim |
| gi1/0/40 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/41 | gi1/0/41 | BGP-REV-TERM02 | operStatus, bitsIn, bitsOut, speed | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut | sim |
| gi1/0/42 | gi1/0/42 | - | duplex | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | duplex | sim |
| gi1/0/43 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| gi1/0/44 | gi1/0/44 | - | duplex | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | duplex | sim |
| gi1/0/45 | gi1/0/45 | BGP-ACA-CLP02 | operStatus, bitsIn, bitsOut, speed | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut | sim |
| gi1/0/46 | gi1/0/46 | - | duplex | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | duplex | sim |
| gi1/0/47 | gi1/0/47 | BGP-ACA-CLP01 | operStatus, bitsIn, bitsOut, speed, duplex | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut, duplex | sim |
| gi1/0/48 | gi1/0/48 | BGP-REV-TERM02 | operStatus, bitsIn, bitsOut, speed | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut | sim |
| te1/0/1 | te1/0/1 | Uplink BGP-CPD-SW01 - te2/0/6 | operStatus, bitsIn, bitsOut, speed, duplex | alias, peer, peerIf, kind | operStatus, speed, bitsIn, bitsOut, duplex | sim |
| te1/0/2 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| te1/0/3 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| te1/0/4 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |

### Interfaces extras no Zabbix (amostra / lista)

| ifName | scope | alias | metrics |
|---|---|---|---|
| gi2/0/1 | zabbix-physical-extra | - | duplex |
| gi2/0/2 | zabbix-physical-extra | - | duplex |
| gi2/0/3 | zabbix-physical-extra | - | duplex |
| gi2/0/4 | zabbix-physical-extra | - | duplex |
| gi2/0/5 | zabbix-physical-extra | - | duplex |
| gi2/0/9 | zabbix-physical-extra | - | duplex |
| gi2/0/11 | zabbix-physical-extra | - | duplex |
| gi2/0/12 | zabbix-physical-extra | - | duplex |
| gi2/0/13 | zabbix-physical-extra | - | duplex |
| gi2/0/14 | zabbix-physical-extra | - | duplex |
| gi2/0/15 | zabbix-physical-extra | - | duplex |
| gi2/0/16 | zabbix-physical-extra | - | duplex |
| gi2/0/17 | zabbix-physical-extra | - | duplex |
| gi2/0/18 | zabbix-physical-extra | - | duplex |
| gi2/0/19 | zabbix-physical-extra | - | duplex |
| gi2/0/20 | zabbix-physical-extra | - | duplex |
| gi2/0/21 | zabbix-physical-extra | - | duplex |
| 1 | zabbix-logical | - | bitsIn, bitsOut |
| 4 | zabbix-logical | - | bitsIn, bitsOut |
| 6 | zabbix-logical | - | bitsIn, bitsOut |
| 10 | zabbix-logical | - | bitsIn, bitsOut |
| 14 | zabbix-logical | - | bitsIn, bitsOut |
| 23 | zabbix-logical | - | bitsIn, bitsOut |
| 100 | zabbix-logical | - | bitsIn, bitsOut |
| 112 | zabbix-logical | - | bitsIn, bitsOut |
| 114 | zabbix-logical | - | bitsIn, bitsOut |
| 310 | zabbix-logical | - | bitsIn, bitsOut |
| loopback1 | zabbix-logical | - | bitsIn, bitsOut |
| stack-port | zabbix-logical | - | bitsIn, bitsOut |

## BGP-CPD-FW01 (FG-90G)

hostid=10741 · ifs Zabbix=53 · chassis no Zabbix=5/14

### Portas do chassis

| ifName | zabbixIf | alias | metrics | tip | tabela | no Zabbix |
|---|---|---|---|---|---|---|
| CON | - | - | - | tipoCatalogo, mediaCatalogo | - | nao |
| port1 | port1 | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | operStatus, speed, bitsIn, bitsOut, errors | sim |
| port2 | port2 | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | operStatus, speed, bitsIn, bitsOut, errors | sim |
| port3 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| port4 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| port5 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| port6 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| portA | a | HA-01 | operStatus, bitsIn, bitsOut, speed, errIn, errOut | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut, errors | sim |
| portB | b | HA-02 | operStatus, bitsIn, bitsOut, speed, errIn, errOut | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut, errors | sim |
| USB | - | - | - | tipoCatalogo, mediaCatalogo | - | nao |
| wan1 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| wan2 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |
| x1 | x1 | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | operStatus, speed, bitsIn, bitsOut, errors | sim |
| x2 | - | - | - | tipoCatalogo, mediaCatalogo, velocidadeCatalogo, poeCatalogo | - | nao |

### Interfaces extras no Zabbix (amostra / lista)

| ifName | scope | alias | metrics |
|---|---|---|---|
| AGGR_LAN | zabbix-physical-extra | LAG-LAN | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| AGGR_WAN | zabbix-physical-extra | LAG-WAN | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| BGP_AZ_W1_W1 | zabbix-physical-extra | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| BGP_AZ_W2_W1 | zabbix-physical-extra | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| BGP_SCL_FIACAO1 | zabbix-physical-extra | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| BGP_SCL_FIACAO2 | zabbix-physical-extra | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| BGPISP1_BRAS-01 | zabbix-physical-extra | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| BGPISP1_MTZISP1 | zabbix-physical-extra | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| BGPISP1_MTZISP2 | zabbix-physical-extra | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| BGPISP1_SCLISP1 | zabbix-physical-extra | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| BGPISP1_SCLISP2 | zabbix-physical-extra | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| BGPISP2_BRAS-02 | zabbix-physical-extra | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| BGPISP2_MTZISP1 | zabbix-physical-extra | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| BGPISP2_MTZISP2 | zabbix-physical-extra | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| BGPISP2_SCLISP1 | zabbix-physical-extra | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| BGPISP2_SCLISP2 | zabbix-physical-extra | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| ISP1_CROSSCNT | zabbix-logical | ISP1-CROSSCONNECTION | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| ISP2_VIVO | zabbix-logical | ISP2-VIVO | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| l2t.root | zabbix-logical | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| Loopback | zabbix-logical | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| LOOPBACK-MSS | zabbix-logical | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| LUNA | zabbix-logical | VLAN_111 | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| naf.root | zabbix-logical | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| REDE_HM | zabbix-logical | REDE_HM_120 | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| ssl.root | zabbix-logical | SSL VPN interface | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| SYSTEXTIL1ISP1 | zabbix-logical | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| SYSTEXTIL1ISP2 | zabbix-logical | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| SYSTEXTIL2ISP1 | zabbix-logical | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| SYSTEXTIL2ISP2 | zabbix-logical | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| Vlan_2 | zabbix-logical | SERVIDORES | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| Vlan_4 | zabbix-logical | IMPRESSORAS | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| Vlan_6 | zabbix-logical | COLETORES | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| Vlan_8 | zabbix-logical | REPOSITORIO_VEEAM | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| Vlan_14 | zabbix-logical | WLANCORP | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| Vlan_23 | zabbix-logical | GERENCIA | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| Vlan_30 | zabbix-logical | VLAN_30 | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| Vlan_52 | zabbix-logical | L2L_HOSTFIBER | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| Vlan_100 | zabbix-logical | IOT | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| Vlan_112 | zabbix-logical | WLANGUEST | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| Vlan_114 | zabbix-logical | CFTV | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| Vlan_115 | zabbix-logical | TEARES | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| Vlan_200 | zabbix-logical | DMZ | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| Vlan_310 | zabbix-logical | TELEFONES | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| Vlan10 | zabbix-logical | VLANCORP | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| VPN_CLIENT_W1 | zabbix-logical | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| VPN_CLIENT_W2 | zabbix-logical | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| VPN_DENIM-01 | zabbix-logical | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| VPN_DENIM-02 | zabbix-logical | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut |

## DEN-CPD-FW01 (FG-40F)

hostid=11174 · ifs Zabbix=17 · chassis no Zabbix=5/7

### Portas do chassis

| ifName | zabbixIf | alias | metrics | tip | tabela | no Zabbix |
|---|---|---|---|---|---|---|
| CON | - | - | - | tipoCatalogo, mediaCatalogo | - | nao |
| port1 | lan1 | LAN-CORP | operStatus, bitsIn, bitsOut, speed, errIn, errOut | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut, errors | sim |
| port2 | lan2 | WLAN-CORP | operStatus, bitsIn, bitsOut, speed, errIn, errOut | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut, errors | sim |
| port3 | lan3 | ISP2-ALGAR_300MBPS | operStatus, bitsIn, bitsOut, speed, errIn, errOut | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut, errors | sim |
| portA | a | GERENCIA_LOCAL | operStatus, bitsIn, bitsOut, speed, errIn, errOut | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut, errors | sim |
| USB | - | - | - | tipoCatalogo, mediaCatalogo | - | nao |
| wan | wan | ISP1-FLEXUS_200MBPS | operStatus, bitsIn, bitsOut, speed, errIn, errOut | aliasFromSnmp, tipoCatalogo, mediaCatalogo, velocidadeCatalogo | operStatus, speed, bitsIn, bitsOut, errors | sim |

### Interfaces extras no Zabbix (amostra / lista)

| ifName | scope | alias | metrics |
|---|---|---|---|
| l2t.root | zabbix-logical | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| Loopback | zabbix-logical | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| LOOPBACK-MSS | zabbix-logical | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| naf.root | zabbix-logical | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| ssl.root | zabbix-logical | SSL VPN interface | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| Vlan_23 | zabbix-logical | GERENCIA | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| VPN-BGP-01 | zabbix-logical | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| VPN-BGP-02 | zabbix-logical | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| VPN-MTZ-01 | zabbix-logical | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| VPN-MTZ-02 | zabbix-logical | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| VPN-SCL-01 | zabbix-logical | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut |
| VPN-SCL-02 | zabbix-logical | - | operStatus, bitsIn, bitsOut, speed, errIn, errOut |

## Mapeamento chassis FW vs nomes Zabbix

| Familia | Tip chassis | Nome Zabbix observado |
|---|---|---|
| FG-90G (BGP-CPD-FW01) | WAN1/WAN2 tip | Sem wan1/wan2 no Zabbix — usar AGGR_WAN / ISP* / BGPISP* na tabela |
| FG-90G | SFP+1/x1 | x1 presente; x2 ausente na amostra |
| FG-90G | port1-6, A/B | port1/port2 + a(HA-01)/b(HA-02); port3-6 sem item |
| FG-40F (DEN-CPD-FW01) | WAN | wan(ISP1-FLEXUS_200MBPS) |
| FG-40F | port1-3 | lan1(LAN-CORP), lan2(WLAN-CORP), lan3(ISP2-ALGAR_300MBPS) |
| FG-40F | portA | a(GERENCIA_LOCAL) |

## Mapeamento chassis SW

- Tip atual desenha `gi1/0/1..N` + `te1/0/1..4`.
- CPD stack (BGP-CPD-SW01) tem tambem `te2/0/*`, `te3/0/*`, `Po*` no Zabbix — tip nao mostra units 2/3; entram como extra fisica / tabela.
- Alias SNMP no nome do item e a melhor fonte de vizinho por porta (ex. `gi1/0/2(BGP-QUA-AP01)`).
