<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/dashboards/widgets/system | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/dashboards/widgets/system> · Zabbix 8.0 · capturado em 2026-12-18

# System information

#### Overview

The *System information* widget displays a summary of key Zabbix server and system data, and, when high availability is enabled, details of the high availability nodes.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/system_information_overview.png)

It displays the same data as *Reports* > [*System information*](../../reports/status_of_zabbix.md), except for *Zabbix server ID*.

#### Configuration

To configure, select *System information* as type:

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/system_information.png)

In addition to the parameters that are [common](../widgets.md#common-parameters) for all widgets, you may set the following specific options:

|  |  |
| --- | --- |
| *Show* | Select what to display: **System stats** - display a summary of key Zabbix server and system data; **High availability nodes** - display the status of high availability nodes (if [high availability cluster](../../../../concepts/server/ha.md) is enabled). |
| *Show software update check details* | Mark the checkbox to display Zabbix software update check details. This option is only available if software update check is enabled in the Zabbix [server configuration](../../../../concepts/server/server_params.md#allowsoftwareupdatecheck) and "System stats" is selected in the *Show* field. |
