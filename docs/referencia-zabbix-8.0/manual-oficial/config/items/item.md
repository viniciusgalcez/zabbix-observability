<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/items/item | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/items/item> · Zabbix 8.0 · capturado em 2026-12-18

# Creating an item

#### Overview

To create an item in Zabbix frontend, do the following:

1. Go to *Data collection* > *Hosts*.
2. Click *Items* in the row of the host.
3. Click *Create item* in the upper-right corner of the screen.
4. Enter parameters of the item in the form.

Alternatively, you can create an item by opening an existing one, clicking the *Clone* button, and saving it under a different name.

#### Configuration

The **Item** tab contains general item attributes.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/items/item.png)

All mandatory input fields are marked with a red asterisk.

| Parameter | Description |
| --- | --- |
| *Name* | Item name. [User macros](../macros/user_macros.md) are supported. |
| *Type* | Item type. See individual [item type](itemtypes.md) sections. |
| *Key* | Item key (up to 2048 characters). The supported [item keys](itemtypes.md) can be found in individual item type sections. The key must be unique within a single host. If key type is 'Zabbix agent', 'Zabbix agent (active)' or 'Simple check', the key value must be supported by Zabbix agent or Zabbix server. See also: the correct [key format](item/key.md). |
| *Type of information* | The data type used to validate the item value and store it in the database, both after any [conversions](preprocessing.md): **Numeric (unsigned)** - 64-bit unsigned integer; **Numeric (float)** - 64-bit floating-point number; **Character** - short text; **Log** - long text with or without log properties (timestamp, source, severity, log event ID); **Text** - long text; **Binary** - binary number (supported only for dependent items); **JSON** - structured JSON data, stored natively in the database (not supported for calculated items). Items returning values with the binary or JSON data type are not supported in calculated item formulas or trigger expressions. See [item data limits](#item-data-limits) for storage limits per data type and database backend. For items that return data in a single specific format, a matching data type is selected automaticallyâfor example, [`system.cpu.load`](itemtypes/zabbix_agent.md#system.cpu.load) and [`system.cpu.util`](itemtypes/zabbix_agent.md#system.cpu.util) both return a 64-bit floating-point number, so *Numeric (float)* is selected automatically. |
| *Host interface* | Select the host interface. This field is available when editing an item on the host level. |
| *Units* | If a unit symbol is set, Zabbix applies postprocessing to the received item value and displays it with the specified unit postfix. Supported unit symbols with special formatting (and examples of received item value â displayed value): **B** - bytes (1024 â 1 KB) **Bps** - bytes per second (1024 â 1 KBps) **s** - seconds, displayed using up to three largest non-zero time units (881764 â 10d 4h 56m) **uptime** - elapsed time in hh:mm:ss or N days, hh:mm:ss (881764 â 10 days, 04:56:04) **unixtime** - Unix timestamp, formatted as yyyy.mm.dd hh:mm:ss (881764 â 1970-01-11 04:56:04 AM); for correct formatting, the received item value must be *Numeric (unsigned)*. For other units (such as Hz, W, etc.), if the received value exceeds 1000, it is divided by 1000 and displayed with a corresponding prefix (5000 â 5 KHz, 881764 â 881.76 KW). If the unit symbol is prefixed with `!`, unit conversion and prefixing are disabled (1024 !B â 1024 B, 61 !s â 61 s). For more examples and details on unit symbols and unit conversion, see [Item value suffixes](../../appendix/suffixes.md#item-value-suffixes). |
| *Update interval* | Retrieve a new value for this item every N seconds. Maximum allowed update interval is 86400 seconds (1 day). [Time suffixes](../../appendix/suffixes.md) are supported, e.g., 30s, 1m, 2h, 1d. [User macros](../macros/user_macros.md) are supported. A single macro has to fill the whole field. Multiple macros in a field or macros mixed with text are not supported. *Note*: The update interval can only be set to '0' if custom intervals exist with a non-zero value. If set to '0', and a custom interval (flexible or scheduled) exists with a non-zero value, the item will be polled during the custom interval duration. *Note* that the first item poll after the item became active or after update interval change might occur earlier than the configured value.  New items will be checked within 60 seconds after they are added to the configuration cache of Zabbix server or proxy (see [Configuration cache](../../concepts/server.md#configuration-cache)), unless they have Scheduling or Flexible update interval and the *Update interval* is set to 0. An existing passive item can be polled for value immediately by pushing the *Execute now* [button](#form-buttons). |
| *Custom intervals* | You can create custom rules for checking the item: **Flexible** - create an exception to the *Update interval* (interval with different frequency). **Scheduling** - create a custom polling schedule. For detailed information see [Custom intervals](item/custom_intervals.md). [Time suffixes](../../appendix/suffixes.md) are supported in the *Interval* field, e.g., 30s, 1m, 2h, 1d. [User macros](../macros/user_macros.md) are supported. A single macro has to fill the whole field. Multiple macros in a field or macros mixed with text are not supported. |
| *Timeout* | Set the item check timeout (available for [supported](../../web_interface/frontend_sections/administration/general.md#timeouts) item types). Select the timeout option: **Global** - proxy/global timeout is used (displayed in the grayed out *Timeout* field). **Override** - custom timeout is used (set in the *Timeout* field; allowed range: 1 - 600s). [Time suffixes](../../appendix/suffixes.md#time-suffixes), e.g., 30s, 1m, and [user macros](../macros/user_macros.md) are supported. Clicking the *Timeouts* link allows you to configure [proxy](../../concepts/proxy/distributed_monitoring.md#configuration) timeouts or [global](../../web_interface/frontend_sections/administration/general.md#timeouts) timeouts (if a proxy is not used). Note that the *Timeouts* link is visible only to users of *Super admin* type with permissions to *Administration* > [*General*](../../web_interface/frontend_sections/administration/general.md) or *Administration* > [*Proxies*](../../web_interface/frontend_sections/administration/proxies.md) frontend sections. |
| *History* | Select either: **Do not store** - item history is not stored. Useful for master items if only dependent items need to keep history. This setting cannot be overridden by global housekeeper [settings](../../web_interface/frontend_sections/administration/housekeeping.md). **Store up to** - specify the duration of keeping detailed history in the database (1 hour to 25 years). Older data will be removed by the housekeeper. Stored in seconds. [Time suffixes](../../appendix/suffixes.md) are supported, e.g., 2h, 1d. [User macros](../macros/user_macros.md) are supported. The *Store up to* value can be overridden globally in *Administration > [Housekeeping](../../web_interface/frontend_sections/administration/housekeeping.md)*. If a global overriding setting exists, an orange  info icon is displayed. If you position your mouse on it, a warning message is displayed, e.g., *Overridden by global housekeeper settings (1d)*. It is recommended to keep the recorded values for the smallest possible time to reduce the size of value history in the database. Instead of storing a long history of values, you can store longer data of trends. See also [History and trends](history_and_trends.md). |
| *Trends* | Select either: **Do not store** - trends are not stored. This setting cannot be overridden by global housekeeper [settings](../../web_interface/frontend_sections/administration/housekeeping.md). **Store up to** - specify the duration of keeping aggregated (hourly min, max, avg, count) history in the database (1 day to 25 years). Older data will be removed by the housekeeper. Stored in seconds. [Time suffixes](../../appendix/suffixes.md) are supported, e.g., 24h, 1d. [User macros](../macros/user_macros.md) are supported. The *Store up to* value can be overridden globally in *Administration > [Housekeeping](../../web_interface/frontend_sections/administration/housekeeping.md)*. If a global overriding setting exists, an orange  info icon is displayed. If you position your mouse on it, a warning message is displayed, e.g., *Overridden by global housekeeper settings (7d)*. *Note:* Keeping trends is not available for non-numeric data - character, log and text. See also [History and trends](history_and_trends.md). |
| *Value mapping* | Apply value mapping to this item. [Value mapping](mapping.md) does not change received values, it is for displaying data only. It works with *Numeric(unsigned)*, *Numeric(float)* and *Character* items. For example, "Windows service states". |
| *Log time format* | Available for items of type **Log** only. Supported placeholders:  **y**: *Year (1970-2038)*.  **M**: *Month (01-12)*.  **d**: *Day (01-31)*.  **h**: *Hour (00-23)*.  **m**: *Minute (00-59)*.  **s**: *Second (00-59)*. If left blank, the timestamp will be set to 0 in Unix time, representing January 1, 1970. For example, consider the following line from the Zabbix agent log file: " 23480:20100328:154718.045 Zabbix agent started. Zabbix 1.8.2 (revision 11211)." It begins with six character positions for PID, followed by date, time, and the rest of the message. The log time format for this line would be "pppppp:yyyyMMdd:hhmmss". Note that "p" and ":" characters are placeholders and can be any characters except "yMdhms". |
| *Populates host inventory field* | You can select a host inventory field that the value of item will populate. This will work if automatic [inventory](../hosts/inventory.md) population is enabled for the host and with *Numeric(unsigned)*, *Numeric(float)*, *Character*, and *Text* items. |
| *Description* | Enter an item description. [User macros](../macros/user_macros.md) are supported. |
| *Enabled* | Mark the checkbox to enable the item so it will be processed. When you disable the item, it is immediately removed from the history cache (except for its last value, which is kept for logs). |
| *Latest data* | Click the link to view the latest data for the item. This link is only available when editing an already existing item. |

Item type specific fields are described on [corresponding pages](itemtypes.md).

When editing an existing [template](../templates.md) level item on a host level, a number of fields are read-only.
You can use the link in the form header and go to the template level and edit them there, keeping in mind that the changes on a template level will change the item for all hosts that the template is linked to.

The **Tags** tab allows you to define item-level [tags](../../events/tagging.md).

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/items/item_b.png)

##### Item value preprocessing

The **Preprocessing** tab allows you to define [transformation rules](preprocessing.md) for the received values.

#### Item testing

To perform item testing, ensure that the system time on the server and the proxy is [synchronized](../../installation/requirements.md#time-synchronization).
In the case when the server time is behind, item testing may return an error message "The task has been expired."
Having set different time zones on the server and the proxy, however, won't affect the testing result.

It is possible to test an item and, if configured correctly, get a real value in return.
Testing can occur even before an item is saved.

Testing is available for items, item prototypes, low-level discovery rules, and [discovery prototypes](../../discovery/low_level_discovery/discovery_prototypes.md), both on hosts and on templates.

Item testing is available for the following passive item types:

- Zabbix agent
- SNMP agent (v1, v2, v3)
- IPMI agent (host level only)
- SSH checks
- Telnet checks
- JMX agent
- Simple checks (except `icmpping*`, `vmware.*` items)
- Zabbix internal
- Calculated items
- External checks
- Database monitor
- HTTP agent
- Script
- Browser
- Telemetry query

To test an item, click the *Test* button at the bottom of the item configuration form.
Note that the *Test* button is disabled for item types not listed above (e.g., Zabbix agent (active), Zabbix trapper, Dependent item).
It is also disabled for the excluded simple checks and for IPMI agent items on the template level.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/items/item_test_button.png)

The item testing form has fields for the required host parameters (host address, port, test with server/proxy (proxy name)) and item-specific details (such as SNMPv2 community or SNMPv3 security credentials).
These fields are context aware:

- The values are pre-filled when possible, i.e., for items requiring an agent, by taking the information from the selected agent interface of the host.
- The values have to be filled manually for template items.
- Plain-text macro values are resolved.
- Fields where the value (or part of the value) is a secret or Vault macro are empty and have to be entered manually.
  If any item parameter contains a secret macro value, the following warning message is displayed: "Item contains user-defined macros with secret values.
  Values of these macros should be entered manually."
- The fields are disabled when not needed in the context of the item type (e.g., the host address field and the proxy field are disabled for calculated items)

To test the item, click *Get value*.
If the value is retrieved successfully, it will fill the *Value* field, moving the current value (if any) to the *Previous value* field while also calculating the *Prev. time* field, i.e., the time difference between the two values (clicks) and trying to detect an EOL sequence and switch to CRLF if detecting "\n\r" in retrieved value.

Click *Get value and test* to test the preprocessing.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/items/item_test.png)

Values retrieved from a host and test results are truncated to a maximum size of 512KB when sent to the frontend.
If a test result is truncated, a warning icon is displayed; hover over it for details.
If a value is truncated, it may fail data type validation in consecutive tests comparing large values (e.g., JSON); in such cases, an error message is displayed.
Note that data larger than 512KB is still processed fully by Zabbix server.

If the configuration is incorrect, an error message is displayed describing the possible cause.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/items/item_test_error.png)

A successfully retrieved value from host can also be used to test [preprocessing steps](preprocessing.md#testing).

#### Form buttons

Buttons at the bottom of the form allow you to perform several operations.

|  |  |
| --- | --- |
|  | Add an item. This button is only available for new items. |
|  | Update the properties of an item. |
|  | Create another item based on the properties of the current item. |
|  | Execute a check for a new item value immediately. Supported for **passive** checks only (see [more details](check_now.md)). *Note* that when checking for a value immediately, configuration cache is not updated, thus the value will not reflect very recent changes to item configuration. |
|  | Test if item configuration is correct by getting a value. |
|  | Delete the item history and trends. |
|  | Delete the item. |
|  | Cancel the editing of item properties. |

#### Item data limits

Item data limits depend on the item data type and database backend.

Numeric (unsigned) values are stored as-is.
If a floating-point value is received, only the integer part is stored (e.g., 1.23 â 1).

Numeric (float) values are stored as-is and support approximately 15 to 17 digits of precision, with a range of approximately -1.79E+308 to 1.79E+308.
Values in scientific notation are also supported (e.g., 1.23E+7, 1e308, 1.1E-4).

Text values are truncated before being stored to match the database value type limit:

| Database | Type of information | | |
| --- | --- | --- | --- |
|  | **Character** | **Log** | **Text** |
| *MySQL* | 255 characters | 65536 bytes | 65536 bytes |
| *PostgreSQL* | 255 characters | 65536 characters | 65536 characters |
| *SQLite (only Zabbix proxy)* | 255 characters | 65536 characters | 65536 characters |

Binary values are limited to 16MiB (16777216 bytes).
Values that exceed this limit are discarded, and a corresponding error is displayed in the frontend.

Values with the JSON data type are limited to 128MiB (134217728 bytes).
Values that exceed this limit are discarded, and a corresponding error is displayed in the frontend.
For MySQL/MariaDB, consider setting up daily partitions for the `history_json` table (used to store JSON values), as it can grow large quickly and lock the [housekeeper](../../web_interface/frontend_sections/administration/housekeeping.md) for an extended period.
If your use case involves large JSON values (1MiB or more), see how to configure your system for [large JSON value support](../../appendix/items/large_json_values.md).

When Zabbix writes any item data to the database, it uses INSERT queries and logs them (if [`DebugLevel`](../../concepts/server/server_params.md#debuglevel) is set to `4` or `5`).
Large log entries are truncated to 64KB.

#### Custom script limit

Available custom script length depends on the database used:

| Database | Limit in characters | Limit in bytes |
| --- | --- | --- |
| *MySQL* | 65535 | 65535 |
| *PostgreSQL* | 65535 | not limited |
| *SQLite (only Zabbix proxy)* | 65535 | not limited |

#### Item timeout

Item timeout specifies how long Zabbix should wait before aborting the check as failed.

When the timeout is reached, the check is aborted even if data retrieval is unfinished.
If data is received partially, the item becomes [unsupported](#unsupported-items) and an error message is logged (for example, if data is successfully collected for only one of multiple OIDs in an SNMP check).

For many item types, you can set **flexible** item timeouts:

- per single item
- per item type (on a [proxy](../../concepts/proxy/distributed_monitoring.md#adding-proxies) level)
- per item type (on a [global](../../web_interface/frontend_sections/administration/general.md#timeouts) level)

A custom timeout *per single item* is useful if you want to specify a longer timeout for a specific item, while keeping timeouts for other items low.

**Timeout precedence**

1. Single item timeout overrides any other timeouts.
2. Proxy-level timeouts override global timeouts.

The timeout from Zabbix [server](../../concepts/server/server_params.md#timeout) or [proxy](../../concepts/proxy/proxy_params.md#timeout) configuration plays **no** role in checks for which flexible timeouts are set.

##### Flexible timeout support

Flexible item timeouts are supported for these item types:

- [Zabbix agent](itemtypes/zabbix_agent.md) (both passive and active checks)
- [SNMP agent](itemtypes/snmp.md) (except legacy SNMP checks**1**)
- [Simple check](itemtypes/simple_checks.md) (except `icmpping*` and VMware items**2**)
- [SSH agent](itemtypes/ssh_checks.md)
- [Telnet agent](itemtypes/telnet_checks.md)
- [External check](itemtypes/external.md)
- [Database monitor](itemtypes/odbc_checks.md)
- [Script](itemtypes/script.md)
- [HTTP agent](itemtypes/http.md)
- [Browser](itemtypes/browser.md)

  **1** For legacy SNMP checks (single OID polling), timeout settings from the [server](../../concepts/server/server_params.md#timeout) or [proxy](../../concepts/proxy/proxy_params.md#timeout) apply.  
  **2** For `icmpping*` items, the timeout value is specified directly in the item key; also a hardcoded maximum possible timeout of 600 seconds applies. VMware monitoring items use their own VMwareTimeout parameter from [server](../../concepts/server/server_params.md#vmwaretimeout) or [proxy](../../concepts/proxy/proxy_params.md#vmwaretimeout) configuration.

#### Unsupported items

Unsupported items are reported as having a *Not supported* status and are still rechecked at their standard *[Update interval](item.md#configuration)*.

An item becomes unsupported if its value cannot be retrieved for some reason (e.g., connection error, no pollers configured to process the item).
In addition, items that do not receive historical data remain in the *Not supported* status.
This is expected behaviorâan item transitions to a *Normal* status only when it receives new, valid historical data.

Like problems, unsupported items are re-evaluated only when new data is receivedâeven if there is no historical data available for that item anymore.
In other words, items and triggers change their state solely upon receiving new data.
However, if a trigger expression includes a [date and time](../triggers/expression/time.md) and/or [nodata()](../triggers/expression/history.md#nodata) function, the trigger will be recalculated every 30 seconds (see [triggers calculation time](../triggers.md#calculation-frequency) for details).
