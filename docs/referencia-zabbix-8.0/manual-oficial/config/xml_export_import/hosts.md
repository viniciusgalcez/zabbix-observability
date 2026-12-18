<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/xml_export_import/hosts | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/xml_export_import/hosts> · Zabbix 8.0 · capturado em 2026-12-18

# Hosts

#### Overview

Hosts are [exported](../xml_export_import.md) with many related objects and object relations.

Host export contains:

- Linked [host groups](hostgroups.md)
- Host data
- Template linkage
- Host group linkage
- Host interfaces
- Directly linked items
- Directly linked triggers
- Directly linked discovery rules with all prototypes
- Directly linked web scenarios
- Host macros
- Host inventory data
- Value maps
- Linked [graphs](hosts.md#host-graphs)

#### Exporting

To export hosts, do the following:

1. Go to *Data collection* > *Hosts*.
2. Mark the checkboxes of the hosts to export.
3. Click *Export* below the list to export in the default YAML format, or click the arrow to select a different export format.

![](https://www.zabbix.com/documentation/current/assets/en/manual/xml_export_import/export_hosts.png)

Depending on the selected format, hosts are exported to a local file with a default name:

- `zabbix_export_hosts.yaml` - in YAML export;
- `zabbix_export_hosts.xml` - in XML export;
- `zabbix_export_hosts.json` - in JSON export.

#### Importing

To import hosts, do the following:

1. Go to *Data collection* > *Hosts*.
2. Click *Import* in the upper-right corner.
3. Select the import file.
4. Mark the checkboxes of the import rules you want to apply (see below).
5. Click *Import* in the lower-right corner of the configuration form.

![](https://www.zabbix.com/documentation/current/assets/en/manual/xml_export_import/import_hosts.png)

If you mark the *Advanced options* checkbox, a detailed list of all importable elements will be displayed - mark or unmark each import rule as required.

If you click the checkbox in the *All* row, all elements below it will be marked/unmarked.

Import rules:

| Rule | Description |
| --- | --- |
| *Update existing* | Existing elements will be updated using data from the import file. Otherwise, they will not be updated. |
| *Create new* | New elements will be created using data from the import file. Otherwise, they will not be created. |
| *Delete missing* | Existing elements not present in the import file will be removed. Otherwise, they will not be removed. If *Delete missing* is marked for *Template linkage*, current template linkage not present in the import file will be unlinked. Entities (items, triggers, graphs, etc.) inherited from the unlinked templates will not be removed (unless the *Delete missing* option is selected for each entity as well). |

You cannot review changes to hosts during the import.
A success or failure message of the import will be displayed in the frontend.

#### Export format

When a host is exported, Zabbix generates a structured YAML, JSON, or XML format.
The export includes host elements, such as host metadata, items, macros, triggers, and more.

Each element serves a specific purpose and may contain nested elements.

The following sections describe each element in the export format.
The examples use a host with the [MySQL by Zabbix agent 2](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/mysql_agent2) template.
For element demonstration purposes, the template is unlinked after the host is created.
Unlinking keeps all elements in the configuration (unlike unlinking and clearing, which removes them).

An ellipsis `(...)` indicates elements omitted for brevity.
The note `(see table below)` is used when the element is explained in more detail in later sections.

## Host metadata

```
zabbix_export:
  version: '8.0'
  host_groups:
    - uuid: 748ad4d098d447d492bb935c907f652f
      name: Databases
  hosts: (see table below)
  graphs: (see table below)
```

| Element | | Type | Description |
| --- | --- | --- | --- |
| version | | string | (required) Zabbix version. |
| host\_groups | |  | (required) Root element for host groups. |
|  | uuid | string | (required) Unique identifier for this host group. |
| name | string | (required) Host group name. |
| hosts | |  | Root element for [hosts](#hosts-element). |
| graphs | |  | Root element for [host graphs](#host-graphs). |

### Hosts

```
zabbix_export:
  (...)
  hosts:
    - host: 'MySQL server'
      name: 'MySQL server'
      groups:
        - name: Databases
      interfaces: (see table below)
      items: (see table below)
      discovery_rules: (see table below)
      tags:
        - tag: location
          value: Riga
      macros:
        (...)
        - macro: '{$MYSQL.DSN}'
          value: 192.0.2.1
        (...)
        - macro: '{$MYSQL.PASSWORD}'
          type: SECRET_TEXT
          description: 'MySQL user password.'
        (...)
      valuemaps: (see table below)
  (...)
```

| Element | | Type | Description |
| --- | --- | --- | --- |
| host | | string | (required) Unique host name. |
| name | | string | Visible host name. |
| description | | text | Host description. |
| monitored\_by | | string | How the host is monitored. Possible values:[1](#footnotes) SERVER (0, default), PROXY (1), or PROXY\_GROUP (2). |
| proxy | |  | Root element for proxy. |
|  | name | string | (required) Name of the proxy (if any) that monitors the host. |
| proxy\_group | |  | Root element for proxy group. |
|  | name | string | (required) Name of the proxy group (if any) that is used to monitor the host. |
| status | | string | Host status. Possible values:[1](#footnotes) ENABLED (0, default), DISABLED (1). |
| ipmi\_authtype | | string | IPMI session authentication type. Possible values:[1](#footnotes) DEFAULT (-1, default), NONE (0), MD2 (1), MD5 (2), STRAIGHT (4), OEM (5), RMCP\_PLUS (6). |
| ipmi\_privilege | | string | IPMI session privilege level. Possible values:[1](#footnotes) CALLBACK (1), USER (2, default), OPERATOR (3), ADMIN (4), OEM (5). |
| ipmi\_username | | string | Username for IPMI checks. |
| ipmi\_password | | string | Password for IPMI checks. |
| templates | |  | Root element for linked templates. |
|  | name | string | (required) Template name. |
| groups | |  | Root element for host groups to which the host belongs. |
|  | name | string | (required) Host group name. |
| interfaces | |  | Root element for [host interfaces](#host-interfaces). |
| items | |  | Root element for [host items](#host-items). |
| discovery\_rules | |  | Root element for [host low-level discovery rules](#host-lowlevel-discovery-rules). |
| http\_tests | |  | Root element for [host web scenarios](#host-web-scenarios). |
| tags | |  | Root element for host tags. |
|  | tag | string | (required) Tag name. |
| value | string | Tag value. |
| macros | |  | Root element for host macros. |
|  | macro | string | (required) User macro name. |
| type | string | User macro type. Possible values:[1](#footnotes) TEXT (0, default), SECRET\_TEXT (1), VAULT (2). |
| value | string | User macro value. |
| description | string | User macro description. |
| inventory | |  | Root element for host inventory. |
|  | <inventory\_property> | string | Inventory property. All properties have their respective element (`type`, `name`, `os`, etc.; for example, see [Export format](#export-format)). |
| inventory\_mode | | string | Inventory mode. Possible values:[1](#footnotes) DISABLED (-1), MANUAL (0, default), AUTOMATIC (1). |
| valuemaps | |  | Root element for [host value maps](#host-value-maps). |

See also: [Host object](../../api/reference/host/object.md) (refer to the relevant property with a matching name).

#### Host interfaces

```
zabbix_export:
  (...)
  hosts:
    - host: 'MySQL server'
      (...)
      interfaces:
        - ip: 192.0.2.1
          interface_ref: if1
      (...)
```

| Element | | Type | Description |
| --- | --- | --- | --- |
| default | | string | Whether this is the primary host interface. Note that there can be only one primary interface of one type on a host. Possible values:[1](#footnotes) NO (0), YES (1, default). |
| type | | string | Interface type. Possible values:[1](#footnotes) ZABBIX (1, default), SNMP (2), IPMI (3), JMX (4). |
| useip | | string | Whether to use IP as the interface for connecting to the host (otherwise, DNS will be used). Possible values:[1](#footnotes) NO (0), YES (1, default). |
| ip | | string | (required for IP connections) IP address (IPv4 or IPv6). |
| dns | | string | (required for DNS connections) DNS name. |
| port | | string | Port number. |
| details | |  | Root element for interface details. |
|  | version | string | Use this SNMP version. Possible values:[1](#footnotes) SNMPV1 (1), SNMP\_V2C (2, default), SNMP\_V3 (3). |
| community | string | (required for SNMPv1 and SNMPv2 items) SNMP community. |
| max\_repetitions | string | Max repetition value for [native SNMP bulk requests](../items/itemtypes/snmp.md#native-snmp-bulk-requests) (GetBulkRequest-PDUs). Used only for the `walk[]` item in SNMPv2 and SNMPv3. [User macros](../macros/user_macros.md) are supported.  Possible values: `1`â`2147483647` (INT32\_MAX). Default: `10`. |
| retries | string | Maximum number of retries if a request times out. Used for `walk[]` and `get[]` items. The retry count applies to each individual SNMP request: for `walk[]`, which may send many GetBulk/GetNext requests, the count is reset before every request, so timeouts on different requests do not add up. [User macros](../macros/user_macros.md) are supported.  Possible values: `0`â`100` (`0` - disable retries). Default: `5`. |
| contextname | string | SNMPv3 context name. Supported for SNMPv3 items. |
| securityname | string | SNMPv3 security name. Supported for SNMPv3 items. |
| securitylevel | string | SNMPv3 security level. Supported for SNMPv3 items. Possible values:[1](#footnotes) NOAUTHNOPRIV (0, default), AUTHNOPRIV (1), AUTHPRIV (2). |
| authprotocol | string | SNMPv3 authentication protocol. Supported for SNMPv3 items. Possible values:[1](#footnotes) MD5 (0, default), SHA1 (1), SHA224 (2), SHA256 (3), SHA384 (4), SHA512 (5). |
| authpassphrase | string | SNMPv3 authentication passphrase. Supported for SNMPv3 items. |
| privprotocol | string | SNMPv3 privacy protocol. Supported for SNMPv3 items. Possible values:[1](#footnotes) DES (0, default), AES128 (1), AES192 (2), AES256 (3), AES192C (4), AES256C (5). |
| privpassphrase | string | SNMPv3 privacy passphrase. Supported for SNMPv3 items. |
| bulk | string | Use bulk requests for SNMP. Possible values:[1](#footnotes) NO (0), YES (1, default). |
| interface\_ref | | string | Interface reference name to be used in items (format: `if<N>`). |

See also: [Host interface object](../../api/reference/hostinterface/object.md) (refer to the relevant property with a matching name).

#### Host items

```
zabbix_export:
  (...)
  hosts:
    - host: 'MySQL server'
      (...)
      items:
        (...)
        - name: 'Binlog cache disk use'
          type: DEPENDENT
          key: mysql.binlog_cache_disk_use
          value_type: FLOAT
          description: 'Number of transactions that used a temporary disk cache because they could not fit in the regular binary log cache, being larger than `binlog_cache_size`.'
          preprocessing: (see table below)
          master_item:
            key: 'mysql.get_status_variables["{$MYSQL.DSN}","{$MYSQL.USER}","{$MYSQL.PASSWORD}"]'
          tags:
            - tag: component
              value: cache
        (...)
        - name: 'Buffer pool utilization'
          type: CALCULATED
          key: mysql.buffer_pool_utilization
          value_type: FLOAT
          units: '%'
          params: |
            ( last(//mysql.innodb_buffer_pool_pages_total) - 
            last(//mysql.innodb_buffer_pool_pages_free) ) / 
            ( last(//mysql.innodb_buffer_pool_pages_total) + 
            ( last(//mysql.innodb_buffer_pool_pages_total) = 0 ) ) * 100 * 
            ( last(//mysql.innodb_buffer_pool_pages_total) > 0 )
          description: 'Ratio of used to total pages in the buffer pool.'
          tags:
            - tag: component
              value: memory
          triggers: (see table below)
        (...)
        - name: Uptime
          type: DEPENDENT
          key: mysql.uptime
          units: uptime
          description: 'Number of seconds that the server has been up.'
          preprocessing: (see table below)
          master_item:
            key: 'mysql.get_status_variables["{$MYSQL.DSN}","{$MYSQL.USER}","{$MYSQL.PASSWORD}"]'
          tags:
            - tag: component
              value: application
          triggers: (see table below)
        (...)
```

| Element | | Type | Description |
| --- | --- | --- | --- |
| name | | string | (required) Item name. |
| type | | string | Item type. Possible values:[1](#footnotes) ZABBIX\_PASSIVE (0, default), TRAP (2), SIMPLE (3), INTERNAL (5), ZABBIX\_ACTIVE (7), EXTERNAL (10), ODBC (11), IPMI (12), SSH (13), TELNET (14), CALCULATED (15), JMX (16), SNMP\_TRAP (17), DEPENDENT (18), HTTP\_AGENT (19), SNMP\_AGENT (20), ITEM\_TYPE\_SCRIPT (21), ITEM\_TYPE\_BROWSER (22), ITEM\_TYPE\_NESTED (23), TELEMETRY\_QUERY (24). |
| snmp\_oid | | string | (required for SNMP\_AGENT items) SNMP object ID. |
| key | | string | (required) Item key. |
| delay | | string | Update interval of the item. Default: 1m. The value will always be 0 for TRAP items. |
| history | | string | Time period (using [time suffix](../../appendix/suffixes.md#time-suffixes), [user macro](../macros/user_macros.md) or [LLD macro](../macros/lld_macros.md)) of how long the history data should be stored. Default: 31d. |
| trends | | string | Time period (using [time suffix](../../appendix/suffixes.md#time-suffixes), [user macro](../macros/user_macros.md) or [LLD macro](../macros/lld_macros.md)) of how long the trends data should be stored. Default: 365d. |
| status | | string | Item status. Possible values:[1](#footnotes) ENABLED (0, default), DISABLED (1). |
| value\_type | | string | Received value type. Possible values:[1](#footnotes) FLOAT (0), CHAR (1), LOG (2), UNSIGNED (3, default), TEXT (4), BINARY (5), JSON (6). |
| allowed\_hosts | | string | List of comma-delimited IP addresses of hosts allowed to send data for the item. Supported for TRAP and HTTP\_AGENT items. |
| units | | string | Received value units (bps, B, etc.). |
| params | | text | Additional parameters depending on the type of the item (executed script for SSH and TELNET items; SQL query for ODBC items; formula for CALCULATED items; the script for ITEM\_TYPE\_SCRIPT and ITEM\_TYPE\_BROWSER items). |
| ipmi\_sensor | | string | IPMI sensor. Supported for IPMI items. |
| authtype | | string | Authentication type. Supported for SSH and HTTP\_AGENT items. Possible values for SSH items:[1](#footnotes) PASSWORD (0, default), PUBLIC\_KEY (1). Possible values for HTTP\_AGENT items:[1](#footnotes) NONE (0, default), BASIC (1), NTLM (2), Kerberos (3), or Digest (4). |
| username | | string | (required for SSH and TELNET items) Username for authentication. Supported for SIMPLE, ODBC, JMX and HTTP\_AGENT items. When used for JMX items, `password` (see below) should also be specified or both elements should be left blank. |
| password | | string | (required for SSH and TELNET items) Password for authentication. Supported for SIMPLE, ODBC, JMX and HTTP\_AGENT items. When used for JMX items, `username` (see above) should also be specified or both elements should be left blank. |
| publickey | | string | (required for SSH items) Name of the public key file. |
| privatekey | | string | (required for SSH items) Name of the private key file. |
| description | | text | Item description. |
| inventory\_link | | string | Host inventory field that is populated by the item. Possible values:[1](#footnotes) NONE (0), ALIAS (4), etc. (see [Host inventory](../../api/reference/host/object.md#host-inventory) for supported fields). |
| valuemap | |  | Root element for item value maps. |
|  | name | string | (required) Name of the value map to use for the item. |
| logtimefmt | | string | Format of the time in log entries. Supported for items of LOG value type. |
| preprocessing | |  | Root element for item value preprocessing. |
|  | step |  | Root element for [host item value preprocessing steps](#host-item-value-preprocessing-steps). |
| interface\_ref | | string | Reference to the host interface (format: `if<N>`). |
| jmx\_endpoint | | string | JMX endpoint. Supported for JMX items. |
| master\_item | |  | (required for DEPENDENT items) Root element for dependent item's master item. |
|  | key | string | (required) Dependent item's master item key. |
| timeout | | string | Item data polling request timeout. Supported for the [Timeouts](../../web_interface/frontend_sections/administration/general.md#timeouts) list of item types. |
| url | | string | (required for HTTP\_AGENT items) URL string. |
| query\_fields | |  | Root element for query parameters. Supported for HTTP\_AGENT items. |
|  | name | string | (required for HTTP\_AGENT items) Query parameter name. |
| value | string | Query parameter value. Supported for HTTP\_AGENT items. |
| parameters | |  | Root element for user-defined parameters. Supported for ITEM\_TYPE\_SCRIPT and ITEM\_TYPE\_BROWSER items. |
|  | name | string | (required for ITEM\_TYPE\_SCRIPT and ITEM\_TYPE\_BROWSER items) User-defined parameter name. |
| value | string | User-defined parameter value. Supported for ITEM\_TYPE\_SCRIPT and ITEM\_TYPE\_BROWSER items. |
| posts | | string | HTTP(S) request body data. Supported for HTTP\_AGENT items. |
| status\_codes | | string | Ranges of required HTTP status codes, separated by commas. Supported for HTTP\_AGENT items. |
| follow\_redirects | | string | Follow response redirects while polling data. Supported for HTTP\_AGENT items. Possible values:[1](#footnotes) NO (0), YES (1, default). |
| post\_type | | string | Type of post data body. Supported for HTTP\_AGENT items. Possible values:[1](#footnotes) RAW (0, default), JSON (2), XML (3). |
| http\_proxy | | string | HTTP(S) proxy connection string. Supported for HTTP\_AGENT items. |
| headers | |  | Root element for HTTP(S) request headers. Supported for HTTP\_AGENT items. |
|  | name | string | (required for HTTP\_AGENT items) Header name. |
| value | string | (required for HTTP\_AGENT items) Header value. |
| retrieve\_mode | | string | What part of response should be stored. Supported for HTTP\_AGENT items. Possible values:[1](#footnotes) BODY (0, default), HEADERS (1), BOTH (2). |
| request\_method | | string | Request method type. Supported for HTTP\_AGENT items. Possible values:[1](#footnotes) GET (0, default), POST (1), PUT (2), HEAD (3). |
| output\_format | | string | How to process response. Supported for HTTP\_AGENT items. Possible values:[1](#footnotes) RAW (0, default), JSON (1). |
| allow\_traps | | string | Allow the value to be populated in the same way as for a trapper item. Supported for HTTP\_AGENT items. Possible values:[1](#footnotes) NO (0, default), YES (1). |
| ssl\_cert\_file | | string | Public SSL Key file path. Supported for HTTP\_AGENT items. |
| ssl\_key\_file | | string | Private SSL Key file path. Supported for HTTP\_AGENT items. |
| ssl\_key\_password | | string | Password for SSL Key file. Supported for HTTP\_AGENT items. |
| verify\_peer | | string | Whether to validate that the host's certificate is authentic. Supported for HTTP\_AGENT items. Possible values:[1](#footnotes) NO (0, default), YES (1). |
| verify\_host | | string | Whether to validate that the host name for the connection matches the one in the host's certificate. Supported for HTTP\_AGENT items. Possible values:[1](#footnotes) NO (0, default), YES (1). |
| time\_shift | | string | Minimum time between the end of the [query time range](../items/itemtypes/telemetry_query.md#query-time-range) and the current time. Supported for TELEMETRY\_QUERY items. |
| lookback\_limit | | string | How far back (before the end of the [query time range](../items/itemtypes/telemetry_query.md#query-time-range)) starts the query time range if: - There is no previous query to continue from (e.g., on the item's first run). - Continuing from the previous query would make the query time range longer than `lookback_limit` (e.g., because Zabbix server was down). Supported for TELEMETRY\_QUERY items. |
| granularity | | string | The length of a bucket that the [query time range](../items/itemtypes/telemetry_query.md#query-time-range) is split into. Supported for TELEMETRY\_QUERY items. |
| query | |  | (required for TELEMETRY\_QUERY items) Root element for the telemetry query. Defines what the item queries from the data source, how it filters the data, and how it aggregates the result. |
|  | signal\_type | string | (required) [Signal](https://opentelemetry.io/docs/concepts/signals/) type that the item queries. Supported for TELEMETRY\_QUERY items. Possible values:[1](#footnotes) TRACES (0), METRICS (1), LOGS (2). |
| metric\_point\_type | string | (required for METRICS signal type) [Metric point](https://opentelemetry.io/docs/specs/otel/metrics/data-model/#metric-points) type that the item queries. Supported for TELEMETRY\_QUERY items. Possible values:[1](#footnotes) SUM (0), GAUGE (1), HISTOGRAM (2), EXPONENTIAL\_HISTOGRAM (3). |
| columns |  | (required) Root element for telemetry data columns that the item queries.  This element has the following elements: `column (string)` - (required) Name of the telemetry data column that the item queries. `attribute_key (string)` - (required for columns that hold key-value pairs) Name of the key that the item queries, within the column that holds key-value pairs. |
| aggregated\_columns |  | (required) Root element for telemetry data aggregated columns that the item queries.  This element has the following elements: `column (string)` - (required for MIN, MAX, AVG, SUM, and PERCENTILE functions) Name of the telemetry data column that the item queries. `function (string)` - (required) Function that the item applies to the column records. Possible values:[1](#footnotes) MIN (1), MAX (2), AVG (3), COUNT (4), SUM (5), PERCENTILE (8). `parameters (array)` - (required for PERCENTILE functions) Percentile that the item calculates from the column records. `alias (string)` - (required) Unique name for the calculated value, used to identify it in the item value. |
| filter |  | (required) Root element for telemetry query filter for column records in the query.  This element has the following elements: `evaltype (string)` - (required) Filter condition evaluation method. Possible values:[1](#footnotes) AND\_OR (0), AND (1), OR (2), FORMULA (3). `formula (string)` - (required for FORMULA evaluation methods) User-defined expression to be used for evaluating conditions of filters with a custom expression. `conditions (string)` - (required) Root element for telemetry data filter conditions a record in a telemetry data column must meet.  The `conditions` element has the following elements: `column (string)` - (required) Name of the telemetry data column that the filter conditions apply to. `attribute_key (string)` - (required for columns that hold key-value pairs) Name of the key that the condition applies to, within the column that holds key-value pairs. `operator (string)` - (required) Filter condition [operator](../items/itemtypes/telemetry_query.md). Possible values for columns that hold text values:[1](#footnotes) EQUAL (0), NOT\_EQUAL (1), LIKE (2), NOT\_LIKE (3). Possible values for columns that hold numeric values:[1](#footnotes) EQUAL (0), NOT\_EQUAL (1), GREATER\_OR\_EQUAL (5), LESS\_OR\_EQUAL (6). Possible values for columns that hold key-value pairs:[1](#footnotes) EQUAL (0), NOT\_EQUAL (1), EXISTS (12). `formulaid (string)` - (required for FORMULA evaluation methods) Arbitrary unique ID that is used to reference the condition from a custom expression. `value (string)` - (required for EQUAL, NOT\_EQUAL, LIKE, NOT\_LIKE, GREATER\_OR\_EQUAL, and LESS\_OR\_EQUAL operations) Value to compare with. |
| tags | |  | Root element for item tags. |
|  | tag | string | (required) Tag name. |
| value | string | Tag value. |
| triggers | |  | Root element for [host item triggers](#host-item-triggers). |

See also: [Item object](../../api/reference/item/object.md) (refer to the relevant property with a matching name).

##### Host item value preprocessing steps

```
zabbix_export:
  (...)
  hosts:
    - host: 'MySQL server'
      (...)
      items:
        (...)
        - name: 'Binlog cache disk use'
          (...)
          preprocessing:
            - type: JSONPATH
              parameters:
                - $.Binlog_cache_disk_use
            - type: DISCARD_UNCHANGED_HEARTBEAT
              parameters:
                - 6h
          (...)
```

| Element | | Type | Description |
| --- | --- | --- | --- |
| type | | string | (required) The item value preprocessing step type. Possible values:[1](#footnotes) MULTIPLIER (1), RTRIM (2), LTRIM (3), TRIM (4), REGEX (5), BOOL\_TO\_DECIMAL (6), OCTAL\_TO\_DECIMAL (7), HEX\_TO\_DECIMAL (8), SIMPLE\_CHANGE (9, calculated: received value - previous value), CHANGE\_PER\_SECOND (10, calculated: (received value - previous value)/(time now - time of last check)), XMLPATH (11), JSONPATH (12), IN\_RANGE (13), MATCHES\_REGEX (14), NOT\_MATCHES\_REGEX (15), CHECK\_JSON\_ERROR (16), CHECK\_XML\_ERROR (17), CHECK\_REGEX\_ERROR (18), DISCARD\_UNCHANGED (19), DISCARD\_UNCHANGED\_HEARTBEAT (20), JAVASCRIPT (21), PROMETHEUS\_PATTERN (22), PROMETHEUS\_TO\_JSON (23), CSV\_TO\_JSON (24), STR\_REPLACE (25), CHECK\_NOT\_SUPPORTED (26), XML\_TO\_JSON (27), SNMP\_WALK\_VALUE (28), SNMP\_WALK\_TO\_JSON (29), SNMP\_GET\_VALUE (30). |
| parameters | |  | (required) Root element for parameters of the item value preprocessing step. |
|  | parameter | string | Individual parameter of the item value preprocessing step. |
| error\_handler | | string | Action type used in case of preprocessing step failure. Possible values:[1](#footnotes) ORIGINAL\_ERROR (0, default), DISCARD\_VALUE (1), CUSTOM\_VALUE (2), CUSTOM\_ERROR (3). |
| error\_handler\_params | | string | Error handler parameters. |

See also: [Item preprocessing object](../../api/reference/item/object.md#item-preprocessing) (refer to the relevant property with a matching name).

##### Host item triggers

```
zabbix_export:
  (...)
  hosts:
    - host: 'MySQL server'
      (...)
      items:
        (...)
        - name: Uptime
          (...)
          triggers:
            - expression: 'nodata(/MySQL server/mysql.uptime,30m)=1'
              name: 'MySQL: Failed to fetch info data'
              event_name: 'MySQL: Failed to fetch info data (or no data for 30m)'
              priority: INFO
              description: 'Zabbix has not received any data for items for the last 30 minutes.'
              dependencies:
                - name: 'MySQL: Service is down'
                  expression: 'last(/MySQL server/mysql.ping["{$MYSQL.DSN}","{$MYSQL.USER}","{$MYSQL.PASSWORD}"])=0'
              tags:
                - tag: scope
                  value: availability
            - expression: 'last(/MySQL server/mysql.uptime)<10m'
              name: 'MySQL: Service has been restarted'
              event_name: 'MySQL: Service has been restarted (uptime < 10m)'
              priority: INFO
              description: 'MySQL uptime is less than 10 minutes.'
              tags:
                - tag: scope
                  value: notice
        (...)
```

| Element | | Type | Description |
| --- | --- | --- | --- |
| uuid | | string | (required) Unique identifier for this trigger. |
| expression | | string | (required) Trigger expression. |
| recovery\_mode | | string | Basis for generating OK events. Possible values:[1](#footnotes) EXPRESSION (0, default), RECOVERY\_EXPRESSION (1), NONE (2). |
| recovery\_expression | | string | Trigger recovery expression. |
| correlation\_mode | | string | Correlation mode (no event correlation or event correlation by tag). Possible values:[1](#footnotes) DISABLED (0, default), TAG\_VALUE (1). |
| correlation\_tag | | string | The tag name to be used for event correlation. |
| name | | string | (required) Trigger name. |
| event\_name | | string | Event name. |
| opdata | | string | Operational data. |
| url\_name | | string | Label for the URL associated with the trigger. |
| url | | string | URL associated with the trigger. |
| status | | string | Trigger status. Possible values:[1](#footnotes) ENABLED (0, default), DISABLED (1). |
| priority | | string | Trigger severity. Possible values:[1](#footnotes) NOT\_CLASSIFIED (0, default), INFO (1), WARNING (2), AVERAGE (3), HIGH (4), DISASTER (5). |
| description | | text | Trigger description. |
| type | | string | Event generation type (single problem event or multiple problem events). Possible values:[1](#footnotes) SINGLE (0, default), MULTIPLE (1). |
| manual\_close | | string | Manual closing of problem events. Possible values:[1](#footnotes) NO (0, default), YES (1). |
| dependencies | |  | Root element for dependencies. |
|  | name | string | (required) Dependency trigger name. |
| expression | string | (required) Dependency trigger expression. |
| recovery\_expression | string | Dependency trigger recovery expression. |
| tags | |  | Root element for trigger tags. |
|  | tag | string | (required) Tag name. |
| value | string | Tag value. |

See also: [Trigger object](../../api/reference/trigger/object.md) (refer to the relevant property with a matching name).

#### Host low-level discovery rules

```
zabbix_export:
  (...)
  hosts:
    - host: 'MySQL server'
      (...)
      discovery_rules:
        - name: 'Database discovery'
          key: 'mysql.db.discovery["{$MYSQL.DSN}","{$MYSQL.USER}","{$MYSQL.PASSWORD}"]'
          delay: 1h
          filter: (see table below)
          description: 'Scanning databases in DBMS.'
          interface_ref: if1
          item_prototypes:
            - name: 'Size of database {#DATABASE}'
              key: 'mysql.db.size["{$MYSQL.DSN}","{$MYSQL.USER}","{$MYSQL.PASSWORD}","{#DATABASE}"]'
              delay: 5m
              units: B
              description: 'Database size.'
              preprocessing:
                - type: DISCARD_UNCHANGED_HEARTBEAT
                  parameters:
                    - 1h
              interface_ref: if1
              tags:
                - tag: component
                  value: storage
                - tag: database
                  value: '{#DATABASE}'
          lld_macro_paths:
            - lld_macro: '{#DATABASE}'
              path: $.Database
          preprocessing:
            - type: DISCARD_UNCHANGED_HEARTBEAT
              parameters:
                - 1d
        (...)
```

Most host low-level discovery rule elements are the same as for [host items](#host-items).
The table below describes those elements that differ from host items.

| Element | | Type | Description |
| --- | --- | --- | --- |
| type | | string | Item type. Possible values:[1](#footnotes) ZABBIX\_PASSIVE (0, default), TRAP (2), SIMPLE (3), INTERNAL (5), ZABBIX\_ACTIVE (7), EXTERNAL (10), ODBC (11), IPMI (12), SSH (13), TELNET (14), JMX (16), DEPENDENT (18), HTTP\_AGENT (19), SNMP\_AGENT (20), ITEM\_TYPE\_SCRIPT (21), ITEM\_TYPE\_BROWSER (22), TELEMETRY\_QUERY (24). |
| key | | string | (required) The low-level discovery rule key. |
| filter | |  | Root element for [host low-level discovery rule filters](#host-lowlevel-discovery-rule-filters). |
| lifetime | | string | Time period (using seconds, [time suffix](../../appendix/suffixes.md#time-suffixes), or [user macro](../macros/user_macros.md)), after which no longer discovered resources will be deleted. Default: 7d. |
| lifetime\_type | | string | Scenario for deleting lost LLD resources. Possible values: DELETE\_NEVER, DELETE\_IMMEDIATELY, DELETE\_AFTER. |
| enabled\_lifetime | | string | Time period (using seconds, [time suffix](../../appendix/suffixes.md#time-suffixes), or [user macro](../macros/user_macros.md)), after which no longer discovered resources will be disabled. |
| enabled\_lifetime\_type | | string | Scenario for disabling lost LLD resources. Possible values: DISABLE\_NEVER, DISABLE\_IMMEDIATELY, DISABLE\_AFTER. |
| item\_prototypes | |  | Root element for host item prototype elements, which are the same as for [host items](#host-items). |
| trigger\_prototypes | |  | Root element for host trigger prototype elements, which are the same as for [host item triggers](#host-item-triggers). |
| graph\_prototypes | |  | Root element for host graph prototypes, which are the same as for [host graphs](#host-graphs). |
| host\_prototypes | |  | Root element for host prototypes, which are the same as for [hosts](#hosts-element). |
| parent\_discovery\_rule | |  | Root element for the parent low-level discovery rule (or rule prototype) of the low-level discovery rule prototype. This property denotes that it is an LLD rule prototype, direct child of the referenced rule/rule prototype. |
|  | key | string | (required) The parent low-level discovery rule (or rule prototype) key. |
| master\_item | | string | (required for DEPENDENT rules) Root element for the dependent rule's master item. |
| lld\_macro\_paths | |  | Root element for low-level discovery rule macro paths. |
|  | lld\_macro | string | (required) Low-level discovery rule macro name. |
| path | string | (required) Selector for value, which will be assigned to the corresponding macro. |
| preprocessing | |  | Root element for low-level discovery rule value preprocessing. |
|  | step |  | Root element for low-level discovery rule value preprocessing step elements, which are the same as for [host item value preprocessing steps](#host-item-value-preprocessing-steps), except with fewer possible values. See also: [LLD rule preprocessing object](../../api/reference/discoveryrule/object.md#lld-rule-preprocessing). |
| overrides | |  | Root element for low-level discovery rule override rules. |
|  | name | string | (required) Unique override name. |
| step | string | (required) Unique order number of the override. |
| stop | string | Stop processing next overrides if matches. |
| filter |  | Root element for low-level discovery rule override rule filter elements, which are the same as for [host low-level discovery rule filters](#host-lowlevel-discovery-rule-filters). |
| operations |  | Root element for [host low-level discovery rule override operations](#host-lowlevel-discovery-rule-override-operations). |

See also: [LLD rule object](../../api/reference/discoveryrule/object.md) (refer to the relevant property with a matching name).

##### Host low-level discovery rule filters

```
zabbix_export:
  (...)
  hosts:
    - host: 'MySQL server'
      (...)
      discovery_rules:
        - name: 'Database discovery'
          (...)
          filter:
            evaltype: AND
            conditions:
              - macro: '{#DATABASE}'
                value: '{$MYSQL.DBNAME.MATCHES}'
              - macro: '{#DATABASE}'
                value: '{$MYSQL.DBNAME.NOT_MATCHES}'
                operator: NOT_MATCHES_REGEX
          (...)
```

| Element | | Type | Description |
| --- | --- | --- | --- |
| evaltype | | string | Filter condition evaluation method. Possible values:[1](#footnotes) AND\_OR (0, default), AND (1), OR (2), FORMULA (3). |
| formula | | string | Custom calculation formula for filter conditions. |
| conditions | |  | Root element for filter conditions. |
|  | macro | string | (required) The name of the low-level discovery macro to perform the check on. |
| value | string | Value to compare with. |
| operator | string | Condition operator. Possible values:[1](#footnotes) MATCHES\_REGEX (8, default), NOT\_MATCHES\_REGEX (9), EXISTS (12), NOT\_EXISTS (13). |
| formulaid | string | (required if `evaltype` is set to `FORMULA`) Arbitrary unique ID that is used to reference a condition from the custom expression. Can only contain capital-case letters. |

See also: [LLD rule filter object](../../api/reference/discoveryrule/object.md#lld-rule-filter) (refer to the relevant property with a matching name).

##### Host low-level discovery rule override operations

| Element | | Type | Description |
| --- | --- | --- | --- |
| operationobject | | string | Object to which the operation is applied. Possible values:[1](#footnotes) ITEM\_PROTOTYPE (0), TRIGGER\_PROTOTYPE (1), GRAPH\_PROTOTYPE (2), HOST\_PROTOTYPE (3), DISCOVERY\_PROTOTYPE (4). |
| operator | | string | Override condition operator. Possible values:[1](#footnotes) EQUAL (1), NOT\_EQUAL (2), LIKE (3), NOT\_LIKE (4), REGEXP (5), NOT\_REGEXP (6). |
| value | | string | A regular expression or a string for the override condition operator. |
| status | | string | Status of the object upon the override operation. |
| discover | | string | Whether the object is added as a result of the discovery. |
| delay | | string | Update interval set for the item prototype upon the override operation. |
| history | | string | History storage period set for the item prototype upon the override operation. |
| trends | | string | Trend storage period set for the item prototype upon the override operation. |
| severity | | string | Trigger prototype severity set upon the override operation. |
| tags | |  | Root element for the tags set for the object upon the override operation. |
|  | tag | string | (required) Tag name. |
| value | string | Tag value. |
| templates | |  | Root element for the templates linked to the host prototype upon the override operation. |
|  | name | string | (required) Template name. |
| inventory\_mode | | string | Host prototype inventory mode set upon the override operation. |

See also: [LLD rule override operation object](../../api/reference/discoveryrule/object.md#lld-rule-override-operation) (refer to the relevant property with a matching name).

#### Host web scenarios

| Element | | Type | Description |
| --- | --- | --- | --- |
| uuid | | string | (required) Unique identifier for this web scenario. |
| name | | string | (required) Web scenario name. |
| delay | | string | Frequency (using seconds, [time suffix](../../appendix/suffixes.md#time-suffixes), or [user macro](../macros/user_macros.md)) of executing web scenario. Default: 1m. |
| attempts | | integer | The number of attempts for executing web scenario steps. Possible values: 1-10 (default: 1). |
| agent | | string | Client agent. Zabbix will pretend to be the selected browser. This is useful when a website returns different content for different browsers. Default: Zabbix. |
| http\_proxy | | string | Proxy that will be used by the web scenario given as: `http://[username[:password]@]proxy.example.com[:port]` |
| variables | |  | Root element for web scenario variables that may be used in scenario steps. |
|  | name | string | (required) Variable name. |
| value | text | (required) Variable value. |
| headers | |  | Root element for HTTP headers to be sent when performing a request. Headers should be listed using the same syntax as they would appear in the HTTP protocol. |
|  | name | string | (required) Header name. |
| value | text | (required) Header value. |
| status | | string | Web scenario status. Possible values:[1](#footnotes) ENABLED (0, default), DISABLED (1). |
| authentication | | string | Authentication method. Possible values:[1](#footnotes) NONE (0, default), BASIC (1), NTLM (2), Kerberos (3), or Digest (4). |
| http\_user | | string | User name used for BASIC (HTTP), NTLM, Kerberos, or Digest authentication. |
| http\_password | | string | Password used for BASIC (HTTP), NTLM, Kerberos, or Digest authentication. |
| verify\_peer | | string | Verify the SSL certificate of the web server. Possible values:[1](#footnotes) NO (0, default), YES (1). |
| verify\_host | | string | Verify that the *Common Name* field or the *Subject Alternate Name* field of the web server certificate matches. Possible values:[1](#footnotes) NO (0, default), YES (1). |
| ssl\_cert\_file | | string | Name of the SSL certificate file used for client authentication (must be in PEM format). |
| ssl\_key\_file | | string | Name of the SSL private key file used for client authentication (must be in PEM format). |
| ssl\_key\_password | | string | SSL private key file password. |
| steps | |  | (required) Root element for [host web scenario steps](#host-web-scenario-steps). |
| tags | |  | Root element for web scenario tags. |
|  | tag | string | (required) Tag name. |
| value | string | Tag value. |

See also: [Web scenario object](../../api/reference/httptest/object.md) (refer to the relevant property with a matching name).

##### Host web scenario steps

| Element | | Type | Description |
| --- | --- | --- | --- |
| name | | string | (required) Web scenario step name. |
| url | | string | (required) URL for monitoring. |
| query\_fields | |  | Root element for query parameters (an array of HTTP fields to be added to the URL when performing a request). |
|  | name | string | (required) Query parameter name. |
| value | string | Query parameter value. |
| posts | |  | Root element for HTTP POST variables (a string (raw post data) or an array of HTTP fields (form field data)). |
|  | name | string | (required) Post field name. |
| value | string | (required) Post field value. |
| variables | |  | Root element of step-level variables (macros) that should be applied after this step. If the variable value has a 'regex:' prefix, then its value is extracted from the data returned by this step according to the regular expression pattern following the 'regex:' prefix |
|  | name | string | (required) Variable name. |
| value | text | (required) Variable value. |
| headers | |  | Root element for HTTP headers to be sent when performing a request. |
|  | name | string | (required) Header name. |
| value | text | (required) Header value. |
| follow\_redirects | | string | Follow HTTP redirects. Possible values:[1](#footnotes) NO (0), YES (1, default). |
| retrieve\_mode | | string | HTTP response retrieve mode. Possible values:[1](#footnotes) BODY (0, default), HEADERS (1), BOTH (2). |
| timeout | | string | Timeout (using seconds, [time suffix](../../appendix/suffixes.md#time-suffixes), or [user macro](../macros/user_macros.md)) of step execution. Default: 15s. |
| required | | string | Text that must be present in the response (ignored if empty). |
| status\_codes | | string | A comma-delimited list of accepted HTTP status codes (e.g., `200-201,210-299`; ignored if empty). |

See also: [Web scenario step object](../../api/reference/httptest/object.md#scenario-step) (refer to the relevant property with a matching name).

#### Host graphs

```
zabbix_export:
  (...)
  graphs:
    - name: 'MySQL: Bandwidth'
      graph_items: (see table below)
    (...)
```

| Element | | Type | Description |
| --- | --- | --- | --- |
| uuid | | string | Unique identifier of the graph. |
| name | | string | (required) Graph name. |
| width | | integer | Graph width, in pixels. Used for preview and for pie/exploded graphs. Possible values:[1](#footnotes) 20-65535 (default: 900). |
| height | | integer | Graph height, in pixels. Used for preview and for pie/exploded graphs. Possible values:[1](#footnotes) 20-65535 (default: 900). |
| yaxismin | | double | Value of Y axis minimum. Supported for FIXED minimum value of Y axis. Default: 0. |
| yaxismax | | double | Value of Y axis maximum. Supported for FIXED maximum value of Y axis. Default: 100. |
| show\_work\_period | | string | Highlight non-working hours. Supported for NORMAL and STACKED graphs. Possible values:[1](#footnotes) NO (0), YES (1, default). |
| show\_triggers | | string | Display simple trigger values as a line. Supported for NORMAL and STACKED graphs. Possible values:[1](#footnotes) NO (0), YES (1, default). |
| type | | string | Graph type. Possible values:[1](#footnotes) NORMAL (0, default), STACKED (1), PIE (2), EXPLODED (3). |
| show\_legend | | string | Display graph legend. Possible values:[1](#footnotes) NO (0), YES (1, default). |
| show\_3d | | string | Enable 3D style. Supported for NORMAL and STACKED graphs. Possible values:[1](#footnotes) NO (0, default), YES (1). |
| percent\_left | | double | Show the percentile line for left axis. Supported for NORMAL graphs. Default: 0. |
| percent\_right | | double | Show the percentile line for right axis. Supported for NORMAL graphs. Default: 0. |
| ymin\_type\_1 | | string | Minimum value of Y axis. Supported for NORMAL and STACKED graphs. Possible values:[1](#footnotes) CALCULATED (0, default), FIXED (1), ITEM (2). |
| ymin\_item\_1 | |  | (required if `ymin_type_1` is set to `ITEM`) Root element for individual item details. |
|  | host | string | (required) Item host. |
| key | string | (required) Item key. |
| ymax\_type\_1 | | string | Maximum value of Y axis. Supported for NORMAL and STACKED graphs. Possible values:[1](#footnotes) CALCULATED (0, default), FIXED (1), ITEM (2). |
| ymax\_item\_1 | |  | (required if `ymax_type_1` is set to `ITEM`) Root element for individual item details. |
|  | host | string | (required) Item host. |
| key | string | (required) Item key. |
| graph\_items | |  | (required) Root element for [host graph items](#host-graph-items). |

See also: [Graph object](../../api/reference/graph/object.md) (refer to the relevant property with a matching name).

##### Host graph items

```
zabbix_export:
  (...)
  graphs:
    - name: 'MySQL: Bandwidth'
      graph_items:
        - drawtype: GRADIENT_LINE
          color: 199C0D
          item:
            host: 'MySQL server'
            key: mysql.bytes_received.rate
        - sortorder: '1'
          drawtype: GRADIENT_LINE
          color: F63100
          item:
            host: 'MySQL server'
            key: mysql.bytes_sent.rate
    (...)
```

| Element | | Type | Description |
| --- | --- | --- | --- |
| sortorder | | integer | Draw order. The smaller value is drawn first. Can be used to draw lines or regions behind (or in front of) another. |
| drawtype | | string | Draw style of the graph item. Supported for NORMAL graphs. Possible values:[1](#footnotes) SINGLE\_LINE (0, default), FILLED\_REGION (1), BOLD\_LINE (2), DOTTED\_LINE (3), DASHED\_LINE (4), GRADIENT\_LINE (5). |
| color | | string | Element color (6 symbols, hex). |
| yaxisside | | string | Side of the graph where the graph item's Y scale will be drawn. Supported for NORMAL and STACKED graphs. Possible values:[1](#footnotes) LEFT (0, default), RIGHT (1). |
| calc\_fnc | | string | Data to draw if more than one value exists for an item. Possible values:[1](#footnotes) MIN (1), AVG (2, default), MAX (4), ALL (7; minimum, average, and maximum; supported for simple graphs), LAST (9, supported for pie/exploded graphs). |
| type | | string | Graph item type. Possible values:[1](#footnotes) SIMPLE (0, default), GRAPH\_SUM (2; value of the item represents the whole pie; supported for pie/exploded graphs). |
| item | |  | (required) Individual item. |
|  | host | string | (required) Item host. |
| key | string | (required) Item key. |

See also: [Graph item object](../../api/reference/graphitem/object.md) (refer to the relevant property with a matching name).

#### Host value maps

```
zabbix_export:
  (...)
  hosts:
    - host: 'MySQL server'
      (...)
      valuemaps:
        - name: Example value map
          mappings:
            - value: '1'
              newvalue: Example value
  (...)
```

| Element | | Type | Description |
| --- | --- | --- | --- |
| uuid | | string | (required) Unique identifier for this value map. |
| name | | string | (required) Value map name. |
| mapping | |  | Root element for mappings. |
|  | type | string | Mapping match type. Possible values:[1](#footnotes) EQUAL (0, default), GREATER\_OR\_EQUAL (2), LESS\_OR\_EQUAL (3), IN\_RANGE (4), REGEXP (5), DEFAULT (6). |
| value | string | Original value. |
| newvalue | string | (required) Value to which the original value is mapped to. |

See also: [Value map object](../../api/reference/valuemap/object.md) (refer to the relevant property with a matching name).

## Footnotes

1 API integer values in brackets, for example, ENABLED (0), are mentioned only for reference.
For more information, see the linked API object page in the table entry or at the end of each section.
