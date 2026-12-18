<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/items/preprocessing | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/items/preprocessing> · Zabbix 8.0 · capturado em 2026-12-18

# Item value preprocessing

#### Overview

Preprocessing allows you to apply transformations to the received item values before saving them to the database.
These transformations/preprocessing steps are performed by Zabbix server or proxy (if items are monitored by proxy).

This feature supports a variety of use cases, such as:

- converting bytes to bits (e.g., multiplying network traffic values by "8");
- calculating per-second statistics for incrementally increasing values;
- applying regular expressions to extract or modify values;
- executing custom scripts on values;
- discarding unchanged values to optimize database storage.

One or more preprocessing steps can be configured for an item.
These steps are executed in the order they are configured.

If a preprocessing step fails, an item becomes [unsupported](item.md#unsupported-items).
This can be avoided by *Custom on fail* error-handling (available for most transformations), allowing you to discard values or set custom values.
  
  
For log items, log metadata (without value) will always reset the item unsupported state, making it supported again.
This happens even if the initial error occurred after receiving a log value from agent.

All values passed to preprocessing are initially treated as strings.
Conversion to the desired value type (as defined in item configuration) is performed at the end of the preprocessing pipeline.
However, specific preprocessing steps may trigger earlier conversions, if required.
For detailed technical information, see [Preprocessing details](preprocessing/preprocessing_details.md).

To ensure that your preprocessing configuration works as expected, you can [test it](preprocessing/testing.md).

See also: [Preprocessing examples](preprocessing/examples.md)

#### Configuration

Preprocessing steps are defined in the **Preprocessing** tab of the [item configuration form](item.md#configuration).

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/items/item_c.png)

Click *Add* to select a supported transformation.

The *Type of information* field is displayed at the bottom of the tab when at least one preprocessing step is defined.
If required, it is possible to change the type of information without leaving the *Preprocessing* tab.
See [Creating an item](item.md) for the detailed parameter description.

#### Supported transformations

All supported transformations are listed below.
Click the transformation name to see full details about it.

| Name | Description | Type |
| --- | --- | --- |
| [Regular expression](#regexp) | Match the value to the regular expression and replace with the required output. | Text |
| [Replace](#replace) | Find the search string and replace it with another (or nothing). |
| [Trim](#trim) | Remove specified characters from the beginning and end of the value. |
| [Right trim](#rtrim) | Remove specified characters from the end of the value. |
| [Left trim](#ltrim) | Remove specified characters from the beginning of the value. |
| [XML XPath](#xpath) | Extract value or fragment from XML data using XPath functionality. | Structured data |
| [JSON Path](#jsonpath) | Extract value or fragment from JSON data using [JSONPath functionality](preprocessing/jsonpath_functionality.md). |
| [CSV to JSON](#csvtojson) | Convert CSV file data into JSON format. |
| [XML to JSON](#xmltojson) | Convert data in XML format to JSON. |
| [SNMP walk value](#snmpwalk) | Extract value by the specified OID/MIB name and apply formatting options. | SNMP |
| [SNMP walk to JSON](#snmptojson) | Convert SNMP values to JSON. |
| [SNMP get value](#snmpget) | Apply formatting options to the SNMP get value. |
| [Custom multiplier](#multiplier) | Multiply the value by the specified integer or floating-point value. | Arithmetic |
| [Simple change](#simplechange) | Calculate the difference between the current and previous value. | Change |
| [Change per second](#changepersec) | Calculate the value change (difference between the current and previous value) speed per second. |
| [Boolean to decimal](#boolean) | Convert the value from boolean format to decimal. | Numeral systems |
| [Octal to decimal](#octal) | Convert the value from octal format to decimal. |
| [Hexadecimal to decimal](#hexadecimal) | Convert the value from hexadecimal format to decimal. |
| [JavaScript](#javascript) | Enter JavaScript code. | Custom scripts |
| [In range](#inrange) | Define a range that a value should be in. | Validation |
| [Matches regular expression](#matchesregexp) | Specify a regular expression that a value must match. |
| [Does not match regular expression](#doesnotmatchregexp) | Specify a regular expression that a value must not match. |
| [Check for error in JSON](#errorinjson) | Check for an application-level error message located at JSONPath. |
| [Check for error in XML](#errorinxml) | Check for an application-level error message located at XPath. |
| [Check for error using a regular expression](#errorbyregexp) | Check for an application-level error message using a regular expression. |
| [Check for not supported value](#checkunsupported) | Check if no item value could be retrieved. |
| [Discard unchanged](#discardunchanged) | Discard a value if it has not changed. | Throttling |
| [Discard unchanged with heartbeat](#discardwithheartbeat) | Discard a value if it has not changed within the defined time period. |
| [Prometheus pattern](#prometheus) | Use the following query to extract the required data from Prometheus metrics. | Prometheus |
| [Prometheus to JSON](#promtojson) | Convert the required Prometheus metrics to JSON. |

If the *Custom on fail* checkbox is enabled for the selected transformation, you can mark it and specify custom error-handling options: *Discard value* (discard the value), *Set value to* (set a specified value), or *Set error to* (set a specified error message).
If a preprocessing step fails, the item will not become unsupported when either the *Discard value* or *Set value to* option is selected.

Note that for *Change* and *Throttling* preprocessing steps, Zabbix has to remember the last value to calculate/compare the new value as required.
These previous values are handled by the preprocessing manager.
If Zabbix server or proxy is restarted or there is any change made to preprocessing steps, the last value of the corresponding item is reset, resulting in:

- for *Simple change*, *Change per second* steps - the next value will be ignored because there is no previous value to calculate the change from;
- for *Discard unchanged*, *Discard unchanged with heartbeat* steps - the next value will never be discarded, even if it should have been because of discarding rules.

##### Regular expression

Match the value to the regular expression and replace with the required output.

Parameters:

- **pattern** - the regular expression;
- **output** - the output formatting template.
  An \N (where N=1â¦9) escape sequence is replaced with the Nth matched group.
  A \0 escape sequence is replaced with the matched text.

Comments:

- A failure to match the input value will make the item unsupported;
- The regular expression supports extraction of maximum 10 captured groups with the \N sequence;
- Please refer to [regular expressions](../regular_expressions.md#examples) section for some existing examples.

##### Replace

Find the search string and replace it with another (or nothing).

Parameters:

- **search string** - the string to find and replace, case-sensitive (required);
- **replacement** - the string to replace the search string with.
  The replacement string may also be empty, effectively allowing the search string to be deleted when found.

Comments:

- All occurrences of the search string will be replaced;
- It is possible to use escape sequences to search for or replace line breaks, carriage return, tabs and spaces "\n \r \t \s"; backslash can be escaped as "\\" and escape sequences can be escaped as "\\n";
- Escaping of line breaks, carriage return, tabs is automatically done during low-level discovery.

##### Trim

Remove specified characters from the beginning and end of the value.

##### Right trim

Remove specified characters from the end of the value.

##### Left trim

Remove specified characters from the beginning of the value.

##### XML XPath

Extract value or fragment from XML data using XPath functionality.

Comments:

- For this option to work, Zabbix server (or Zabbix proxy) must be compiled with libxml support;
- Namespaces are not supported.

Examples:

```default
number(/document/item/value) #will extract '10' from <document><item><value>10</value></item></document>
number(/document/item/@attribute) #will extract '10' from <document><item attribute="10"></item></document>
/document/item #will extract '<item><value>10</value></item>' from <document><item><value>10</value></item></document>
```

##### JSON Path

Extract value or fragment from JSON data using [JSONPath functionality](preprocessing/jsonpath_functionality.md).

##### CSV to JSON

Convert CSV file data into JSON format.

For more information, see: [CSV to JSON preprocessing](preprocessing/csv_to_json.md#header-processing).

##### XML to JSON

Convert data in XML format to JSON.

For more information, see: [Serialization rules](preprocessing/javascript/javascript_objects.md#serialization-rules).

##### SNMP walk value

Extract value by the specified OID/MIB name and apply formatting options:

- **Unchanged** - return hex-string as unescaped hex string (*note* that display hints are still applied);
- **UTF-8 from hex-STRING** - convert hex-string to UTF-8 string;
- **MAC from hex-STRING** - validate hex-string as MAC address and return a proper MAC address string (where `' '` are replaced by `':'`);
- **Integer from BITS** - convert the first 8 bytes of a bit string expressed as a sequence of hex characters (e.g., "1A 2B 3C 4D") into a 64-bit unsigned integer.
  In bit strings longer than 8 bytes, consequent bytes will be ignored.

##### SNMP walk to JSON

Convert SNMP values to JSON.

Specify a field name in the JSON and the corresponding SNMP OID path.
Field values will be populated by values in the specified SNMP OID path.

Comments:

- Similar value formatting options as in the *SNMP walk value* step are available;
- You may use this preprocessing step for [SNMP OID discovery](../../discovery/low_level_discovery/examples/snmp_oids_walk.md).

##### SNMP get value

Apply formatting options to the SNMP get value:

- **UTF-8 from Hex-STRING** - convert hex-string to UTF-8 string;
- **MAC from Hex-STRING** - validate hex-string as MAC address and return a proper MAC address string (where `' '` are replaced by `':'`);
- **Integer from BITS** - convert the first 8 bytes of a bit string expressed as a sequence of hex characters (e.g., "1A 2B 3C 4D") into a 64-bit unsigned integer.
  In bit strings longer than 8 bytes, consequent bytes will be ignored.

##### Custom multiplier

Multiply the value by the specified integer or floating-point value.

Comments:

- Use this option to convert values received in KB, MBps, etc., into B, Bps.
  Otherwise, Zabbix cannot correctly set [prefixes](../../appendix/suffixes.md) (K, M, G, etc.).
- Note that if the item type of information is *Numeric (unsigned)*, incoming values with a fractional part will be trimmed (i.e., '0.9' will become '0') before the custom multiplier is applied;
- If you use a custom multiplier or store value as *Change per second* for items with the type of information set to *Numeric (unsigned)* and the resulting calculated value is actually a float number, the calculated value is still accepted as a correct one by trimming the decimal part and storing the value as an integer;
- Supported: scientific notation, for example, `1e+70`; user macros and LLD macros; strings that include macros, for example, `{#MACRO}e+10`, `{$MACRO1}e+{$MACRO2}`.
  The macros must resolve to an integer or a floating-point number.

##### Simple change

Calculate the difference between the current and previous value.

Comments:

- This step can be useful to measure a constantly growing value;
- Evaluated as **value**-**prev\_value**, where *value* - the current value; *prev\_value* - the previously received value;
- Only one change operation per item ("Simple change" or "Change per second") is allowed;
- If the current value is smaller than the previous value, Zabbix discards that difference (stores nothing) and waits for another value.

##### Change per second

Calculate the value change (difference between the current and previous value) speed per second.

Comments:

- This step is useful for calculating the speed per second of a constantly growing value;
- As this calculation may produce floating-point numbers, it is recommended to set the 'Type of information' to *Numeric (float)*, even if the incoming raw values are integers.
  This is especially relevant for small numbers where the decimal part matters.
  If the floating-point values are large and may exceed the 'float' field length in which case the entire value may be lost, it is actually recommended to use *Numeric (unsigned)* and thus trim only the decimal part.
- Evaluated as (**value**-**prev\_value**)/(**time**-**prev\_time**), where *value* - the current value; *prev\_value* - the previously received value; *time* - the current timestamp; *prev\_time* - the timestamp of the previous value;
- Only one change operation per item ("Simple change" or "Change per second") is allowed;
- If the current value is smaller than the previous value, Zabbix discards that difference (stores nothing) and waits for another value.
  This helps to work correctly with, for instance, a wrapping (overflow) of 32-bit SNMP counters.

##### Boolean to decimal

Convert the value from boolean format to decimal.

Comments:

- The textual representation is translated into either 0 or 1.
  Thus, 'TRUE' is stored as 1 and 'FALSE' is stored as 0.
  All values are matched in a case-insensitive way.
  Currently recognized values are, for *TRUE* - true, t, yes, y, on, up, running, enabled, available, ok, master; for *FALSE* - false, f, no, n, off, down, unused, disabled, unavailable, err, slave.
  Additionally, any non-zero numeric value is considered to be TRUE and zero is considered to be FALSE.

##### Octal to decimal

Convert the value from octal format to decimal.

##### Hexadecimal to decimal

Convert the value from hexadecimal format to decimal.

##### JavaScript

Enter JavaScript code in the modal editor that opens when clicking in the parameter field or on the pencil icon next to it.

Do not use undeclared assignments in preprocessing JavaScript, as they create implicit globals that may persist beyond the current execution.
Use `var` to declare local variables instead.
See also: [Known issues](../../installation/known_issues.md#preprocessing--global-variables-are-unsafe).

Comments:

- The available JavaScript length depends on the [database used](item.md#custom-script-limit);
- For more information, see: [Javascript preprocessing](preprocessing/javascript.md).

##### In range

Define a range that a value should be in by specifying minimum/maximum values (inclusive).

Comments:

- Numeric values are accepted (including any number of digits, optional decimal part and optional exponential part, negative values);
- The minimum value should be less than the maximum;
- At least one value must exist;
- User macros and low-level discovery macros can be used.

##### Matches regular expression

Specify a regular expression that a value must match.

##### Does not match regular expression

Specify a regular expression that a value must not match.

##### Check for error in JSON

Check for an application-level error message located at JSONPath.
Stop processing if succeeded and the message is not empty; otherwise, continue processing with the value that was before this preprocessing step.

Comments:

- These external service errors are reported to the user as is, without adding preprocessing step information;
- No error will be reported in case of failing to parse invalid JSON.

##### Check for error in XML

Check for an application-level error message located at XPath.
Stop processing if succeeded and the message is not empty; otherwise, continue processing with the value that was before this preprocessing step.

Comments:

- These external service errors are reported to the user as is, without adding preprocessing step information;
- No error will be reported in case of failing to parse invalid XML.

##### Check for error using a regular expression

Check for an application-level error message using a regular expression.
Stop processing if succeeded and the message is not empty; otherwise, continue processing with the value that was before this preprocessing step.

Parameters:

- **pattern** - the regular expression;
- **output** - the output formatting template.
  An \N (where N=1â¦9) escape sequence is replaced with the Nth matched group.
  A \0 escape sequence is replaced with the matched text.

Comments:

- These external service errors are reported to the user as is, without adding preprocessing step information.

##### Check for not supported value

Check if no item value could be retrieved.
Specify how the failure should be processed, based on inspecting the returned error message.

Parameters:

- **scope** - select the error processing scope:  
  *any error* - any error;  
  *error matches* - only the error that matches the regular expression specified in *pattern*;  
  *error does not match* - only the error that does not match the regular expression specified in *pattern*
- **pattern** - the regular expression to match the error to.
  If *any error* is selected in the scope parameter, this field is not displayed.
  If displayed, this field is mandatory.

Comments:

- Normally, the absence/failure to retrieve a value would lead to the item becoming unsupported.
  This preprocessing step allows you to modify this behavior.
- This preprocessing step only checks if no item value could be retrieved.
  It does not check, for example, if the type of the retrieved value (e.g., string) matches the item's type of information (e.g., numeric); for details, see [Preprocessing examples](preprocessing/examples.md#checking-for-not-supported-value).
  If there is a type mismatch, the item may still become unsupported after all preprocessing steps are executed.
  To check for a type mismatch, you may use, for example, the *Custom multiplier* preprocessing step; see [Preprocessing examples](preprocessing/examples.md#checking-retrieved-value-type).
- Capturing regular expression groups is supported in the *Set value to* or *Set error to* fields.
  Use \N (where N=1â¦9) to retrieve the Nth matched group; use \0 to retrieve the matched text;
- These steps are always executed as the first preprocessing steps and are placed above all others after saving changes to the item;
- Multiple *Check for not supported value* steps are supported, in the specified order.
  A step for *any error* will be automatically placed as the last step in this group.

##### Discard unchanged

Discard a value if it has not changed.

Comments:

- If a value is discarded, it is not saved in the database and Zabbix server has no knowledge that this value was received.
  No trigger expressions will be evaluated, as a result, no problems for related triggers will be created/resolved.
  Functions will work only based on data that is actually saved in the database.
  As trends are built based on data in the database, if there is no value saved for an hour then there will also be no trends data for that hour.
- Only one throttling option can be specified per item.

##### Discard unchanged with heartbeat

Discard a value if it has not changed within the defined time period (in seconds).

Comments:

- Positive integer values are supported to specify the seconds (minimum - 1 second);
- [Time suffixes](../../appendix/suffixes.md#time-suffixes) can be used (e.g., `30s`, `1m`, `2h`, `1d`);
- User macros and low-level discovery macros can be used;
- If a value is discarded, it is not saved in the database and Zabbix server has no knowledge that this value was received.
  No trigger expressions will be evaluated, as a result, no problems for related triggers will be created/resolved.
  Functions will work only based on data that is actually saved in the database.
  As trends are built based on data in the database, if there is no value saved for an hour then there will also be no trends data for that hour.
- Only one throttling option can be specified per item.

##### Prometheus pattern

Use the following query to extract the required data from Prometheus metrics.

See [Prometheus checks](itemtypes/http/prometheus.md) for more details.

##### Prometheus to JSON

Convert the required Prometheus metrics to JSON.

See [Prometheus checks](itemtypes/http/prometheus.md) for more details.

#### Macro support

[User macros](../macros/user_macros.md) and user macros with
context are supported in:

- preprocessing step parameters, including JavaScript code;
- custom error-handling parameters (*Set value to* and *Set error to* fields).

The macro context is ignored when a macro is replaced with its value.
The macro value is inserted in the code as is, it is not possible to add additional escaping before placing the value in the JavaScript code.
Please be advised that this can cause JavaScript errors in some cases.

#### Testing

See [preprocessing testing](preprocessing/testing.md).
