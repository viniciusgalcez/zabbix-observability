<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/visualization/graphs/adhoc | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/visualization/graphs/adhoc> · Zabbix 8.0 · capturado em 2026-12-18

# Ad-hoc graphs

#### Overview

While a [simple graph](simple.md) is useful for viewing data from a single item and [custom graphs](custom.md) offer customization options, neither allows you to quickly create a comparison graph for multiple items with minimal effort and maintenance.

To address this issue, it is possible to create ad-hoc
graphs for several items in a very quick way.

#### Configuration

To create an ad-hoc graph, do the following:

1. Go to *Monitoring* > *Latest data*.
2. Use filter to display items that you want.
3. Mark checkboxes of the items you want to graph.
4. Click *Display stacked graph* or *Display graph* buttons.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/visualization/ad_hoc_graphs.png)

Your graph is created instantly:

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/visualization/ad_hoc_graph.png)

Note that to avoid displaying too many lines in the graph, only the
average value for each item is displayed (min/max value lines are not
displayed). Triggers and trigger information is not displayed in the
graph.

In the created graph window you have the [time period selector](../../../web_interface/time_period_selector.md)
available and the possibility to switch from the "normal" line graph to a stacked one (and back).

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/visualization/ad_hoc_stacked.png)
