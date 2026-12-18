<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/services/sla | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/services/sla> · Zabbix 8.0 · capturado em 2026-12-18

# SLA

### Overview

This section allows SLAs to be viewed and [configured](../../../it_services/sla.md).

### SLAs

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/sla_list.png)

A list of the configured SLAs is displayed. *Note* that only the SLAs
related to services accessible to the user will be displayed (as read-only,
unless *Manage SLA* is enabled for the user role).

Displayed data:

| Parameter | Description |
| --- | --- |
| *Name* | The SLA name is displayed. The name is a link to [SLA configuration](../../../it_services/sla.md#configuration). |
| *SLO* | The service level objective (SLO) is displayed. |
| *Effective date* | The date of starting SLA calculation is displayed. |
| *Reporting period* | The period used in the SLA report is displayed - *daily*, *weekly*, *monthly*, *quarterly*, or *annually*. |
| *Time zone* | The SLA time zone is displayed. |
| *Schedule* | The SLA schedule is displayed - 24x7 or custom. |
| *SLA report* | Click the link to see the SLA report for this SLA. |
| *Status* | The SLA status is displayed - enabled or disabled. |
