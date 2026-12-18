<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/proxygroup/object | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/proxygroup/object> · Zabbix 8.0 · capturado em 2026-12-18

# Proxy group object

The following objects are directly related to the `proxygroup` API.

### Proxy group

The proxy group object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| proxy\_groupid | ID | ID of the proxy group.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* - *required* for update operations |
| name | string | Name of the proxy group.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations |
| description | text | Description of the proxy group. |
| failover\_delay | string | Period during which a proxy in the proxy group must communicate with Zabbix server to be considered online.  [Time suffixes](../../../appendix/suffixes.md#time-suffixes) are supported (e.g., `30s`, `1m`). User macros are supported.  Possible values: 10s-15m.  Default: 1m. |
| min\_online | string | Minimum number of online proxies required to keep the proxy group online.  User macros are supported.  Possible values range: 1-1000.  Default: 1. |
| state | integer | State of the proxy group.  Possible values: 0 - Unknown; 1 - Offline; 2 - Recovering; 3 - Online; 4 - Degrading.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
