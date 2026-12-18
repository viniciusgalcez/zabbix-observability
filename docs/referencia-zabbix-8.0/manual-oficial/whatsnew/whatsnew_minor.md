<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/whatsnew/whatsnew_minor | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/whatsnew/whatsnew_minor> · Zabbix 8.0 · capturado em 2026-12-18

# What's new and upgrade notes: 8.0.x

This page introduces all new features included in minor releases of the major Zabbix version. Template changes and upgrade notes are also included.

See also [What's new](../whatsnew.md) of the major version.

## Zabbix 8.0.2

### Zabbix 8.0.2: Upgrade notes

Changes that may break existing installations are indicated as *Breaking change* in the title.

#### Deprecated global regular expressions in icon mapping

Using a [global regular expression](../config/regular_expressions.md#global-regular-expressions) in icon mapping is deprecated.

## Zabbix 8.0.1

#### Supported database versions

The maximum supported [database version](../installation/requirements.md#thirdparty-external-surrounding-software) has been raised for:

- MariaDBâto **13.0.X**.
- PostgreSQLâto **19.X**.
- TimescaleDBâto **2.32.X**.

#### PostgreSQL replication discovery

The [pgsql.replication.process.discovery](../config/items/itemtypes/zabbix_agent/zabbix_agent2.md#pgsql.replication.process.discovery) item of Zabbix agent 2 now also returns the `{#REPLICATION_ID}` macro, built from the standby's application name and client address.
Previously, standby servers that shared an application name could not be discovered separately.
The metrics returned by `pgsql.replication.process` are now available under both identifiers.

Both items now fail with an explicit error if the PostgreSQL user lacks the privileges to read replication sender details; see the upgrade notes below.

#### Rebuilding the permissions cache

A new [runtime control](../concepts/server.md#runtime-control) option `permissions_rebuild` allows you to rebuild the cache of user group and host group permissions.

#### Configurable number of internal pollers

The number of [internal pollers](../concepts/server.md#server-process-types-and-threads) now can be configured with the new `StartInternalPollers` [server](../concepts/server/server_params.md#startinternalpollers) or [proxy](../concepts/proxy/proxy_params.md#startinternalpollers) configuration parameter.

#### Handling of missing parent spans

Missing parent spans are now shown in the [span tree](../web_interface/frontend_sections/apm/traces.md#trace-panel) and timeline as *Missing span* with their span ID, and their child spans are displayed under them.
If a parent span is missing for any span in the trace, a warning is displayed at the top of the trace panel.

#### Maintenance icon in widgets

The [*Geomap*](../web_interface/frontend_sections/dashboards/widgets/geomap.md), [*Item card*](../web_interface/frontend_sections/dashboards/widgets/item_card.md), [*Top items*](../web_interface/frontend_sections/dashboards/widgets/top_items.md), and [*Top triggers*](../web_interface/frontend_sections/dashboards/widgets/top_triggers.md) widgets now display a maintenance icon for hosts in maintenance, with maintenance details shown on hover.

### Zabbix 8.0.1: Templates

When upgrading Zabbix, existing templates are not updated automatically to avoid overwriting custom modifications.
To upgrade templates or add new ones, see [Template upgrade](../config/templates_out_of_the_box.md#template-upgrade).

#### New templates

- `Applications and services:` [OpenShift Cluster by HTTP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/openshift_cluster_http/README.md?at=refs%2Fheads%2Frelease%2F8.0) and [OpenShift Node by HTTP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/openshift_cluster_http/README.md?at=refs%2Fheads%2Frelease%2F8.0) templates for monitoring an OpenShift cluster through its built-in Thanos Querier API, with nodes automatically discovered and monitored as separate hosts using the *OpenShift Node by HTTP* template.
- `Cloud:` The [GCP by HTTP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/cloud/gcp?at=refs%2Fheads%2Frelease%2F8.0) template set has been supplemented with the *GCP Security by HTTP* template.

#### Updated templates

- `Applications and services:` [HashiCorp Consul Node by HTTP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/consul_http/consul/README.md?at=refs%2Fheads%2Frelease%2F8.0) and [HashiCorp Consul Cluster by HTTP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/consul_http/consul_cluster/README.md?at=refs%2Fheads%2Frelease%2F8.0) templates have been updated with new and improved dashboards and metrics, while deprecated metrics have been removed.

### Zabbix 8.0.1: Upgrade notes

Changes that may break existing installations are indicated as *Breaking change* in the title.

#### Breaking change: Privileges for PostgreSQL replication items

The `pgsql.replication.process` and `pgsql.replication.process.discovery` items of the PostgreSQL plugin for Zabbix agent 2 now fail with the error "insufficient privileges to read pg\_stat\_replication sender details, grant pg\_monitor or pg\_read\_all\_stats" if the PostgreSQL user lacks the `pg_monitor` or `pg_read_all_stats` role.
Previously, these items did not fail in this case, and replication lag values were reported as 0.

No action is required if the user was created as described in the [setup instructions](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/postgresql_agent2?at=release/8.0) of the PostgreSQL by Zabbix agent 2 template, which include granting the `pg_monitor` role.

#### Breaking change: APM menu moved

The *APM* menu has been moved from *Administration* > *Data source* > *APM* to *Administration* > *General* > *APM*.

The *Data source* option has been removed from the *Access to UI elements* section of the [user role configuration](../web_interface/frontend_sections/users/user_roles.md#configuration).
Access to the APM settings is now controlled by the *General* option of the *Administration* section.

#### SNMP retries counted per request

SNMP `walk[]` items now count retries separately for each SNMP request, up to the number set in the *Retries* field.
As a result, the total check duration may be longer when timeouts occur on several requests of the same item.

#### Internal poller count

The default number of internal pollers (now [configurable](#configurable-number-of-internal-pollers)) has been increased from 1 to 3.

#### PostgreSQL plugin supported versions

The [PostgreSQL plugin](https://git.zabbix.com/projects/AP/repos/postgresql/browse/README.md?at=refs%2Fheads%2Frelease%2F8.0) now supports PostgreSQL versions 14â19.
Support for PostgreSQL versions 10â13 has been dropped; these versions may still work, but are no longer tested or supported.
If you monitor PostgreSQL versions 10â13 and rely on specific plugin keys or usage patterns, you can continue using an earlier version of the PostgreSQL plugin.
Zabbix agent 2 can be upgraded independently of the plugin.

#### Mobile app support for custom severity names

Zabbix mobile app can now display custom [trigger severity](../config/triggers/best_practices/severity.md) names, which it retrieves using the `settings.get` API method.
This method has been added to the [minimal set of methods](../concepts/bridge_adapter/bridge_adapter_params.md#allowedapimethods) for the mobile app.
To enable this feature, update Zabbix mobile app to version 1.0.3 or later, add `AllowedAPIMethods=settings.get` to the Zabbix bridge adapter configuration file (unless the method is already allowed by a wildcard pattern, such as `*.get`), and restart Zabbix bridge adapter.
