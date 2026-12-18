<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/changes | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/changes> · Zabbix 8.0 · capturado em 2026-12-18

# Appendix 2. Changes from 7.4 to 8.0

## Breaking changes

#### history

[ZBXNEXT-10069](https://support.zabbix.com/browse/ZBXNEXT-10069) Added new parameter `maxValueSize` to the [history.get](reference/history/get.md) method.
If you are requesting data for items with a binary value (`history=5`), set `maxValueSize` to `null`; otherwise, `history.get` will return the item value truncated to 64KiB.

#### host

[ZBXNEXT-9185](https://support.zabbix.com/browse/ZBXNEXT-9185) Added property behavior description for the `monitored_by` property of the [host](reference/host/object.md) object.
[ZBXNEXT-10387](https://support.zabbix.com/browse/ZBXNEXT-10387) `host.massupdate`: Removed method.
Please use `host.update` instead.

#### hostgroup

[ZBXNEXT-10387](https://support.zabbix.com/browse/ZBXNEXT-10387) `hostgroup.massupdate`: Removed method.
Please use `hostgroup.update`, `hostgroup.massadd`, or `hostgroup.massremove` instead.

#### hostinterface

[ZBXNEXT-10814](https://support.zabbix.com/browse/ZBXNEXT-10814) `hostinterface.create`, `hostinterface.update`, `hostinterface.delete`, `hostinterface.massadd`, and `hostinterface.massremove` methods have been removed from the `hostinterface` API.
Please use methods of the [host](reference/host/object.md) object instead.

#### role

[ZBXNEXT-9185](https://support.zabbix.com/browse/ZBXNEXT-9185) Added new `select_server_for_monitoring` value for the `name` property of the role's [action](reference/role/object.md#action) object.

#### template

[ZBXNEXT-10387](https://support.zabbix.com/browse/ZBXNEXT-10387) `template.massupdate`: Removed method.
Please use `template.update`, `template.massadd`, or `template_massremove` instead.

#### templategroup

[ZBXNEXT-10387](https://support.zabbix.com/browse/ZBXNEXT-10387) `templategroup.massupdate`: Removed method.
Please use `templategroup.update`, `templategroup.massadd`, or `templategroup.massremove` instead.

## Other changes and bug fixes

#### action

[ZBXNEXT-9399](https://support.zabbix.com/browse/ZBXNEXT-9399) Added new value `29` (proxy group) to the `conditiontype` [action](reference/action/object.md) filter parameter if event source is discovery/autoregistration.

#### apmlog

[ZBXNEXT-10083](https://support.zabbix.com/browse/ZBXNEXT-10083) Added new [APM log](reference/apmlog.md) API.

#### apmmetric

[ZBXNEXT-10083](https://support.zabbix.com/browse/ZBXNEXT-10083) Added new [APM metric](reference/apmmetric.md) API.

#### apmspan

[ZBXNEXT-10083](https://support.zabbix.com/browse/ZBXNEXT-10083) Added new [APM span](reference/apmspan.md) API.

#### apmtrace

[ZBXNEXT-10083](https://support.zabbix.com/browse/ZBXNEXT-10083) Added new [APM trace](reference/apmtrace.md) API.

#### ceprule

[ZBXNEXT-10353](https://support.zabbix.com/browse/ZBXNEXT-10353) Added new [CEP rule](reference/ceprule.md) API with methods `ceprule.create`, `ceprule.delete`, `ceprule.get`, `ceprule.resettimewindows`, `ceprule.update`.

#### configuration

[ZBXNEXT-5419](https://support.zabbix.com/browse/ZBXNEXT-5419) Added new parameter `returnMissingObjects` to the [configuration.importcompare](reference/configuration/importcompare.md) method.  
[ZBXNEXT-5419](https://support.zabbix.com/browse/ZBXNEXT-5419) Added new parameter `dashboards` to the [rules](reference/configuration/importcompare.md#parameters) object (`configuration.importcompare` method).  
[ZBXNEXT-5419](https://support.zabbix.com/browse/ZBXNEXT-5419) Added new parameter `returnMissingObjects` to the [configuration.import](reference/configuration/import.md) method.  
[ZBXNEXT-5419](https://support.zabbix.com/browse/ZBXNEXT-5419) Added new parameter `dashboards` to the [rules](reference/configuration/import.md#parameters) object (`configuration.import` method).
[ZBXNEXT-10390](https://support.zabbix.com/browse/ZBXNEXT-10390) Added a new `global_regexes` parameter to the `options` object of the [`configuration.export`](reference/configuration/export.md) method.
[ZBXNEXT-10390](https://support.zabbix.com/browse/ZBXNEXT-10390) Added a new `global_regexes` parameter to the `rules` object of the [`configuration.importcompare`](reference/configuration/importcompare.md) and [`configuration.import`](reference/configuration/import.md) methods.

#### connector

[ZBXNEXT-10069](https://support.zabbix.com/browse/ZBXNEXT-10069) Added new `item_value_type` value (64 - JSON) to the [connector](reference/connector/object.md) object.

#### dashboard

[ZBX-27927](https://support.zabbix.com/browse/ZBX-27927) Added new dashboard widget fields `lefty_unsigned` and `righty_unsigned` to the Graph widget for configuring [*Axes*](reference/dashboard/widget_fields/graph.md#axes).
[ZBXNEXT-4769](https://support.zabbix.com/browse/ZBXNEXT-4769) Added new dashboard widget field `show_hostnames` to the [graph](reference/dashboard/widget_fields/graph.md) widget.  
[ZBXNEXT-9546](https://support.zabbix.com/browse/ZBXNEXT-9546) Added new dashboard widget fields `ds.0.item_tags_evaltype`, `ds.0.item_tags.0.tag`, `ds.0.item_tags.0.operator` and `ds.0.item_tags.0.value` to [svggraph](reference/dashboard/widget_fields/graph.md) and [piechart](reference/dashboard/widget_fields/pie_chart.md) widgets.  
[ZBXNEXT-10158](https://support.zabbix.com/browse/ZBXNEXT-10158) Added new dashboard widget fields `columns.0.aggregate_columns`, `columns.0.combined_column_name` and `columns.0.column_aggregate_function` to the [topitems](reference/dashboard/widget_fields/top_items.md) widget.  
[ZBXNEXT-9424](https://support.zabbix.com/browse/ZBXNEXT-9424), [ZBXNEXT-4769](https://support.zabbix.com/browse/ZBXNEXT-4769) Added new dashboard widget type [scatterplot](reference/dashboard/widget_fields/scatter_plot.md).  
[ZBXNEXT-8160](https://support.zabbix.com/browse/ZBXNEXT-8160) Added new dashboard widget fields `clustering_mode` and `clustering_zoom_level` to the [geomap](reference/dashboard/widget_fields/geomap.md) widget.  
[ZBXNEXT-943](https://support.zabbix.com/browse/ZBXNEXT-943) Added new dashboard widget field `ds.0.invert_values` to the [graph](reference/dashboard/widget_fields/graph.md) widget.  
[ZBXNEXT-10657](https://support.zabbix.com/browse/ZBXNEXT-10657) Added default values for the new "dark-blue-theme" theme to the `Color` and `Background color` parameters of the [honeycomb](reference/dashboard/widget_fields/honeycomb.md) widget.

#### discoveryrule

[DEV-5142](https://support.zabbix.com/browse/DEV-5142) Added new `type` value (24 - Telemetry query) to the [LLD rule](reference/discoveryrule/object.md) object.  
[DEV-5142](https://support.zabbix.com/browse/DEV-5142) Added new properties `query`, `time_shift`, `lookback_limit`, and `granularity` to the [LLD rule](reference/discoveryrule/object.md) object.

#### discoveryruleprototype

[DEV-5142](https://support.zabbix.com/browse/DEV-5142) Added new `type` value (24 - Telemetry query) to the [LLD rule prototype](reference/discoveryruleprototype/object.md) object.  
[DEV-5142](https://support.zabbix.com/browse/DEV-5142) Added new properties `query`, `time_shift`, `lookback_limit`, and `granularity` to the [LLD rule prototype](reference/discoveryruleprototype/object.md) object.

#### drule

[ZBXNEXT-9185](https://support.zabbix.com/browse/ZBXNEXT-9185) Updated property behavior for the `timeout` property of the [discovery rule](reference/drule/object.md) object.

#### device

[ZBXNEXT-10357](https://support.zabbix.com/browse/ZBXNEXT-10357) Added new [Device API](reference/device.md) with methods `device.get` and `device.offboard`.

#### event

[ZBXNEXT-1150](https://support.zabbix.com/browse/ZBXNEXT-1150) Added a property `maintenanceid` to the `selectAcknowledges` parameter of the [event.get](reference/event/get.md) method.

#### history

[ZBXNEXT-10069](https://support.zabbix.com/browse/ZBXNEXT-10069) Added new `history` value (6 - JSON) to the [history.get](reference/history/get.md) method.  
[ZBXNEXT-10069](https://support.zabbix.com/browse/ZBXNEXT-10069) Added new `JSON history` object.

#### hostinterface

[ZBXNEXT-10722](https://support.zabbix.com/browse/ZBXNEXT-10722) Added new `retries` property, with support for user macros, to the host interfaceÂ­'s [`details`](reference/hostinterface/object.md#details) object.
Added support for user macros in the `max_repetitions` property.

#### hostprototype

[ZBXNEXT-10722](https://support.zabbix.com/browse/ZBXNEXT-10722) Added new `retries` property, with support for low-level discovery macros, to the host prototypeÂ­'s [`details`](reference/hostprototype/object.md#custom-interface-details) object.
Added support for low-level discovery macros in the `max_repetitions` property.  
[ZBXNEXT-9546](https://support.zabbix.com/browse/ZBXNEXT-9546) Added new parameter `selectInheritedTags` to the [hostprototype.get](reference/hostprototype/get.md) method.

#### httptest

[ZBXNEXT-9546](https://support.zabbix.com/browse/ZBXNEXT-9546) Added new parameters `inheritedTags` and `selectInheritedTags` to the [httptest.get](reference/httptest/get.md) method.

#### item

[ZBXNEXT-10249](https://support.zabbix.com/browse/ZBXNEXT-10249) Added new `type` value (24 - Telemetry query) to the [item](reference/item/object.md) object.  
[ZBXNEXT-10249](https://support.zabbix.com/browse/ZBXNEXT-10249) Added new properties `query`, `time_shift`, `lookback_limit`, and `granularity` to the [item](reference/item/object.md) object.  
[ZBXNEXT-9185](https://support.zabbix.com/browse/ZBXNEXT-9185) Updated property behavior for the `timeout` property of the [item](reference/item/object.md) object.  
[ZBXNEXT-10069](https://support.zabbix.com/browse/ZBXNEXT-10069) Added new `value_type` value (6 - JSON) to the [item](reference/item/object.md) object.  
[ZBXNEXT-9546](https://support.zabbix.com/browse/ZBXNEXT-9546) Added new parameters `inheritedTags` and `selectInheritedTags` to the [item.get](reference/item/get.md) method.

#### itemprototype

[ZBXNEXT-10249](https://support.zabbix.com/browse/ZBXNEXT-10249) Added new `type` value (24 - Telemetry query) to the [item prototype](reference/itemprototype/object.md) object.  
[ZBXNEXT-10249](https://support.zabbix.com/browse/ZBXNEXT-10249) Added new properties `query`, `time_shift`, `lookback_limit`, and `granularity` to the [item prototype](reference/itemprototype/object.md) object.  
[ZBXNEXT-10069](https://support.zabbix.com/browse/ZBXNEXT-10069) Added new `value_type` value (6 - JSON) to the [itemprototype](reference/itemprototype/object.md) object.  
[ZBXNEXT-9546](https://support.zabbix.com/browse/ZBXNEXT-9546) Added new parameter `selectInheritedTags` to the [itemprototype.get](reference/itemprototype/get.md) method.

#### maintenance

[ZBXNEXT-8339](https://support.zabbix.com/browse/ZBXNEXT-8339) Added `triggers` and `event_names` properties to the [maintenance.create](reference/maintenance/create.md) and [maintenance.update](reference/maintenance/update.md) methods.
The `problem_tags` property gained "Does not equal" and "Does not contain" operators.  
[ZBXNEXT-8339](https://support.zabbix.com/browse/ZBXNEXT-8339) Added `triggerids`, `selectTriggers`, and `selectEventNames` parameters to the [maintenance.get](reference/maintenance/get.md) method.

#### mediatype

[ZBXNEXT-10357](https://support.zabbix.com/browse/ZBXNEXT-10357) Added new `type` value (5 - Push) to the [media type](reference/mediatype/object.md) object.

#### problem

[ZBXNEXT-1150](https://support.zabbix.com/browse/ZBXNEXT-1150) Added a property `maintenanceid` to the `selectAcknowledges` parameter of the [problem.get](reference/problem/get.md) method.

#### proxy

[ZBXNEXT-10084](https://support.zabbix.com/browse/ZBXNEXT-10084) Added new parameter `selectApm` to the [proxy.get](reference/proxy/get.md) method.  
[ZBXNEXT-10084](https://support.zabbix.com/browse/ZBXNEXT-10084) Added new parameter `apm` to the [proxy.create](reference/proxy/create.md) and [proxy.update](reference/proxy/update.md) methods.  
[ZBXNEXT-10084](https://support.zabbix.com/browse/ZBXNEXT-10084) Added new [Application performance monitoring (APM)](reference/proxy/object.md#application-performance-monitoring-apm) object.  
[ZBXNEXT-10249](https://support.zabbix.com/browse/ZBXNEXT-10249) Added new property `timeout_telemetry_query` to the [proxy](reference/proxy/object.md) object.

#### regexp

[ZBXNEXT-10390](https://support.zabbix.com/browse/ZBXNEXT-10390) Added a new `description` property to the [regular expression](reference/regexp/object.md) object.

#### role

[ZBXNEXT-10334](https://support.zabbix.com/browse/ZBXNEXT-10334) Changed the behavior of the `api` property in the [role rules](reference/role/object.md#role-rules) object.
If `api.mode` is set to `1` (allow list) and `api` is empty, access to all API methods is now denied.  
[ZBXNEXT-10469](https://support.zabbix.com/browse/ZBXNEXT-10469) Changed the default value of the `api.access` property in the [role rules](reference/role/object.md#role-rules) object.
The default value is now `0` (disabled).  
[ZBXNEXT-9962](https://support.zabbix.com/browse/ZBXNEXT-9962) Added new properties `profile.redirect.enforce` and `profile.redirect.url` to the [role rules](reference/role/object.md#role-rules) object.  
[ZBXNEXT-10357](https://support.zabbix.com/browse/ZBXNEXT-10357) Added new properties `devices.access`, `devices.actions`, and `devices.actions.default_access` to the [role rules](reference/role/object.md#role-rules) object.  
[ZBXNEXT-10357](https://support.zabbix.com/browse/ZBXNEXT-10357) Added new `name` value (administration.linked\_devices - *Users* > *Devices*) to the [UI element](reference/role/object.md#ui-element) object.  
[ZBXNEXT-10357](https://support.zabbix.com/browse/ZBXNEXT-10357) Added new parameter `current` to the [role.get](reference/role/get.md) method.

#### serverinfo

[ZBXNEXT-10357](https://support.zabbix.com/browse/ZBXNEXT-10357) Added new [Server info API](reference/device.md) with method `serverinfo.get`.

#### settings

[ZBXNEXT-10249](https://support.zabbix.com/browse/ZBXNEXT-10249) Added new property `timeout_telemetry_query` to the [settings](reference/settings/object.md) object.  
[ZBXNEXT-10680](https://support.zabbix.com/browse/ZBXNEXT-10680) Added new property `apm_global_db` to the [settings](reference/settings/object.md) object.  
[ZBXNEXT-10357](https://support.zabbix.com/browse/ZBXNEXT-10357) Added new property `device_link_timeout` to the [settings](reference/settings.md) object.  
[ZBXNEXT-10657](https://support.zabbix.com/browse/ZBXNEXT-10657) Added the `dark-blue-theme` value to the `default_theme` property of the [settings](reference/settings/object.md) object.

#### template

[ZBXNEXT-9546](https://support.zabbix.com/browse/ZBXNEXT-9546) Added new parameters `inheritedTags` and `selectInheritedTags` to the [template.get](reference/template/get.md) method.

#### templatedashboard

[ZBXNEXT-9424](https://support.zabbix.com/browse/ZBXNEXT-9424) Added new template dashboard widget type [scatterplot](reference/templatedashboard/object.md#template-dashboard-widget).

#### trigger

[ZBXNEXT-9546](https://support.zabbix.com/browse/ZBXNEXT-9546) Added new parameters `inheritedTags` and `selectInheritedTags` to the [trigger.get](reference/trigger/get.md) method.  
[ZBXNEXT-8339](https://support.zabbix.com/browse/ZBXNEXT-8339) Added new property `maintenanceids` to the [trigger.get](reference/trigger/get.md) method.  
[ZBXNEXT-5467](https://support.zabbix.com/browse/ZBXNEXT-5467) Added property `automatic` to [trigger tag](reference/trigger/object.md#trigger-tag) object.

#### triggerprototype

[ZBXNEXT-9546](https://support.zabbix.com/browse/ZBXNEXT-9546) Added new parameter `selectInheritedTags` to the [triggerprototype.get](reference/triggerprototype/get.md) method.

#### user

[ZBXNEXT-10657](https://support.zabbix.com/browse/ZBXNEXT-10657) Added the `dark-blue-theme` value to the `theme` property of the [user](reference/user/object.md) object.  
[ZBXNEXT-8339](https://support.zabbix.com/browse/ZBXNEXT-8339) Added new property `default_maintenance_period` to the [user.create](reference/user/create.md), [user.get](reference/user/get.md), and [user.update](reference/user/update.md) methods.

#### userdirectory

[ZBXNEXT-9834](https://support.zabbix.com/browse/ZBXNEXT-9834) Added properties `idp_certificate`, `sp_private_key`, `sp_certificate`, `idp_certificate_hash`, `sp_private_key_hash`, and `sp_certificate_hash` to [user directory](reference/userdirectory/object.md#user-directory) object.  
[DEV-5022](https://support.zabbix.com/browse/DEV-5022) Changed the default value of the `sign_assertions`, `sign_authn_requests`, `sign_messages`, `sign_logout_requests`, `sign_logout_responses` properties in the [user directory](reference/userdirectory/object.md#user-directory) object.
The default value is now `1` (enabled).

#### usergroup

[ZBXNEXT-10862](https://support.zabbix.com/browse/ZBXNEXT-10862) Added new [APM-based permission](reference/usergroup/object.md#apmbased-permission) object.  
[ZBXNEXT-10862](https://support.zabbix.com/browse/ZBXNEXT-10862) Added new parameter `selectApmFilters` to the [usergroup.get](reference/usergroup/get.md) method.  
[ZBXNEXT-10862](https://support.zabbix.com/browse/ZBXNEXT-10862) Added new parameter `apm_filters` to the [usergroup.create](reference/usergroup/create.md) and [usergroup.update](reference/usergroup/create.md) methods.  
[ZBXNEXT-9185](https://support.zabbix.com/browse/ZBXNEXT-9185) Added new parameters `proxies` and `proxy_groups` to the [`usergroup.create`](reference/usergroup/create.md) and [`usergroup.update`](reference/usergroup/update.md) methods.  
[ZBXNEXT-9185](https://support.zabbix.com/browse/ZBXNEXT-9185) Added new parameters `proxyids`, `proxy_groupids`, `selectProxies`, and `selectProxyGroups` to the [`usergroup.get`](reference/usergroup/get.md) method.  
[ZBXNEXT-9185](https://support.zabbix.com/browse/ZBXNEXT-9185) Added new properties `proxy_mode` and `proxy_group_mode` to the [user group](reference/usergroup/object.md) object.
