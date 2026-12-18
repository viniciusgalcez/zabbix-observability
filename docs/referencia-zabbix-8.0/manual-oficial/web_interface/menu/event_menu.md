<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/menu/event_menu | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/menu/event_menu> · Zabbix 8.0 · capturado em 2026-12-18

# Event menu

#### Overview

The event menu contains shortcuts to actions or frontend sections that are
frequently required for an event.

The event menu can be opened by clicking the event name.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/event_context_menu.png)

#### Content

The event context menu has several sections: *View*, *Actions*, *Configuration*, *Problem*, *Maintenance*, *Links*, and *Scripts*.
For the entities that are not configured, links are disabled and displayed in gray.
The sections *Scripts* and *Links* are displayed if their entities are configured.

The *View* section contains links to:

- **Problems** - opens the list of unresolved problems of the underlying trigger;
- **History** - leads to the *Latest data* graph/item history for the underlying item(s).
  If a trigger uses several items, links will be available for each of them.

The *Actions* section is available in *Trigger overview* widgets only.
It contains a link to:

- **Update problem** - opens the [problem update](../../events/acknowledgment.md#updating-problems) screen.

The *Configuration* section contains links to the configuration of:

- **Trigger** that fired the problem;
- **Items** used in the trigger expression.

The *Configuration* section is available only for `Admin` and `Super admin` users.

The *Problem* section contains the options to:

- **Mark as cause** - mark the problem as cause;
- **Mark selected as symptoms** - mark the selected problems as symptoms of this problem.

The *Maintenance* section contains options to start ad-hoc maintenance:

- **Suppress host** - start a maintenance period for the host;
- **Suppress trigger** - start a maintenance period for the trigger;
- **Suppress by event name** - start a maintenance period for the event name;
- **Suppress by tags** - start a maintenance period for events with the corresponding tags.

When you select the respective option, a maintenance period [configuration form](../../events/maintenance.md#configuration) will open.

A one-time maintenance period of one hour (configurable in user [settings](../../config/users_and_usergroups/user.md#configuring-a-user) and [profile](../user_profile.md#user-profile)), starting from now, will be pre-selected. The respective host/trigger/event name/tags will be preselected, too. The maintenance name will be pre-filled, in the format `Ad-hoc: <event name>`.

The *Links* section contains links to:

- access a configured [trigger URL](../../config/triggers/trigger.md#configuration);
- access custom links configured in [Global scripts](../frontend_sections/alerts/scripts.md)
  (with scope 'Manual event action' and type 'URL');
- access a configured external ticket for the problem (see the *Include event menu entry* option when configuring [webhooks](../../config/notifications/media/webhook.md)).

The *Scripts* section contains links to execute a global [script](../frontend_sections/alerts/scripts.md)
(with scope *Manual event action*).
This feature may be handy for running scripts used for managing problem tickets in external systems.

#### Supported locations

The event context menu is accessible by clicking a problem or event name in various frontend sections, for example:

- Dashboards [widgets](../frontend_sections/dashboards/widgets.md), such as *Problems* widget, *Trigger overview* widget, etc.
- *Monitoring* > [*Problems*](../frontend_sections/monitoring/problems.md)
- *Monitoring* > [*Problems*](../frontend_sections/monitoring/problems.md) > Event details
- *Reports* > [*Top 100 triggers*](../frontend_sections/reports/triggers_top.md) (global scripts and access to external ticket are not supported in this location)
