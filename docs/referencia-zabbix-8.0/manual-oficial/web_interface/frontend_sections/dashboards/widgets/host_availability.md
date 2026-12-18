<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/dashboards/widgets/host_availability | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/dashboards/widgets/host_availability> · Zabbix 8.0 · capturado em 2026-12-18

# Host availability

#### Overview

The *Host availability* widget displays host [availability](../../data_collection/hosts.md) across selected host groups, allowing you to monitor the number of hosts that are up or down.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/dashboards/availability_h.png)

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/dashboards/availability_v.png)

Host availability is counted as follows:

- *Available* - hosts with all interfaces available
- *Not available* - hosts with all interfaces not available
- *Mixed* - hosts with at least one interface not available and at least one available or unknown
- *Unknown* - hosts with at least one interface unknown, but none not available
- *Total* - total of all hosts

#### Configuration

To configure, select *Host availability* as type:

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/host_availability.png)

In addition to the parameters that are [common](../widgets.md#common-parameters)
for all widgets, you may set the following specific options:

|  |  |
| --- | --- |
| *Host groups* | Select host groups. Alternatively, select a compatible widget as the [data source](../widgets.md#dynamic-parameters) for host groups. This field is auto-complete, so starting to type the name of a group will offer a dropdown of matching groups. This parameter is not available when configuring the widget on a [template dashboard](../../../../config/templates/template.md#adding-dashboards). |
| *Interface type* | Select which host interfaces you want to see [availability](../../data_collection/hosts.md) data forâ*Zabbix agent (active checks)*, *Zabbix agent (passive checks)*, *SNMP*, *JMX*, *IPMI*. For *Zabbix agent (active checks)*, the *Mixed* cell will always be empty since this type of items cannot have multiple interfaces. Availability of all interfaces is displayed by default if nothing is selected. |
| *Layout* | Select horizontal display (columns) or vertical display (lines). |
| *Include hosts in maintenance* | Include hosts that are in maintenance in the statistics. This parameter is labeled *Show data in maintenance* when configuring the widget on a [template dashboard](../../../../config/templates/template.md#adding-dashboards). |
| *Show only totals* | If checked, the total of hosts, without breakdown by interfaces, is displayed. This option is disabled if only one interface is selected. |
