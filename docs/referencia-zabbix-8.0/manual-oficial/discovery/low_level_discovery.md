<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/discovery/low_level_discovery | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/discovery/low_level_discovery> · Zabbix 8.0 · capturado em 2026-12-18

# Low-level discovery

### Overview

Low-level discovery (LLD) automatically discovers entities (e.g., file systems, network interfaces) on a host and creates the corresponding items, triggers, and graphs without manual setup for each.

To use LLD, you create a **discovery rule** that collects JSON data describing entities, and **prototypes** ([item](low_level_discovery/item_prototypes.md), [trigger](low_level_discovery/trigger_prototypes.md), and [graph](low_level_discovery/graph_prototypes.md)) for each entity.

The JSON returned by the rule must be an array of objects, where each object represents one discovered entity using key-value pairs.
For example, a discovery rule with `net.if.discovery` might return:

```
[
  {"{#IFNAME}": "lo"},
  {"{#IFNAME}": "eth0"}
]
```

A corresponding set of items, triggers, and graphs is then created from the prototypesâone per interface (`lo` and `eth0`).

If objects contain keys in the `{#MACRO}` format, those macros are used directly in prototypes.
If not, or if additional/custom macros are required, macros can be [defined manually](#custom-macros) and mapped to JSON fields using JSONPath.

LLD can also create [hosts](low_level_discovery/host_prototypes.md) (e.g., for [virtual machines](../vm_monitoring.md) discovered on a hypervisor) and supports [nested discovery rules](low_level_discovery/discovery_prototypes.md) for multi-level discovery.

Entities that are no longer discovered can be automatically [disabled or deleted](#discovered-entities).

### Configuring low-level discovery

We will illustrate low-level discovery based on an example of file system discovery.

To configure the discovery, do the following:

1. Go to *Data collection* > *Templates* or *Hosts*.
2. Click *Discovery* in the row of an appropriate template/host.

![](https://www.zabbix.com/documentation/current/assets/en/manual/discovery/low_level_discovery/fs_templates.png)

3. Click *Create discovery rule* in the upper-right corner of the screen.
4. Fill in the discovery rule form with the required details.

#### Discovery rule

The discovery rule form contains five tabs, representing, from left to right, the data flow during discovery:

- *Discovery rule* - specify, most importantly, the built-in item or custom script to retrieve discovery data.
- *Preprocessing* - apply some preprocessing to the discovered data.
- *LLD macros* - allow the extraction of macro values for use in discovered items, triggers, etc.
- *Filters* - allow filtering of discovered values.
- *Overrides* - allow the modification of items, triggers, graphs or host prototypes when applying to specific discovered objects.

The **Discovery rule** tab contains the item key to use for discovery (as well as some general discovery rule attributes):

![](https://www.zabbix.com/documentation/current/assets/en/manual/discovery/low_level_discovery/lld_rule_fs.png)

All mandatory input fields are marked with a red asterisk.

| Parameter | Description |
| --- | --- |
| *Name* | Name of discovery rule. |
| *Type* | The type of check to perform discovery. In this example we are using a *Zabbix agent* item type. The discovery rule can also be a [dependent item](../config/items/itemtypes/dependent_items.md), depending on a regular item. It cannot depend on another discovery rule. For a dependent item, select the respective type (*Dependent item*) and specify the master item in the 'Master item' field. The master item must exist. |
| *Key* | Enter the discovery item key (up to 2048 characters). For example, you may use the built-in "vfs.fs.discovery" item key to return a JSON string with the list of file systems present on the computer, their types and mount options. Note that another option for filesystem discovery is using discovery results by the "vfs.fs.get" agent key (see [example](low_level_discovery/examples/mounted_filesystems.md)). |
| *Update interval* | This field specifies how often Zabbix performs discovery. In the beginning, when you are just setting up file system discovery, you might wish to set it to a small interval, but once you know it works you can set it to 30 minutes or more, because file systems usually do not change very often. [Time suffixes](../appendix/suffixes.md) are supported, e.g., 30s, 1m, 2h, 1d. [User macros](../config/macros/user_macros.md) are supported. *Note*: The update interval can only be set to '0' if custom intervals exist with a non-zero value. If set to '0', and a custom interval (flexible or scheduled) exists with a non-zero value, the item will be polled during the custom interval duration. New discovery rules will be checked within 60 seconds of their creation, unless they have Scheduling or Flexible update interval and the *Update interval* is set to 0. *Note* that for an existing discovery rule the discovery can be performed immediately by pushing the *Execute now* [button](#form-buttons). |
| *Custom intervals* | You can create custom rules for checking the item: **Flexible** - create an exception to the *Update interval* (interval with different frequency) **Scheduling** - create a custom polling schedule. For detailed information see [Custom intervals](../config/items/item/custom_intervals.md). |
| *Timeout* | Set the discovery check timeout. Select the timeout option: **Global** - proxy/global timeout is used (displayed in the grayed out *Timeout* field); **Override** - custom timeout is used (set in the *Timeout* field; allowed range: 1 - 600s). [Time suffixes](../appendix/suffixes.md#time-suffixes), e.g., 30s, 1m, and [user macros](../config/macros/user_macros.md) are supported. Clicking the *Timeouts* link allows you to configure [proxy](../concepts/proxy/distributed_monitoring.md#configuration) timeouts or [global](../web_interface/frontend_sections/administration/general.md#timeouts) timeouts (if a proxy is not used). Note that the *Timeouts* link is visible only to users of *Super admin* type with permissions to *Administration* > [*General*](../web_interface/frontend_sections/administration/general.md) or *Administration* > [*Proxies*](../web_interface/frontend_sections/administration/proxies.md) frontend sections. |
| *Delete lost resources* | Specify how soon the discovered entity will be deleted once its discovery status becomes "Not discovered anymore": *Never* - it will not be deleted; *Immediately* - it will be deleted immediately; *After* - it will be deleted after the specified time period. The value must be greater than *Disable lost resources* value. [Time suffixes](../appendix/suffixes.md) are supported, e.g., 2h, 1d. [User macros](../config/macros/user_macros.md) are supported. *Note*: Using "Immediately" is not recommended, since just wrongly editing the filter may end up in the entity being deleted with all the historical data. Note that manually disabled resources will not be deleted by low-level discovery. |
| *Disable lost resources* | Specify how soon the discovered entity will be disabled once its discovery status becomes "Not discovered anymore": *Never* - it will not be disabled; *Immediately* - it will be disabled immediately; *After* - it will be disabled after the specified time period. The value should be greater than the discovery rule update interval. Note that automatically disabled resources will become enabled again, if re-discovered by low-level discovery. Manually disabled resources will not become enabled again if re-discovered. This field is not displayed if *Delete lost resources* is set to "Immediately". [Time suffixes](../appendix/suffixes.md) are supported, e.g., 2h, 1d. [User macros](../config/macros/user_macros.md) are supported. |
| *Description* | Enter a description. |
| *Enabled* | If checked, the rule will be processed. |

Discovery rule history is not preserved.

#### Preprocessing

The **Preprocessing** tab allows you to define transformation rules to apply to the result of discovery.
One or several transformations are possible in this step.
Transformations are executed in the order in which they are defined.
All preprocessing is done by Zabbix server.

See also:

- [Preprocessing details](../config/items/preprocessing/preprocessing_details.md)
- [Preprocessing testing](../config/items/preprocessing.md#testing)

![](https://www.zabbix.com/documentation/current/assets/en/manual/discovery/low_level_discovery/lld_fs_b.png)

| Type | | |
| --- | --- | --- |
|  | *Transformation* | Description |
| Text | | |
|  | *Regular expression* | Match the received value to the <pattern> regular expression and replace value with the extracted <output>. The regular expression supports extraction of maximum 10 captured groups with the \N sequence. Parameters: **pattern** - regular expression **output** - output formatting template. An \N (where N=1â¦9) escape sequence is replaced with the Nth matched group. A \0 escape sequence is replaced with the matched text. If you mark the *Custom on fail* checkbox, it is possible to specify custom error-handling options: either to discard the value, set a specified value or set a specified error message. |
| *Replace* | Find the search string and replace it with another (or nothing). All occurrences of the search string will be replaced. Parameters: **search string** - the string to find and replace, case-sensitive (required) **replacement** - the string to replace the search string with. The replacement string may also be empty, effectively allowing the search string to be deleted when found. It is possible to use escape sequences to search for or replace line breaks, carriage return, tabs and spaces "\n \r \t \s"; backslash can be escaped as "\\" and escape sequences can be escaped as "\\n". Escaping of line breaks, carriage return, tabs is automatically done during low-level discovery. |
| Structured data | | |
|  | *JSONPath* | Extract value or fragment from JSON data using [JSONPath functionality](../config/items/preprocessing/jsonpath_functionality.md). If you mark the *Custom on fail* checkbox, it is possible to specify custom error-handling options: either to discard the value, set a specified value or set a specified error message. |
|  | *XML XPath* | Extract value or fragment from XML data using XPath functionality. For this option to work, Zabbix server must be compiled with libxml support. Examples: `number(/document/item/value)` will extract `10` from `<document><item><value>10</value></item></document>` `number(/document/item/@attribute)` will extract `10` from `<document><item attribute="10"></item></document>` `/document/item` will extract `<item><value>10</value></item>` from `<document><item><value>10</value></item></document>` Note that namespaces are not supported. If you mark the *Custom on fail* checkbox, it is possible to specify custom error-handling options: either to discard the value, set a specified value or set a specified error message. |
|  | *CSV to JSON* | Convert CSV file data into JSON format. For more information, see: [CSV to JSON preprocessing](../config/items/preprocessing/csv_to_json.md#header-processing). |
| *XML to JSON* | Convert data in XML format to JSON. For more information, see: [Serialization rules](../config/items/preprocessing/javascript/javascript_objects.md#serialization-rules). If you mark the *Custom on fail* checkbox, it is possible to specify custom error-handling options: either to discard the value, set a specified value or set a specified error message. |
| SNMP | | |
|  | *SNMP walk value* | Extract value by the specified OID/MIB name and apply formatting options: **Unchanged** - return Hex-STRING as unescaped hex string (*note* that display hints are still applied); **UTF-8 from Hex-STRING** - convert Hex-STRING to UTF-8 string; **MAC from Hex-STRING** - convert Hex-STRING to MAC address string (which will have `' '` replaced by `':'`); **Integer from BITS** - convert the first 8 bytes of a bit string expressed as a sequence of hex characters (e.g., "1A 2B 3C 4D") into a 64-bit unsigned integer. In bit strings longer than 8 bytes, consequent bytes will be ignored. If you mark the *Custom on fail* checkbox, it is possible to specify custom error-handling options: either to discard the value, set a specified value or set a specified error message. |
|  | *SNMP walk to JSON* | Convert SNMP values to JSON. Specify a field name in the JSON and the corresponding SNMP OID path. Field values will be populated by values in the specified SNMP OID path. You may use this preprocessing step for [SNMP OID discovery](low_level_discovery/examples/snmp_oids_walk.md). Similar value formatting options as in the *SNMP walk value* step are available. If you mark the *Custom on fail* checkbox, it is possible to specify custom error-handling options: either to discard the value, set a specified value or set a specified error message. |
|  | *SNMP get value* | Apply formatting options to the SNMP get value: **UTF-8 from Hex-STRING** - convert Hex-STRING to UTF-8 string; **MAC from Hex-STRING** - convert Hex-STRING to MAC address string (which will have `' '` replaced by `':'`); **Integer from BITS** - convert the first 8 bytes of a bit string expressed as a sequence of hex characters (e.g., "1A 2B 3C 4D") into a 64-bit unsigned integer. In bit strings longer than 8 bytes, consequent bytes will be ignored. If you mark the *Custom on fail* checkbox, it is possible to specify custom error-handling options: either to discard the value, set a specified value or set a specified error message. |
| Custom scripts | | |
|  | *JavaScript* | Enter JavaScript code in the modal editor that opens when clicking in the parameter field or on the pencil icon next to it. Note that available JavaScript length depends on the [database used](../config/items/item.md#custom-script-limit). For more information, see: [Javascript preprocessing](../config/items/preprocessing/javascript.md) |
| Validation | | |
|  | *Does not match regular expression* | Specify a regular expression that a value must not match. E.g., `Error:(.*?)\.` If you mark the *Custom on fail* checkbox, it is possible to specify custom error-handling options: either to discard the value, set a specified value or set a specified error message. |
| *Check for error in JSON* | Check for an application-level error message located at JSONPath. Stop processing if succeeded and message is not empty; otherwise, continue processing with the value that was before this preprocessing step. Note that these external service errors are reported to user as is, without adding preprocessing step information. E.g., `$.errors`. If a JSON like `{"errors":"e1"}` is received, the next preprocessing step will not be executed. If you mark the *Custom on fail* checkbox, it is possible to specify custom error-handling options: either to discard the value, set a specified value or set a specified error message. |
| *Check for error in XML* | Check for an application-level error message located at Xpath. Stop processing if succeeded and message is not empty; otherwise, continue processing with the value that was before this preprocessing step. Note that these external service errors are reported to user as is, without adding preprocessing step information. No error will be reported in case of failing to parse invalid XML. If you mark the *Custom on fail* checkbox, it is possible to specify custom error-handling options: either to discard the value, set a specified value or set a specified error message. |
|  | *Matches regular expression* | Specify a regular expression that a value must match. If you mark the *Custom on fail* checkbox, it is possible to specify custom error-handling options: either to discard the value, set a specified value or set a specified error message. |
| Throttling | | |
|  | *Discard unchanged with heartbeat* | Discard a value if it has not changed within the defined time period (in seconds). Positive integer values are supported to specify the seconds (minimum - 1 second). [Time suffixes](../appendix/suffixes.md#time-suffixes) can be used in this field (e.g., `30s`, `1m`, `2h`, `1d`). User macros and low-level discovery macros can be used in this field. Only one throttling option can be specified for a discovery item. E.g., `1m`. If identical text is passed into this rule twice within 60 seconds, it will be discarded. *Note*: Changing item prototypes does not reset throttling. Throttling is reset only when preprocessing steps are changed. |
| Prometheus | | |
|  | *Prometheus to JSON* | Convert required Prometheus metrics to JSON. See [Prometheus checks](../config/items/itemtypes/http/prometheus.md) for more details. |

Note that if the discovery rule has been applied to the host via template then the content of this tab is read-only.

#### Custom macros

The **LLD macros** tab allows you to specify custom [LLD macros](../config/macros/lld_macros.md) when the returned JSON does not already contain keys in the `{#MACRO}` format.

For example, the `vfs.fs.get` agent item key returns JSON [filesystem data](low_level_discovery/examples/mounted_filesystems.md) without any predefined LLD macros.  
Here, you define the macros manually and map them to values in the JSON using [JSONPath](../config/items/preprocessing/jsonpath_functionality.md) expressions:

![](https://www.zabbix.com/documentation/current/assets/en/manual/discovery/low_level_discovery/lld_fs_c.png)

| Parameter | Description |
| --- | --- |
| *LLD macro* | Name of the LLD macro in the format `{#MACRO}`. |
| *JSONPath* | Expression that defines which value to extract from each discovered entity in the JSON array. For example, `$.foo` extracts `"bar"` and `"baz"` from `[{"foo":"bar"}, {"foo":"baz"}]`.  JSONPath supports both dot and bracket notation. Bracket notation must be used for keys containing special characters or Unicode, e.g., `$['unicode + special chars #1']['unicode + special chars #2']`. |

The discovery rule must return a JSON array at the root (`$.`).  
For backward compatibility, a JSON object containing a single `"data"` array is also accepted.
In this case, the `"data"` array is automatically unwrapped:

```
{"data":[{"foo":"bar"}, {"foo":"baz"}]}
```

#### Filter

A filter can be used to generate real items, triggers, and graphs only for entities that match the criteria.
Filters are not applied when [testing](#form-buttons) the discovery rule.
The **Filters** tab contains discovery rule filter definitions that allow you to filter discovery values:

![](https://www.zabbix.com/documentation/current/assets/en/manual/discovery/low_level_discovery/lld_fs_d.png)

| Parameter | Description |
| --- | --- |
| *Type of calculation* | The following options for calculating filters are available: **And** - all filters must be passed; **Or** - enough if one filter is passed; **And/Or** - uses *And* with different macro names and *Or* with the same macro name; **Custom expression** - offers the possibility to define a custom calculation of filters. The formula must include all filters in the list. Limited to 255 symbols. |
| *Filters* | The following filter condition operators are available: *matches*, *does not match*, *exists*, *does not exist*. *Matches* and *does not match* operators expect a [Perl Compatible Regular Expression](https://en.wikipedia.org/wiki/Perl_Compatible_Regular_Expressions) (PCRE). You can enter a regular expression or reference a global [regular expression](../config/regular_expressions.md) in the *Regular expression* field.  *Exists* and *does not exist* operators allow filtering of entities based on the presence or absence of the specified LLD macro in the response. Note that if a macro from the filter is missing in the response, the found entity will be ignored, unless a "does not exist" condition is specified for this macro.  A warning will be displayed, if the absence of a macro affects the expression result. For example, if `{#B}` is missing in: `{#A}` matches 1 and `{#B}` matches 2 - will give a warning `{#A}` matches 1 or `{#B}` matches 2 - no warning. |

For example, if you are only interested in the C:, D:, and E: file systems, you can put `{#FSNAME}` into the *Macro* field and `^C|^D|^E` into the *Regular expression* field.  
Filtering is also possible by file system types using the `{#FSTYPE}` macro (e.g., `^ext|^reiserfs`) and by drive types (supported only by Windows agent) using the `{#FSDRIVETYPE}` macro (e.g., `fixed`).

In order to test a regular expression you can use `grep -E`, for example:

```
for f in ext2 nfs reiserfs smbfs; 
do echo $f | grep -E '^ext|^reiserfs' || echo "SKIP: $f"; 
done
```

A mistake or a typo in the regular expression used in the LLD rule (for example, an incorrect "File systems for discovery" regular expression) may cause deletion of thousands of configuration elements, historical values, and events for many hosts.

Zabbix database in MySQL must be created as case-sensitive if file system names that differ only by case are to be discovered correctly.

#### Override

The **Overrides** tab allows setting rules to modify the list of item, trigger, graph, host, and discovery prototypes or their attributes for discovered objects that meet given criteria.

![](https://www.zabbix.com/documentation/current/assets/en/manual/discovery/low_level_discovery/lld_fs_e.png)

Overrides (if any) are displayed in a reorderable drag-and-drop list and executed in the order in which they are defined.
To configure details of a new override, click ![](https://www.zabbix.com/documentation/current/assets/en/manual/config/add_link.png) in the *Overrides* block.
To edit an existing override, click the override name.
A popup window will open, allowing you to edit the override rule details.

![](https://www.zabbix.com/documentation/current/assets/en/manual/discovery/low_level_discovery/lld_override.png)

All mandatory parameters are marked with red asterisks.

| Parameter | Description |
| --- | --- |
| *Name* | A unique (per LLD rule) override name. |
| *If filter matches* | Defines whether next overrides should be processed when filter conditions are met: **Continue overrides** - subsequent overrides will be processed. **Stop processing** - operations from preceding (if any) and this override will be executed, subsequent overrides will be ignored for matched LLD rows. |
| *Filters* | Determines to which discovered entities the override should be applied. Override filters are processed after discovery rule [filters](low_level_discovery.md#filter) and have the same functionality. |
| *Operations* | Override operations are displayed with these details: **Condition** - an object type and a condition to be met for the object name; for example: Trigger prototype does not equal *Disk space is low (used > 50%)*. **Actions** - links for editing and removing an operation are displayed. |

**Configuring an operation**

To configure details of a new operation, click ![](https://www.zabbix.com/documentation/current/assets/en/manual/config/add_link.png) in the Operations block.
To edit an existing operation, click ![](https://www.zabbix.com/documentation/current/assets/en/manual/config/edit_link.png) next to the operation.
A popup window where you can edit the operation details will open.

![](https://www.zabbix.com/documentation/current/assets/en/manual/discovery/low_level_discovery/lld_override_op.png)

| Parameter | | | Description |
| --- | --- | --- | --- |
| *Object* | | | Five types of objects are available: Item prototype Trigger prototype Graph prototype Host prototype Discovery prototype |
| *Condition* | | | Allows filtering entities to which the operation should be applied. |
|  | Operator | | Supported operators: **equals** - apply to this prototype **does not equal** - apply to all prototypes, except this **contains** - apply, if prototype name contains this string **does not contain** - apply, if prototype name does not contain this string **matches** - apply, if prototype name matches regular expression **does not match** - apply, if prototype name does not match regular expression |
| Pattern | | A [regular expression](../config/regular_expressions.md) or a string to search for. |
| Object: *Item prototype* | | |
|  | *Create enabled* | When the checkbox is marked, the buttons will appear, allowing you to override original item prototype settings: *Yes* - the item will be added in an enabled state. *No* - the item will be added to a discovered entity but in a disabled state. |
| *Discover* | When the checkbox is marked, the buttons will appear, allowing you to override original item prototype settings: *Yes* - the item will be added. *No* - the item will not be added. |
| *Update interval* | When the checkbox is marked, two options will appear, allowing you to set different interval for the item: *Delay* - Item update interval. [User macros](../config/macros/user_macros.md), [LLD macros](../config/macros/lld_macros.md), and [time suffixes](../appendix/suffixes.md) (e.g., 30s, 1m, 2h, 1d) are supported. Should be set to 0 if *Custom interval* is used. *Custom interval* - click  to specify flexible/scheduling intervals. For detailed information see [Custom intervals](../config/items/item/custom_intervals.md). |
| *History* | When the checkbox is marked, the buttons will appear, allowing you to set different history storage periods for the item: *Do not store* - if selected, the history will not be stored. *Store up to* - if selected, an input field for specifying storage period will appear to the right. [User macros](../config/macros/user_macros.md) and [LLD macros](../config/macros/lld_macros.md) are supported. |
| *Trends* | When the checkbox is marked, the buttons will appear, allowing you to set different trend storage periods for the item: *Do not store* - if selected, the trends will not be stored. *Store up to* - if selected, an input field for specifying storage period will appear to the right. [User macros](../config/macros/user_macros.md) and [LLD macros](../config/macros/lld_macros.md) are supported. |
| *Tags* | When the checkbox is marked, a new block will appear, allowing you to specify tag-value pairs. [User macros](../config/macros/user_macros.md) and [LLD macros](../config/macros/lld_macros.md) are supported. These tags will be appended to the tags specified in the item prototype, even if the tag names match. |
| Object: *Trigger prototype* | | |
|  | *Create enabled* | When the checkbox is marked, the buttons will appear, allowing you to override original trigger prototype settings: *Yes* - the trigger will be added in an enabled state. *No* - the trigger will be added to a discovered entity, but in a disabled state. |
| *Discover* | When the checkbox is marked, the buttons will appear, allowing you to override original trigger prototype settings: *Yes* - the trigger will be added. *No* - the trigger will not be added. |
| *Severity* | When the checkbox is marked, trigger severity buttons will appear, allowing you to modify trigger severity. |
| *Tags* | When the checkbox is marked, a new block will appear, allowing you to specify tag-value pairs. [User macros](../config/macros/user_macros.md) and [LLD macros](../config/macros/lld_macros.md) are supported. These tags will be appended to the tags specified in the trigger prototype, even if the tag names match. |
| Object: *Graph prototype* | | |
|  | *Discover* | When the checkbox is marked, the buttons will appear, allowing you to override original graph prototype settings: *Yes* - the graph will be added. *No* - the graph will not be added. |
| Object: *Host prototype* | | |
|  | *Create enabled* | When the checkbox is marked, the buttons will appear, allowing you to override original host prototype settings: *Yes* - the host will be created in an enabled state. *No* - the host will be created in a disabled state. |
| *Discover* | When the checkbox is marked, the buttons will appear, allowing you to original host prototype settings: *Yes* - the host will be discovered. *No* - the host will not be discovered. |
| *Link templates* | When the checkbox is marked, an input field for specifying templates will appear. Start typing the template name or click *Select* next to the field and select templates from the list in a popup window. Templates from this override are added to all templates already linked to the host prototype. |
| *Tags* | When the checkbox is marked, a new block will appear, allowing you to specify tag-value pairs. [User macros](../config/macros/user_macros.md) and [LLD macros](../config/macros/lld_macros.md) are supported. These tags will be appended to the tags specified in the host prototype, even if the tag names match. |
| *Host inventory* | When the checkbox is marked, the buttons will appear, allowing you to select different inventory [mode](../config/hosts/inventory.md) for the host prototype: *Disabled* - do not populate host inventory *Manual* - provide details manually *Automated* - auto-fill host inventory data based on collected metrics. |
| Object: *Discovery prototype* | | |
|  | *Create enabled* | When the checkbox is marked, the buttons will appear, allowing you to override original discovery prototype settings: *Yes* - the discovery rule will be added in an enabled state. *No* - the discovery rule will be added in a disabled state. |
| *Discover* | When the checkbox is marked, the buttons will appear, allowing you to override original discovery prototype settings: *Yes* - the discovery rule will be added. *No* - the discovery rule will not be added. |
| *Update interval* | When the checkbox is marked, two options will appear, allowing you to set different interval for the discovery rule: *Delay* - Rule update interval. [User macros](../config/macros/user_macros.md), [LLD macros](../config/macros/lld_macros.md), and [time suffixes](../appendix/suffixes.md) (e.g., 30s, 1m, 2h, 1d) are supported. Should be set to 0 if *Custom interval* is used. *Custom interval* - click  to specify flexible/scheduling intervals. For detailed information see [Custom intervals](../config/items/item/custom_intervals.md). |

#### Form buttons

Buttons at the bottom of the form allow you to perform several operations.

|  |  |
| --- | --- |
|  | Add a discovery rule. This button is only available for new discovery rules. |
|  | Update the properties of a discovery rule. This button is only available for existing discovery rules. |
|  | Create another discovery rule based on the properties of the current discovery rule. |
|  | Perform discovery based on the discovery rule immediately. The discovery rule must already exist. See [more details](../config/items/check_now.md). Note that when performing discovery immediately, configuration cache is not updated, thus the result will not reflect very recent changes to the discovery check settings, such as the key or preprocessing steps. Saved changes to filters, custom LLD macros, and overrides are applied right away. |
|  | Test the discovery rule configuration. Use this button to verify the configuration settings (such as connectivity and parameter correctness) without permanently applying any changes. The test shows the JSON returned by the rule after [preprocessing](#preprocessing). [Custom LLD macros](#custom-macros), [filters](#filter), and [overrides](#override) are not applied, so the result also contains entities that the filters would exclude. No entities are created. To see the effect of filters and overrides, save the rule and check the entities created by the next discovery run (or use *Execute now*). |
|  | Delete the discovery rule. |
|  | Cancel the editing of discovery rule properties. |

### Discovered entities

The screenshots below illustrate how discovered items, triggers, and graphs look like in the host's configuration.
Discovered entities are prefixed with an orange link to a discovery rule they come from.

![](https://www.zabbix.com/documentation/current/assets/en/manual/discovery/low_level_discovery/discovered_items1.png)

Note that discovered entities will not be created in case there are already existing entities with the same uniqueness criteria, for example, an item with the same key or graph with the same name.
An error message is displayed in this case in the frontend that the low-level discovery rule could not create certain entities.
The discovery rule itself, however, will not turn unsupported because some entity could not be created and had to be skipped.
The discovery rule will go on creating/updating other entities.

If a discovered entity (host, file system, interface, etc) stops being discovered (or does not pass the filter anymore) the entities that were created based on it may be automatically disabled and eventually deleted.

Lost resources may be automatically disabled based on the value of the *Disable lost resources* parameter.
This affects lost hosts, items and triggers.

Lost resources may be automatically deleted based on the value of the *Delete lost resources* parameter.
This affects lost hosts, host groups, items, triggers, and graphs.

When discovered entities become 'Not discovered anymore', a lifetime indicator is displayed in the entity list.
Move your mouse pointer over it and a message will be displayed indicating its status details.

![](https://www.zabbix.com/documentation/current/assets/en/manual/discovery/low_level_discovery/not_discovered_message.png)

If entities were marked for deletion, but were not deleted at the expected time (disabled discovery rule or item host), they will be deleted the next time the discovery rule is processed.

Entities containing other entities, which are marked for deletion, will not update if changed on the discovery rule level.
For example, LLD-based triggers will not update if they contain items that are marked for deletion.

![](https://www.zabbix.com/documentation/current/assets/en/manual/discovery/low_level_discovery/discovered_triggers1.png)

![](https://www.zabbix.com/documentation/current/assets/en/manual/discovery/low_level_discovery/discovered_graphs1.png)

### Other types of discovery

For step-by-step examples of discovering other entities, such as network interfaces, SNMP OIDs, Windows services, or JMX objects, see [Discovery rule examples](low_level_discovery/examples.md).

If no built-in item covers what you need, see [Custom LLD rules](low_level_discovery/custom_rules.md) for the JSON format a custom discovery rule must return.
