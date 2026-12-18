<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/items/check_now | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/items/check_now> · Zabbix 8.0 · capturado em 2026-12-18

# Execute now

#### Overview

The *Execute now* option allows executing passive checks immediately.

Item value collection in Zabbix follows configured update intervals.
Some items (e.g., low-level discovery rules) have long intervals, and you may need to fetch a new value immediatelyâfor example, to detect changes in discoverable resources.

The *Execute now* option is supported for the following item types:

- Zabbix agent (passive)
- Simple check
- SNMP agent (v1/v2/v3)
- Zabbix internal
- External check
- Database monitor
- HTTP agent
- IPMI agent
- SSH agent
- TELNET agent
- JMX agent
- Calculated
- Dependent item
- Script
- Browser
- Telemetry query

If the item is of type "Dependent item", then its master item must also be one of the above types.

#### Configuration

You can execute passive checks from:

- *Monitoring* > [*Latest data*](../../web_interface/frontend_sections/monitoring/latest_data.md)
- *Data collection* > *Hosts* > [*Items*](../../web_interface/frontend_sections/data_collection/hosts/items.md) or [*Discovery*](../../web_interface/frontend_sections/data_collection/hosts/discovery.md)
- The [item menu](../../web_interface/menu/item_menu.md)
- When editing items or low-level discovery rules (in their configuration forms)

The check must exist in the configuration cache in order to get executed; see also [CacheUpdateFrequency](../../concepts/server/server_params.md#cacheupdatefrequency).
The cache is **not updated** before check execution, so recent changes to item or low-level discovery rule configuration will not be picked up.
To test items or LLD rules that are being created or newly created, you can use the [Test](item.md#item-testing) option instead.

For example, to execute a passive check in *Monitoring* > [*Latest data*](../../web_interface/frontend_sections/monitoring/latest_data.md):

1. Select items; you can execute the check for multiple items at once.
2. Click *Execute now*.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/items/execute_now_latest_data.png)

In *Latest data*, users may *Execute now* items on hosts for which they have *read-write* [permission](../users_and_usergroups/usergroup.md#configuration), or *read* permission and *Invoke "Execute now" on read-only hosts* [action](../../web_interface/frontend_sections/users/user_roles.md#default-permissions) enabled for their role.
