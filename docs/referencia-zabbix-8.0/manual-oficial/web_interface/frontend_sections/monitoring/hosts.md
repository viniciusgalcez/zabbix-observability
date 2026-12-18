<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/monitoring/hosts | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/monitoring/hosts> · Zabbix 8.0 · capturado em 2026-12-18

# Hosts

#### Overview

The *Monitoring* > *Hosts* section displays a full list of monitored hosts
with detailed information about host interface, availability, tags,
current problems, status (enabled/disabled), and links to easily
navigate to the host's latest data, problem history, graphs, dashboards
and web scenarios.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/monitoring_hosts.png)

Host details are displayed in a customizable table.
The ![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/configuration/button_customize_table.png) *Customize table* button in the table header lets you show, hide, or reorder columns, and reset the layout to default.
You can also resize each column by dragging its right border; double-click the border to reset.
All customizations are applied immediately and always remembered for the current user within the active [filter](#using-filter) tab (default or saved).

The following columns are available:

| Column | Description |
| --- | --- |
| *Name* | The visible host name. Clicking the name brings up the [host menu](../../menu/host_menu.md). An orange wrench icon  after the name indicates that this host is in maintenance. Click the column header to sort hosts by name in ascending or descending order. |
| *Interface* | The main interface of the host is displayed. |
| *Availability* | Host availability per configured interface is displayed.  Availability icons represent host interface current status on Zabbix server. Therefore, if you disable a host in the frontend, its availability will update after Zabbix server has synchronized the configuration changes. Similarly, if you enable a host, its availability will update after Zabbix server has synchronized the configuration changes and polled the host.  Availability icons represent only those interface types (Agent, SNMP, IPMI, JMX) that are configured. Hovering over the icon displays a pop-up with a list of all interfaces of the same type with details, status, and errors. For Agent interface, the pop-up displays interfaces (passive) and active checks. If a host has active checks only, the Agent interface icon is displayed even if the host does not have an Agent interface configured. The column is empty for hosts with no interfaces.  The status of a single host interface is determined by the connection between an enabled item using the interface and the host. The status can be: **Available** - the connection to the host was successful; **Not available** - the connection to the host was unsuccessful (timeout, firewall issues, etc.); **Unknown** - the connection to the host has not been attempted or the result is unknown. For additional details on how Zabbix server determines interface status, see [Unknown interface status](../data_collection/hosts.md#unknown-interface-status) and [Unreachable/unavailable host interface settings](../../../appendix/items/unreachability.md).  The status of all host interfaces of a single type (Agent, SNMP, IPMI, JMX) is determined by those interfaces that are used by at least one enabled item. The status is indicated by the icon color: **Green** - all interfaces are available; **Yellow** - at least one interface is not available, and at least one is available or unknown; **Red** - all interfaces are not available; **Gray** - at least one interface is unknown, but none are not available.  **Active check availability.** If at least one active check is enabled on the host, active checks also affect the total Agent interface availability as described above. To determine active check availability, heartbeat messages are sent in the agent active check thread. The frequency of heartbeat messages is controlled by the `HeartbeatFrequency` parameter in Zabbix [agent](../../../concepts/agent/agentd_params.md) or [agent 2](../../../concepts/agent2/agent2_params.md) configuration (default 60 seconds, range 0-3600). Active checks are considered not available when the active check heartbeat is older than 2 x HeartbeatFrequency seconds. **Note:** Zabbix agents older than version 6.2.x do not send active check heartbeats, so the availability of their hosts remains unknown. |
| *Tags* | Host [tags](../../../events/tagging.md) are displayed. Hovering or clicking the  three dots icon after the displayed tags opens a pop-up with all tags. Clicking the  *Options* button in the column header lets you set the number of tags displayed (1â3), choose how tag names are displayed (full, shortened, or none), set tag display priority, or duplicate the column (duplicated columns can be renamed or deleted). |
| *Tag value* | Host [tag](../../../events/tagging.md) values are displayed. Clicking the  *Options* button in the column header lets you rename the column, choose which tag values to display, or duplicate the column (duplicated columns can be renamed or deleted). |
| *Status* | Host status - *Enabled* or *Disabled*. Click the column header to sort hosts by status in ascending or descending order. |
| *Latest data* | Clicking the link will open the *Monitoring > Latest data* section with all the latest data collected from the host.  The number of items with latest data is displayed in gray. |
| *Problems* | The number of open problems for a host is displayed, sorted by severity. The color of each problem icon shows the severity, while the number shows the problem count for that severity. Clicking an icon opens *Monitoring > [Problems](problems.md)* for that host; if a host has no problems, a *Problems* link is shown instead. Clicking the  *Options* button in the column header gives you access to the *Show suppressed problems* option, which includes problems that would otherwise be suppressed (hidden) because of host maintenance or single [problem suppression](../../../events/acknowledgment.md#problem-suppression). |
| *Graphs* | Clicking the link will display graphs configured for the host. The number of graphs is displayed in gray. If a host has no graphs, no link is displayed. |
| *Dashboards* | Clicking the link will display dashboards configured for the host. The number of dashboards is displayed in gray. If a host has no dashboards, no link is displayed. |
| *Web* | Clicking the link will display web scenarios configured for the host. The number of web scenarios is displayed in gray. If a host has no web scenarios, no link is displayed. |
| *Custom text* | Custom text, macro values, or a combination of both is displayed. Clicking the  *Options* button in the column header lets you rename the column, enter the custom text or macros, or duplicate the column (duplicated columns can be renamed or deleted). [Supported macros](../../../appendix/macros/supported_by_location.md): `{HOST.*}` (except `{HOST.METADATA}`), `{INVENTORY.*}`, and [user macros](../../../config/macros/user_macros.md). |

##### Buttons

*Create host* allows you to create a [new host](../../../config/hosts/host.md).
This button is available for Admin and Super Admin users only.

View mode buttons being common for all sections are described on the
[Web interface](../../../web_interface.md#kiosk-mode)
page.

#### Using filter

You can use the filter to display only the hosts you are interested in.
For better search performance, data is searched with macros unresolved.

The filter is located above the table. It is possible to filter hosts by
name, host group, IP or DNS, interface port, tags, problem severity,
status (enabled/disabled/any); you can also select whether to display
hosts that are currently in maintenance.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/monitoring_hosts_filter.png)

| Parameter | Description |
| --- | --- |
| *Name* | Filter by visible host name. |
| *Host groups* | Filter by one or more host groups. Specifying a parent host group implicitly selects all nested host groups. |
| *IP* | Filter by IP address. |
| *DNS* | Filter by DNS name. |
| *Port* | Filter by port number. |
| *Severity* | Filter by problem severity. By default, problems of all severities are displayed. Problems are displayed if not suppressed. |
| *Status* | Filter by host status. |
| *Tags* | Filter by host tag name and value. Hosts can be filtered by host-level tags as well as tags from all linked templates, including nested templates. It is possible to include as well as exclude specific tags and tag values. Several conditions can be set. Tag name matching is always case-sensitive. There are several operators available for each condition: **Exists** - include the specified tag names **Equals** - include the specified tag names and values (case-sensitive) **Contains** - include the specified tag names where the tag values contain the entered string (substring match, case-insensitive) **Does not exist** - exclude the specified tag names **Does not equal** - exclude the specified tag names and values (case-sensitive) **Does not contain** - exclude the specified tag names where the tag values contain the entered string (substring match, case-insensitive) There are two calculation types for conditions: **And/Or** - all conditions must be met, conditions having the same tag name will be grouped by the Or condition **Or** - enough if one condition is met |
| *Show hosts in maintenance* | Mark the checkbox to display hosts that are in maintenance (displayed by default). |

##### Saving filter

Favorite filter settings can be saved as tabs and then quickly accessed by
clicking the respective tab above the filter.

See more details about [saving filters](problems.md#tabs-for-favorite-filters).
