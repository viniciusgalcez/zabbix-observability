<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/data_collection/hostgroups | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/data_collection/hostgroups> · Zabbix 8.0 · capturado em 2026-12-18

# Host groups

#### Overview

In the *Data collection* > *Host groups* section users can configure and
maintain host groups.

A listing of existing host groups with their details is displayed. You
can search and filter host groups by name.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/host_groups1.png)

Displayed data:

| Column | Description |
| --- | --- |
| *Name* | Name of the host group. Clicking the group name opens the [host group configuration form](../../../config/hosts/host_groups.md#configuration). Discovered host groups are displayed with low-level discovery rule names as a prefix. Clicking the LLD rule name opens the [host prototype configuration form](../../../discovery/low_level_discovery/host_prototypes.md#configuration). Note that discovered host groups are deleted when all LLD rules that discovered it are deleted. |
| *Hosts* | Number of hosts in the group (displayed in gray) followed by the list of group members.   Clicking a host name will open the [host configuration form](../../../config/hosts/host.md#configuration).  Clicking the number will, in the whole listing of hosts, filter out those that belong to the group. |
| *Info* | Error information (if any) regarding the host group is displayed. |

##### Mass editing options

Buttons below the list offer some mass-editing options:

- *Enable hosts* - change the status of all hosts in the group to
  "Monitored"
- *Disable hosts* - change the status of all hosts in the group to
  "Not monitored"
- *Delete* - delete the host groups

To use these options, mark the checkboxes before the respective host
groups, then click the required button.

##### Using filter

You can use the filter to display only the host groups you are
interested in. For better search performance, data is searched with
macros unresolved.
