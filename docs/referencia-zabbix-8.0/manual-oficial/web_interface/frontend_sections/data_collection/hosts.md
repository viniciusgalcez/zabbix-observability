<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/data_collection/hosts | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/data_collection/hosts> · Zabbix 8.0 · capturado em 2026-12-18

# Hosts

#### Overview

In the *Data collection* > *Hosts* section users can configure and maintain
hosts.

A listing of existing hosts with their details is displayed.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/configuration/hosts.png)

Host details are displayed in a customizable table.
The ![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/configuration/button_customize_table.png) *Customize table* button in the table header lets you show, hide, or reorder columns, and reset the layout to default.
You can also resize each column by dragging its right border; double-click the border to reset.
All customizations are applied immediately and always remembered for the current user.

The following columns are available:

| Column | Description |
| --- | --- |
| *Name* | Name of the host. Clicking the host name opens the [host configuration form](../../../config/hosts/host.md#configuration). An orange wrench icon  after the host name indicates that this host is in maintenance. Maintenance details are displayed when the mouse pointer is positioned on the icon. |
| *Entities (Items, Triggers, Graphs, Discovery, Web)* | Clicking the entity name will display items, triggers, etc., of the host. The number of the respective entities is displayed in gray. |
| *Interface* | The main interface of the host is displayed. |
| *Proxy* | Assigned proxies are displayed in this column: <Proxy name> - host is monitored by standalone proxy (even if the proxy is part of proxy group); <Proxy group name: proxy name> - host is monitored by proxy group, and Zabbix server has assigned a proxy to monitor the host; <Proxy group name> - host is monitored by proxy group without any proxies, or if Zabbix server has not assigned a proxy to monitor the host; Nothing - host is not monitored by either proxy or proxy group. This column is only displayed if the *Monitored by* filter option is set to 'Any', 'Proxy', or 'Proxy group'. |
| *Templates* | The templates linked to the host are displayed. If other templates are contained in the linked template, those are displayed in parentheses, separated by a comma. Clicking a template name will open its configuration form. |
| *Status* | Host status is displayed - *Enabled* or *Disabled*. By clicking the status you can change it manually. Discovered hosts that have been lost are marked with an info icon. The tooltip text provides details on their status. |
| *Availability* | Host availability per configured interface is displayed.  Availability icons represent host interface current status on Zabbix server. Therefore, if you disable a host in the frontend, its availability will update after Zabbix server has synchronized the configuration changes. Similarly, if you enable a host, its availability will update after Zabbix server has synchronized the configuration changes and polled the host.  Availability icons represent only those interface types (Agent, SNMP, IPMI, JMX) that are configured. Hovering over the icon displays a pop-up with a list of all interfaces of the same type with details, status, and errors. For Agent interface, the pop-up displays interfaces (passive) and active checks. If a host has active checks only, the Agent interface icon is displayed even if the host does not have an Agent interface configured. The column is empty for hosts with no interfaces.  The status of a single host interface is determined by the connection between an enabled item using the interface and the host. The status can be: **Available** - the connection to the host was successful; **Not available** - the connection to the host was unsuccessful (timeout, firewall issues, etc.); **Unknown** - the connection to the host has not been attempted or the result is unknown. For additional details on how Zabbix server determines interface status, see [Unknown interface status](hosts.md#unknown-interface-status) and [Unreachable/unavailable host interface settings](../../../appendix/items/unreachability.md).  The status of all host interfaces of a single type (Agent, SNMP, IPMI, JMX) is determined by those interfaces that are used by at least one enabled item. The status is indicated by the icon color: **Green** - all interfaces are available; **Yellow** - at least one interface is not available, and at least one is available or unknown; **Red** - all interfaces are not available; **Gray** - at least one interface is unknown, but none are not available.  **Active check availability.** If at least one active check is enabled on the host, active checks also affect the total Agent interface availability as described above. To determine active check availability, heartbeat messages are sent in the agent active check thread. The frequency of heartbeat messages is controlled by the `HeartbeatFrequency` parameter in Zabbix [agent](../../../concepts/agent/agentd_params.md) or [agent 2](../../../concepts/agent2/agent2_params.md) configuration (default 60 seconds, range 0-3600). Active checks are considered not available when the active check heartbeat is older than 2 x HeartbeatFrequency seconds. **Note:** Zabbix agents older than version 6.2.x do not send active check heartbeats, so the availability of their hosts remains unknown. |
| *Agent encryption* | Encryption status for connections to the host and from the host is displayed: **None** - no encryption; **PSK** - using pre-shared key; **Cert** - using certificate. |
| *Info* | Error information (if any) regarding the host is displayed. |
| *Tags* | Host [tags](../../../events/tagging.md) are displayed, with macros unresolved. Hovering or clicking the  three dots icon after the displayed tags opens a pop-up with all tags. Clicking the  *Options* button in the column header lets you set the number of tags displayed (1â3), choose how tag names are displayed (full, shortened, or none), set tag display priority, or duplicate the column (duplicated columns can be renamed or deleted). |
| *Tag value* | Host [tag](../../../events/tagging.md) values are displayed, with macros unresolved. Clicking the  *Options* button in the column header lets you rename the column, choose which tag values to display, or duplicate the column (duplicated columns can be renamed or deleted). |
| *Custom text* | Custom text, macro values, or a combination of both is displayed. Clicking the  *Options* button in the column header lets you rename the column, enter the custom text or macros, or duplicate the column (duplicated columns can be renamed or deleted). [Supported macros](../../../appendix/macros/supported_by_location.md): `{HOST.*}` (except `{HOST.METADATA}`), `{INVENTORY.*}`, and [user macros](../../../config/macros/user_macros.md). |

To open the [host menu](../../menu/host_menu.md), click the ![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/configuration/button_options.png) *Options* button before the host name.

To configure a new host, click the *Host Wizard* or *Create host* button in the upper-right corner.

To import a host from a YAML, XML, or JSON file, click the *Import* button in the upper-right corner.

##### Mass editing options

Buttons below the list offer some mass editing options:

- *Enable* - change host status to *Monitored*;
- *Disable* - change host status to *Not monitored*;
- *Export* - export the hosts to a YAML, XML or JSON file;
- *Mass update* - [update several properties](../../../config/hosts/hostupdate.md) for a number of hosts at once;
- *Delete* - delete the hosts.

To use these options, mark the checkboxes before the respective hosts,
then click the required button.

#### Using filter

You can use the filter to display only the hosts you are interested in.
For better search performance, data is searched with macros unresolved.

The *Filter* icon is available at the upper-right corner.
Clicking it will open a filter where you can specify the desired filtering criteria.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/host_filter.png)

| Parameter | Description |
| --- | --- |
| *Host groups* | Filter by one or more host groups. Specifying a parent host group implicitly selects all nested host groups. |
| *Templates* | Filter by linked templates. |
| *Name* | Filter by visible host name. |
| *DNS* | Filter by DNS name. |
| *IP* | Filter by IP address. |
| *Port* | Filter by port number. |
| *Status* | Filter by host status. |
| *Monitored by* | Filter hosts that are monitored by Zabbix server, proxy, or proxy group. |
| *Proxies* | Filter hosts that are monitored by the proxies specified here. This field is only available if "Proxy" is selected in the *Monitored by* field. |
| *Proxy groups* | Filter hosts that are monitored by the proxy groups specified here. This field is only available if "Proxy group" is selected in the *Monitored by* field. |
| *Tags* | Filter by host tag name and value. It is possible to include as well as exclude specific tags and tag values. Several conditions can be set. Tag name matching is always case-sensitive.  There are several operators available for each condition: **Exists** - include the specified tag names; **Equals** - include the specified tag names and values (case-sensitive); **Contains** - include the specified tag names where the tag values contain the entered string (substring match, case-insensitive); **Does not exist** - exclude the specified tag names; **Does not equal** - exclude the specified tag names and values (case-sensitive); **Does not contain** - exclude the specified tag names where the tag values contain the entered string (substring match, case-insensitive).  There are two calculation types for conditions: **And/Or** - all conditions must be met, conditions having the same tag name will be grouped by the Or condition; **Or** - enough if one condition is met. |

#### Unknown interface status

Zabbix server displays the "Unknown" status for a host interface (Agent, SNMP, IPMI, JMX) in the following cases:

- Host is disabled.
- Host is set to be monitored by proxy, different proxy, or server if it was previously monitored by proxy.
- Host is monitored by a proxy that appears to be offline (no updates received from the proxy during the maximum heartbeat interval - 1 hour).
- All host items with that interface type are disabled.
- No pollers for that interface type have been configured (for example, the [`StartAgentPollers`](../../../concepts/server/server_params.md#startagentpollers) or [`StartSNMPPollers`](../../../concepts/server/server_params.md#startsnmppollers) server configuration parameter is set to `0`).

Interface availability is set to "Unknown" after Zabbix server configuration cache synchronization.

Interface availability (Available/Not available) on hosts monitored by proxies is restored after proxy configuration cache synchronization.
