<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/data_collection/templates/discovery/graph_prototypes | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/data_collection/templates/discovery/graph_prototypes> · Zabbix 8.0 · capturado em 2026-12-18

# Graph prototypes

#### Overview

In this section the configured graph prototypes of a low-level discovery rule on the template are
displayed.

If the template is linked to the host, graph prototypes will become the basis of
creating real host [graphs](../../hosts/graphs.md)
during low-level discovery.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/template_graph_prototypes.png)

Displayed data:

| Column | Description |
| --- | --- |
| *Name* | Name of the graph prototype, displayed as a blue link. Clicking the name opens the [graph prototype configuration form](../../../../../discovery/low_level_discovery/graph_prototypes.md). If the graph prototype belongs to a linked template, the template name is displayed before the graph name as a gray link. Clicking the template link opens the graph prototype list on the linked template level. |
| *Width* | Width of the graph prototype is displayed. |
| *Height* | Height of the graph prototype is displayed. |
| *Type* | Type of the graph prototype is displayed - *Normal*, *Stacked*, *Pie* or *Exploded*. |
| *Discover* | Discover the graph based on this prototype: **Yes** - discover **No** - do not discover. You can switch between 'Yes' and 'No' by clicking them. |

To configure a new graph prototype, click the *Create
graph prototype* button at the upper-right corner.

##### Mass editing options

Buttons below the list offer some mass-editing options:

- *Delete* - delete these graph prototypes

To use these options, mark the checkboxes before the respective
graph prototypes, then click the required button.
