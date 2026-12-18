<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/administration/audit_log | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/administration/audit_log> · Zabbix 8.0 · capturado em 2026-12-18

# Audit log

#### Overview

This section allows configuring audit log settings.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/administration/audit_log.png)

The following parameters are available:

| Parameter | Description |
| --- | --- |
| *Enable audit logging* | Enable (default) or disable audit logging. |
| *Log system actions* | Enable (default) or disable audit logging of low-level discovery, network discovery and autoregistration activities performed by the server (System user). |
| *Enable internal housekeeping* | Enable (default) or disable internal housekeeping for audit log records. |
| *Data storage period* | Amount of days audit log records should be kept before being removed by the housekeeper. Mandatory if housekeeping is enabled. Default: 31 days. |

The audit log compression parameters are available in the *Administration > Housekeeping* section, within the *History, trends and audit log compression* block, which becomes visible when [TimescaleDB](../../../appendix/install/timescaledb.md) is used.
