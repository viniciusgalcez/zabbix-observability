<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/dashboards/widgets/host_card | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/dashboards/widgets/host_card> · Zabbix 8.0 · capturado em 2026-12-18

# Host card

#### Overview

The *Host card* widget displays details of a single host, allowing you to quickly assess the status and configuration of a host (availability, problems, inventory, etc.).

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/host_card.png)

The host can be set directly in the widget configuration or selected from either a compatible widget or the [host selector](../../../time_period_selector.md#host-selector) on the dashboard.

The widget can display multiple sections, each showing different information.
The section layout is adjusted automatically based on the widget width; when expanded horizontally, sections are automatically rearranged into multiple columns.

#### Configuration

To configure, select *Host card* as type:

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/host_card_conf.png)

In addition to the parameters that are [common](../widgets.md#common-parameters) for all widgets, you may set the following specific parameters:

|  |  |  |
| --- | --- | --- |
| *Host* | | Select the host. Alternatively, select a compatible widget or the dashboard as the [data source](../widgets.md#dynamic-parameters) for hosts. Matching suggestions appear as you type.  The top section of the widget always displays the **host name** (clicking it opens the [host menu](../../../menu/host_menu.md)): - If the host is disabled, a red *Disabled* label is displayed next to the host name. - If a host is in maintenance, the maintenance icon is displayed next to the host name; hovering over the icon shows the maintenance name, type, and description.  The top section of the widget also displays the number of **host problems** grouped by severity (clicking them opens host [problems](../../monitoring/problems.md)).  This parameter is not available when configuring the widget on a [template dashboard](../../../../config/templates/template.md#adding-dashboards). |
| *Show suppressed problems* | | Mark this checkbox to include suppressed problems into problem calculation. |
| *Show* | | Add sections to display in the widget. Sections can be rearranged by dragging and dropping. |
|  | *Host groups* | Displays host groups the host belongs to. |
| *Description* | Displays host description. |
| *Monitoring* | Displays quick links for navigating to host [Dashboards](../../monitoring/hosts/dashboards.md), [Latest data](../../monitoring/latest_data.md), [Graphs](../../monitoring/hosts/graphs.md), and [Web scenarios](../../monitoring/hosts/web.md). The number next to each link indicates the number of respective entities. |
| *Availability* | Displays host availability by interface. |
| *Monitored by* | Displays whether the host is monitored by Zabbix server or a specific proxy or proxy group. |
| *Templates* | Displays templates linked to the host. |
| *Inventory* | Displays host inventory fields. |
| *Tags* | Displays host tags. |
| *Inventory fields* | | Select inventory fields to be displayed. Matching suggestions appear as you type. If no inventory fields are specified, all populated inventory fields will be displayed.  This parameter is available if *Show* contains *Inventory*. |
