<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/discoveryruleprototype/object | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/discoveryruleprototype/object> · Zabbix 8.0 · capturado em 2026-12-18

# LLD rule prototype object

The following objects are directly related to the `discoveryruleprototype` API.

### LLD rule prototype

The low-level discovery rule prototype object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| itemid | ID | ID of the LLD rule prototype.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* - *required* for update operations |
| ruleid | ID | ID of the parent LLD rule/LLD rule prototype.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* - *required* for create operations |
| delay | string | Update interval of the LLD rule prototype.  Accepts a number of seconds (e.g., `1`, `60`, `300`), a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`, `2h`, `1d`), or, optionally, one or more [custom intervals](../../../config/items/item/custom_intervals.md), all separated by semicolons. Custom intervals can be a mix of flexible and scheduling intervals.  Accepts user macros. If used, the value must be a single macro. Multiple macros or macros mixed with text are not supported. Flexible intervals may be written as two macros separated by a forward slash (e.g., `{$FLEX_INTERVAL}/{$FLEX_PERIOD}`).  Example: `1h;wd1-5h9-18;{$Macro1}/1-7,00:00-24:00;0/6-7,12:00-24:00;{$Macro2}/{$Macro3}`  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "Zabbix agent" (0), "Simple check" (3), "Zabbix internal" (5), "External check" (10), "Database monitor" (11), "IPMI agent" (12), "SSH agent" (13), "TELNET agent" (14), "JMX agent" (16), "HTTP agent" (19), "SNMP agent" (20), "Script" (21), "Browser" (22), "Telemetry query" (24), or if `type` is set to "Zabbix agent (active)" (7) and `key_` does not contain "mqtt.get" |
| hostid | ID | ID of the host that the LLD rule prototype belongs to.  [Property behavior](../../reference_commentary.md#property-behavior): - *constant* - *required* for create operations |
| flags | integer | [Origin](../../reference_commentary.md#entity-origin-flags) of the LLD rule prototype.  Possible values: 3 - a low-level discovery rule prototype; 7 - a discovered low-level discovery rule prototype.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| interfaceid | ID | ID of the LLD rule prototype's host interface.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if LLD rule prototype belongs to host and `type` is set to "Zabbix agent", "IPMI agent", "JMX agent", or "SNMP agent" - *supported* if LLD rule prototype belongs to host and `type` is set to "Simple check", "External check", "SSH agent", "TELNET agent", or "HTTP agent" |
| key\_ | string | LLD rule prototype key. At least one LLD macro is required.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations - *read-only* for inherited objects |
| name | string | Name of the LLD rule prototype.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations - *read-only* for inherited objects |
| type | integer | Type of the LLD rule prototype.  Possible values: 0 - Zabbix agent; 2 - Zabbix trapper; 3 - Simple check; 5 - Zabbix internal; 7 - Zabbix agent (active); 10 - External check; 11 - Database monitor; 12 - IPMI agent; 13 - SSH agent; 14 - TELNET agent; 16 - JMX agent; 18 - Dependent item; 19 - HTTP agent; 20 - SNMP agent; 21 - Script; 22 - Browser; 23 - Nested; 24 - Telemetry query.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations - *read-only* for inherited objects |
| url | string | URL string. Supports user macros, {HOST.IP}, {HOST.CONN}, {HOST.DNS}, {HOST.HOST}, {HOST.NAME}, {HOST.PORT}, {ITEM.ID}, {ITEM.KEY}.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "HTTP agent" - *read-only* for inherited objects |
| allow\_traps | integer | Allow the value to be populated similarly to the trapper item.  Possible values: 0 - *(default)* Do not accept incoming data; 1 - Accept incoming data.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "HTTP agent" |
| authtype | integer | Authentication method.  Possible values if `type` is set to "SSH agent": 0 - *(default)* password; 1 - public key.  Possible values if `type` is set to "HTTP agent": 0 - *(default)* none; 1 - basic; 2 - NTLM.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "SSH agent" or "HTTP agent" - *read-only* for inherited objects (if `type` is set to "HTTP agent") |
| description | string | Description of the LLD rule prototype. |
| error | string | Error text if there are problems updating the LLD rule prototype value.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| follow\_redirects | integer | Follow response redirects while polling data.  Possible values: 0 - Do not follow redirects; 1 - *(default)* Follow redirects.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "HTTP agent" - *read-only* for inherited objects |
| headers | array | Array of [headers](#http-header) that will be sent when performing an HTTP request.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "HTTP agent" - *read-only* for inherited objects |
| http\_proxy | string | HTTP(S) proxy connection string.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "HTTP agent" - *read-only* for inherited objects |
| ipmi\_sensor | string | IPMI sensor.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "IPMI agent" and `key_` is not set to "ipmi.get" - *supported* if `type` is set to "IPMI agent" - *read-only* for inherited objects |
| jmx\_endpoint | string | JMX agent custom connection string.  Default: service:jmx:rmi:///jndi/rmi://{HOST.CONN}:{HOST.PORT}/jmxrmi  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "JMX agent" |
| lifetime | string | Time period after which items that are no longer discovered will be deleted. Accepts a number of seconds (e.g., `1`, `60`, `300`), a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`, `2h`, `1d`), or a user macro.  Default: `7d`. |
| lifetime\_type | integer | Scenario to delete lost LLD resources.  Possible values: 0 - *(default)* Delete after lifetime threshold is reached; 1 - Do not delete; 2 - Delete immediately. |
| enabled\_lifetime | string | Time period after which items that are no longer discovered will be disabled. Accepts a number of seconds (e.g., `1`, `60`, `300`), a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`, `2h`, `1d`), or a user macro.  Default: `0`. |
| enabled\_lifetime\_type | integer | Scenario to disable lost LLD resources.  Possible values: 0 - Disable after lifetime threshold is reached; 1 - Do not disable; 2 - *(default)* Disable immediately. |
| master\_itemid | ID | ID of the master item. Discovery rule cannot be master item for another discovery rule.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "Dependent item" - *read-only* for inherited objects |
| output\_format | integer | Should the response be converted to JSON.  Possible values: 0 - *(default)* Store raw; 1 - Convert to JSON.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "HTTP agent" - *read-only* for inherited objects |
| params | string | Additional parameters depending on the type of the LLD rule prototype: - executed script for SSH and Telnet LLD rules; - SQL query for database monitor LLD rules; - formula for calculated LLD rules; - the script for script and browser LLD rules.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "Database monitor", "SSH agent", "TELNET agent", "Script" or "Browser" - *read-only* for inherited objects (if `type` is set to "Script" or "Browser") |
| parameters | object/array | Additional parameters if `type` is set to "Script" or "Browser". Array of objects with `name` and `value` properties, where `name` must be unique.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "Script" or "Browser" - *read-only* for inherited objects |
| password | string | Password for authentication.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "JMX agent" and `username` is set - *supported* if `type` is set to "Simple check", "Database monitor", "SSH agent", "TELNET agent", or "HTTP agent" - *read-only* for inherited objects (if `type` is set to "HTTP agent") |
| post\_type | integer | Type of post data body stored in `posts` property.  Possible values: 0 - *(default)* Raw data; 2 - JSON data; 3 - XML data.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "HTTP agent" - *read-only* for inherited objects |
| posts | string | HTTP(S) request body data.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "HTTP agent" and `post_type` is set to "JSON data" or "XML data" - *supported* if `type` is set to "HTTP agent" and `post_type` is set to "Raw data" - *read-only* for inherited objects |
| privatekey | string | Name of the private key file.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "SSH agent" and `authtype` is set to "public key" |
| publickey | string | Name of the public key file.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "SSH agent" and `authtype` is set to "public key" |
| query\_fields | array | Array of [query fields](#http-query-field) that will be sent when performing an HTTP request.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "HTTP agent" - *read-only* for inherited objects |
| request\_method | integer | Type of request method.  Possible values: 0 - *(default)* GET; 1 - POST; 2 - PUT; 3 - HEAD.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "HTTP agent" - *read-only* for inherited objects |
| retrieve\_mode | integer | What part of response should be stored.  Possible values if `request_method` is set to "GET", "POST", or "PUT": 0 - *(default)* Body; 1 - Headers; 2 - Both body and headers will be stored.  Possible values if `request_method` is set to "HEAD": 1 - Headers.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "HTTP agent" - *read-only* for inherited objects |
| snmp\_oid | string | SNMP OID.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "SNMP agent" - *read-only* for inherited objects |
| ssl\_cert\_file | string | Public SSL Key file path.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "HTTP agent" - *read-only* for inherited objects |
| ssl\_key\_file | string | Private SSL Key file path.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "HTTP agent" - *read-only* for inherited objects |
| ssl\_key\_password | string | Password for SSL Key file.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "HTTP agent" - *read-only* for inherited objects |
| state | integer | State of the LLD rule prototype.  Possible values: 0 - *(default)* normal; 1 - not supported.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| status | integer | Status of the LLD rule prototype.  Possible values: 0 - *(default)* enabled LLD rule prototype; 1 - disabled LLD rule prototype. |
| status\_codes | string | Ranges of required HTTP status codes, separated by commas. Also supports user macros as part of comma separated list.  Example: 200,200-{$M},{$M},200-400  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "HTTP agent" - *read-only* for inherited objects |
| templateid | ID | ID of the parent template LLD rule prototype.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| timeout | string | Item data polling request timeout. Accepts a number of seconds (e.g., `1`, `60`, `300`), or a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`). Also accepts user macros.  Possible values range: 1-600s.  Default: "" - use proxy/global settings.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "Zabbix agent" (0), "Simple check" (3) and `key_` does not start with "`vmware.`" and "`icmpping`", "Zabbix agent (active)" (7), "External check" (10), "Database monitor" (11), "SSH agent" (13), "TELNET agent" (14), "HTTP agent" (19), "SNMP agent" (20) and `snmp_oid` starts with "`walk[`" or "`get[`", "Script" (21), "Browser" (22), "Telemetry query" (24) - *read-only* for inherited objects |
| trapper\_hosts | string | Allowed hosts.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "Zabbix trapper", or if `type` is set to "HTTP agent" and `allow_traps` is set to "Allow incoming data". If the property is omitted, it is automatically set to the `{$TRAPPER.ALLOWED_HOSTS}` [user macro](../../../config/macros/user_macros.md) (default value). By default, `{$TRAPPER.ALLOWED_HOSTS}` is `127.0.0.1,::1`. If the property is set to an empty string, incoming connections will be denied from all hosts. |
| username | string | Username for authentication.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "SSH agent", "TELNET agent", or if `type` is set to "JMX agent" and `password` is set - *supported* if `type` is set to "Simple check", "Database monitor", or "HTTP agent" - *read-only* for inherited objects (if `type` is set to "HTTP agent") |
| uuid | string | Universal unique identifier, used for linking imported LLD rule prototypes to already existing ones. Auto-generated, if not given.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if the LLD rule prototype belongs to a template |
| verify\_host | integer | Whether to validate that the host name for the connection matches the one in the host's certificate.  Possible values: 0 - *(default)* Do not validate; 1 - Validate.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "HTTP agent" - *read-only* for inherited objects |
| verify\_peer | integer | Whether to validate that the host's certificate is authentic.  Possible values: 0 - *(default)* Do not validate; 1 - Validate.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "HTTP agent" - *read-only* for inherited objects |
| query | object | [Telemetry query](#telemetry-query) configuration. Defines what the LLD rule prototype queries from the telemetry data source, how it filters the data, and how it aggregates the result.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "Telemetry query" - *read-only* for inherited objects |
| time\_shift | string | Minimum time between the end of the [query time range](../../../config/items/itemtypes/telemetry_query.md#query-time-range) and the current time.  Accepts a number of seconds (e.g., `1`, `60`, `300`) or a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`, `2h`, `1d`). Also accepts user macros and LLD macros.  Possible values range: 0-86400s.  Default: 15s.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "Telemetry query" |
| lookback\_limit | string | How far back (before the end of the [query time range](../../../config/items/itemtypes/telemetry_query.md#query-time-range)) starts the query time range if: - There is no previous query to continue from (e.g., on the LLD rule prototype's first run). - Continuing from the previous query would make the query time range longer than `lookback_limit` (e.g., because Zabbix server was down).  Accepts a number of seconds (e.g., `1`, `60`, `300`) or a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`, `2h`, `1d`). Also accepts user macros and LLD macros.  Possible values range: 1-259200s.  Default: 10m.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "Telemetry query" |
| granularity | string | The length of a bucket that the [query time range](../../../config/items/itemtypes/telemetry_query.md#query-time-range) is split into.  Accepts a number of seconds (e.g., `1`, `60`, `300`) or a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`, `2h`, `1d`). Also accepts user macros and LLD macros.  The value cannot be greater than `lookback_limit`.  Possible values range: 1-86400s.  Default: 15s.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "Telemetry query" |

#### HTTP header

The header object has the following properties:

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| name | string | HTTP header name.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| value | string | Header value.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |

#### HTTP query field

The query field object defines a name and value that is used to specify a URL parameter.
It has the following properties:

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| name | string | Name of the parameter.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| value | string | Parameter value.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |

#### Telemetry query

The telemetry query object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| signal\_type | integer | [Signal](https://opentelemetry.io/docs/concepts/signals/) type that the LLD rule prototype queries.  Possible values: 0 - Traces; 1 - Metrics; 2 - Logs.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| metric\_point\_type | integer | [Metric point](https://opentelemetry.io/docs/specs/otel/metrics/data-model/#metric-points) type that the LLD rule prototype queries.  Possible values: 0 - Sum; 1 - Gauge; 2 - Histogram; 3 - Exponential histogram.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `signal_type` is set to "Metrics" |
| columns | array | Array of [telemetry data columns](#telemetry-data-columns) that the LLD rule prototype queries. Can be empty.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| aggregated\_columns | array | Array of [telemetry data aggregated columns](#telemetry-data-aggregated-columns) that the LLD rule prototype queries, and how it calculates a value from column records.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| filter | object | [Telemetry query filter](#telemetry-data-filter) for column records in the query.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |

##### Telemetry data columns

The telemetry data columns object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| column | string | Name of the telemetry data column that the LLD rule prototype queries. See [supported telemetry data columns](../../../config/items/itemtypes/telemetry_query.md).  For multiple single-value columns, each `column` value must be unique. For multiple columns that hold key-value pairs, each `column` and `attribute_key` pair must be unique. |
| attribute\_key | string | Name of the key that the LLD rule prototype queries, within the column that holds key-value pairs.  For multiple columns that hold key-value pairs, each `column` and `attribute_key` pair must be unique.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `column` is set to a column that holds key-value pairs |

##### Telemetry data aggregated columns

The telemetry data aggregated columns object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| column | string | Name of the telemetry data column that the LLD rule prototype queries. See [supported telemetry data columns](../../../config/items/itemtypes/telemetry_query.md#supported-telemetry-data-columns).  For multiple columns, each `column` value must be unique.  This property is not supported if `function` is set to "Count".  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `function` is set to "Min", "Max", "Average", "Sum", or "Percentile" |
| function | integer | Function that the LLD rule prototype applies to the column records.  Possible values: 1 - Min; 2 - Max; 3 - Average; 4 - Count; 5 - Sum; 8 - Percentile.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| parameters | array | Percentile that the LLD rule prototype calculates from the column records.  Possible value: a number from 0 to 100, given as a string.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `function` is set to "Percentile" |
| alias | string | Unique name for the calculated value, used to identify it in the LLD rule prototype value.  Each `alias` value must be unique and cannot be `clock`.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |

##### Telemetry data filter

The telemetry data filter object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| conditions | array | [Telemetry data filter conditions](#telemetry-data-filter-conditions) a record in a telemetry data column must meet.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| evaltype | integer | Filter condition [evaluation method](../../../config/items/itemtypes/telemetry_query.md#configuration).  Possible values: 0 - And/Or; 1 - And; 2 - Or; 3 - Custom expression.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| eval\_formula | string | Generated expression that will be used for evaluating filter conditions. The expression contains IDs that reference specific filter conditions by its `formulaid`. The value of `eval_formula` is equal to the value of `formula` for filters with a custom expression.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| formula | string | User-defined expression to be used for evaluating conditions of filters with a custom expression. The expression must contain IDs that reference specific filter conditions by its `formulaid`. The IDs used in the expression must exactly match the ones defined in the filter conditions: no condition can remain unused or omitted.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `evaltype` is set to "Custom expression" |

###### Telemetry data filter conditions

The telemetry data filter conditions object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| column | string | Name of the telemetry data column that the filter condition applies to. See [supported telemetry data columns](../../../config/items/itemtypes/telemetry_query.md).  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| attribute\_key | string | Name of the key that the condition applies to, within the column that holds key-value pairs.  Accepts user macros and LLD macros.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `column` is set to a column that holds key-value pairs |
| operator | integer | Filter condition [operator](../../../config/items/itemtypes/telemetry_query.md).  Possible values for columns that hold text values: 0 - Equals; 1 - Does not equal; 2 - Contains; 3 - Does not contain.  Possible values for columns that hold numeric values: 0 - Equals; 1 - Does not equal; 5 - Is greater than or equals; 6 - Is less than or equals.  Possible values for columns that hold key-value pairs: 0 - Equals; 1 - Does not equal; 12 - Exists.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| value | string | Value to compare with.  Accepts user macros and LLD macros.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `operator` is set to "Equals", "Does not equal", "Contains", "Does not contain", "Is greater than or equals", or "Is less than or equals" |
| formulaid | string | Arbitrary unique ID that is used to reference the condition from a custom expression. Can only contain capital-case letters. The ID must be defined by the user when modifying filter conditions, but will be generated anew when requesting them afterward.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `evaltype` of [Telemetry query filter](#telemetry-data-filter) object is set to "Custom expression" |

### LLD rule prototype filter

The LLD rule prototype filter object defines a set of conditions that can be used
to filter discovered objects. It has the following properties:

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| conditions | object/array | Set of [filter conditions](#lld-rule-prototype-filter-condition) to use for filtering results. The conditions will be sorted in the order of their placement in the formula.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| evaltype | integer | Filter condition [evaluation method](../../../discovery/low_level_discovery.md#filter).  Possible values: 0 - And/Or; 1 - And; 2 - Or; 3 - Custom expression.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| eval\_formula | string | Generated expression that will be used for evaluating filter conditions. The expression contains IDs that reference specific filter conditions by its `formulaid`. The value of `eval_formula` is equal to the value of `formula` for filters with a custom expression.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| formula | string | User-defined expression to be used for evaluating conditions of filters with a custom expression. The expression must contain IDs that reference specific filter conditions by its `formulaid`. The IDs used in the expression must exactly match the ones defined in the filter conditions: no condition can remain unused or omitted.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `evaltype` is set to "custom expression" |

#### LLD rule prototype filter condition

The LLD rule prototype filter condition object defines a separate check to perform
on the value of an LLD macro. It has the following properties:

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| macro | string | LLD macro to perform the check on.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| value | string | Value to compare with.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `operator` is set to "matches regular expression" or "does not match regular expression" |
| formulaid | string | Arbitrary unique ID that is used to reference the condition from a custom expression. Can only contain capital-case letters. The ID must be defined by the user when modifying filter conditions, but will be generated anew when requesting them afterward.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `evaltype` of [LLD rule prototype filter object](#lld-rule-prototype-filter) is set to "custom expression" |
| operator | integer | Condition operator.  Possible values: 8 - *(default)* matches regular expression; 9 - does not match regular expression; 12 - exists; 13 - does not exist. |

To better understand how to use filters with various types of expressions, see the examples on the [`discoveryrule.get`](../discoveryrule/get.md#retrieving-filter-conditions) and [`discoveryrule.create`](../discoveryrule/create.md#using-a-custom-expression-filter) method pages.

### LLD macro path

The LLD macro path has the following properties:

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| lld\_macro | string | LLD macro.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| path | string | Selector for value which will be assigned to corresponding macro.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |

### LLD rule prototype preprocessing

The LLD rule prototype preprocessing object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| type | integer | The preprocessing option type.  Possible values: 5 - Regular expression; 11 - XML XPath; 12 - JSONPath; 14 - Matches regular expression; 15 - Does not match regular expression; 16 - Check for error in JSON; 17 - Check for error in XML; 20 - Discard unchanged with heartbeat; 21 - JavaScript; 23 - Prometheus to JSON; 24 - CSV to JSON; 25 - Replace; 27 - XML to JSON; 28 - SNMP walk value; 29 - SNMP walk to JSON; 30 - SNMP get value.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| params | string | Additional parameters used by preprocessing option. Multiple parameters are separated by the newline (\n) character.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "Regular expression" (5), "XML XPath" (11), "JSONPath" (12), "Matches regular expression" (14), "Does not match regular expression" (15), "Check for error in JSON" (16), "Check for error in XML" (17), "Discard unchanged with heartbeat" (20), "JavaScript" (21), "Prometheus to JSON" (23), "CSV to JSON" (24), "Replace" (25), "SNMP walk value" (28), "SNMP walk to JSON" (29), or "SNMP get value" (30) |
| error\_handler | integer | Action type used in case of preprocessing step failure.  Possible values: 0 - Error message is set by Zabbix server; 1 - Discard value; 2 - Set custom value; 3 - Set custom error message.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "Regular expression" (5), "XML XPath" (11), "JSONPath" (12), "Matches regular expression" (14), "Does not match regular expression" (15), "Check for error in JSON" (16), "Check for error in XML" (17), "Prometheus to JSON" (23), "CSV to JSON" (24), "XML to JSON" (27), "SNMP walk value" (28), "SNMP walk to JSON" (29), or "SNMP get value" (30) |
| error\_handler\_params | string | Error handler parameters.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `error_handler` is set to "Set custom value" or "Set custom error message" |

The following parameters and error handlers are supported for each preprocessing type.

| Preprocessing type | Name | Parameter 1 | Parameter 2 | Parameter 3 | Supported error handlers |
| --- | --- | --- | --- | --- | --- |
| 5 | Regular expression | pattern1 | output2 | | 0, 1, 2, 3 |
| 11 | XML XPath | path3 | | | 0, 1, 2, 3 |
| 12 | JSONPath | path3 | | | 0, 1, 2, 3 |
| 14 | Matches regular expression | pattern1 | | | 0, 1, 2, 3 |
| 15 | Does not match regular expression | pattern1 | | | 0, 1, 2, 3 |
| 16 | Check for error in JSON | path3 | | | 0, 1, 2, 3 |
| 17 | Check for error in XML | path3 | | | 0, 1, 2, 3 |
| 20 | Discard unchanged with heartbeat | seconds4, 5 | | | |
| 21 | JavaScript | script2 | | | |
| 23 | Prometheus to JSON | pattern5, 6 | | | 0, 1, 2, 3 |
| 24 | CSV to JSON | character2 | character2 | 0,1 | 0, 1, 2, 3 |
| 25 | Replace | search string2 | replacement2 | | |
| 27 | XML to JSON | | | | 0, 1, 2, 3 |
| 28 | SNMP walk value | OID2 | Format: 0 - Unchanged 1 - UTF-8 from Hex-STRING 2 - MAC from Hex-STRING 3 - Integer from BITS | | 0, 1, 2, 3 |
| 29 | SNMP walk to JSON7 | Field name2 | OID prefix2 | Format: 0 - Unchanged 1 - UTF-8 from Hex-STRING 2 - MAC from Hex-STRING 3 - Integer from BITS | 0, 1, 2, 3 |
| 30 | SNMP get value | Format: 1 - UTF-8 from Hex-STRING 2 - MAC from Hex-STRING 3 - Integer from BITS | | | 0, 1, 2, 3 |

1 regular expression  
2 string  
3 JSONPath or XML XPath  
4 positive integer (with support of [time suffixes](../../../appendix/suffixes.md#time-suffixes), e.g., `30s`, `1m`, `2h`, `1d`)  
5 user macro  
6 Prometheus pattern following the syntax:
`<metric name>{<label name>="<label value>", ...} == <value>`. Each
Prometheus pattern component (metric, label name, label value and metric
value) can be user macro.  
7 Supports multiple "Field name,OID prefix,Format records" records delimited by a new line character.

### LLD rule prototype overrides

The LLD rule prototype overrides object defines a set of rules (filters,
conditions and operations) that are used to override properties of
different prototype objects. It has the following properties:

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| name | string | Unique override name.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| step | integer | Unique order number of the override.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| stop | integer | Stop processing next overrides if matches.  Possible values: 0 - *(default)* don't stop processing overrides; 1 - stop processing overrides if filter matches. |
| filter | object | Override filter. |
| operations | object/array | Override operations. |

#### LLD rule prototype override filter

The LLD rule prototype override filter object defines a set of conditions that if
they match the discovered object the override is applied. It has the
following properties:

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| conditions | object/array | Set of [override filter conditions](#lld-rule-prototype-override-filter-condition) to use for matching the discovered objects. The conditions will be sorted in the order of their placement in the formula.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| evaltype | integer | Override filter condition [evaluation method](../../../discovery/low_level_discovery.md#override).  Possible values: 0 - And/Or; 1 - And; 2 - Or; 3 - Custom expression.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| eval\_formula | string | Generated expression that will be used for evaluating override filter conditions. The expression contains IDs that reference specific override filter conditions by its `formulaid`. The value of `eval_formula` is equal to the value of `formula` for filters with a custom expression.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| formula | string | User-defined expression to be used for evaluating conditions of override filters with a custom expression. The expression must contain IDs that reference specific override filter conditions by its `formulaid`. The IDs used in the expression must exactly match the ones defined in the override filter conditions: no condition can remain unused or omitted.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `evaltype` is set to "custom expression" |

##### LLD rule prototype override filter condition

The LLD rule prototype override filter condition object defines a separate check
to perform on the value of an LLD macro. It has the following
properties:

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| macro | string | LLD macro to perform the check on.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| value | string | Value to compare with.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `operator` is set to "matches regular expression" or "does not match regular expression" |
| formulaid | string | Arbitrary unique ID that is used to reference the condition from a custom expression. Can only contain capital-case letters. The ID must be defined by the user when modifying filter conditions, but will be generated anew when requesting them afterward.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `evaltype` of [LLD rule prototype override filter object](#lld-rule-prototype-override-filter) is set to "custom expression" |
| operator | integer | Condition operator.  Possible values: 8 - *(default)* matches regular expression; 9 - does not match regular expression; 12 - exists; 13 - does not exist. |

#### LLD rule prototype override operation

The LLD rule prototype override operation is combination of conditions and actions
to perform on the prototype object. It has the following properties:

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| operationobject | integer | Type of discovered object to perform the action.  Possible values: 0 - Item prototype; 1 - Trigger prototype; 2 - Graph prototype; 3 - Host prototype.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| operator | integer | Override condition [operator](../../../discovery/low_level_discovery.md#discovery-rule).  Possible values: 0 - *(default)* equals; 1 - does not equal; 2 - contains; 3 - does not contain; 8 - matches; 9 - does not match. |
| value | string | Pattern to match item, trigger, graph or host prototype name depending on selected object. |
| opstatus | object | Override operation status object for item, trigger and host prototype objects. |
| opdiscover | object | Override operation discover status object (all object types). |
| opperiod | object | Override operation period (update interval) object for item prototype object. |
| ophistory | object | Override operation history object for item prototype object. |
| optrends | object | Override operation trends object for item prototype object. |
| opseverity | object | Override operation severity object for trigger prototype object. |
| optag | object/array | Override operation tag object for trigger and host prototype objects. |
| optemplate | object/array | Override operation template object for host prototype object. |
| opinventory | object | Override operation inventory object for host prototype object. |

##### LLD rule prototype override operation status

LLD rule prototype override operation status that is set to discovered object. It
has the following properties:

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| status | integer | Override the status for selected object.  Possible values: 0 - Create enabled; 1 - Create disabled.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |

##### LLD rule prototype override operation discover

LLD rule prototype override operation discover status that is set to discovered
object. It has the following properties:

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| discover | integer | Override the discover status for selected object.  Possible values: 0 - Yes, continue discovering the objects; 1 - No, new objects will not be discovered and existing ones will be marked as lost.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |

##### LLD rule prototype override operation period

LLD rule prototype override operation period is an update interval value that is set to discovered item.
It has the following properties:

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| delay | string | Override the update interval of the item prototype.  Accepts a number of seconds (e.g., `1`, `60`, `300`), a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`, `2h`, `1d`), or, optionally, one or more [custom intervals](../../../config/items/item/custom_intervals.md), all separated by semicolons. Custom intervals can be a mix of flexible and scheduling intervals.  Accepts user macros or LLD macros. If used, the value must be a single macro. Multiple macros or macros mixed with text are not supported. Flexible intervals may be written as two macros separated by a forward slash (e.g., `{$FLEX_INTERVAL}/{$FLEX_PERIOD}`).  Example: `1h;wd1-5h9-18;{$Macro1}/1-7,00:00-24:00;0/6-7,12:00-24:00;{$Macro2}/{$Macro3}`  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |

##### LLD rule prototype override operation history

LLD rule prototype override operation history value that is set to discovered
item. It has the following properties:

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| history | string | Override the history of item prototype which is a time unit of how long the history data should be stored. Also accepts user macro and LLD macro.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |

##### LLD rule prototype override operation trends

LLD rule prototype override operation trends value that is set to discovered item.
It has the following properties:

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| trends | string | Override the trends of item prototype which is a time unit of how long the trends data should be stored. Also accepts user macro and LLD macro.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |

##### LLD rule prototype override operation severity

LLD rule prototype override operation severity value that is set to discovered
trigger. It has the following properties:

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| severity | integer | Override the severity of trigger prototype.  Possible values: 0 - *(default)* not classified; 1 - information; 2 - warning; 3 - average; 4 - high; 5 - disaster.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |

##### LLD rule prototype override operation tag

LLD rule prototype override operation tag object contains tag name and value that
are set to discovered object. It has the following properties:

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| tag | string | New tag name.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| value | string | New tag value. |

##### LLD rule prototype override operation template

LLD rule prototype override operation template object that is linked to discovered
host. It has the following properties:

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| templateid | ID | Override the template of host prototype linked templates.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |

##### LLD rule prototype override operation inventory

LLD rule prototype override operation inventory mode value that is set to
discovered host. It has the following properties:

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| inventory\_mode | integer | Override the host prototype inventory mode.  Possible values: -1 - disabled; 0 - *(default)* manual; 1 - automatic.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
