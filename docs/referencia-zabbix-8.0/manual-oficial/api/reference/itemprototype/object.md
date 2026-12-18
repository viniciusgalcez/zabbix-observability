<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/itemprototype/object | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/itemprototype/object> · Zabbix 8.0 · capturado em 2026-12-18

# Item prototype object

The following objects are directly related to the `itemprototype` API.

### Item prototype

The item prototype object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| itemid | ID | ID of the item prototype.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* - *required* for update operations |
| delay | string | Update interval of the item prototype.  Accepts a number of seconds (e.g., `1`, `60`, `300`), a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`, `2h`, `1d`), or, optionally, one or more [custom intervals](../../../config/items/item/custom_intervals.md), all separated by semicolons. Custom intervals can be a mix of flexible and scheduling intervals.  Accepts user macros and LLD macros. If used, the value must be a single macro. Multiple macros or macros mixed with text are not supported. Flexible intervals may be written as two macros separated by a forward slash (e.g., `{$FLEX_INTERVAL}/{$FLEX_PERIOD}`).  Example: `1h;wd1-5h9-18;{$Macro1}/1-7,00:00-24:00;0/6-7,12:00-24:00;{$Macro2}/{$Macro3}`  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "Zabbix agent" (0), "Simple check" (3), "Zabbix internal" (5), "External check" (10), "Database monitor" (11), "IPMI agent" (12), "SSH agent" (13), "TELNET agent" (14), "Calculated" (15), "JMX agent" (16), "HTTP agent" (19), "SNMP agent" (20), "Script" (21), "Browser" (22), "Telemetry query" (24), or if `type` is set to "Zabbix agent (active)" (7) and `key_` does not contain "mqtt.get" |
| hostid | ID | ID of the host that the item prototype belongs to.  [Property behavior](../../reference_commentary.md#property-behavior): - *constant* - *required* for create operations |
| interfaceid | ID | ID of the item prototype's host interface.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if item prototype belongs to host and `type` is set to "Zabbix agent", "IPMI agent", "JMX agent", "SNMP trap", or "SNMP agent" - *supported* if item prototype belongs to host and `type` is set to "Simple check", "External check", "SSH agent", "TELNET agent", or "HTTP agent" |
| key\_ | string | Item prototype key.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations - *read-only* for inherited objects |
| name | string | Name of the item prototype. Supports user macros.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations - *read-only* for inherited objects |
| type | integer | Type of the item prototype.  Possible values: 0 - Zabbix agent; 2 - Zabbix trapper; 3 - Simple check; 5 - Zabbix internal; 7 - Zabbix agent (active); 10 - External check; 11 - Database monitor; 12 - IPMI agent; 13 - SSH agent; 14 - TELNET agent; 15 - Calculated; 16 - JMX agent; 17 - SNMP trap; 18 - Dependent item; 19 - HTTP agent; 20 - SNMP agent; 21 - Script; 22 - Browser; 24 - Telemetry query.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations - *read-only* for inherited objects |
| url | string | URL string. Supports LLD macros, user macros, {HOST.IP}, {HOST.CONN}, {HOST.DNS}, {HOST.HOST}, {HOST.NAME}, {HOST.PORT}, {ITEM.ID}, {ITEM.KEY}.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "HTTP agent" - *read-only* for inherited objects |
| value\_type | integer | Type of information of the item prototype.  Possible values: 0 - numeric float; 1 - character; 2 - log; 3 - numeric unsigned; 4 - text; 5 - binary; 6 - JSON.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations - *read-only* for inherited objects |
| allow\_traps | integer | Allow the value to be populated similarly to the trapper item.  0 - *(default)* Do not accept incoming data; 1 - Accept incoming data.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "HTTP agent" |
| authtype | integer | Authentication method.  Possible values if `type` is set to "SSH agent": 0 - *(default)* password; 1 - public key.  Possible values if `type` is set to "HTTP agent": 0 - *(default)* none; 1 - basic; 2 - NTLM; 3 - Kerberos; 4 - Digest.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "SSH agent" or "HTTP agent" - *read-only* for inherited objects (if `type` is set to "HTTP agent") |
| description | string | Description of the item prototype. |
| flags | integer | [Origin](../../reference_commentary.md#entity-origin-flags) of the item prototype.  Possible values: 2 - an item prototype; 6 - a discovered item prototype  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| follow\_redirects | integer | Follow response redirects while polling data.  Possible values: 0 - Do not follow redirects; 1 - *(default)* Follow redirects.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "HTTP agent" - *read-only* for inherited objects |
| headers | array | Array of [headers](#http-header) that will be sent when performing an HTTP request.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "HTTP agent" - *read-only* for inherited objects |
| history | string | A time unit of how long the history data should be stored. Also accepts user macro and LLD macro.  Default: 31d. |
| http\_proxy | string | HTTP(S) proxy connection string.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "HTTP agent" - *read-only* for inherited objects |
| ipmi\_sensor | string | IPMI sensor.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "IPMI agent" and `key_` is not set to "ipmi.get" - *supported* if `type` is set to "IPMI agent" - *read-only* for inherited objects |
| jmx\_endpoint | string | JMX agent custom connection string.  Default: service:jmx:rmi:///jndi/rmi://{HOST.CONN}:{HOST.PORT}/jmxrmi  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "JMX agent" |
| logtimefmt | string | Format of the time in log entries.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `value_type` is set to "log" - *read-only* for inherited objects |
| master\_itemid | ID | ID of the master item.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "Dependent item" - *read-only* for inherited objects |
| output\_format | integer | Should the response be converted to JSON.  Possible values: 0 - *(default)* Store raw; 1 - Convert to JSON.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "HTTP agent" - *read-only* for inherited objects |
| params | string | Additional parameters depending on the type of the item prototype: - executed script for SSH agent and TELNET agent item prototypes; - SQL query for database monitor item prototypes; - formula for calculated item prototypes; - the script for script and browser item prototypes.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "Database monitor", "SSH agent", "TELNET agent", "Calculated", "Script", or "Browser" - *read-only* for inherited objects (if `type` is set to "Script" or "Browser") |
| parameters | object/array | Additional parameters if `type` is set to "Script" or "Browser". Array of objects with `name` and `value` properties, where `name` must be unique.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "Script" or "Browser" - *read-only* for inherited objects |
| password | string | Password for authentication.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "JMX agent" and `username` is set - *supported* if `type` is set to "Simple check", "SSH agent", "TELNET agent", "Database monitor", or "HTTP agent" - *read-only* for inherited objects (if `type` is set to "HTTP agent") |
| post\_type | integer | Type of post data body stored in `posts` property.  Possible values: 0 - *(default)* Raw data. 2 - JSON data. 3 - XML data.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "HTTP agent" - *read-only* for inherited objects |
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
| status | integer | Status of the item prototype.  Possible values: 0 - *(default)* enabled item prototype; 1 - disabled item prototype; 3 - unsupported item prototype. |
| status\_codes | string | Ranges of required HTTP status codes, separated by commas. Also supports user macros or LLD macros as part of comma separated list.  Example: 200,200-{$M},{$M},200-400  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "HTTP agent" - *read-only* for inherited objects |
| templateid | ID | ID of the parent template item prototype.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| timeout | string | Item data polling request timeout. Accepts a number of seconds (e.g., `1`, `60`, `300`), or a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`). Also accepts user macros and LLD macros.  Possible values range: 1-600s.  Default: "" - use proxy/global settings.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "Zabbix agent" (0), "Simple check" (3) and `key_` does not start with "`vmware.`" and "`icmpping`", "Zabbix agent (active)" (7), "External check" (10), "Database monitor" (11), "SSH agent" (13), "TELNET agent" (14), "HTTP agent" (19), "SNMP agent" (20) and `snmp_oid` starts with "`walk[`" or "`get[`", "Script" (21), "Browser" (22), "Telemetry query" (24) - *read-only* for inherited objects |
| trapper\_hosts | string | Allowed hosts.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "Zabbix trapper", or if `type` is set to "HTTP agent" and `allow_traps` is set to "Allow incoming data". If the property is omitted, it is automatically set to the `{$TRAPPER.ALLOWED_HOSTS}` [user macro](../../../config/macros/user_macros.md) (default value). By default, `{$TRAPPER.ALLOWED_HOSTS}` is `127.0.0.1,::1`. If the property is set to an empty string, incoming connections will be denied from all hosts. |
| trends | string | A time unit of how long the trends data should be stored. Also accepts user macro and LLD macro.  Default: 365d.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `value_type` is set to "numeric float" or "numeric unsigned" |
| units | string | Value units.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `value_type` is set to "numeric float" or "numeric unsigned" - *read-only* for inherited objects |
| username | string | Username for authentication.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "SSH agent" or "TELNET agent", or if `type` is set to "JMX agent" and `password` is set - *supported* if `type` is set to "Simple check", "Database monitor", or "HTTP agent" - *read-only* for inherited objects (if `type` is set to "HTTP agent") |
| uuid | string | Universal unique identifier, used for linking imported item prototypes to already existing ones. Auto-generated, if not given.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if the item prototype belongs to a template |
| valuemapid | ID | ID of the associated value map.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `value_type` is set to "numeric float", "character", or "numeric unsigned" - *read-only* for inherited objects |
| verify\_host | integer | Whether to validate that the host name for the connection matches the one in the host's certificate.  Possible values: 0 - *(default)* Do not validate; 1 - Validate.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "HTTP agent" - *read-only* for inherited objects |
| verify\_peer | integer | Whether to validate that the host's certificate is authentic.  Possible values: 0 - *(default)* Do not validate; 1 - Validate.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "HTTP agent" - *read-only* for inherited objects |
| discover | integer | Item prototype discovery status.  Possible values: 0 - *(default)* new items will be discovered; 1 - new items will not be discovered and existing items will be marked as lost. |
| query | object | [Telemetry query](#telemetry-query) configuration. Defines what the item queries from the telemetry data source, how it filters the data, and how it aggregates the result.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "Telemetry query" - *read-only* for inherited objects or discovered objects |
| time\_shift | string | Minimum time between the end of the [query time range](../../../config/items/itemtypes/telemetry_query.md#query-time-range) and the current time.  Accepts a number of seconds (e.g., `1`, `60`, `300`) or a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`, `2h`, `1d`). Also accepts user macros and LLD macros.  Possible values range: 0-86400s.  Default: 15s.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "Telemetry query" |
| lookback\_limit | string | How far back (before the end of the [query time range](../../../config/items/itemtypes/telemetry_query.md#query-time-range)) starts the query time range if: - There is no previous query to continue from (e.g., on the item's first run). - Continuing from the previous query would make the query time range longer than `lookback_limit` (e.g., because Zabbix server was down).  Accepts a number of seconds (e.g., `1`, `60`, `300`) or a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`, `2h`, `1d`). Also accepts user macros and LLD macros.  Possible values range: 1-259200s.  Default: 10m.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "Telemetry query" |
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
| signal\_type | integer | [Signal](https://opentelemetry.io/docs/concepts/signals/) type that the item queries.  Possible values: 0 - Traces; 1 - Metrics; 2 - Logs.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| metric\_point\_type | integer | [Metric point](https://opentelemetry.io/docs/specs/otel/metrics/data-model/#metric-points) type that the item queries.  Possible values: 0 - Sum; 1 - Gauge; 2 - Histogram; 3 - Exponential histogram.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `signal_type` is set to "Metrics" |
| columns | array | Array of [telemetry data columns](#telemetry-data-columns) that the item queries. Can be empty.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| aggregated\_columns | array | Array of [telemetry data aggregated columns](#telemetry-data-aggregated-columns) that the item queries, and how it calculates a value from column records.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| filter | object | [Telemetry query filter](#telemetry-data-filter) for column records in the query.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |

##### Telemetry data columns

The telemetry data columns object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| column | string | Name of the telemetry data column that the item queries. See [supported telemetry data columns](../../../config/items/itemtypes/telemetry_query.md).  For multiple single-value columns, each `column` value must be unique. For multiple columns that hold key-value pairs, each `column` and `attribute_key` pair must be unique. |
| attribute\_key | string | Name of the key that the item queries, within the column that holds key-value pairs.  For multiple columns that hold key-value pairs, each `column` and `attribute_key` pair must be unique.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `column` is set to a column that holds key-value pairs |

##### Telemetry data aggregated columns

The telemetry data aggregated columns object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| column | string | Name of the telemetry data column that the item queries. See [supported telemetry data columns](../../../config/items/itemtypes/telemetry_query.md#supported-telemetry-data-columns).  For multiple columns, each `column` value must be unique.  This property is not supported if `function` is set to "Count".  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `function` is set to "Min", "Max", "Average", "Sum", or "Percentile" |
| function | integer | Function that the item applies to the column records.  Possible values: 1 - Min; 2 - Max; 3 - Average; 4 - Count; 5 - Sum; 8 - Percentile.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| parameters | array | Percentile that the item calculates from the column records.  Possible value: a number from 0 to 100, given as a string.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `function` is set to "Percentile" |
| alias | string | Unique name for the calculated value, used to identify it in the item value.  Each `alias` value must be unique and cannot be `clock`.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |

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

### Item prototype tag

The item prototype tag object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| tag | string | Item prototype tag name.  [Property behavior](../../reference_commentary.md#property-behavior): - *required*. |
| value | string | Item prototype tag value. |

### Inherited item prototype tag

The inherited item prototype tag object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| tag | string | Tag name.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only*. |
| value | string | Tag value.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only*. |
| object | integer | Type of object the tag was inherited from.  Possible values: 0 - template; 1 - host.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only*. |
| objectid | ID | ID of the object the tag was inherited from.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only*. |

### Item prototype preprocessing

The item prototype preprocessing object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| type | integer | The preprocessing option type.  Possible values: 1 - Custom multiplier; 2 - Right trim; 3 - Left trim; 4 - Trim; 5 - Regular expression; 6 - Boolean to decimal; 7 - Octal to decimal; 8 - Hexadecimal to decimal; 9 - Simple change; 10 - Change per second; 11 - XML XPath; 12 - JSONPath; 13 - In range; 14 - Matches regular expression; 15 - Does not match regular expression; 16 - Check for error in JSON; 17 - Check for error in XML; 18 - Check for error using regular expression; 19 - Discard unchanged; 20 - Discard unchanged with heartbeat; 21 - JavaScript; 22 - Prometheus pattern; 23 - Prometheus to JSON; 24 - CSV to JSON; 25 - Replace; 26 - Check unsupported; 27 - XML to JSON; 28 - SNMP walk value; 29 - SNMP walk to JSON; 30 - SNMP get value.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| params | string | Additional parameters used by preprocessing option. Multiple parameters are separated by the newline (\n) character.  If `type` is set to "Check unsupported", the parameters follow a `<scope>[\n<pattern>]` syntax, where *pattern* is a regular expression, and *scope* is one of: -1 - match any error; \ 0 - check if error message matches *pattern*; \ 1 - check if error message does not match *pattern*.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "Custom multiplier" (1), "Right trim" (2), "Left trim" (3), "Trim" (4), "Regular expression" (5), "XML XPath" (11), "JSONPath" (12), "In range" (13), "Matches regular expression" (14), "Does not match regular expression" (15), "Check for error in JSON" (16), "Check for error in XML" (17), "Check for error using regular expression" (18), "Discard unchanged with heartbeat" (20), "JavaScript" (21), "Prometheus pattern" (22), "Prometheus to JSON" (23), "CSV to JSON" (24), "Replace" (25), "Check unsupported" (26), "SNMP walk value" (28), "SNMP walk to JSON" (29), or "SNMP get value" (30) |
| error\_handler | integer | Action type used in case of preprocessing step failure.  Possible values: 0 - Error message is set by Zabbix server; 1 - Discard value; 2 - Set custom value; 3 - Set custom error message.  Possible values if `type` is set to "Check unsupported": 1 - Discard value; 2 - Set custom value; 3 - Set custom error message.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "Custom multiplier" (1), "Regular expression" (5), "Boolean to decimal" (6), "Octal to decimal" (7), "Hexadecimal to decimal" (8), "Simple change" (9), "Change per second" (10), "XML XPath" (11), "JSONPath" (12), "In range" (13), "Matches regular expression" (14), "Does not match regular expression" (15), "Check for error in JSON" (16), "Check for error in XML" (17), "Check for error using regular expression" (18), "Prometheus pattern" (22), "Prometheus to JSON" (23), "CSV to JSON" (24), "Check unsupported" (26), "XML to JSON" (27), "SNMP walk value" (28), "SNMP walk to JSON" (29), or "SNMP get value" (30) |
| error\_handler\_params | string | Error handler parameters.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `error_handler` is set to "Set custom value" or "Set custom error message" |

The following parameters and error handlers are supported for each preprocessing type.

| Preprocessing type | Name | Parameter 1 | Parameter 2 | Parameter 3 | Supported error handlers |
| --- | --- | --- | --- | --- | --- |
| 1 | Custom multiplier | number1, 6 | | | 0, 1, 2, 3 |
| 2 | Right trim | list of characters2 | | | |
| 3 | Left trim | list of characters2 | | | |
| 4 | Trim | list of characters2 | | | |
| 5 | Regular expression | pattern3 | output2 | | 0, 1, 2, 3 |
| 6 | Boolean to decimal | | | | 0, 1, 2, 3 |
| 7 | Octal to decimal | | | | 0, 1, 2, 3 |
| 8 | Hexadecimal to decimal | | | | 0, 1, 2, 3 |
| 9 | Simple change | | | | 0, 1, 2, 3 |
| 10 | Change per second | | | | 0, 1, 2, 3 |
| 11 | XML XPath | path4 | | | 0, 1, 2, 3 |
| 12 | JSONPath | path4 | | | 0, 1, 2, 3 |
| 13 | In range | min1, 6 | max1, 6 | | 0, 1, 2, 3 |
| 14 | Matches regular expression | pattern3 | | | 0, 1, 2, 3 |
| 15 | Does not match regular expression | pattern3 | | | 0, 1, 2, 3 |
| 16 | Check for error in JSON | path4 | | | 0, 1, 2, 3 |
| 17 | Check for error in XML | path4 | | | 0, 1, 2, 3 |
| 18 | Check for error using regular expression | pattern3 | output2 | | 0, 1, 2, 3 |
| 19 | Discard unchanged | | | | |
| 20 | Discard unchanged with heartbeat | seconds5, 6 | | | |
| 21 | JavaScript | script2 | | | |
| 22 | Prometheus pattern | pattern6, 7 | `value`, `label`, `function` | output8, 9 | 0, 1, 2, 3 |
| 23 | Prometheus to JSON | pattern6, 7 | | | 0, 1, 2, 3 |
| 24 | CSV to JSON | character2 | character2 | 0,1 | 0, 1, 2, 3 |
| 25 | Replace | search string2 | replacement2 | | |
| 26 | Check unsupported | scope1 | pattern3, 6 | | 1, 2, 3 |
| 27 | XML to JSON | | | | 0, 1, 2, 3 |
| 28 | SNMP walk value | OID2 | Format: 0 - Unchanged 1 - UTF-8 from Hex-STRING 2 - MAC from Hex-STRING 3 - Integer from BITS | | 0, 1, 2, 3 |
| 29 | SNMP walk to JSON10 | Field name2 | OID prefix2 | Format: 0 - Unchanged 1 - UTF-8 from Hex-STRING 2 - MAC from Hex-STRING 3 - Integer from BITS | 0, 1, 2, 3 |
| 30 | SNMP get value | Format: 1 - UTF-8 from Hex-STRING 2 - MAC from Hex-STRING 3 - Integer from BITS | | | 0, 1, 2, 3 |

1 integer or floating-point number  
2 string  
3 regular expression  
4 JSONPath or XML XPath  
5 positive integer (with support of [time suffixes](../../../appendix/suffixes.md#time-suffixes), e.g., `30s`, `1m`, `2h`, `1d`)  
6 user macro, LLD macro  
7 Prometheus pattern following the syntax: `<metric name>{<label name>="<label value>", ...} == <value>`.
Each Prometheus pattern component (metric, label name, label value and metric value) can be user macro or LLD macro.  
8 Prometheus output following the syntax: `<label name>` (can be a user macro or an LLD macro) if `label` is selected as the second parameter.  
9 One of the aggregation functions: `sum`, `min`, `max`, `avg`, `count` if `function` is selected as the second parameter.  
10 Supports multiple "Field name,OID prefix,Format records" records delimited by a new line character.
