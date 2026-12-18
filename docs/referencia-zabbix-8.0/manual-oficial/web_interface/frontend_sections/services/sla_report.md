<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/services/sla_report | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/services/sla_report> · Zabbix 8.0 · capturado em 2026-12-18

# SLA report

### Overview

This section allows [SLA reports](../../../it_services/sla.md) to be viewed based on the criteria selected in the filter.

SLA reports can also be displayed as a [dashboard widget](../dashboards/widgets/sla_report.md).

### Report

The filter allows you to select the report based on the SLA name as well as the
service name. It is also possible to limit the displayed period.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/sla_report.png)

Each column (period) displays the SLI for that period. SLIs that are in breach of the set
SLO are highlighted in red.

20 periods are displayed in the report. A maximum of 100 periods can be displayed, if
both the *From* date and *To* date are specified.

### Report details

If you click the service name in the report, you can access another report
that displays a more detailed view.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/sla_report_details.png)

Note that [negative problem duration](../monitoring/problems.md#negative-problem-duration) does not affect SLA calculation or reporting.
