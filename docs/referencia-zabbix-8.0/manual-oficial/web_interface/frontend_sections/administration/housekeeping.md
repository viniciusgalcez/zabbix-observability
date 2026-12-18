<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/administration/housekeeping | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/administration/housekeeping> · Zabbix 8.0 · capturado em 2026-12-18

# Housekeeping

#### Overview

The *Administration* > *Housekeeping* section lets you configure Zabbix internal housekeeping that automatically removes outdated or user-deleted data from the database.
This prevents the database from growing indefinitely, which would consume unnecessary disk space and degrade database performance.

Housekeeping can be enabled and configured for the following types of data:

- [Events and alerts](../../../events.md) from triggers, services, internal data, network discovery, and autoregistration
- [Services](../../../it_services.md)
- User sessions
- [History and trends](../../../config/items/history_and_trends.md) for items

Audit log housekeeping is configured [separately](audit_log.md).

#### Configuration

The following parameters are available:

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/administration/general_housekeeper1.png)

| Parameter | Description |
| --- | --- |
| *Enable internal housekeeping* | Enable or disable internal housekeeping (enabled by default). If enabled, the [housekeeping procedure](../../../concepts/server.md#housekeeping-procedure) automatically removes data from the database that exceeds the *Data storage period*. |
| *Data storage period* | Specify how long to keep data before it is removed by the housekeeper. Mandatory if internal housekeeping is enabled. Range: 1 day (1 hour for history) - 25 years; or "0". [Time suffixes](../../../appendix/suffixes.md) (e.g., 1d, 1w) are supported.  For *Events and alerts*, the data storage period is set separately for triggers, services, internal data, network discovery, and autoregistration. The housekeeper removes only those events that are not associated with problems. For example, a problem/recovery event older than *Data storage period* will not be removed if it's associated with an unresolved problem. When the housekeeper removes outdated entities, it first removes problems, then events.  For *History* and *Trends*, the data storage periods also determine how long data remains visible in *Monitoring > Latest data*, even if internal housekeeping is disabled.  Note that when an item or trigger is deleted, its problems and associated events are also deleted. |
| *Override item history period* | If enabled, the history/trend storage period specified in the [item configuration](../../../config/items/item.md) is overridden by the *Data storage period* setting (except for items with the *Do not store* option enabled).  This option can be used even when internal housekeeping is disabled and an external housekeeper is used. |
| *Override item trend period* |

If using **ClickHouse**, the *ClickHouse data storage period* section becomes available.
It shows the data storage period for each item value type.
To change the period, see [Configuring ClickHouse data storage period](../../../appendix/install/clickhouse_setup.md#configuring-clickhouse-data-storage-period).
Note that the housekeeper does not delete data from ClickHouse.

If using **Elasticsearch**, the *Elasticsearch data storage period* section becomes available.
It shows the item value types saved in Elasticsearch, with the data storage period displayed as *Unknown*.
To control how long data is kept, see [Index Lifecycle Management](https://www.elastic.co/guide/en/elasticsearch/reference/8.19/index-lifecycle-management.html).
Note that the housekeeper does not delete data from Elasticsearch.

If using **TimescaleDB**, the *History, trends and audit log compression* section becomes available.

For [TimescaleDB](../../../appendix/install/timescaledb.md), enable *Override item history period*, *Override item trend period*, and *Enable internal housekeeping* for history and trends to fully benefit from automatic partitioning.
If these options are disabled, data kept in history and trends tables will still be partitioned, but the housekeeper will not drop outdated partitions, and configuration warnings will appear.
When dropping of outdated partitions is enabled, Zabbix server and frontend will no longer track deleted items, and history for those items will be cleared when an outdated partition is deleted.

The housekeeper is executed automatically every hour by default.
You can change the execution frequency by setting the [`HousekeepingFrequency`](../../../concepts/server/server_params.md#housekeepingfrequency) Zabbix server configuration parameter.

The *Reset defaults* button lets you revert any changes made.
