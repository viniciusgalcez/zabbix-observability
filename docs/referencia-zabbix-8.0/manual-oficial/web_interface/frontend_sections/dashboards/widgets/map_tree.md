<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/dashboards/widgets/map_tree | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/dashboards/widgets/map_tree> · Zabbix 8.0 · capturado em 2026-12-18

# Map navigation tree

#### Overview

The *Map navigation tree* widget displays a hierarchy of existing maps and the problem count for each map and map group.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/map_to_display.png)

You can pair it with the [Map](map.md) widget to dynamically display the map selected in the tree.

The problem count for the top-level map in the hierarchy includes all submap problems and its own.

#### Configuration

To configure, select *Map navigation tree* as type:

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/map_tree.png)

In addition to the parameters that are [common](../widgets.md#common-parameters)
for all widgets, you may set the following specific options:

|  |  |
| --- | --- |
| *Show unavailable maps* | Mark this checkbox to display maps that the user does not have read permission to. Unavailable maps in the navigation tree will be displayed with a grayed-out icon. Note that if this checkbox is marked, available [submaps](../../../../config/visualization/maps/map.md#adding-elements) are displayed even if the parent level map is unavailable. If unmarked, available submaps to an unavailable parent map will not be displayed at all. Problem count is calculated based on available maps and available map elements. |

Navigation tree elements are displayed in a list. You can:

- drag an element (including its child elements) to a new place in the list;
- expand or collapse an element to display or hide its child elements;
- add a child element (with or without a linked map) to an element;
- add multiple child elements (with linked maps) to an element;
- edit an element;
- remove an element (including its child elements).

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/map_tree_element.png)

##### Element configuration

To configure a navigation tree element, either add a new element or edit an existing element.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/map_tree_element_configuration.png)

The following navigation tree element configuration parameters are available:

|  |  |
| --- | --- |
| *Name* | Enter the navigation tree element name. |
| *Linked map* | Select the map to link to the navigation tree element. This field is auto-complete, so starting to type the name of a map will offer a dropdown of matching maps. |
| *Add submaps* | Mark this checkbox to add the [submaps](../../../../config/visualization/maps/map.md#adding-elements) of the linked map as child elements to the navigation tree element. |
