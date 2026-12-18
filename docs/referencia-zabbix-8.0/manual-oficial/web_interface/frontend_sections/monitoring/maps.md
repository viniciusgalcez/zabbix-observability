<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/monitoring/maps | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/monitoring/maps> · Zabbix 8.0 · capturado em 2026-12-18

# Maps

#### Overview

In the *Monitoring* > *Maps* section you can configure, manage and view
[network maps](../../../config/visualization/maps.md).

When you open this section, you will either see the last map you
accessed or a listing of all maps you have access to.

All maps can be either public or private. Public maps are available to
all users, while private maps are accessible only to their owner and the
users the map is shared with.

#### Map listing

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/map_list.png)

Displayed data:

| Column | Description |
| --- | --- |
| *Name* | Name of the map. Click the name to [view](maps.md#viewing-maps) the map. |
| *Width* | Map width is displayed. |
| *Height* | Map height is displayed. |
| *Actions* | Two actions are available: **Properties** - set general map [properties](../../../config/visualization/maps/map.md#creating-a-map) **Edit** - access the grid for adding [map elements](../../../config/visualization/maps/map.md#adding-elements) |

To [configure](../../../config/visualization/maps/map.md#creating-a-map) a
new map, click the *Create map* button in the upper-right corner.
To import a map from a YAML, XML, or JSON file, click the *Import*
button in the upper-right corner. The user who imports the map will
be set as its owner.

Two buttons below the list offer some mass-editing options:

- *Export* - export the maps to a YAML, XML, or JSON file
- *Delete* - delete the maps

To use these options, mark the checkboxes before the respective maps,
then click the required button.

##### Using filter

You can use the filter to display only the maps you are interested in.
For better search performance, data is searched with macros unresolved.

#### Viewing maps

To view a map, click its name in the list of all maps.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/maps.png)

You can use the drop-down in the map title bar to select the lowest
severity level of the problem triggers to display. The severity marked
as *default* is the level set in the map configuration. If the map
contains a sub-map, navigating to the sub-map will retain the
higher-level map severity (except if it is *Not classified*, in this
case, it will not be passed to the sub-map).

##### Icon highlighting

If a map element is in problem state, it is highlighted with a round
circle. The fill color of the circle corresponds to the severity color
of the problem. Only problems on or above the selected severity level
will be displayed with the element. If all problems are acknowledged, a
thick green border around the circle is displayed.

Additionally:

- a host in [maintenance](../../../events/maintenance.md) is highlighted with an
  orange, filled square. Note that maintenance highlighting has
  priority over the problem severity highlighting, if the map element is
  host.
- a disabled (not-monitored) host is highlighted with a gray, filled
  square.

Highlighting is displayed if the *Icon highlighting* check-box is marked in the [map configuration](../../../config/visualization/maps/map.md#creating-a-map).

##### Recent change markers

Inward pointing red triangles around an element indicate a recent change of trigger state - one that's happened within the last 30 minutes.
These triangles are shown if the *Mark elements on trigger status change* check-box is marked in the [map configuration](../../../config/visualization/maps/map.md#creating-a-map).

##### Links

Clicking a map element opens a menu with some available links.
Clicking the host name brings up the [host menu](../../menu/host_menu.md).

##### Buttons

Buttons to the right offer the following options:

|  |  |
| --- | --- |
|  | Go to editing of the map content. |
|  | Add map to the favorites widget in [Dashboards](../dashboards.md). |
|  | The map is in the favorites widget in [Dashboards](../dashboards.md). Click to remove map from the favorites widget. |

View mode buttons being common for all sections are described on the
[Web interface](../../../web_interface.md#kiosk-mode)
page.

##### Readable summary in maps

A hidden "aria-label" property is available, allowing map information to be read with a screen reader.
Both general map description and individual element description is available, in the following format:

- for map description:
  `<Map name>, <* of * items in problem state>, <* problems in total>.`
- for describing one element with one problem:
  `<Element type>, Status <Element status>, <Element name>, <Problem description>.`
- for describing one element with multiple problems:
  `<Element type>, Status <Element status>, <Element name>, <* problems>.`
- for describing one element without problems:
  `<Element type>, Status <Element status>, <Element name>.`

For example, this description is available:

```
'Local network, 1 of 6 elements in problem state, 1 problem in total. Host, Status problem, My host, Free disk space is less than 20% on volume \/. Host group, Status ok, Virtual servers. Host, Status ok, Server 1. Host, Status ok, Server 2. Host, Status ok, Server 3. Host, Status ok, Server 4. '
```

for the following map:

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/map_aria_label.png)

##### Referencing a network map

Network maps can be referenced by both `sysmapid` and `mapname` GET
parameters. For example,

```
http://zabbix/zabbix/zabbix.php?action=map.view&mapname=Local%20network
```

will open the map with that name (Local network).

If both `sysmapid` (map ID) and `mapname` (map name) are specified,
`mapname` has higher priority.
