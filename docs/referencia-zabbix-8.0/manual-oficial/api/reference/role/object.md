<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/role/object | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/role/object> · Zabbix 8.0 · capturado em 2026-12-18

# Role object

The following objects are directly related to the `role` API.

### Role

The role object has the following properties:

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| roleid | ID | ID of the role.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* - *required* for update operations |
| name | string | Name of the role.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations |
| type | integer | User type.  Possible values: 1 - *(default)* User; 2 - Admin; 3 - Super admin.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations |
| readonly | integer | Whether the role is readonly.  Possible values: 0 - *(default)* No; 1 - Yes.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |

### Role rules

The role rules object has the following properties:

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| ui | array | Array of the [UI element](object.md#ui-element) objects. |
| ui.default\_access | integer | Whether access to new UI elements is enabled.  Possible values: 0 - Disabled; 1 - *(default)* Enabled. |
| profile.redirect.enforce | integer | Whether role-level redirect URL after authentication is enforced and cannot be overridden by the user.  Possible values: 0 - *(default)* Disabled; 1 - Enabled. |
| profile.redirect.url | string | URL used for user redirection after authentication. |
| services.read.mode | integer | Read-only access to services.  Possible values: 0 - Read-only access to the services, specified by the `services.read.list` or matched by the `services.read.tag` properties; 1 - *(default)* Read-only access to all services. |
| services.read.list | array | Array of [Service](object.md#service) objects.  The specified services, including child services, will be granted a read-only access to the user role. Read-only access will not override read-write access to the services.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `services.read.mode` is set to "0". |
| services.read.tag | object | Array of [Service tag](object.md#service-tag) objects.  The tag matched services, including child services, will be granted a read-only access to the user role. Read-only access will not override read-write access to the services.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `services.read.mode` is set to "0". |
| services.write.mode | integer | Read-write access to services.  Possible values: 0 - *(default)* Read-write access to the services, specified by the `services.write.list` or matched by the `services.write.tag` properties; 1 - Read-write access to all services. |
| services.write.list | array | Array of [Service](object.md#service) objects.  The specified services, including child services, will be granted a read-write access to the user role. Read-write access will override read-only access to the services.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `services.write.mode` is set to "0". |
| services.write.tag | object | Array of [Service tag](object.md#service-tag) objects.  The tag matched services, including child services, will be granted a read-write access to the user role. Read-write access will override read-only access to the services.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `services.write.mode` is set to "0". |
| modules | array | Array of the [module](object.md#module) objects. |
| modules.default\_access | integer | Whether access to new modules is enabled.  Possible values: 0 - Disabled; 1 - *(default)* Enabled. |
| api.access | integer | Whether access to API is enabled.  Possible values: 0 - *(default)* Disabled; 1 - Enabled. |
| api.mode | integer | Mode for treating API methods listed in the `api` property.  Possible values: 0 - *(default)* Deny list; 1 - Allow list.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `api.access` is set to "1". |
| api | array | Array of API methods.  Wildcards are supported, for example: `*` (any method), `dashboard.*`, `*.export`.  If no methods are specified, access to all API methods is denied if `api.mode` is set to "1" (Allow list), and allowed if `api.mode` is set to "0" (Deny list).  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `api.access` is set to "1". |
| actions | array | Array of the [action](object.md#action) objects. |
| actions.default\_access | integer | Whether access to new actions is enabled.  Possible values: 0 - Disabled; 1 - *(default)* Enabled. |
| devices.access | integer | Whether access to user's own mobile devices for use with [Zabbix mobile app](https://www.zabbix.com/documentation/current/en/app) is enabled.  Possible values: 0 - (*default for User and Admin*) Disabled; 1 - (*default for Super admin*) Enabled.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if [`EnableMobileDevices`](../../../concepts/server/server_params.md#enablemobiledevices) is enabled |
| devices.actions | array | Array of [Device action](#device-action) objects.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `devices.access` is set to "1" |
| devices.actions.default\_access | integer | Whether access to new device actions is enabled.  Possible values: 0 - (*default for User and Admin*) Disabled; 1 - (*default for Super admin*) Enabled.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if [`EnableMobileDevices`](../../../concepts/server/server_params.md#enablemobiledevices) is enabled |

#### UI element

The UI element object has the following properties:

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| name | string | Name of the UI element.  Possible values if `type` of the [Role](#role) object is set to "User", "Admin", or "Super admin": `monitoring.dashboard` - *Dashboards*; `monitoring.problems` - *Monitoring* > *Problems*; `monitoring.hosts` - *Monitoring* > *Hosts*; `monitoring.latest_data` - *Monitoring* > *Latest data*; `monitoring.maps` - *Monitoring* > *Maps*; `apm.traces` - *APM* > *Traces*; `apm.metrics` - *APM* > *Metrics*; `apm.logs` - *APM* > *Logs*; `services.services` - *Services* > *Services*; `services.sla_report` - *Services* > *SLA report*; `inventory.overview` - *Inventory* > *Overview*; `inventory.hosts` - *Inventory* > *Hosts*; `reports.availability_report` - *Reports* > *Availability report*; `reports.top_triggers` - *Reports* > *Triggers top 100*.  Possible values if `type` of the [Role](#role) object is set to "Admin" or "Super admin": `monitoring.discovery` - *Monitoring* > *Discovery*; `services.sla` - *Services* > *SLA*; `reports.scheduled_reports` - *Reports* > *Scheduled reports*; `reports.notifications` - *Reports* > *Notifications*; `configuration.template_groups` - *Data collection* > *Template groups*; `configuration.host_groups` - *Data collection* > *Host groups*; `configuration.templates` - *Data collection* > *Templates*; `configuration.hosts` - *Data collection* > *Hosts*; `configuration.maintenance` - *Data collection* > *Maintenance*; `configuration.discovery` - *Data collection* > *Discovery*; `configuration.trigger_actions` - *Alerts* > *Actions* > *Trigger actions*; `configuration.service_actions` - *Alerts* > *Actions* > *Service actions*; `configuration.discovery_actions` - *Alerts* > *Actions* > *Discovery actions*; `configuration.autoregistration_actions` - *Alerts* > *Actions* > *Autoregistration actions*; `configuration.internal_actions` - *Alerts* > *Actions* > *Internal actions*.  Possible values if `type` of the [Role](#role) object is set to "Super admin": `reports.system_info` - *Reports* > *System information*; `reports.audit` - *Reports* > *Audit log*; `reports.action_log` - *Reports* > *Action log*; `configuration.ceprules` - *Data collection* > *Event processing*; `administration.media_types` - *Alerts* > *Media types*; `administration.scripts` - *Alerts* > *Scripts*; `administration.user_groups` - *Users* > *User groups*; `administration.user_roles` - *Users* > *User roles*; `administration.users` - *Users* > *Users*; `administration.api_tokens` - *Users* > *API tokens*; `administration.authentication` - *Users* > *Authentication*; `administration.linked_devices` - *Users* > *Devices*; `administration.general` - *Administration* > *General*; `administration.audit_log` - *Administration* > *Audit log*; `administration.housekeeping` - *Administration* > *Housekeeping*; `administration.proxy_groups` - *Administration* > *Proxy groups*; `administration.proxies` - *Administration* > *Proxies*; `administration.macros` - *Administration* > *Macros*; `administration.queue` - *Administration* > *Queue*.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| status | integer | Whether access to the UI element is enabled.  Possible values: 0 - Disabled; 1 - *(default)* Enabled. |

#### Service

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| serviceid | ID | ID of the Service.  [Property behavior](../../reference_commentary.md#property-behavior): - *required*. |

#### Service tag

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| tag | string | Tag name.  If empty string is specified, the service tag will not be used for service matching.  [Property behavior](../../reference_commentary.md#property-behavior): - *required*. |
| value | string | Tag value.  If no value or empty string is specified, only the tag name will be used for service matching. |

#### Module

The module object has the following properties:

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| moduleid | ID | ID of the module.  [Property behavior](../../reference_commentary.md#property-behavior): - *required*. |
| status | integer | Whether access to the module is enabled.  Possible values: 0 - Disabled; 1 - *(default)* Enabled. |

#### Action

The action object has the following properties:

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| name | string | Name of the action.  Possible values if `type` of the [Role](#role) object is set to "User", "Admin", or "Super admin: `edit_dashboards` - Create and edit dashboards; `edit_maps` - Create and edit maps; `add_problem_comments` - Add problem comments; `change_severity` - Change problem severity; `acknowledge_problems` - Acknowledge problems; `suppress_problems` - Suppress problems; `close_problems` - Close problems; `execute_scripts` - Execute scripts; `manage_api_tokens` - Manage API tokens; `change_problem_ranking` - Change the problem ranking from cause to symptom, and vice versa; `edit_own_media` - Allow users to create and edit their own media.  Possible values if `type` of the [Role](#role) object is set to "Admin" or "Super admin": `edit_maintenance` - Create and edit maintenances; `manage_scheduled_reports` - Manage scheduled reports, `manage_sla` - Manage SLA, `select_server_for_monitoring` - Allow users to create hosts monitored by the server and network discovery rules executed by the server.  Possible values if `type` of the [Role](#role) object is set to "User" or "Admin": `invoke_execute_now` - allows users with only read permissions on a host to execute item checks.  Possible values if `type` of the [Role](#role) object is set to "Super admin": `edit_user_media` - Allow users to create and edit media for other users.  [Property behavior](../../reference_commentary.md#property-behavior): - *required*. |
| status | integer | Whether access to perform the action is enabled.  Possible values: 0 - Disabled; 1 - *(default)* Enabled. |

#### Device action

The device action object has the following properties:

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| name | string | Name of the device action.  Possible values if `type` of the [Role](#role) object is set to "User", "Admin", or "Super admin: `manage_own` - Allow users to add or remove their own mobile devices.  Possible values if `type` of the [Role](#role) object is set to "Super admin": `manage_user` - Allow users to add or remove mobile devices for all users.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| status | integer | Whether access to perform the action is enabled.  Possible values: 0 - Disabled; 1 - (*default*) Enabled. |
