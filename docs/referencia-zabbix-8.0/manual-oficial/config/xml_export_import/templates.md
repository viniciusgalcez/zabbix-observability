<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/xml_export_import/templates | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/xml_export_import/templates> · Zabbix 8.0 · capturado em 2026-12-18

# Templates

#### Overview

Templates are [exported](../xml_export_import.md) with many related objects and object relations.

Template export contains:

- Linked template groups
- Linked host groups (if used in [host prototype](../../discovery/low_level_discovery/host_prototypes.md) configuration)
- Template data
- Linkage to other templates
- Linkage to template groups
- Directly linked items
- Directly linked triggers
- Directly linked graphs
- Directly linked dashboards
- Directly linked discovery rules with all prototypes
- Directly linked web scenarios
- Value maps

#### Exporting

To export templates, do the following:

1. Go to *Data collection* > *Templates*.
2. Mark the checkboxes of the templates to export.
3. Click *Export* below the list to export in the default YAML format, or click the arrow to select a different export format.

![](https://www.zabbix.com/documentation/current/assets/en/manual/xml_export_import/export_templates.png)

Depending on the selected format, templates are exported to a local file with a default name:

- `zabbix_export_templates.yaml` - in YAML export;
- `zabbix_export_templates.xml` - in XML export;
- `zabbix_export_templates.json` - in JSON export.

#### Importing

To import templates, do the following:

1. Go to *Data collection* > *Templates*.
2. Click *Import* in the upper-right corner.
3. Select the import file.
4. Mark the checkboxes of the import rules you want to apply (see below).
5. Click *Import* in the lower-right corner of the configuration form.

![](https://www.zabbix.com/documentation/current/assets/en/manual/xml_export_import/import_templates.png)

If you mark the *Advanced options* checkbox, a detailed list of all importable elements will be displayed - mark or unmark each import rule as required.

If you click the checkbox in the *All* row, all elements below it will be marked/unmarked.

Import rules:

| Rule | Description |
| --- | --- |
| *Update existing* | Existing elements will be updated using data from the import file. Otherwise, they will not be updated. |
| *Create new* | New elements will be created using data from the import file. Otherwise, they will not be created. |
| *Delete missing* | Existing elements not present in the import file will be removed. Otherwise, they will not be removed. If *Delete missing* is marked for *Template linkage*, current template linkage not present in the import file will be unlinked. Entities (items, triggers, graphs, etc.) inherited from the unlinked templates will not be removed (unless the *Delete missing* option is selected for each entity as well). |

If templates with the same names already exist, the *Delete missing* options should be checked when importing to achieve a clean import.
This way, the old items that are no longer in the updated template will be removed (note that it will mean losing history of these old items).

On the next screen, you will be able to view the content of a template being imported.
If this is a new template, all elements will be listed in green.
If updating an existing template, new template elements will be highlighted in green; removed template elements will be highlighted in red; elements that have not changed will be listed on a gray background.

![](https://www.zabbix.com/documentation/current/assets/en/manual/xml_export_import/import_templates_details.png)

The menu on the left can be used to navigate through the list of changes.
The *Updated* section highlights all changes made to existing template elements.
The *Added* section lists new template elements.
The elements in each section are grouped by element type; click the gray arrow to expand or collapse the group of elements.

![](https://www.zabbix.com/documentation/current/assets/en/manual/xml_export_import/import_templates_menu.png)

Review template changes and then click *Import* to perform the template import.
A success or failure message of the import will be displayed in the frontend.

## Export format

When a template is exported, Zabbix generates a structured YAML, JSON, or XML format.
The export includes template elements, such as template metadata, items, macros, triggers, dashboards, and more.

Each element serves a specific purpose and may contain nested elements.

The following sections describe each element in the export format.
The examples use the [Linux by Zabbix agent](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/os/linux/template_os_linux.yaml) template.

An ellipsis `(...)` indicates elements omitted for brevity.
The note `(see table below)` is used when the element is explained in more detail in later sections.

## Template metadata

```
zabbix_export:
  version: '8.0'
  template_groups:
    - uuid: 846977d1dfed4968bc5f8bdb363285bc
      name: 'Templates/Operating systems'
  templates: (see table below)
  triggers: (see table below)
  graphs: (see table below)
```

| Element | | Type | Description |
| --- | --- | --- | --- |
| version | | string | (required) Export version. |
| template\_groups | |  | (required) Root element for template groups. |
|  | uuid | string | (required) Unique identifier for this template group. |
| name | string | (required) Template group name. |
| host\_groups | |  | Root element for host groups that are used by host prototypes. |
|  | uuid | string | (required) Unique identifier for this host group. |
| name | string | (required) Host group name. |
| templates | |  | Root element for [templates](#templates-element). |
| triggers | |  | Root element for template trigger elements, which are the same as for [template item triggers](#template-item-triggers). |
| graphs | |  | Root element for template graph elements, which are the same as for [host graphs](hosts.md#host-graphs). |

### Templates

```
zabbix_export:
  (...)
  templates:
    - uuid: f8f7908280354f2abeed07dc788c3747
      template: 'Linux by Zabbix agent'
      name: 'Linux by Zabbix agent'
      description: |
        This is an official Linux template. It requires Zabbix agent 8.0 or newer. (...)
      wizard_ready: 'YES'
      readme: |
        ## Overview

        This is an official Linux template. It requires Zabbix agent 8.0 or newer. (...)
      vendor:
        name: Zabbix
        version: 8.0-2
      groups:
        - name: 'Templates/Operating systems'
      items: (see table below)
      discovery_rules: (see table below)
      tags:
        - tag: class
          value: os
        - tag: target
          value: linux
      macros:
        - macro: '{$AGENT.TIMEOUT}'
          value: 3m
          description: 'Timeout after which agent is considered unavailable. Works only for agents reachable from Zabbix server/proxy (passive mode).'
          config: (see table below)
        - macro: '{$CPU.UTIL.CRIT}'
          value: '90'
          description: 'Critical threshold of CPU utilization expressed in %.'
          config: (see table below)
        (...)
      dashboards: (see table below)
      valuemaps: (see table below)
    (...)
```

| Element | | Type | Description |
| --- | --- | --- | --- |
| uuid | | string | (required) Unique identifier for this template. |
| template | | string | (required) Unique template name. |
| name | | string | Visible template name. |
| description | | text | Template description. |
| wizard\_ready | | text | Whether the template is available for selection in the [Host Wizard](../hosts/host_wizard.md). Possible values:[1](#footnotes) NO (0, default), YES (1). See also: [Template object](../../api/reference/template/object.md) (`wizard_ready`). |
| readme | | text | Template-specific configuration instructions to display in the [Host Wizard](../hosts/host_wizard.md#configure-host). Supports Markdown formatting. |
| vendor | |  | Root element for template vendor (present if the exported template contains vendor data). |
|  | name | string | (required) Template vendor name. |
| version | string | (required) Template version. For [out-of-the-box templates](../templates_out_of_the_box.md), version is displayed as follows: major version of Zabbix, delimiter ("-"), revision number (increased with each new version of the template, and reset with each major version of Zabbix). For example, 7.0-0, 7.0-3, 8.0-0, 8.0-3. |
| templates | |  | Root element for linked templates. |
|  | name | string | (required) Template name. |
| groups | |  | Root element for template groups. |
|  | name | string | (required) Template group name. |
| items | |  | Root element for [template items](#template-items). |
| discovery\_rules | |  | Root element for [template low-level discovery rules](#template-lowlevel-discovery-rules). |
| httptests | |  | Root element for [template web scenarios](#template-web-scenarios). |
| tags | |  | Root element for template tags. |
|  | tag | string | (required) Tag name. |
| value | string | Tag value. |
| macros | |  | Root element for template user macros. |
|  | macro | string | (required) User macro name. |
| type | string | User macro type. Possible values:[1](#footnotes) TEXT (0, default), SECRET\_TEXT (1), VAULT (2). See also: [User macro object](../../api/reference/usermacro/object.md) (`type`). |
| value | string | User macro value. |
| description | string | User macro description. |
| config |  | Root element for [template macro configuration](#template-macro-configuration) responsible for how the macro is displayed in the [Host Wizard](../hosts/host_wizard.md#configure-host). |
| dashboards | |  | Root element for [template dashboards](#template-dashboards). |
| valuemaps | |  | Root element for [template value maps](#template-value-maps). |

#### Template items

```
zabbix_export:
  (...)
  templates:
    (...)
      items:
        - uuid: f94f9f4699e94c369e6c98b2a2f485ce
          name: 'Zabbix agent ping'
          key: agent.ping
          description: 'The agent always returns "1" for this item. May be used in combination with `nodata()` for the availability check.'
          valuemap:
            name: 'Zabbix agent ping status'
          tags:
            - tag: component
              value: system
        (...)
        - uuid: 58818005e76d46dda14d6592f601ab00
          name: 'Number of installed packages'
          key: system.sw.packages.get
          delay: 1h
          preprocessing: (see table below)
          tags:
            - tag: component
              value: os
          triggers: (see table below)
        - uuid: 403cebed115441369e94d35d070ca7b8
          name: 'Memory utilization'
          type: DEPENDENT
          key: vm.memory.utilization
          value_type: FLOAT
          units: '%'
          description: 'The percentage of used memory is calculated as `100-pavailable`.'
          preprocessing: (see table below)
          master_item:
            key: 'vm.memory.size[pavailable]'
          tags:
            - tag: component
              value: memory
          triggers: (see table below)
        (...)
```

| Element | | Type | Description |
| --- | --- | --- | --- |
| uuid | | string | (required) Unique identifier for this item. |
| name | | string | (required) Item name. |
| type | | string | Item type. Possible values:[1](#footnotes) ZABBIX\_PASSIVE (0, default), TRAP (2), SIMPLE (3), INTERNAL (5), ZABBIX\_ACTIVE (7), EXTERNAL (10), ODBC (11), IPMI (12), SSH (13), TELNET (14), CALCULATED (15), JMX (16), SNMP\_TRAP (17), DEPENDENT (18), HTTP\_AGENT (19), SNMP\_AGENT (20), ITEM\_TYPE\_SCRIPT (21), ITEM\_TYPE\_BROWSER (22), TELEMETRY\_QUERY (24). |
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
|  | step |  | Root element for [template item value preprocessing steps](#template-item-value-preprocessing-steps). |
| jmx\_endpoint | | string | JMX endpoint. Supported for JMX items. |
| master\_item | |  | (required for DEPENDENT items) Root element for dependent item's master item. |
|  | key | string | (required) Dependent item's master item key. |
| timeout | | string | Item data polling request timeout. Supported for [Timeouts](../../web_interface/frontend_sections/administration/general.md#timeouts) list of item types. |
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
| allow\_traps | | string | Allow the value to be populated similarly to the trapper item. Supported for HTTP\_AGENT items. Possible values:[1](#footnotes) NO (0, default), YES (1). |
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
| triggers | | | Root element for [template item triggers](#template-item-triggers). |

See also: [Item object](../../api/reference/item/object.md) (refer to the relevant property with a matching name).

##### Template item value preprocessing steps

```
zabbix_export:
  (...)
  templates:
    (...)
      items:
        (...)
        - uuid: 58818005e76d46dda14d6592f601ab00
          (...)
          preprocessing:
            - type: JSONPATH
              parameters:
                - $.length()
            - type: DISCARD_UNCHANGED_HEARTBEAT
              parameters:
                - 12h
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

##### Template item triggers

```
zabbix_export:
  (...)
  templates:
    (...)
      items:
        (...)
        - uuid: 58818005e76d46dda14d6592f601ab00
          (...)
          triggers:
            - uuid: b950c306394f4b3c902060a8273cbcde
              expression: 'change(/Linux by Zabbix agent/system.sw.packages.get)<>0'
              name: 'Linux: Number of installed packages has been changed'
              priority: WARNING
              manual_close: 'YES'
              tags:
                - tag: scope
                  value: notice
        (...)
        - uuid: 403cebed115441369e94d35d070ca7b8
          (...)
          triggers:
            - uuid: cfd395b1cde74ef18a5e5f840bd5142a
              expression: 'min(/Linux by Zabbix agent/vm.memory.utilization,5m)>{$MEMORY.UTIL.MAX}'
              name: 'Linux: High memory utilization'
              event_name: 'Linux: High memory utilization (>{$MEMORY.UTIL.MAX}% for 5m)'
              priority: AVERAGE
              description: 'The system is running out of free memory.'
              dependencies:
                - name: 'Linux: Lack of available memory'
                  expression: 'max(/Linux by Zabbix agent/vm.memory.size[available],5m)<{$MEMORY.AVAILABLE.MIN} and last(/Linux by Zabbix agent/vm.memory.size[total])>0'
              tags:
                - tag: scope
                  value: capacity
                - tag: scope
                  value: performance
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

#### Template low-level discovery rules

```
zabbix_export:
  (...)
  templates:
    (...)
      discovery_rules:
        - uuid: acfdea9c46ef48c68e6636f43b8f96a2
          name: 'Network interface discovery'
          key: net.if.discovery
          delay: 1h
          filter: (see table below)
          description: 'The discovery of network interfaces.'
          item_prototypes: (see table below)
          trigger_prototypes: (see table below)
          graph_prototypes: (see table below)
        (...)
```

Most template low-level discovery rule elements are the same as for [template items](#template-items).
The table below describes those elements that differ from template items.

| Element | | Type | Description |
| --- | --- | --- | --- |
| type | | string | Item type. Possible values:[1](#footnotes) ZABBIX\_PASSIVE (0, default), TRAP (2), SIMPLE (3), INTERNAL (5), ZABBIX\_ACTIVE (7), EXTERNAL (10), ODBC (11), IPMI (12), SSH (13), TELNET (14), JMX (16), DEPENDENT (18), HTTP\_AGENT (19), SNMP\_AGENT (20), ITEM\_TYPE\_SCRIPT (21), ITEM\_TYPE\_BROWSER (22), TELEMETRY\_QUERY (24). |
| key | | string | (required) The low-level discovery rule key. |
| filter | |  | Root element for [template low-level discovery rule filters](#template-lowlevel-discovery-rule-filters). |
| lifetime | | string | Time period (using seconds, [time suffix](../../appendix/suffixes.md#time-suffixes), or [user macro](../macros/user_macros.md)), after which no longer discovered resources will be deleted. Default: 7d. |
| lifetime\_type | | string | Scenario for deleting lost LLD resources. Possible values: DELETE\_NEVER, DELETE\_IMMEDIATELY, DELETE\_AFTER. |
| enabled\_lifetime | | string | Time period (using seconds, [time suffix](../../appendix/suffixes.md#time-suffixes), or [user macro](../macros/user_macros.md)), after which no longer discovered resources will be disabled. |
| enabled\_lifetime\_type | | string | Scenario for disabling lost LLD resources. Possible values: DISABLE\_NEVER, DISABLE\_IMMEDIATELY, DISABLE\_AFTER. |
| item\_prototypes | |  | Root element for template item prototype elements, which are the same as for [template items](#template-items). |
| trigger\_prototypes | |  | Root element for template trigger prototype elements, which are the same as for [template item triggers](#template-item-triggers). |
| graph\_prototypes | |  | Root element for template graph prototype elements, which are the same as for [host graphs](hosts.md#host-graphs). |
| host\_prototypes | |  | Root element for template host prototype elements, which are the same as for [hosts](hosts.md#hosts-element). |
| parent\_discovery\_rule | |  | Root element for the parent low-level discovery rule (or rule prototype) of the low-level discovery rule prototype. This property denotes that it is an LLD rule prototype, direct child of the referenced rule/rule prototype. |
|  | key | string | (required) The parent low-level discovery rule (or rule prototype) key. |
| master\_item | | string | (required for DEPENDENT rules) Root element for the dependent rule's master item. |
| lld\_macro\_paths | |  | Root element for low-level discovery rule macro paths. |
|  | lld\_macro | string | (required) Low-level discovery rule macro name. |
| path | string | (required) Selector for value, which will be assigned to the corresponding macro. |
| preprocessing | |  | Root element for low-level discovery rule value preprocessing. |
|  | step |  | Root element for low-level discovery rule value preprocessing step elements, which are the same as for [template item value preprocessing steps](#template-item-value-preprocessing-steps), except with fewer possible values. See also: [LLD rule preprocessing object](../../api/reference/discoveryrule/object.md#lld-rule-preprocessing). |
| overrides | |  | Root element for low-level discovery rule override rules. |
|  | name | string | (required) Unique override name. |
| step | string | (required) Unique order number of the override. |
| stop | string | Stop processing next overrides if matches. |
| filter |  | Root element for template low-level discovery rule override rule filter elements, which are the same as for [template low-level discovery rule filters](#template-lowlevel-discovery-rule-filters). |
| operations |  | Root element for [template low-level discovery rule override operations](#template-lowlevel-discovery-rule-override-operations). |

See also: [LLD rule object](../../api/reference/discoveryrule/object.md) (refer to the relevant property with a matching name).

##### Template low-level discovery rule filters

```
zabbix_export:
  (...)
  templates:
    (...)
      discovery_rules:
        - uuid: acfdea9c46ef48c68e6636f43b8f96a2
          (...)
          filter:
            evaltype: AND
            conditions:
              - macro: '{#IFNAME}'
                value: '{$NET.IF.IFNAME.MATCHES}'
              - macro: '{#IFNAME}'
                value: '{$NET.IF.IFNAME.NOT_MATCHES}'
                operator: NOT_MATCHES_REGEX
          (...)
        - uuid: 2bbdc79f082d4c618e01bec625e9c90a
          (...)
          filter:
            evaltype: AND
            conditions:
              - macro: '{#DEVNAME}'
                value: '{$VFS.DEV.DEVNAME.MATCHES}'
              - macro: '{#DEVNAME}'
                value: '{$VFS.DEV.DEVNAME.NOT_MATCHES}'
                operator: NOT_MATCHES_REGEX
              - macro: '{#DEVTYPE}'
                value: disk
          (...)
```

| Element | | Type | Description |
| --- | --- | --- | --- |
| evaltype | | string | Override filter condition evaluation method. Possible values:[1](#footnotes) AND\_OR (0, default), AND (1), OR (2), FORMULA (3). |
| formula | | string | Custom calculation formula for filter conditions. |
| conditions | |  | Root element for filter conditions. |
|  | macro | string | (required) The name of the low-level discovery macro to perform the check on. |
| value | string | Value to compare with. |
| operator | string | Condition operator. Possible values:[1](#footnotes) MATCHES\_REGEX (8, default), NOT\_MATCHES\_REGEX (9). |
| formulaid | string | (required) Arbitrary unique ID that is used to reference a condition from the custom expression. Can only contain capital-case letters. The ID must be defined by the user when modifying filter conditions, but will be generated anew when requesting them afterward. |

See also: [LLD rule filter object](../../api/reference/discoveryrule/object.md#lld-rule-filter) (refer to the relevant property with a matching name).

##### Template low-level discovery rule override operations

| Element | | Type | Description |
| --- | --- | --- | --- |
| operationobject | | string | Object to which the operation is applied. Possible values:[1](#footnotes) ITEM\_PROTOTYPE (0), TRIGGER\_PROTOTYPE (1), GRAPH\_PROTOTYPE (2), HOST\_PROTOTYPE (3). |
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

#### Template web scenarios

| Element | | Type | Description |
| --- | --- | --- | --- |
| uuid | | string | (required) Unique identifier for this web scenario. |
| name | | string | (required) Web scenario name. |
| delay | | string | Frequency (using seconds, [time suffix](../../appendix/suffixes.md#time-suffixes), or [user macro](../macros/user_macros.md)) of executing web scenario. Default: 1m. |
| attempts | | integer | The number of attempts for executing web scenario steps. Possible values:[1](#footnotes) 1-10 (default: 1). |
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
| steps | |  | (required) Root element for [template web scenario steps](#template-web-scenario-steps). |
| tags | |  | Root element for web scenario tags. |
|  | tag | string | (required) Tag name. |
| value | string | Tag value. |

See also: [Web scenario object](../../api/reference/httptest/object.md) (refer to the relevant property with a matching name).

##### Template web scenario steps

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

#### Template macro configuration

```
zabbix_export:
  (...)
  templates:
    - uuid: f8f7908280354f2abeed07dc788c3747
      (...)
      macros:
        - macro: '{$AGENT.TIMEOUT}'
          (...)
          config:
            type: TEXT
            priority: '1'
            label: 'Seconds since the last Zabbix agent seen'
            description: 'Timeout after which agent is considered unavailable.'
        - macro: '{$CPU.UTIL.CRIT}'
          (...)
          config:
            type: TEXT
            priority: '2'
            section_name: Thresholds
            label: 'Threshold of CPU utilization expressed'
            description: 'Critical threshold of CPU utilization expressed in %. In the range from 0 to 100 inclusive.'
            regex: '^-?([0-9]+|(([0-9]+)\.([0-9]+)))$'
        (...)
        - macro: '{$IFCONTROL}'
          (...)
          config:
            type: CHECKBOX
            priority: '19'
            label: 'Interfaces control'
            description: 'Fire a trigger when the interface operational status changes to "Link down".'
            options:
              - checked: '1'
                unchecked: '0'
        (...)
```

| Element | | Type | Description |
| --- | --- | --- | --- |
| type | | string | (required) Type of macro input field. Possible values:[1](#footnotes) NOCONF (0), TEXT (1), LIST (2), CHECKBOX (3). |
| priority | | string | Macro position in the macro list. |
| section\_name | | string | Label of the collapsible section where the macro is grouped. |
| label | | string | (required for TEXT, LIST, CHECKBOX macros) Macro label. |
| description | | text | Macro help text. Supports Markdown formatting. |
| required | | string | Marks the macro as mandatory. Possible values:[1](#footnotes) NO (0), YES (1). Supported for TEXT and LIST macros. |
| regex | | string | Regular expression to validate user input in a textbox field. Supported for TEXT macros. |
| options | |  | Root element for LIST items or CHECKBOX values. |
|  | value | string | (required for LIST macros) LIST item value. |
| text | string | (required for LIST macros) LIST item text. |
| checked | string | (required for CHECKBOX macros) Value representing a checked state. Possible values:[1](#footnotes) 0 (false), 1 (true). Supported for CHECKBOX macros. |
| unchecked | string | (required for CHECKBOX macros) Value representing an unchecked state. Possible values:[1](#footnotes) 0 (false), 1 (true). Supported for CHECKBOX macros. |

See also: [Macro configuration object](../../api/reference/usermacro/object.md#macro-configuration) (refer to the relevant property with a matching name).

#### Template dashboards

```
zabbix_export:
  (...)
  templates:
    (...)
      dashboards:
        - uuid: c689ad3115fd46a4b927d1f70ee2e5a4
          name: Filesystems
          pages:
            - name: Overview
              widgets: (see table below)
        (...)
```

| Element | | Type | Description |
| --- | --- | --- | --- |
| uuid | | string | (required) Unique identifier for this dashboard. |
| name | | string | (required) Template dashboard name. |
| display period | | integer | Display period of dashboard pages. |
| auto\_start | | string | Slideshow auto start. Possible values:[1](#footnotes) NO (0), YES (1, default). |
| pages | |  | Root element for template dashboard pages. |
|  | name | string | Page name. |
| display period | integer | Slideshow interval. |
| sortorder | integer | Page sorting order. |
| widgets | |  | Root element for [template dashboard widgets](#template-dashboard-widgets). |

See also: [Template dashboard object](../../api/reference/templatedashboard/object.md) (refer to the relevant property with a matching name).

##### Template dashboard widgets

```
zabbix_export:
  (...)
  templates:
    (...)
      dashboards:
        - uuid: c689ad3115fd46a4b927d1f70ee2e5a4
          name: Filesystems
          pages:
            - name: Overview
              widgets:
                - type: graphprototype
                  width: '72'
                  height: '5'
                  fields:
                    - type: INTEGER
                      name: columns
                      value: '3'
                    - type: GRAPH_PROTOTYPE
                      name: graphid.0
                      value:
                        host: 'Linux by Zabbix agent'
                        name: 'FS [{#FSTYPE}({#FSNAME})]: Space utilization chart (relative to total)'
                    - type: STRING
                      name: reference
                      value: AAAEB
                - type: graphprototype
                  'y': '5'
                  width: '72'
                  height: '5'
                  fields:
                    - type: INTEGER
                      name: columns
                      value: '1'
                    - type: GRAPH_PROTOTYPE
                      name: graphid.0
                      value:
                        host: 'Linux by Zabbix agent'
                        name: 'FS [{#FSTYPE}({#FSNAME})]: Space usage graph, in % (relative to max available)'
                    - type: STRING
                      name: reference
                      value: AAAEC
        (...)
```

| Element | | Type | Description |
| --- | --- | --- | --- |
| type | | string | (required) Widget type. |
| name | | string | Widget name. |
| x | | integer | Horizontal position from the left side of the template dashboard. Possible values:[1](#footnotes) 0-71. |
| y | | integer | Vertical position from the top of the template dashboard. Possible values:[1](#footnotes) 0-63. |
| width | | integer | Widget width. Possible values:[1](#footnotes) 1-72. |
| height | | integer | Widget height. Possible values:[1](#footnotes) 1-64. |
| hide\_header | | string | Hide widget header. Possible values:[1](#footnotes) NO (0, default), YES (1). |
| fields | |  | Root element for the template dashboard widget fields. |
|  | type | string | (required) Widget field type. Possible values:[1](#footnotes) INTEGER (0), STRING (1), ITEM (4), ITEM\_PROTOTYPE (5), GRAPH (6), GRAPH\_PROTOTYPE (7), MAP (8), SERVICE (9), SLA (10), USER (11), ACTION (12), MEDIA\_TYPE (13). |
| name | string | (required) Widget field name. |
| value | mixed | (required) Widget field value, depending on the field type. |

See also: [Template dashboard widget object](../../api/reference/templatedashboard/object.md#template-dashboard-widget) (refer to the relevant property with a matching name).

#### Template value maps

```
zabbix_export:
  (...)
  templates:
    (...)
      valuemaps:
        - uuid: 8c048c6cca8248f2860c208e8db0f59e
          name: ifOperStatus
          mappings:
            - value: '0'
              newvalue: unknown
            - value: '1'
              newvalue: notpresent
            - value: '2'
              newvalue: down
            - value: '3'
              newvalue: lowerlayerdown
            - value: '4'
              newvalue: testing
            - value: '5'
              newvalue: dormant
            - value: '6'
              newvalue: up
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
