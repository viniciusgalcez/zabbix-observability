<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/dashboards/widgets_overview | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/dashboards/widgets_overview> · Zabbix 8.0 · capturado em 2026-12-18

# Dashboard widgets

#### Overview

Zabbix provides a variety of dashboard widgets that visualize and summarize monitoring data, giving you a clear overview of system performance and availability.

Below is an overview of all widgets, grouped by their primary purpose.

For widget configuration details, see [Dashboard widget parameters](widgets.md).

## Data visualization

These widgets present data in various visual formats, helping you monitor data and problems in different ways.

#### Graph

The [Graph](widgets/graph.md) widget displays numeric item data as a vector-based graph.
It can help you track metrics, spot issues, and compare values over time and across hosts.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/graph_overview.png)

See also:

- [Graph (classic)](widgets/graph_classic.md) - the legacy Graph widget that displays numeric item data as an image-based graph.
- [Graph prototype](widgets/graph_prototype.md) - displays a grid of automatically created custom graphs based on low-level discovery rule graph prototypes or item prototypes.
- [Favorite graphs](widgets/favorite_graphs.md) - displays an alphabetical list of shortcuts to graphs marked as favorites by the current user.

#### Scatter plot

The [Scatter plot](widgets/scatter_plot.md) widget displays the relationship between two metrics by plotting individual data points along an X and Y axis.
This helps reveal patterns, clusters, correlations, and outliers in the data set.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/dashboards/widgets/scatter_plot_overview.png)

#### Pie chart

The [Pie chart](widgets/pie_chart.md) widget displays numeric item data as a vector-based pie or doughnut chart.
This widget can help you visualize how items or hosts contribute to the overall dataset.

|  |  |
| --- | --- |
|  |  |

#### Gauge/Item value

The [Gauge](widgets/gauge.md)/[Item value](widgets/item_value.md) widgets display the value of a single item, useful for keeping an eye on important metrics, visualizing thresholds, and detecting sudden changes in the data.

Gauge widget:

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/dashboards/widgets/gauge_styles.png)

Item value widget:

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/item_value_overview.png)

#### Item history

The [Item history](widgets/item_history.md) widget displays the latest data for all item types (numeric, text, etc.) in a table format.
It can show progress bars and images (useful for browser items) and can highlight values (useful for log file monitoring).

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/dashboards/widgets/item_history.png)

#### Top items

The [Top items](widgets/top_items.md) widget displays the top/bottom values for selected items, providing a quick overview of their performance.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/top_items.png)

See also:

- [Top hosts](widgets/top_hosts.md) - displays the top/bottom values for selected items from multiple hosts.
- [Top triggers](widgets/top_triggers.md) - displays triggers with the highest number of problems.

#### Honeycomb

The [Honeycomb](widgets/honeycomb.md) widget displays hosts or items as hexagonal cells in a grid.
This layout makes it easy to detect problem hosts/items, spot clusters of issues, compare groups at a glance, and more.

|  |  |
| --- | --- |
|  |  |

## Maps

Map widgets visualize network topology or host locations, helping assess overall and location-specific health.

#### Map

The [Map](widgets/map.md) widget can display a network map or a similar visualization, providing you a dynamic overview of your network.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/map_overview.png)

See also:

- [Map navigation tree](widgets/map_tree.md) - displays a hierarchy of existing maps and the problem count for each map and map group.
- [Favorite maps](widgets/favorite_maps.md) - displays a list of shortcuts to maps marked as favorites by the current user, sorted alphabetically.

#### Geomap

The [Geomap](widgets/geomap.md) widget displays hosts as markers on an interactive Leaflet-based map, with marker colors indicating each host's most severe problem.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/geomap_widget_overview.png)

## Host/Item details

These widgets provide lists and detailed views of hosts or items.

#### Host/Item navigator

The [Host navigator](widgets/host_navigator.md)/[Item navigator](widgets/item_navigator.md) widgets display a list of hosts/items based on various filtering and grouping options.
These widgets are most useful for controlling what other widgets display based on the selected host/item.

|  |  |
| --- | --- |
|  |  |

#### Host/Item card

The [Host card](widgets/host_card.md)/[Item card](widgets/item_card.md) widgets display details of a single host/item, allowing you to quickly assess the status and configuration of a host or item (host availability, problems, inventory, item latest data, errors, description, etc.).

|  |  |
| --- | --- |
|  |  |

## Status and reports

These widgets display status data (e.g., availability, triggers, problems) as well as reports.

#### Host availability

The [Host availability](widgets/host_availability.md) widget displays host availability across selected host groups, allowing you to monitor the number of hosts that are up or down.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/dashboards/availability_h.png)

#### Problems

The [Problems](widgets/problems.md) widget displays current problems filtered by different parameters (host groups, hosts, problem names, etc.), giving you a clear view of what needs attention.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/dashboards/widgets/problems_widget_overview.png)

See also:

- [Problems by severity](widgets/problems_severity.md) - displays the number of cause problems grouped by severity.
- [Problem hosts](widgets/problem_hosts.md) - displays the number of cause problems per host group and shows the highest problem severity in each group.

#### Trigger overview

The [Trigger overview](widgets/trigger_overview.md) widget displays the current states of host triggers as a table of colored blocks.
It provides a quick visual snapshot of trigger health and activity on different hosts.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/trigger_overview_overview.png)

#### Action log

The [Action log](widgets/action_log.md) widget displays details of operations (notifications, remote commands) executed within an action.
The detailed log helps with auditing, troubleshooting, and monitoring each action's execution.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/action_log_overview.png)

#### SLA report

The [SLA report](widgets/sla_report.md) widget displays SLA reports, helping you monitor service performance against defined targets.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/sla_report_overview.png)

#### Web monitoring

The [Web monitoring](widgets/web_monitoring.md) widget displays the status of active web scenarios.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/web_monitoring_widget_overview.png)

#### Discovery status

The [Discovery status](widgets/discovery_status.md) widget displays the status of devices discovered by enabled network discovery rules.
It helps you monitor whether network discovery is working correctly and the number of devices that are up or down.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/discovery_status_overview.png)

## Dashboard utilities and system information

These widgets provide supplementary information and tools to enhance your dashboards.

#### System information

The [System information](widgets/system.md) widget displays a summary of key Zabbix server and system data or details of high availability nodes.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/system_information_overview.png)

#### Clock

The [Clock](widgets/clock.md) widget displays local, server, or host time in analog or digital format.

|  |  |
| --- | --- |
|  |  |

#### URL

The [URL](widgets/url.md) widget displays the content retrieved from a URL.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/dashboards/widgets/url_overview.png)
