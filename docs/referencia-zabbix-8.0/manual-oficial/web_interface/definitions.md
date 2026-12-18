<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/definitions | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/definitions> · Zabbix 8.0 · capturado em 2026-12-18

# Definitions

#### Overview

While many things in the frontend can be configured using the frontend
itself, some customizations are currently only possible by editing a
definitions file.

This file is `defines.inc.php` located in /include of the Zabbix HTML
document directory.

#### Parameters

Parameters in this file that could be of interest to users:

- ZBX\_MIN\_PERIOD

Minimum graph period, in seconds. One minute by default.

- GRAPH\_YAXIS\_SIDE\_DEFAULT

Default location of Y axis in simple graphs and default value for drop
down box when adding items to custom graphs. Possible values: 0 - left,
1 - right.

Default: 0

- ZBX\_SESSION\_NAME

String used as the name of the Zabbix frontend session cookie.

Default: zbx\_sessionid

- ZBX\_DATA\_CACHE\_TTL

TTL timeout in seconds used to invalidate data cache of [Vault
response](../security/secrets.md). Set 0 to disable Vault response
caching.

Default: 60

- SUBFILTER\_VALUES\_PER\_GROUP

Number of subfilter values per group (For example, in the [latest data](frontend_sections/monitoring/latest_data.md) subfilter).

Default: 1000

- ZBX\_MAX\_WIDGET\_LINES

Maximum number of widget lines to display.

Default: 1000

- APM\_TRACE\_MAX\_DURATION

Maximum expected duration of APM [traces](frontend_sections/apm/traces.md), in seconds.
Zabbix looks for spans that started up to this long before or after the time period you requested, to build complete traces (e.g., to show the full duration of a trace that continues after the requested time period).
Increase this value if your traces can be longer than one hour.

Default: 3600
