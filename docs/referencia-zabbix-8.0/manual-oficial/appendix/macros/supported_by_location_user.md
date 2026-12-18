<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/appendix/macros/supported_by_location_user | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/appendix/macros/supported_by_location_user> · Zabbix 8.0 · capturado em 2026-12-18

# User macros supported by location

#### Overview

This section contains a list of locations, where [user-definable](../../config/macros/user_macros.md) macros are supported.

Only global-level user macros are supported for *Actions*, *Network discovery*, *Proxies* and all locations listed under *Other locations* section of this page.
In the mentioned locations, host-level and template-level macros will not be resolved.

To customize macro values (for example, shorten or extract specific substrings), you can use [macro functions](../../config/macros/macro_functions.md).

#### Actions

In [actions](../../config/notifications/action.md), user macros can be
used in the following fields:

| Location | | Multiple macros/mix with text[1](supported_by_location_user.md#footnotes) |
| --- | --- | --- |
| Trigger-based notifications and commands | | yes |
| Trigger-based internal notifications | | yes |
| Problem update notifications | | yes |
| Service-based notifications and commands | | yes |
| Service update notifications | | yes |
| Time period condition | | no |
| *Operations* | | |
|  | Default operation step duration | no |
| Step duration | no |

#### Hosts/host prototypes

In a [host](../../config/hosts/host.md) and [host prototype](../../vm_monitoring/example.md#create-a-host-prototype) configuration, user macros can be used in the following fields:

| Location | | Multiple macros/mix with text[1](supported_by_location_user.md#footnotes) |
| --- | --- | --- |
| Interface IP/DNS | | DNS only |
| Interface port | | no |
| *SNMP* | | |
|  | SNMP community | yes |
| Max repetition count | no |
| Retries | no |
| Context name | yes |
| Security name | yes |
| Authentication passphrase | yes |
| Privacy passphrase | yes |
| *IPMI* | | |
|  | Username | yes |
| Password | yes |
| *Tags*[2](supported_by_location_user.md#footnotes) | | |
|  | Tag names | yes |
| Tag values | yes |

#### Items / item prototypes

In an [item](../../config/items/item.md) or an [item
prototype](../../discovery/low_level_discovery/item_prototypes.md)
configuration, user macros can be used in the following fields:

| Location | | Multiple macros/mix with text[1](supported_by_location_user.md#footnotes) |
| --- | --- | --- |
| Item name | | yes |
| Item key parameters | | yes[4](supported_by_location_user.md#footnotes) |
| Update interval | | no |
| Custom intervals | | no |
| Timeout (available for [supported](../../web_interface/frontend_sections/administration/general.md#timeouts) item types) | | no |
| Store up to (for history and trends) | | no |
| Description | | yes |
| *Calculated/aggregate item* | | |
|  | Formula (expression constants and function parameters; item key parameters; (*aggregate item only*) filter conditions (host group name and tag name)) | yes |
| *Database monitor* | | |
|  | Username | yes |
| Password | yes |
| SQL query | yes |
| *HTTP agent* | | |
|  | URL[3](supported_by_location_user.md#footnotes) | yes |
| Query fields | yes |
| Request body | yes |
| Headers (names and values) | yes |
| Required status codes | yes |
| HTTP proxy | yes |
| HTTP authentication username | yes |
| HTTP authentication password | yes |
| SSl certificate file | yes |
| SSl key file | yes |
| SSl key password | yes |
| Allowed hosts | yes |
| *JMX agent* | | |
|  | JMX endpoint | yes |
| *Script item* | | |
|  | Parameter names and values | yes |
| *Browser item* | | |
|  | Parameter names and values | yes |
| *Telemetry query item* | | |
|  | Conditions: Attribute key | yes |
| Conditions: Attribute value | yes[5](supported_by_location_user.md#footnotes) |
| Time shift | no |
| Lookback limit | no |
| Granularity | no |
| *SNMP agent* | | |
|  | SNMP OID | yes |
| *SSH agent* | | |
|  | Username | yes |
| Public key file | yes |
| Private key file | yes |
| Password | yes |
| Script | yes |
| *TELNET agent* | | |
|  | Username | yes |
| Password | yes |
| Script | yes |
| *Zabbix trapper* | | |
|  | Allowed hosts | yes |
| *Tags*[2](supported_by_location_user.md#footnotes) | | |
|  | Tag names | yes |
| Tag values | yes |
| *Preprocessing steps* | | |
|  | Parameters (including custom scripts) | yes |
|  | Custom error-handling parameters (*Set value to* and *Set error to* fields) | yes |

#### Low-level discovery

In a [low-level discovery
rule](../../discovery/low_level_discovery.md#configuring-lowlevel-discovery),
user macros can be used in the following fields:

| Location | | Multiple macros/mix with text[1](supported_by_location_user.md#footnotes) |
| --- | --- | --- |
| Key parameters | | yes |
| Update interval | | no |
| Custom interval | | no |
| Timeout (available for [supported](../../web_interface/frontend_sections/administration/general.md#timeouts) item types) | | no |
| Delete lost resources | | no |
| Disable lost resources | | no |
| Description | | yes |
| *SNMP agent* | | |
|  | SNMP OID | yes |
| *SSH agent* | | |
|  | Username | yes |
| Public key file | yes |
| Private key file | yes |
| Password | yes |
| Script | yes |
| *TELNET agent* | | |
|  | Username | yes |
| Password | yes |
| Script | yes |
| *Zabbix trapper* | | |
|  | Allowed hosts | yes |
| *Database monitor* | | |
|  | Username | yes |
| Password | yes |
| SQL query | yes |
| *JMX agent* | | |
|  | JMX endpoint | yes |
| *HTTP agent* | | |
|  | URL[3](supported_by_location_user.md#footnotes) | yes |
| Query fields | yes |
| Request body | yes |
| Headers (names and values) | yes |
| Required status codes | yes |
| HTTP authentication username | yes |
| HTTP authentication password | yes |
| *Telemetry query* | | |
|  | Conditions: Attribute key | yes |
| Conditions: Attribute value | yes[5](supported_by_location_user.md#footnotes) |
| Time shift | no |
| Lookback limit | no |
| Granularity | no |
| *Filters* | | |
|  | Regular expression | yes |
| *Overrides* | | |
|  | Filters: regular expression | yes |
| Operations: update interval (for item prototypes) | no |
| Operations: history storage period (for item prototypes) | no |
| Operations: trend storage period (for item prototypes) | no |

#### Network discovery

In a [network discovery rule](../../discovery/network_discovery/rule.md),
user macros can be used in the following fields:

| Location | | Multiple macros/mix with text[1](supported_by_location_user.md#footnotes) |
| --- | --- | --- |
| Update interval | | no |
| *SNMP v1, v2* | | |
|  | SNMP community | yes |
| SNMP OID | yes |
| *SNMP v3* | | |
|  | Context name | yes |
| Security name | yes |
| Authentication passphrase | yes |
| Privacy passphrase | yes |
| SNMP OID | yes |

#### Proxies

In a [proxy](../../concepts/proxy/distributed_monitoring.md#configuration)
configuration, user macros can be used in the following fields:

| Location | | Multiple macros/mix with text[1](supported_by_location_user.md#footnotes) |
| --- | --- | --- |
| *Address for active agents > Port* (if the proxy belongs to a group) | | no |
| Interface address and port (for passive proxy) | | no |
| Timeouts for item types | | no |

#### Proxy groups

In a [proxy group](../../concepts/proxy/ha.md#configuring-a-proxy-group)
configuration, user macros can be used in the following fields:

| Location | | Multiple macros/mix with text[1](supported_by_location_user.md#footnotes) |
| --- | --- | --- |
| Failover period | | no |
| Minimum number of proxies | | no |

#### Templates

In a [template](../../config/templates/template.md) configuration, user
macros can be used in the following fields:

| Location | | Multiple macros/mix with text[1](supported_by_location_user.md#footnotes) |
| --- | --- | --- |
| *Tags*[2](supported_by_location_user.md#footnotes) | | |
|  | Tag names | yes |
| Tag values | yes |

#### Triggers

In a [trigger](../../config/triggers/trigger.md) configuration, user macros can be used in the following fields:

| Location | | Multiple macros/mix with text[1](supported_by_location_user.md#footnotes) |
| --- | --- | --- |
| Name | | yes |
| Operational data | | yes |
| Expression (only in constants and function parameters; secret macros are not supported) | | yes |
| Tag for matching | | yes |
| Menu entry name | | yes |
| Menu entry URL[3](supported_by_location_user.md#footnotes) | | yes |
| Description | | yes |
| *Tags*[2](supported_by_location_user.md#footnotes) | | |
|  | Tag names | yes |
| Tag values | yes |

#### Web scenario

In a [web scenario](../../web_monitoring.md) configuration, user macros
can be used in the following fields:

| Location | | Multiple macros/mix with text[1](supported_by_location_user.md#footnotes) |
| --- | --- | --- |
| Name | | yes |
| Update interval | | no |
| Agent | | yes |
| HTTP proxy | | yes |
| Variables (values only) | | yes |
| Headers (names and values) | | yes |
| *Steps* | | |
|  | Name | yes |
| URL[3](supported_by_location_user.md#footnotes) | yes |
| Variables (values only) | yes |
| Headers (names and values) | yes |
| Timeout | no |
| Required string | yes |
| Required status codes | no |
| *Authentication* | | |
|  | User | yes |
| Password | yes |
| SSL certificate | yes |
| SSL key file | yes |
| SSL key password | yes |
| *Tags*[2](supported_by_location_user.md#footnotes) | | |
|  | Tag names | yes |
| Tag values | yes |

#### Other locations

In addition to the locations listed here, user macros can be used in the
following fields:

| Location | | Multiple macros/mix with text[1](supported_by_location_user.md#footnotes) |
| --- | --- | --- |
| Global scripts (URL, script, SSH, Telnet, IPMI), including confirmation text | | yes |
| Webhooks | | |
|  | JavaScript script | no |
| JavaScript script parameter name | no |
| JavaScript script parameter value | yes |
| *Dashboards* | | |
|  | Column of data type *Text* in *Top hosts* dashboard widget | yes |
| *Description* parameter in *Item value* and *Gauge* dashboard widget | yes |
| Primary/Secondary label *Text* parameter in *Honeycomb* dashboard widget | yes |
| *URL*[3](supported_by_location_user.md#footnotes) parameter in *URL* dashboard widget | yes |
| *Monitoring* > *Problems*, *Hosts*, *Latest data* | | |
|  | *Custom text* column | yes |
| *Data collection* > *Templates*, *Hosts* | | |
|  | *Custom text* column | yes |
| *Data collection* > *Event processing* | | |
|  | *Duration* field in CEP rules | no |
| *Capacity* field in CEP rules | no |
| *Alerts* > *Media types* > *Message templates* | | |
|  | Subject | yes |
| Message | yes |
| *Alerts* > *Media types* > *Script* | | |
|  | Script parameters | yes |
| *Alerts* > *Media types* > *Media type* | | |
|  | *Username* and *Password* fields for the *Email* media type (when *Authentication* is set to "Username and password"; [secret macros](../../config/macros/user_macros.md#configuration) recommended) | yes |
| *Users* > *Users* > *Media* | | |
|  | When active | yes |
| *Administration* > *General* > *GUI* | | |
|  | Working time | no |
| *Administration* > *General* > *Timeouts* | | |
|  | Timeouts for item types | no |
| *Administration* > *General* > *Connectors* | | |
|  | URL | yes |
| Username | yes |
| Password | yes |
| Bearer token | yes |
| Timeout | no |
| HTTP proxy | yes |
| SSL certificate file | yes |
| SSL key file | yes |
| SSL key password | yes |

For a complete list of all macros supported in Zabbix, see [supported
macros](supported_by_location.md).

##### Footnotes

**1** If multiple macros in a field or macros mixed with text are not
supported for the location, a single macro has to fill the whole field.

**2** Macros used in tag names and values are resolved only during event generation process.

**3** URLs that contain a [secret
macro](../../config/macros/user_macros.md#configuration) will not work,
as the macro in them will be resolved as "\*\*\*\*\*\*".

**4** Macros are not supported in the item key of Zabbix trapper items.

**5** For [telemetry data columns](../../config/items/itemtypes/telemetry_query.md#supported-telemetry-data-columns) that hold numeric values, a single macro has to fill the whole field.
