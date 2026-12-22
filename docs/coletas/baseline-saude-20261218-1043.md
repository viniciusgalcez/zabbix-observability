# Baseline de saúde do Zabbix — 2026-12-18T10:43:22

> Coleta somente leitura via API. Valores refletem o instante da coleta; o que não foi possível coletar aparece em **Avisos** (não foi estimado).

- Versão da API: `8.0.0`

## Hosts

- Total: 361 · ativos: 354 · desativados: 7
- Ativos com interface indisponível: 1 (0.3% dos ativos)
  - BGP-TEC-UPS03

## Proxies

| Proxy | Estado | Versão | Compatibilidade | Último acesso |
| --- | --- | --- | --- | --- |
| SPO-SRV-V04 | Online | 8.0.0 | Atual | 2026-12-18T10:43:21 |
| BGP-SRV-V08 | Online | 8.0.0 | Atual | 2026-12-18T10:43:22 |
| SCL-SRV-V08 | Online | 8.0.0 | Atual | 2026-12-18T10:43:21 |

## Itens não suportados

- 376 de 26953 itens ativos (1.4%)
- Triggers em estado unknown: 294

**Top erros**

- 280× only partial data received, cannot retrieve OID: '.1.3.6.1.2.1.31.1.1.1.6.230' from [[192.168.20.244]:161]: timed out
- 24× unable to extract value for given OID: no data was found
- 20× No Such Instance currently exists at this OID
- 14× No Such Object available on this agent at this OID

- 6× Exception occurred. (<nil>)
- 6× No Such Instance currently exists at this OID
No Such Instance currently exists at this OID

- 4× Unknown metric net.if.get
- 4× Unknown metric vfs.dev.get
- 3× No Such Object available on this agent at this OID
No Such Object available on this agent at this OID

- 2× cannot get SNMP result: No Such Instance currently exists at this OID
- 2× cannot extract value from json by path "$["Total kBytes"]": no data matches the specified path
- 2× cannot extract value from json by path "$["Total Accesses"]": no data matches the specified path
- 2× Unable to parse the counter path. Check the format and syntax of the  specified path.

- 1× only partial data received, cannot retrieve OID: '.1.3.6.1.2.1.31.1.1.1.6.168' from [[172.16.23.29]:161]: timed out
- 1× No Such Object available on this agent at this OID
No Such Object available on this agent at this OID
No Such Object available on this agent at this OID
No Such

**Top hosts**

- 288× FIA-OPE-SW02
- 9× OCI-SRV-V02
- 6× SCL-SRV-VAPP13
- 6× BGP-TEC-SW01
- 6× IDRAC-BGP-SRV-FHV01
- 6× IDRAC-BGP-SRV-FHV02
- 6× BGP-TEC-SW03
- 6× IDRAC-BGP-SRV-FHV03
- 2× SPO-SRV-VAPP04
- 2× BGP-SRV-FREP
- 2× scl-srv-frep
- 1× SCL-TEC2-SW01
- 1× FIA-ANL-AP02
- 1× FIA-ADM-AP01
- 1× FIA-ANL-AP01

## Problemas abertos

- Total: 322 · suprimidos: 18 · reconhecidos: 264

| Severidade | Qtde |
| --- | --- |
| Não classificada | 0 |
| Informação | 192 |
| Atenção | 92 |
| Média | 30 |
| Alta | 7 |
| Desastre | 1 |

**Mais antigos**

- 2026-05-19T16:06 · Informação · APC UPS: 1.2: Battery lifetime is not okay
- 2026-05-19T16:06 · Informação · APC UPS: 3.2: Battery lifetime is not okay
- 2026-05-19T16:07 · Informação · APC UPS: 1.2: Battery lifetime is not okay
- 2026-05-19T16:07 · Informação · APC UPS: 1.2: Battery lifetime is not okay
- 2026-05-19T16:07 · Informação · APC UPS: 3.2: Battery lifetime is not okay
- 2026-05-19T16:07 · Informação · APC UPS: 4.2: Battery lifetime is not okay
- 2026-05-19T16:07 · Informação · APC UPS: 4.2: Battery lifetime is not okay
- 2026-05-21T15:45 · Informação · Windows: "iphlpsvc" (IP Helper) is not running (startup type automatic)
- 2026-06-20T00:18 · Informação · MSSQL: DB 'supervisorio_utilidades': Total wait time to flush the log is high (over 1ms for 5m)
- 2026-06-23T21:49 · Informação · MSSQL: DB 'supervisorio_utilidades': Number of commits waiting for the log flush is high (over 1/sec for 5m)

## Fila (zabbix[queue…])

- Zabbix server · `zabbix[queue,10m]` = 17
- Zabbix server · `zabbix[queue]` = 18
