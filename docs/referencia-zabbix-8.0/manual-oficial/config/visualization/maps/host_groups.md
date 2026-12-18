<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/visualization/maps/host_groups | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/visualization/maps/host_groups> · Zabbix 8.0 · capturado em 2026-12-18

# Host group elements

#### Overview

This section explains how to add a [*Host group*](../../hosts/host_groups.md) type element when configuring a [network map](map.md).

#### Configuration

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/visualization/maps/map_host_group.png)

All mandatory input fields are marked with a red asterisk.

This table consists of parameters typical for *Host group* element type:

| Parameter | Description |
| --- | --- |
| *Type* | Select Type of the element: **Host group** - Icon representing the status of all triggers of all hosts belonging to the selected group. |
| *Show* | Show options: **Host group** - Selecting this option will result as one single icon displaying corresponding information about the certain host group. **Host group elements** - Selecting this option will result as multiple icons displaying corresponding information about every single element (host) of the certain host group. |
| *Area type* | This setting is available if *Show* is set to *Host group elements*: **Fit to map** - All host group elements are equally placed within the map. **Custom size** - A manual setting of the map area for all the host group elements to be displayed. |
| *Area size* | This setting is available if *Area type* is set to *Custom size*: **Width** - Value in pixels to specify the map area width. **Height** - Value in pixels to specify the map area height. |
| *Placing algorithm* | **Grid** - Only available option of displaying all the host group elements. |
| *Label* | Icon label, any string. [Macros](../../macros.md) and multiline strings can be used in labels. If the type of the map element is *Host group* specifying certain macros has an impact on the map view displaying corresponding information about every single host. For example, if [`{HOST.IP}`](../../../appendix/macros/supported_by_location.md#hostip) macro is used, the edit map view will only display the macro `{HOST.IP}` itself while map view will include and display each host's unique IP address. |

#### Viewing host group elements

This option is available if the *Host group elements* show option is chosen.
When selecting *Host group elements* as the *show* option, you will at first see only one icon for the host group.
However, when you save the map and then go to the map view, you will see that the map includes all the elements (hosts) of the certain host group:

| Map editing view | Map view |
| --- | --- |
|  |  |

Notice how the [`{HOST.HOST}`](../../../appendix/macros/supported_by_location.md#hosthost) macro is used.
In map editing, the macro name is unresolved, while in map view all the unique names of the hosts are displayed.
