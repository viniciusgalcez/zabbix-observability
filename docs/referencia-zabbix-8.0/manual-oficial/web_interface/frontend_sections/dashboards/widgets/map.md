<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/dashboards/widgets/map | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/dashboards/widgets/map> · Zabbix 8.0 · capturado em 2026-12-18

# Map

#### Overview

The *Map* widget can display a [network map](../../../../config/visualization/maps.md) or a similar visualization, providing you a dynamic overview of your network.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/map_overview.png)

You can pair it with the [Map navigation tree](map_tree.md) widget to dynamically display the map selected in the tree.

#### Configuration

To configure, select *Map* as type:

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/map.png)

In addition to the parameters that are [common](../widgets.md#common-parameters)
for all widgets, you may set the following specific options:

|  |  |
| --- | --- |
| *Map* | Set a map to display. Alternatively, select a compatible widget as the [data source](../widgets.md#dynamic-parameters) for the map to display. This field is auto-complete, so starting to type the name of the map or widget will offer a dropdown of matching maps or widgets. |
