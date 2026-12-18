<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/drule/object | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/drule/object> · Zabbix 8.0 · capturado em 2026-12-18

# Discovery rule object

The following objects are directly related to the `drule` API.

### Discovery rule

The discovery rule object defines a network discovery rule. It has the
following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| druleid | ID | ID of the discovery rule.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* - *required* for update operations |
| iprange | string | One or several IP ranges to check, separated by commas.  Refer to the [network discovery configuration](../../../discovery/network_discovery/rule.md) section for more information on supported formats of IP ranges.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations |
| name | string | Name of the discovery rule.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations |
| delay | string | Execution interval of the discovery rule.  Accepts a number of seconds (e.g., `1`, `60`, `300`), a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`, `2h`, `1d`), or a user macro.  Default: 1h. |
| proxyid | ID | ID of the proxy used for discovery. |
| status | integer | Whether the discovery rule is enabled.  Possible values: 0 - *(default)* enabled; 1 - disabled. |
| concurrency\_max | integer | Maximum number of concurrent checks per discovery rule.  Possible values: 0 - *(default)* unlimited number of checks; 1 - one check; 2-999 - custom number of checks. |
| error | string | Error text if there have been any problems when executing the discovery rule.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
