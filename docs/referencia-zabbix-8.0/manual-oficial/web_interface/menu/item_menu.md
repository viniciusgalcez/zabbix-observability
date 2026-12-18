<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/menu/item_menu | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/menu/item_menu> · Zabbix 8.0 · capturado em 2026-12-18

# Item menu

#### Overview

The item menu contains shortcuts to actions or frontend sections that are frequently required for an item.

The item menu can be opened by clicking the item name or the three-dot icon, depending on the frontend section, for example:

|  |  |
| --- | --- |
| *Monitoring* > [*Latest data*](../frontend_sections/monitoring/latest_data.md) | *Data Collection* > *Templates* > [*Items*](../frontend_sections/data_collection/templates/items.md) |

#### Content

The item menu has three sections: *View*, *Configuration*, and *Actions*.

The *View* section contains the following options:

- **Latest data** - opens the [*Latest data*](../frontend_sections/monitoring/latest_data.md) section filtered by the current host and item;
- **Graph** - opens a [simple graph](../../config/visualization/graphs/simple.md) of the current item;
- **Values** - opens the list of all [values](../../config/visualization/graphs/simple.md#switching-to-raw-values) received for the current item within the past 60 minutes;
- **500 latest values** - opens the list of [500 latest values](../../config/visualization/graphs/simple.md#switching-to-raw-values) for the current item.

The *Configuration* section (available only for *Admin* and *Super admin* type users) contains the following options:

- **Item** - opens the [item configuration form](../../config/items/item.md#configuration) of the current item;
- **Template** - opens the [template configuration form](../../config/templates/template.md#creating-a-template) of the template that the item belongs to (available only when the item menu is accessed from *Data collection* > *Templates* > [*Items*](../frontend_sections/data_collection/templates/items.md));
- **Host** - opens the [host configuration form](../../config/hosts/host.md#configuration) of the host that the item belongs to;
- **Triggers** - on mouseover, opens a list of item's triggers, if any; clicking a trigger opens its [trigger configuration form](../../config/triggers/trigger.md#configuration);
- **Create trigger** - opens the [trigger configuration form](../../config/triggers/trigger.md#configuration) to create a trigger for this item;
- **Create dependent item** - opens the [item configuration form](../../config/items/item.md#configuration) to create a dependent item, with the current item as the master item;
- **Create dependent discovery rule** - opens the [discovery rule configuration form](../../discovery/network_discovery/rule.md) to create a dependent discovery rule, with the current item as the master item.

The *Actions* section contains the following option:

- **Execute now** - [executes a check](../../config/items/check_now.md) for a new item value immediately.

#### Supported locations

The item menu is accessible by clicking an item name in various frontend sections, for example:

- *Monitoring* > [*Latest data*](../frontend_sections/monitoring/latest_data.md)
- *Data collection* > *Hosts* > [*Items*](../frontend_sections/data_collection/hosts/items.md)
- *Data collection* > *Hosts* > *Discovery rules* > [*Item prototypes*](../frontend_sections/data_collection/hosts/discovery/item_prototypes.md)

The item menu is accessible by clicking an item value in the [*Top items*](../frontend_sections/dashboards/widgets/top_items.md) dashboard widget.
