<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/dashboards/widgets/geomap | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/dashboards/widgets/geomap> · Zabbix 8.0 · capturado em 2026-12-18

# Geomap

#### Overview

The *Geomap* widget displays hosts as markers on an interactive Leaflet-based map, with marker colors indicating each host's most severe problem.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/geomap_widget_overview.png)

Zabbix offers multiple predefined map tile providers and lets you add custom ones in *Administration > General > [Geographical maps](../../administration/general.md#geographical-maps)*.

By default, the widget displays all enabled hosts that have valid coordinates (latitude -90 to 90, longitude -180 to 180) in their [inventory](../../../../config/hosts/inventory.md).

Use the following options to interact with the widget:

- Clicking a marker shows the host name and unresolved problems; clicking the host name opens the [host menu](../../../menu/host_menu.md).
  If the host is in maintenance, the maintenance icon is displayed next to the host name; hovering over the icon shows the maintenance name, type, and description.
- Filter hosts by problem severity using the filter icon in the upper-right corner.
- Right-click the map to set or reset the default view; use the home icon to return to the default view.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/geomap_widget_options.png)

#### Configuration

To add the widget, select *Geomap* as type.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/geomap.png)

In addition to the parameters that are [common](../widgets.md#common-parameters)
for all widgets, you may set the following specific options:

|  |  |
| --- | --- |
| *Host groups* | Select host groups to be displayed on the map. Alternatively, select a compatible widget as the [data source](../widgets.md#dynamic-parameters) for host groups. This field is auto-complete, so starting to type the name of a group will offer a dropdown of matching groups. If nothing is selected in both *Host groups* and *Hosts* fields, all hosts with valid coordinates will be displayed. This parameter is not available when configuring the widget on a [template dashboard](../../../../config/templates/template.md#adding-dashboards). |
| *Hosts* | Select hosts to be displayed on the map. Alternatively, select a compatible widget or the dashboard as the [data source](../widgets.md#dynamic-parameters) for hosts. This field is auto-complete, so starting to type the name of a host will offer a dropdown of matching hosts. If nothing is selected in both *Host groups* and *Hosts* fields, all hosts with valid coordinates will be displayed. This parameter is not available when configuring the widget on a [template dashboard](../../../../config/templates/template.md#adding-dashboards). |
| *Tags* | Specify tags to limit the number of hosts displayed in the widget. It is possible to include as well as exclude specific tags and tag values. Several conditions can be set. Tag name matching is always case-sensitive.  There are several operators available for each condition: **Exists** - include the specified tag names; **Equals** - include the specified tag names and values (case-sensitive); **Contains** - include the specified tag names where the tag values contain the entered string (substring match, case-insensitive); **Does not exist** - exclude the specified tag names; **Does not equal** - exclude the specified tag names and values (case-sensitive); **Does not contain** - exclude the specified tag names where the tag values contain the entered string (substring match, case-insensitive).  There are two calculation types for conditions: **And/Or** - all conditions must be met, conditions having the same tag name will be grouped by the *Or* condition; **Or** - enough if one condition is met.  This parameter is not available when configuring the widget on a [template dashboard](../../../../config/templates/template.md#adding-dashboards). |
| *Initial view* | Comma-separated center coordinates and an optional zoom level to display when the widget is initially loaded in the format `<latitude>,<longitude>,<zoom>` If initial zoom is specified, the Geomap widget is loaded at the given zoom level. Otherwise, initial zoom is calculated as half of the [max zoom](../../administration/general.md#geographical-maps) for the particular tile provider. The initial view is ignored if the default view is set (see below). Examples: 40.6892494,-74.0466891 40.6892494,-122.0466891 |
| *Clustering* | Specify how nearby host markers are combined into a single marker with a count: **Auto** - markers are combined automatically; **Zoom level** - markers are combined based on the specified zoom level (0 - maximum zoom-out, 30 - maximum zoom-in). For example, if the parameter is set to 0, markers are not combined at any zoom level; if set to 15, markers are combined starting from maximum zoom-out down to zoom level 15; if set to 30, markers are combined at all zoom levels. Note that the maximum zoom-in level is determined by the [map tile provider](../../administration/general.md#geographical-maps). |
