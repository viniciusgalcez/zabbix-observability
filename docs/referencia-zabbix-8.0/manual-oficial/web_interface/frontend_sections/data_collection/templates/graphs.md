<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/data_collection/templates/graphs | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/data_collection/templates/graphs> · Zabbix 8.0 · capturado em 2026-12-18

# Graphs

#### Overview

The custom graph list for a template can be accessed from *Data collection* > *Templates* by clicking *Graphs* for the respective template.

A list of existing graphs is displayed.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/template_graphs.png)

Displayed data:

| Column | Description |
| --- | --- |
| *Template* | Template the graph belongs to. Clicking the template name opens the [template configuration form](../../../../config/templates/template.md#creating-a-template). This column is displayed only if multiple templates or no templates are selected in the filter. |
| *Name* | Name of the custom graph, displayed as a blue link to graph details. Clicking the graph name link opens the [graph configuration form](../../../../config/visualization/graphs/custom.md#configuring-custom-graphs). If the graph is inherited from another template, the template name is displayed before the graph name as a gray link. Clicking the template link opens the graph list on that template level. |
| *Width* | Graph width is displayed. |
| *Height* | Graph height is displayed. |
| *Graph type* | Graph type is displayed - *Normal*, *Stacked*, *Pie* or *Exploded*. |

To [configure](../../dashboards/widgets/graph.md#configuration) a new graph, click the *Create graph* button at the upper-right corner.

##### Mass editing options

Buttons below the list offer some mass-editing options:

- *Copy* - copy the graphs to other hosts or templates
- *Delete* - delete the graphs

To use these options, mark the checkboxes before the respective graphs,
then click the required button.

##### Using filter

You can filter graphs by template group and template. For better search
performance, data is searched with macros unresolved.
