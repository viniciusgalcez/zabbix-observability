<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/data_collection/hosts/graphs | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/data_collection/hosts/graphs> · Zabbix 8.0 · capturado em 2026-12-18

# Graphs

#### Overview

The custom graph list for a host can be accessed from *Data collection* > *Hosts* by clicking *Graphs* for the respective host.

A list of existing graphs is displayed.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/graphs_conf.png)

Displayed data:

| Column | Description |
| --- | --- |
| *Host* | Host of the graph. Clicking the host name opens the [host configuration form](../../../../config/hosts/host.md#configuration). This column is displayed only if multiple hosts or no hosts are selected in the filter. |
| *Name* | Name of the custom graph, displayed as a blue link to graph details. Clicking the graph name link opens the [graph configuration form](../../../../config/visualization/graphs/custom.md#configuring-custom-graphs). If the host graph belongs to a template, the template name is displayed before the graph name as a gray link. Clicking the template link will open the graph list on the template level. If the graph has been created from a graph prototype, its name is preceded by the low-level discovery rule name, in orange. Clicking the discovery rule name opens the graph prototype list. |
| *Width* | Graph width is displayed. |
| *Height* | Graph height is displayed. |
| *Graph type* | Graph type is displayed - *Normal*, *Stacked*, *Pie* or *Exploded*. |
| *Info* | If the graph is working correctly, no icon is displayed in this column. In case of errors, a square icon with the letter "i" is displayed. Hover over the icon to see a tooltip with the error description. |

To configure a new graph, click the *Create graph* button at the upper-right corner.

##### Mass editing options

Buttons below the list offer some mass-editing options:

- *Copy* - copy the graphs to other hosts or templates
- *Delete* - delete the graphs

To use these options, mark the checkboxes before the respective graphs,
then click the required button.

##### Using filter

You can filter graphs by host group and host. For better search
performance, data is searched with macros unresolved.
