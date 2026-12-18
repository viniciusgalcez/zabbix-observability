<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/menu/host_menu | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/menu/host_menu> · Zabbix 8.0 · capturado em 2026-12-18

# Host menu

#### Overview

The host menu contains shortcuts to actions or frontend sections that are frequently required for a host.

The host menu can be opened by clicking the host name or the three dots icon, depending on the frontend section, for example:

|  |  |
| --- | --- |
| *Monitoring* > [*Latest data*](../frontend_sections/monitoring/latest_data.md) | *Data collection* > [*Hosts*](../frontend_sections/data_collection/hosts.md) |

#### Content

The host context menu has four sections: *View*, *Configuration*, *Links*, and *Scripts*.
For the entities that are not configured, links are disabled and displayed in gray.
The sections *Scripts* and *Links* are displayed if their entities are configured.

*View* section contains links to:

- **Dashboards** - opens widgets and graphs.
- **Problems** - opens the *Problems* section with the list of unresolved problems of the underlying trigger.
- **Latest data** - opens the *Latest data* section with the list of all the latest data of the current host.
- **Graphs** - opens simple graphs of the current host.
- **Web**- opens the link to the configured web scenarios.
- **Inventory** - opens the link to the inventory of the current host.

*Configuration* section contains links to:

- **Host Wizard** - opens [Host Wizard](../../config/hosts/host_wizard.md) for the current host (disabled for discovered hosts).
- **Host** - configuration form of the current host.
- **Items** - the list of the current host items.
- **Triggers** - the list of the current host triggers.
- **Graphs** - simple graphs of the current host.
- **Discovery** - the list of low-level discovery rules of the current host.
- **Web** - the list of web scenarios of the current host.

The *Configuration* section is available only for `Admin` and `Super admin` users.

*Links* section contains links to:

- access a configured [trigger URL](../../config/triggers/trigger.md#configuration).
- access custom links configured in [Global scripts](../frontend_sections/alerts/scripts.md)
  (with scope *Manual host action* and type 'URL').

*Scripts* section allows execution of [global scripts](../frontend_sections/alerts/scripts.md) configured for the current host.
These scripts need to have their scope defined as *Manual host action* to be available in the host menu.

#### Supported locations

The host menu is accessible by clicking a host name in various frontend sections, for example:

- Dashboards [widgets](../frontend_sections/dashboards/widgets.md), such as *Problems*, *Top items*, *Trigger overview*, etc.
- *Monitoring* > [*Problems*](../frontend_sections/monitoring/problems.md)
- *Monitoring* > [*Problems*](../frontend_sections/monitoring/problems.md) > Event details
- *Monitoring* > [*Hosts*](../frontend_sections/monitoring/hosts.md)
- *Monitoring* > *Hosts* > [*Web Monitoring*](../frontend_sections/monitoring/hosts/web.md)
- *Monitoring* > [*Latest data*](../frontend_sections/monitoring/latest_data.md)
- *Monitoring* > [*Maps*](../frontend_sections/monitoring/maps.md)
- *Inventory* > [*Hosts*](../frontend_sections/inventory/hosts.md)
- *Reports* > [*Top 100 triggers*](../frontend_sections/reports/triggers_top.md)

The host menu is accessible by clicking the three dots icon in Data collection > [Hosts](../frontend_sections/data_collection/hosts.md).
