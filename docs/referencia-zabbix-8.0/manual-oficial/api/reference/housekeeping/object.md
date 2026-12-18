<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/housekeeping/object | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/housekeeping/object> · Zabbix 8.0 · capturado em 2026-12-18

# Housekeeping object

The following objects are directly related to the `housekeeping` API.

### Housekeeping

The settings object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| hk\_events\_mode | integer | Enable internal housekeeping for events and alerts.  Possible values: 0 - Disable; 1 - *(default)* Enable. |
| hk\_events\_trigger | string | Trigger data storage period. Accepts a number of seconds (e.g., `1`, `60`, `300`), or a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`, `2h`, `1d`).  Default: 365d. |
| hk\_events\_service | string | Service data storage period. Accepts a number of seconds (e.g., `1`, `60`, `300`), or a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`, `2h`, `1d`).  Default: 1d. |
| hk\_events\_internal | string | Internal data storage period. Accepts a number of seconds (e.g., `1`, `60`, `300`), or a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`, `2h`, `1d`).  Default: 1d. |
| hk\_events\_discovery | string | Network discovery data storage period. Accepts a number of seconds (e.g., `1`, `60`, `300`), or a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`, `2h`, `1d`).  Default: 1d. |
| hk\_events\_autoreg | string | Autoregistration data storage period. Accepts a number of seconds (e.g., `1`, `60`, `300`), or a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`, `2h`, `1d`).  Default: 1d. |
| hk\_services\_mode | integer | Enable internal housekeeping for services.  Possible values: 0 - Disable; 1 - *(default)* Enable. |
| hk\_services | string | Services data storage period. Accepts a number of seconds (e.g., `1`, `60`, `300`), or a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`, `2h`, `1d`).  Default: 365d. |
| hk\_audit\_mode | integer | Enable internal housekeeping for audit.  Possible values: 0 - Disable; 1 - *(default)* Enable. |
| hk\_audit | string | Audit data storage period. Accepts a number of seconds (e.g., `1`, `60`, `300`), or a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`, `2h`, `1d`).  Default: 31d. |
| hk\_sessions\_mode | integer | Enable internal housekeeping for sessions.  Possible values: 0 - Disable; 1 - *(default)* Enable. |
| hk\_sessions | string | Sessions data storage period. Accepts a number of seconds (e.g., `1`, `60`, `300`), or a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`, `2h`, `1d`).  Default: 31d. |
| hk\_history\_mode | integer | Enable internal housekeeping for history.  Possible values: 0 - Disable; 1 - *(default)* Enable. |
| hk\_history\_global | integer | Override item history period.  Possible values: 0 - Do not override; 1 - *(default)* Override. |
| hk\_history | string | History data storage period. Accepts a number of seconds (e.g., `1`, `60`, `300`), or a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`, `2h`, `1d`).  Default: 31d. |
| hk\_trends\_mode | integer | Enable internal housekeeping for trends.  Possible values: 0 - Disable; 1 - *(default)* Enable. |
| hk\_trends\_global | integer | Override item trend period.  Possible values: 0 - Do not override; 1 - *(default)* Override. |
| hk\_trends | string | Trends data storage period. Accepts a number of seconds (e.g., `1`, `60`, `300`), or a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`, `2h`, `1d`).  Default: 365d. |
| db\_extension | string | Configuration flag DB extension. If this flag is set to "timescaledb" then the server changes its behavior for housekeeping and item deletion.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| compression\_availability | integer | Whether data compression is supported by the database (or its extension).  Possible values: 0 - Unavailable; 1 - Available.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| compression\_status | integer | Enable TimescaleDB compression for history and trends.  Possible values: 0 - *(default)* Off; 1 - On. |
| compress\_older | string | Compress history and trends records older than specified period. Accepts a number of seconds (e.g., `1`, `60`, `300`), or a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`, `2h`, `1d`).  Default: 7d. |
