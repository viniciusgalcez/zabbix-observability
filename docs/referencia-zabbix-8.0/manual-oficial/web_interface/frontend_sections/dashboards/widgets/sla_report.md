<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/dashboards/widgets/sla_report | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/dashboards/widgets/sla_report> · Zabbix 8.0 · capturado em 2026-12-18

# SLA report

#### Overview

The *SLA report* widget displays [SLA reports](../../services/sla_report.md), helping you monitor service performance against defined targets.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/sla_report_overview.png)

It displays the same data as *Services > [SLA report](../../services/sla_report.md)*.

#### Configuration

To configure, select *SLA report* as type:

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/sla_report.png)

In addition to the parameters that are [common](../widgets.md#common-parameters)
for all widgets, you may set the following specific options:

|  |  |
| --- | --- |
| *SLA* | Select the SLA for the report. |
| *Service* | Select the service for the report. |
| *Show periods* | Set how many periods will be displayed in the widget (20 by default, 100 maximum). |
| *From* | Select the beginning date for the report. [Relative dates](../../../time_period_selector.md) are supported: `now`, `now/d`, `now/w-1w` etc; supported date modifiers: d, w, M, y. |
| *To* | Select the end date for the report. [Relative dates](../../../time_period_selector.md) are supported: `now`, `now/d`, `now/w-1w` etc; supported date modifiers: d, w, M, y. |
