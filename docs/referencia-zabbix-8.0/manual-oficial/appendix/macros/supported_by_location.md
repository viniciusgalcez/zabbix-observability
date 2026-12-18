<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/appendix/macros/supported_by_location | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/appendix/macros/supported_by_location> · Zabbix 8.0 · capturado em 2026-12-18

# Macros supported by location

#### Overview

The [macros supported by location](#macros-by-location-table) table contains reference of all macros (built-in, expression, and user-definable) that are supported in the specific location.

If all macros from a related group are supported, then only the group name is given.
Click each macro name or group name to see full details of the macros.

The [macro details](#macro-details) list contains a detailed list of all **built-in** macros, grouped by application area.
Note that to customize macro values (for example, shorten or extract specific substrings), you can use [macro functions](../../config/macros/macro_functions.md).

#### Macros supported by location

| Location | | Supported macros | Comments |
| --- | --- | --- | --- |
| **Action** | | | |
|  | *Time period condition, Default operation step duration, Step duration* | [User-definable](../../config/macros/user_macros.md) macros (global only) | A single macro has to fill the whole field; multiple macros/mix with text are not supported |
| **Notifications and commands** | | | |
|  | *Trigger-based* | [Action](#action-macros) macros [Date/time](#date-and-time-macros) macros [{ESC.HISTORY}](#eschistory) [Event](#event-macros) macros, [Cause/symptom event](#causesymptom-event-macros) macros Event update macros: [{EVENT.UPDATE.HISTORY}](#eventupdhistory), [{EVENT.UPDATE.STATUS}](#eventupdstatus) Expression macro: [{?EXPRESSION}](../../config/macros/expression_macros.md) [{FUNCTION.VALUE}](#functionvalue) Host macros: [{HOST.CONN}](#hostconn), [{HOST.DESCRIPTION}](#hostdescription), [{HOST.DNS}](#hostdns), [{HOST.HOST}](#hosthost), [{HOST.ID}](#hostid), [{HOST.IP}](#hostip), [{HOST.NAME}](#hostname), [{HOST.PORT}](#hostport) [Target host](#target-host-macros) macros (commands only) [Host inventory](#host-inventory-macros) macros [Item](#item-macros) macros (except [{ITEM.STATE}](#itemstate), [{ITEM.STATE.ERROR}](#itemstateerror)) [Proxy](#proxy-macros) macros Trigger macros: [{TRIGGER.DESCRIPTION}](#trigdescription), [{TRIGGER.EVENTS.\*}](#trigeventsack), [{TRIGGER.EXPRESSION}](#trigexpression), [{TRIGGER.EXPRESSION.EXPLAIN}](#trigexplain), [{TRIGGER.EXPRESSION.RECOVERY}](#trigexpressionrecovery), [{TRIGGER.ID}](#trigid), [{TRIGGER.HOSTGROUP.NAME}](#trighostgroupname), [{TRIGGER.NAME}](#trigname), [{TRIGGER.NAME.ORIG}](#trignameorig), [{TRIGGER.NSEVERITY}](#trignseverity), [{TRIGGER.SEVERITY}](#trigseverity), [{TRIGGER.STATUS}](#trigstatus), [{TRIGGER.TEMPLATE.NAME}](#trigtemplname), [{TRIGGER.URL}](#trigurl), [{TRIGGER.URL.NAME}](#trigurlname), [{TRIGGER.VALUE}](#trigvalue) [User-definable](../../config/macros/user_macros.md) macros | See also: [Using macros in messages](../../config/notifications/action/operation/macros.md) |
| *Problem update* | [Action](#action-macros) macros [Date/time](#date-and-time-macros) macros [{ESC.HISTORY}](#eschistory) [Event](#event-macros) macros, [Cause/symptom event](#causesymptom-event-macros) macros, [Recovery event](#recovery-event-macros) macros [Event update](#event-update-macros) macros: all (except [{EVENT.UPDATE.NSEVERITY}](#eventupdnseverity), [{EVENT.UPDATE.SEVERITY}](#eventupdseverity)) Expression macro: [{?EXPRESSION}](../../config/macros/expression_macros.md) [Function](#function-macros) macros Host macros: [{HOST.CONN}](#hostconn), [{HOST.DESCRIPTION}](#hostdescription), [{HOST.DNS}](#hostdns), [{HOST.HOST}](#hosthost), [{HOST.ID}](#hostid), [{HOST.IP}](#hostip), [{HOST.NAME}](#hostname), [{HOST.PORT}](#hostport) [Target host](#target-host-macros) macros (commands only) [Host inventory](#host-inventory-macros) macros [Item](#item-macros) macros (except [{ITEM.STATE}](#itemstate), [{ITEM.STATE.ERROR}](#itemstateerror)) [Proxy](#proxy-macros) macros Trigger macros: [{TRIGGER.DESCRIPTION}](#trigdescription), [{TRIGGER.EVENTS.\*}](#trigeventsack), [{TRIGGER.EXPRESSION}](#trigexpression), [{TRIGGER.EXPRESSION.EXPLAIN}](#trigexplain), [{TRIGGER.EXPRESSION.RECOVERY}](#trigexpressionrecovery), [{TRIGGER.ID}](#trigid), [{TRIGGER.HOSTGROUP.NAME}](#trighostgroupname), [{TRIGGER.NAME}](#trigname), [{TRIGGER.NAME.ORIG}](#trignameorig), [{TRIGGER.NSEVERITY}](#trignseverity), [{TRIGGER.SEVERITY}](#trigseverity), [{TRIGGER.STATUS}](#trigstatus), [{TRIGGER.TEMPLATE.NAME}](#trigtemplname), [{TRIGGER.URL}](#trigurl), [{TRIGGER.URL.NAME}](#trigurlname), [{TRIGGER.VALUE}](#trigvalue) [{USER.FULLNAME}](#userfullname) [User-definable](../../config/macros/user_macros.md) macros |  |
| *Problem recovery* | [Recovery event](#recovery-event-macros) macros [Event](#event-macros) macros [{FUNCTION.RECOVERY.VALUE}](#functionrecvalue) [{TRIGGER.EXPRESSION.RECOVERY.EXPLAIN}](#trigrecoveryexplain) |  |
| *Discovery* | [Action](#action-macros) macros [Date/time](#date-and-time-macros) macros [Discovery](#discovery-macros) macros Event macros: [{EVENT.AGE}](#eventage), [{EVENT.DATE}](#eventdate), [{EVENT.ID}](#eventid), [{EVENT.OBJECT}](#eventobject), [{EVENT.SOURCE}](#eventsource), [{EVENT.TIME}](#eventtime), [{EVENT.TIMESTAMP}](#eventtimestamp) [Target host](#target-host-macros) macros (commands only) [Proxy](#proxy-macros) macros |  |
| *Autoregistration* | [Action](#action-macros) macros [Date/time](#date-and-time-macros) macros Event macros: [{EVENT.AGE}](#eventage), [{EVENT.DATE}](#eventdate), [{EVENT.ID}](#eventid), [{EVENT.OBJECT}](#eventobject), [{EVENT.SOURCE}](#eventsource), [{EVENT.TIME}](#eventtime), [{EVENT.TIMESTAMP}](#eventtimestamp) Host macros: [{HOST.HOST}](#hosthost), [{HOST.IP}](#hostip), [{HOST.PORT}](#hostport), [{HOST.METADATA}](#hostmetadata) [Target host](#target-host-macros) macros (commands only) [Proxy](#proxy-macros) macros |  |
| *Service-based* | [Action](#action-macros) macros [Date/time](#date-and-time-macros) macros [{ESC.HISTORY}](#eschistory) Event macros: [all](#event-macros) except [{EVENT.ACK.STATUS}](#eventackstatus), [{EVENT.OPDATA}](#eventopdata) [Service](#service-macros) macros [User-definable](../../config/macros/user_macros.md) macros |  |
| *Service recovery* | [Event](#event-macros) macros (except [{EVENT.ACK.STATUS}](#eventackstatus), [{EVENT.OPDATA}](#eventopdata)), [Recovery event](#recovery-event-macros) macros |  |
| *Service update* | [Action](#action-macros) macros [Date/time](#date-and-time-macros) macros [{ESC.HISTORY}](#eschistory) [Event](#event-macros) macros (except [{EVENT.ACK.STATUS}](#eventackstatus), [{EVENT.OPDATA}](#eventopdata)) Event update macros: [{EVENT.UPDATE.DATE}](#eventupddate), [{EVENT.UPDATE.NSEVERITY}](#eventupdnseverity), [{EVENT.UPDATE.SEVERITY}](#eventupdseverity), [{EVENT.UPDATE.STATUS}](#eventupdstatus), [{EVENT.UPDATE.TIME}](#eventupdtime), [{EVENT.UPDATE.TIMESTAMP}](#eventupdtimestamp) [Service](#service-macros) macros [User-definable](../../config/macros/user_macros.md) macros |  |
| **Internal notifications** | | [Action](#action-macros) macros [Date/time](#date-and-time-macros) macros [{ESC.HISTORY}](#eschistory) [Event](#event-macros) macros (except [{EVENT.NSEVERITY}](#eventnseverity), [{EVENT.SEVERITY}](#eventseverity)), [Recovery event](#recovery-event-macros) macros Host macros: [{HOST.CONN}](#hostconn), [{HOST.DESCRIPTION}](#hostdescription), [{HOST.DNS}](#hostdns), [{HOST.HOST}](#hosthost), [{HOST.IP}](#hostip), [{HOST.NAME}](#hostname), [{HOST.PORT}](#hostport) [Host inventory](#host-inventory-macros) macros Item macros: [{ITEM.DESCRIPTION}](#itemdescription), [{ITEM.DESCRIPTION.ORIG}](#itemdescriptionorig), [{ITEM.ID}](#itemid), [{ITEM.KEY}](#itemkey), [{ITEM.KEY.ORIG}](#itemkeyorig), [{ITEM.NAME}](#itemname), [{ITEM.NAME.ORIG}](#itemnameorig), [{ITEM.VALUETYPE}](#itemvaluetype) [Proxy](#proxy-macros) macros |  |
|  | *Item-based* | Item macros: [{ITEM.STATE}](#itemstate), [{ITEM.STATE.ERROR}](#itemstateerror) |  |
| *LLD rule-based* | [Low-level discovery notification](#lowlevel-discovery-notification-macros) macros |  |
| *Trigger-based* | Trigger macros: [{TRIGGER.DESCRIPTION}](#trigdescription), [{TRIGGER.EXPRESSION}](#trigexpression), [{TRIGGER.EXPRESSION.RECOVERY}](#trigexpressionrecovery), [{TRIGGER.HOSTGROUP.NAME}](#trighostgroupname), [{TRIGGER.ID}](#trigid), [{TRIGGER.NAME}](#trigname), [{TRIGGER.NAME.ORIG}](#trignameorig), [{TRIGGER.NSEVERITY}](#trignseverity), [{TRIGGER.SEVERITY}](#trigseverity), [{TRIGGER.STATE}](#trigstate), [{TRIGGER.STATE.ERROR}](#trigstateerror), [{TRIGGER.TEMPLATE.NAME}](#trigtemplname), [{TRIGGER.URL}](#trigurl), [{TRIGGER.URL.NAME}](#trigurlname) [User-definable](../../config/macros/user_macros.md) macros |  |
| **Alert script parameters** | | [Alert](#alert-macros) macros [User-definable](../../config/macros/user_macros.md) macros (global only) |  |
| **Comoplex event processing** | | | |
|  | *Duration, Capacity* | [User-definable](../../config/macros/user_macros.md) macros (global only) | A single macro has to fill the whole field; multiple macros/mix with text are not supported |
| **Connector** | | | |
|  | *URL, Username, Password, Bearer token, HTTP proxy, SSL certificate, SSL key file, SSL key password* field | [User-definable](../../config/macros/user_macros.md) macros (global only) |  |
| *Timeout* field | [User-definable](../../config/macros/user_macros.md) macros (global only) | A single macro has to fill the whole field; multiple macros/mix with text are not supported. |
| **Graph name** | | Expression macro: [{?EXPRESSION}](../../config/macros/expression_macros.md) | Only a single **avg**, **last**, **max**, **min** function with seconds as parameter (time [suffixes](../suffixes.md) can be used) is supported in this macro in this location. The {HOST.HOST<1-9>} macro can be used as host within the macro (see also [indexed macros](#indexed-macros)). Example usage: {?avg(/{HOST.HOST}/item.key,1h)} Unsupported usage: {?last(/host/item1)/last(/host/item2)} {?last(/host/item1)\*10} {?count(/host/item1,5m)} |
| **Host, host prototype** | | | |
|  | *Interface IP/DNS* | Host macros: [{HOST.CONN}](#hostconn), [{HOST.DNS}](#hostdns), [{HOST.HOST}](#hosthost), [{HOST.IP}](#hostip), [{HOST.NAME}](#hostname) [User-definable](../../config/macros/user_macros.md) macros **1** | **1** For IP address, a single macro has to fill the whole field; multiple macros/mix with text are not supported |
| *Interface port* | [User-definable](../../config/macros/user_macros.md) macros | A single macro has to fill the whole field; multiple macros/mix with text are not supported |
| *SNMP community* | [User-definable](../../config/macros/user_macros.md) macros |  |
| *SNMPv2,v3 Max repetition count* | [User-definable](../../config/macros/user_macros.md) macros, [LLD macros](../../config/macros/lld_macros.md) (for host prototypes) |  |
| *SNMP Retries* | [User-definable](../../config/macros/user_macros.md) macros, [LLD macros](../../config/macros/lld_macros.md) (for host prototypes) |  |
| *SNMPv3 Context name, Security name, Authentication passphrase, Privacy passphrase* |
| *IPMI username, password* |
| **Item, item prototype, LLD rule** | | | |
|  | *Name* | [User-definable](../../config/macros/user_macros.md) macros | Not supported in LLD rule names. |
| *Description* | [User-definable](../../config/macros/user_macros.md) macros |  |
| *Key parameters* | Host macros: [{HOST.CONN}](#hostconn), [{HOST.DNS}](#hostdns), [{HOST.HOST}](#hosthost), [{HOST.IP}](#hostip), [{HOST.NAME}](#hostname), [{HOST.PORT}](#hostport) [User-definable](../../config/macros/user_macros.md) macros | The supported {HOST.\*} macros will resolve to the interface that is selected for the item. When used in items without interfaces they will resolve to either the Zabbix agent, SNMP, JMX or IPMI interface of the host in this order of priority or to 'UNKNOWN' if the host does not have any interface. Macros are not supported in the item key of Zabbix trapper items. |
| *Update interval, Custom intervals, Timeout (available for [supported](../../web_interface/frontend_sections/administration/general.md#timeouts) item types), Store up to (for history/trends)* fields | [User-definable](../../config/macros/user_macros.md) macros | A single macro has to fill the whole field; multiple macros/mix with text are not supported. |
| *Delete lost resources, Disable lost resources* fields | [User-definable](../../config/macros/user_macros.md) macros | These fields are supported for LLD rules only.  A single macro has to fill the whole field; multiple macros/mix with text are not supported. |
| *Preprocessing step parameters* (including custom scripts),  *custom error-handling parameters* (*Set value to* and *Set error to* fields) | [User-definable](../../config/macros/user_macros.md) macros |  |
| *Filter regular expressions* | Host macros: [{HOST.CONN}](#hostconn), [{HOST.DNS}](#hostdns), [{HOST.HOST}](#hosthost), [{HOST.IP}](#hostip), [{HOST.NAME}](#hostname), [{HOST.PORT}](#hostport) [User-definable](../../config/macros/user_macros.md) macros | These fields are supported for LLD rules only. |
| *Override filter regular expressions* | [User-definable](../../config/macros/user_macros.md) macros | These fields are supported for LLD rules only. |
| Override operations: *Update interval*, *History storage period*, *Trend storage period* (for item prototypes) | [User-definable](../../config/macros/user_macros.md) macros | These fields are supported for LLD rules only.  A single macro has to fill the whole field; multiple macros/mix with text are not supported. |
| **Item types** | | | |
|  | **Browser** item *parameter names and values* | Host macros: [{HOST.CONN}](#hostconn), [{HOST.DNS}](#hostdns), [{HOST.HOST}](#hosthost), [{HOST.IP}](#hostip), [{HOST.NAME}](#hostname), [{HOST.PORT}](#hostport) [Host inventory](#host-inventory-macros) macros Item macros: [{ITEM.ID}](#itemid), [{ITEM.KEY}](#itemkey), [{ITEM.KEY.ORIG}](#itemkeyorig) [User-definable](../../config/macros/user_macros.md) macros |  |
| **Script** item *parameter names and values* |
| **Calculated/aggregate** item formula (*expression constants*, *function parameters*, *item key parameters*, (aggregate item only) *filter conditions* (host group name and tag name)) | [User-definable](../../config/macros/user_macros.md) macros |  |
| **Database monitor** item *Username, Password, SQL query* fields | [User-definable](../../config/macros/user_macros.md) macros |  |
| **HTTP agent** item *URL, Query fields, Request body, Headers (names and values), SSL certificate file, SSL key file* fields | Host macros: [{HOST.CONN}](#hostconn), [{HOST.DNS}](#hostdns), [{HOST.HOST}](#hosthost), [{HOST.IP}](#hostip), [{HOST.NAME}](#hostname), [{HOST.PORT}](#hostport) Item macros: [{ITEM.ID}](#itemid), [{ITEM.KEY}](#itemkey), [{ITEM.KEY.ORIG}](#itemkeyorig) [User-definable](../../config/macros/user_macros.md) macros | URLs that contain a [secret macro](../../config/macros/secret_macros.md) will not work, as the macro in them will be resolved as "**\*\***" |
| **HTTP agent** item *HTTP Proxy* field | Item macros: [{ITEM.ID}](#itemid), [{ITEM.KEY}](#itemkey), [{ITEM.KEY.ORIG}](#itemkeyorig) [User-definable](../../config/macros/user_macros.md) macros |  |
| **HTTP agent** item *Required status codes, HTTP authentication username/password, SSL key password* fields | [User-definable](../../config/macros/user_macros.md) macros |  |
| **HTTP agent** item *Allowed hosts* field | Host macros: [{HOST.CONN}](#hostconn), [{HOST.DNS}](#hostdns), [{HOST.HOST}](#hosthost), [{HOST.IP}](#hostip), [{HOST.NAME}](#hostname) [User-definable](../../config/macros/user_macros.md) macros |  |
| **JMX agent** item *Endpoint* field | Host macros: [{HOST.CONN}](#hostconn), [{HOST.DNS}](#hostdns), [{HOST.HOST}](#hosthost), [{HOST.IP}](#hostip), [{HOST.PORT}](#hostport) [User-definable](../../config/macros/user_macros.md) macros |  |
| **Trapper** item *Allowed hosts* field | Host macros: [{HOST.CONN}](#hostconn), [{HOST.DNS}](#hostdns), [{HOST.HOST}](#hosthost), [{HOST.IP}](#hostip) [User-definable](../../config/macros/user_macros.md) macros |  |
| **SNMP agent** item *SNMP OID* field | [User-definable](../../config/macros/user_macros.md) macros |  |
| **SSH and Telnet** item *script* | Host macros: [{HOST.CONN}](#hostconn), [{HOST.DNS}](#hostdns), [{HOST.HOST}](#hosthost), [{HOST.IP}](#hostip), [{HOST.NAME}](#hostname), [{HOST.PORT}](#hostport) [User-definable](../../config/macros/user_macros.md) macros |  |
| **SSH agent** item *Username, Public key file, Private key file, Password* fields | [User-definable](../../config/macros/user_macros.md) macros |  |
| **Telnet agent** item *Username, Password* fields | [User-definable](../../config/macros/user_macros.md) macros |  |
| **Telemetry query** item *Conditions: Attribute key, Conditions: Attribute value, Time shift, Lookback limit, Granularity* fields | [User-definable](../../config/macros/user_macros.md) macros |  |
| **Map** | | | |
|  | *URL, URL name* | Host macros: [{HOST.CONN}](#hostconn), [{HOST.DESCRIPTION}](#hostdescription), [{HOST.DNS}](#hostdns), [{HOST.HOST}](#hosthost), [{HOST.ID}](#hostid), [{HOST.IP}](#hostip), [{HOST.NAME}](#hostname), [{HOST.PORT}](#hostport) [{HOSTGROUP.ID}](#hostgroupid) [Host inventory](#host-inventory-macros) macros [Map](#map-macros) macros [{TRIGGER.ID}](#trigid) |  |
| *Element label* | Expression macro: [{?EXPRESSION}](../../config/macros/expression_macros.md) **1** Host macros: [{HOST.CONN}](#hostconn), [{HOST.DESCRIPTION}](#hostdescription), [{HOST.DNS}](#hostdns), [{HOST.HOST}](#hosthost), [{HOST.ID}](#hostid), [{HOST.IP}](#hostip), [{HOST.NAME}](#hostname), [{HOST.PORT}](#hostport) [{HOSTGROUP.ID}](#hostgroupid) [Host inventory](#host-inventory-macros) macros [Map](#map-macros) macros Trigger macros: [{TRIGGER.EVENTS.\*}](#trigeventsack), [{TRIGGER.ID}](#trigid), [{TRIGGER.PROBLEM.EVENTS.\*}](#trigproblemeventsproblemack), [{TRIGGERS.ACK}](#triggersack), [{TRIGGERS.PROBLEM.ACK}](#triggersproblemack), [{TRIGGERS.PROBLEM.UNACK}](#triggersproblemunack), [{TRIGGERS.UNACK}](#triggersunack) | **1** Only a single **avg**, **last**, **max**, **min** function with seconds as parameter (time [suffixes](../suffixes.md) can be used) is supported in this macro in this location. The {HOST.HOST<1-9>} macro can be used as host within the macro. Example usage: {?avg(/{HOST.HOST}/item.key,1h)} Unsupported usage: {?last(/host/item1)/last(/host/item2)} {?last(/host/item1)\*10} {?count(/host/item1,5m)} |
| *Link label* | Expression macro: [{?EXPRESSION}](../../config/macros/expression_macros.md) **1** |
| *Shape label* | Expression macro: [{?EXPRESSION}](../../config/macros/expression_macros.md) **1** |
| *Text field in map shapes* | [{MAP.NAME}](#mapname) |  |
| **Network discovery** | | | |
|  | *Update interval* field | [User-definable](../../config/macros/user_macros.md) macros (global only) | A single macro has to fill the whole field; multiple macros/mix with text are not supported. |
| *SNMP community, SNMP OID* fields | [User-definable](../../config/macros/user_macros.md) macros (global only) |  |
| *SNMPv3 Context name, Security name, Authentication passphrase, Privacy passphrase* fields |  |
| **Proxy** | | | |
|  | *Address for active agents > Port* (if the proxy belongs to a group) For passive proxy mode: interface *Address* and *Port* fields *Timeouts for item types* fields in override mode | [User-definable](../../config/macros/user_macros.md) macros (global only) | A single macro has to fill the whole field; multiple macros/mix with text are not supported. |
| **Proxy group** | | | |
|  | *Failover period, Minimum number of proxies* fields | [User-definable](../../config/macros/user_macros.md) macros (global only) | A single macro has to fill the whole field; multiple macros/mix with text are not supported. |
| **[Scripts](../../web_interface/frontend_sections/alerts/scripts.md)** | | | |
|  | *Commands, confirmation text*  (Type: script, manual **host action**) | Host macros: [{HOST.CONN}](#hostconn), [{HOST.DNS}](#hostdns), [{HOST.HOST}](#hosthost), [{HOST.ID}](#hostid) **1**, [{HOST.IP}](#hostip), [{HOST.NAME}](#hostname), [{HOST.PORT}](#hostport) [Host inventory](#host-inventory-macros) macros **2** [{MANUALINPUT}](#manualinput) [Username](#username-macros) macros [User-definable](../../config/macros/user_macros.md) macros | **1** Confirmation text only **2** Supported for Zabbix server and Zabbix proxy |
| *Commands*  (Type: script, manual **event action**) | [Date/time](#date-and-time-macros) macros [Event](#event-macros) macros, [Cause/symptom event](#causesymptom-event-macros) macros, [Recovery event](#recovery-event-macros) macros (if recovery took place) Event update macros: [{EVENT.UPDATE.HISTORY}](#eventupdhistory), [{EVENT.UPDATE.STATUS}](#eventupdstatus) [{FUNCTION.VALUE}](#functionvalue) Host macros: [{HOST.CONN}](#hostconn), [{HOST.DESCRIPTION}](#hostdescription), [{HOST.DNS}](#hostdns), [{HOST.HOST}](#hosthost), [{HOST.ID}](#hostid), [{HOST.IP}](#hostip), [{HOST.NAME}](#hostname), [{HOST.PORT}](#hostport) [Host inventory](#host-inventory-macros) macros [Item](#item-macros) macros (except [{ITEM.STATE}](#itemstate), [{ITEM.STATE.ERROR}](#itemstateerror)) [{MANUALINPUT}](#manualinput) [Proxy](#proxy-macros) macros Trigger macros: [{TRIGGER.DESCRIPTION}](#trigdescription), [{TRIGGER.EVENTS.\*}](#trigeventsack), [{TRIGGER.EXPRESSION}](#trigexpression), [{TRIGGER.EXPRESSION.EXPLAIN}](#trigexplain), [{TRIGGER.EXPRESSION.RECOVERY}](#trigexpressionrecovery), [{TRIGGER.EXPRESSION.RECOVERY.EXPLAIN}](#trigrecoveryexplain), [{TRIGGER.HOSTGROUP.NAME}](#trighostgroupname), [{TRIGGER.ID}](#trigid), [{TRIGGER.NAME}](#trigname), [{TRIGGER.NAME.ORIG}](#trignameorig), [{TRIGGER.NSEVERITY}](#trignseverity), [{TRIGGER.SEVERITY}](#trigseverity), [{TRIGGER.STATUS}](#trigstatus), [{TRIGGER.TEMPLATE.NAME}](#trigtemplname), [{TRIGGER.URL}](#trigurl), [{TRIGGER.URL.NAME}](#trigurlname), [{TRIGGER.VALUE}](#trigvalue) [Username](#username-macros) macros [User-definable](../../config/macros/user_macros.md) macros |  |
| *Confirmation text*  (Type: script, manual **event action**) | Event macros: [{EVENT.ID}](#eventid), [{EVENT.NAME}](#eventname), [{EVENT.NSEVERITY}](#eventnseverity), [{EVENT.SEVERITY}](#eventseverity), [{EVENT.STATUS}](#eventstatus), [{EVENT.VALUE}](#eventvalue) Host macros: [{HOST.CONN}](#hostconn), [{HOST.DNS}](#hostdns), [{HOST.HOST}](#hosthost), [{HOST.ID}](#hostid), [{HOST.IP}](#hostip), [{HOST.NAME}](#hostname), [{HOST.PORT}](#hostport) [Host inventory](#host-inventory-macros) macros [{MANUALINPUT}](#manualinput) [Username](#username-macros) macros [User-definable](../../config/macros/user_macros.md) macros |  |
| *URL, confirmation text*  (Type: URL, manual **host/event action**) |
| **Tag name and value** | | Host macros: [{HOST.CONN}](#hostconn), [{HOST.DNS}](#hostdns), [{HOST.HOST}](#hosthost), [{HOST.ID}](#hostid), [{HOST.IP}](#hostip), [{HOST.NAME}](#hostname), [{HOST.PORT}](#hostport) [Host inventory](#host-inventory-macros) macros Item macros: [{ITEM.LASTVALUE\*}](#itemlastvalue), [{ITEM.LOG.\*}](#itemlogage), [{ITEM.VALUE\*}](#itemvalue) Trigger macros: [{TRIGGER.ID}](#trigid) (trigger tag value only) [User-definable](../../config/macros/user_macros.md) macros | Tag name and value macros are resolved during the event generation process only. |
| **Trigger** | | | |
|  | *Name* | Host macros: [{HOST.CONN}](#hostconn), [{HOST.DNS}](#hostdns), [{HOST.HOST}](#hosthost), [{HOST.IP}](#hostip), [{HOST.NAME}](#hostname), [{HOST.PORT}](#hostport) Item macros: [{ITEM.LASTVALUE\*}](#itemlastvalue), [{ITEM.LOG.\*}](#itemlogage), [{ITEM.VALUE\*}](#itemvalue) Positional macros/references: `$1...$9` [User-definable](../../config/macros/user_macros.md) macros |  |
| *Event name* | Date/time macros: [{TIME}](#time), [{TIMESTAMP}](#timestamp) Expression macro: [{?EXPRESSION}](../../config/macros/expression_macros.md) [Function](#function-macros) macros Host macros: [{HOST.CONN}](#hostconn), [{HOST.DNS}](#hostdns), [{HOST.HOST}](#hosthost), [{HOST.IP}](#hostip), [{HOST.NAME}](#hostname), [{HOST.PORT}](#hostport) Item macros: [{ITEM.LASTVALUE\*}](#itemlastvalue), [{ITEM.LOG.\*}](#itemlogage), [{ITEM.VALUE\*}](#itemvalue) Trigger macros: [{TRIGGER.EXPRESSION.EXPLAIN}](#trigexplain) |  |
| *Operational data* | Host macros: [{HOST.CONN}](#hostconn), [{HOST.DNS}](#hostdns), [{HOST.HOST}](#hosthost), [{HOST.IP}](#hostip), [{HOST.NAME}](#hostname), [{HOST.PORT}](#hostport) Item macros: [{ITEM.LASTVALUE\*}](#itemlastvalue), [{ITEM.LOG.\*}](#itemlogage), [{ITEM.VALUE\*}](#itemvalue) [User-definable](../../config/macros/user_macros.md) macros |  |
| *Expression* | [{TRIGGER.VALUE}](#trigvalue) [User-definable](../../config/macros/user_macros.md) macros **1** | **1** Only in constants and function parameters; secret macros are not supported |
| *Tag for matching, Menu entry name, Menu entry URL* fields | [User-definable](../../config/macros/user_macros.md) macros | URLs that contain a [secret macro](../../config/macros/secret_macros.md) will not work, as the macro in them will be resolved as "**\*\***". |
| *Description* | Host macros: [{HOST.CONN}](#hostconn), [{HOST.DNS}](#hostdns), [{HOST.HOST}](#hosthost), [{HOST.IP}](#hostip), [{HOST.NAME}](#hostname), [{HOST.PORT}](#hostport) Item macros: [{ITEM.LASTVALUE\*}](#itemlastvalue), [{ITEM.LOG.\*}](#itemlogage), [{ITEM.VALUE\*}](#itemvalue) [User-definable](../../config/macros/user_macros.md) macros |  |
| *URL* | [{EVENT.ID}](#eventid) Host macros: [{HOST.CONN}](#hostconn), [{HOST.DNS}](#hostdns), [{HOST.HOST}](#hosthost), [{HOST.ID}](#hostid), [{HOST.IP}](#hostip), [{HOST.NAME}](#hostname), [{HOST.PORT}](#hostport) Item macros: [{ITEM.LASTVALUE\*}](#itemlastvalue), [{ITEM.LOG.\*}](#itemlogage), [{ITEM.VALUE\*}](#itemvalue) [{TRIGGER.ID}](#trigid) |  |
| **User parameter commands** | | Positional macros/references: `$1...$9` |  |
| **Web scenario** | | | |
|  | *Name, Agent, HTTP proxy* fields | [User-definable](../../config/macros/user_macros.md) macros |  |
|  | *Update interval* field | [User-definable](../../config/macros/user_macros.md) macros | A single macro has to fill the whole field; multiple macros/mix with text are not supported. |
| *Variables, Headers, SSL certificate, SSL key file* fields | Host macros: [{HOST.CONN}](#hostconn), [{HOST.DNS}](#hostdns), [{HOST.HOST}](#hosthost), [{HOST.IP}](#hostip), [{HOST.NAME}](#hostname), [{HOST.PORT}](#hostport) [User-definable](../../config/macros/user_macros.md) macros |  |
| *User, Password, SSL key password* fields | [User-definable](../../config/macros/user_macros.md) macros |  |
| Web scenario step *Name, Variables (values only)* fields | [User-definable](../../config/macros/user_macros.md) macros |  |
| Web scenario step *Timeout, Required status codes* fields | [User-definable](../../config/macros/user_macros.md) macros | A single macro has to fill the whole field; multiple macros/mix with text are not supported. |
| Web scenario step *URL, Headers (names and values), Required string* fields | Host macros: [{HOST.CONN}](#hostconn), [{HOST.DNS}](#hostdns), [{HOST.HOST}](#hosthost), [{HOST.IP}](#hostip), [{HOST.NAME}](#hostname), [{HOST.PORT}](#hostport) [User-definable](../../config/macros/user_macros.md) macros |  |
| Web scenario step *Post* field | Host macros: [{HOST.CONN}](#hostconn), [{HOST.DNS}](#hostdns), [{HOST.HOST}](#hosthost), [{HOST.IP}](#hostip), [{HOST.NAME}](#hostname), [{HOST.PORT}](#hostport) |  |
| **Webhook media type** | | | |
|  | *Parameter values* | [Alert](#alert-macros) macros All macros supported in trigger-based problem notifications (see above) | A single macro has to fill the whole field; multiple macros/mix with text are not supported. |
| *JavaScript* script, *JavaScript* script parameter name | [User-definable](../../config/macros/user_macros.md) macros (global only) |  |
| *Menu entry name, Menu entry URL* | [{EVENT.TAGS.<tag name>}](#eventtagstagname) |  |
| **Widgets** | | | |
|  | **Gauge** widget *Description* field | Host macros: [{HOST.CONN}](#hostconn), [{HOST.DESCRIPTION}](#hostdescription), [{HOST.DNS}](#hostdns), [{HOST.HOST}](#hosthost), [{HOST.ID}](#hostid), [{HOST.IP}](#hostip), [{HOST.NAME}](#hostname), [{HOST.PORT}](#hostport) [Host inventory](#host-inventory-macros) macros [Item](#item-macros) macros (except [{ITEM.STATE.ERROR}](#itemstateerror)) [User-definable](../../config/macros/user_macros.md) macros (global only) |  |
| **Honeycomb** widget *Primary/secondary label* field |  |
| **Item value** widget *Description* field |  |
| **Top hosts** widget *Text data* column | Host macros: [{HOST.CONN}](#hostconn), [{HOST.DESCRIPTION}](#hostdescription), [{HOST.DNS}](#hostdns), [{HOST.HOST}](#hosthost), [{HOST.ID}](#hostid), [{HOST.IP}](#hostip), [{HOST.NAME}](#hostname), [{HOST.PORT}](#hostport) [Host inventory](#host-inventory-macros) macros [User-definable](../../config/macros/user_macros.md) macros (global only) |  |
| **URL** (Dynamic) widget *URL* field | Host macros: [{HOST.CONN}](#hostconn), [{HOST.DNS}](#hostdns), [{HOST.HOST}](#hosthost), [{HOST.ID}](#hostid), [{HOST.IP}](#hostip), [{HOST.NAME}](#hostname), [{HOST.PORT}](#hostport) [User-definable](../../config/macros/user_macros.md) macros |  |
| ***Custom text* column** | | | |
|  | *Monitoring* > *Problems* | [Host](#host-macros) macros (except [{HOST.METADATA}](#hostmetadata)) [Host inventory](#host-inventory-macros) macros [Item](#item-macros) macros (except [{ITEM.STATE.ERROR}](#itemstateerror)) Trigger macros: [{TRIGGER.ID}](#trigid) Event macros: [{EVENT.ID}](#eventid) [User-definable](../../config/macros/user_macros.md) macros |  |
| *Monitoring* > *Hosts* | [Host](#host-macros) macros (except [{HOST.METADATA}](#hostmetadata)) [Host inventory](#host-inventory-macros) macros [User-definable](../../config/macros/user_macros.md) macros |  |
| *Monitoring* > *Latest data* | [Host](#host-macros) macros (except [{HOST.METADATA}](#hostmetadata)) [Host inventory](#host-inventory-macros) macros [Item](#item-macros) macros (except [{ITEM.STATE.ERROR}](#itemstateerror)) [User-definable](../../config/macros/user_macros.md) macros |  |
| *Data collection* > *Templates* | Host macros: [{HOST.DESCRIPTION}](#hostdescription), [{HOST.HOST}](#hosthost), [{HOST.ID}](#hostid), [{HOST.NAME}](#hostname) |  |
| *Data collection* > *Hosts* | [Host](#host-macros) macros (except [{HOST.METADATA}](#hostmetadata)) [Host inventory](#host-inventory-macros) macros [User-definable](../../config/macros/user_macros.md) macros |  |
| **Other locations** | | | |
|  | *Working time* field | [User-definable](../../config/macros/user_macros.md) macros (global only) | A single macro has to fill the whole field; multiple macros/mix with text are not supported. |
| *Timeouts for item types* field (global setting) |
| User media *When active* field | [User-definable](../../config/macros/user_macros.md) macros (global only) |  |
| Email media type *Username, Password* fields | [User-definable](../../config/macros/user_macros.md) macros (global only) | [Secret macros](../../config/macros/secret_macros.md) are recommended. |
| Scheduled reports *Subject, Message* fields | Date/time macros: [{TIME}](#time), [{TIMESTAMP}](#timestamp) |  |

#### Macro details

This list contains details for each built-in macro grouped by application area:

- [Action macros](#action-macros)
- [Alert macros](#alert-macros)
- [Date/time macros](#date-and-time-macros)
- [Discovery macros](#discovery-macros)
- [Event macros](#event-macros)
  - [Event update macros](#event-update-macros)
  - [Cause/symptom event macros](#causesymptom-event-macros)
  - [Recovery event macros](#recovery-event-macros)
- [Escalation macros](#escalation-macros)
- [Function macros](#function-macros)
- [Host macros](#host-macros)
  - [Target host macros](#target-host-macros)
- [Host group macros](#host-group-macros)
- [Host inventory macros](#host-inventory-macros)
- [Item macros](#item-macros)
- [Low-level discovery notification macros](#lowlevel-discovery-notification-macros)
- [Map macros](#map-macros)
- [Proxy macros](#proxy-macros)
- [Script macros](#script-macros)
- [Service macros](#service-macros)
- [Trigger macros](#trigger-macros)
- [Username macros](#username-macros)

#### Action macros

##### {ACTION.ID}

The numeric ID of the triggered action.

##### {ACTION.NAME}

The name of the triggered action.

#### Alert macros

##### {ALERT.MESSAGE}

The *Default message* value from action configuration.

##### {ALERT.SENDTO}

The *Send to* value from user media configuration.

##### {ALERT.SUBJECT}

The *Default subject* value from action configuration.

#### Date and time macros

##### {DATE}

The current date in `yyyy.mm.dd` format.

##### {TIME}

The current time in `hh:mm:ss` format.

##### {TIMESTAMP}

The current time in UNIX timestamp format.

#### Discovery macros

##### {DISCOVERY.DEVICE.IPADDRESS}

The IP address of the discovered device.  
Available always, does not depend on host being added.

##### {DISCOVERY.DEVICE.DNS}

The DNS name of the discovered device.  
Available always, does not depend on host being added.

##### {DISCOVERY.DEVICE.STATUS}

The status of the discovered device (UP/DOWN).

##### {DISCOVERY.DEVICE.UPTIME}

The time since the last change of discovery status for a particular device.  
For example: 1h 29m 01s.  
For devices with status DOWN, this is the period of their downtime.

##### {DISCOVERY.RULE.NAME}

The name of the discovery rule that discovered the presence or absence of device/service.

##### {DISCOVERY.SERVICE.NAME}

The name of the discovered service.  
For example: HTTP.

##### {DISCOVERY.SERVICE.PORT}

The port of the discovered service.  
For example: 80.

##### {DISCOVERY.SERVICE.STATUS}

The status of the discovered service (UP/DOWN).

##### {DISCOVERY.SERVICE.UPTIME}

The time since the last change of discovery status for a particular service.  
For example: 1h 29m 01s.  
For services with status DOWN, this is the period of their downtime.

#### Escalation macros

##### {ESC.HISTORY}

The log of previously sent notifications, their escalation step and status (*sent*, *in progress* or *failed*).

#### Event macros

##### {EVENT.ACK.STATUS}

The acknowledgment status of the event (Yes/No).

##### {EVENT.AGE}

The age of the event that triggered an action, with precision down to a second.  
Useful in escalated messages.
For example: 9m 13s.

##### {EVENT.DATE}

The date of the event that triggered an action in `yyyy.mm.dd` format.   
For example: 2025.04.14.

##### {EVENT.DURATION}

The duration of the event (time difference between problem and recovery events), with precision down to a second.  
Useful in problem recovery messages.

##### {EVENT.ID}

The numeric ID of the event that triggered an action.

##### {EVENT.NAME}

The name of the event that triggered an action.

##### {EVENT.NSEVERITY}

The numeric value of the event severity.  
Possible values: *0* - Not classified, *1* - Information, *2* - Warning, *3* - Average, *4* - High, *5* - Disaster.

##### {EVENT.OBJECT}

The numeric value of the event object.  
Possible values: *0* - Trigger, *1* - Discovered host, *2* - Discovered service, *3* - Autoregistration, *4* - Item, *5* - Low-level discovery rule.

##### {EVENT.OPDATA}

The operational data of the underlying trigger of the problem.

##### {EVENT.SEVERITY}

The name of the event severity.

##### {EVENT.SOURCE}

The numeric value of the event source.  
Possible values: *0* - Trigger, *1* - Discovery, *2* - Autoregistration, *3* - Internal, *4* - Service.

##### {EVENT.STATUS}

The verbal value of the event that triggered an action.

##### {EVENT.TAGS}

A comma-separated list of event tags.  
Expanded to an empty string if no tags exist.

##### {EVENT.TAGSJSON}

A JSON array containing event tag [objects](../../api/reference/event/object.md#event-tag).  
Expanded to an empty array if no tags exist.

##### {EVENT.TAGS.<tag name>}

The event tag value referenced by the tag name.  
A tag name containing non-alphanumeric characters (including non-English multibyte-UTF characters) must be double quoted.
Quotes and backslashes inside a quoted tag name must be escaped with a backslash.

##### {EVENT.TIME}

The time of the event that triggered an action in `hh:mm:ss` format.  
For example: 12:57:53.

##### {EVENT.TIMESTAMP}

The UNIX timestamp of the event that triggered an action.

##### {EVENT.VALUE}

The numeric value of the event that triggered an action.  
Possible values: *1* - problem, *0* - recovering.

#### Cause/symptom event macros

##### {EVENT.CAUSE.ACK.STATUS}

The acknowledgment status of the cause event (Yes/No).  
Used in the context of a symptom event.

##### {EVENT.CAUSE.AGE}

The age of the cause event, with precision down to a second.  
Useful in escalated messages.  
Used in the context of a symptom event.

##### {EVENT.CAUSE.DATE}

The date of the cause event in `yyyy.mm.dd` format.  
Used in the context of a symptom event.

##### {EVENT.CAUSE.DURATION}

The duration of the cause event (time difference between problem and recovery events), with precision down to a second.  
Useful in problem recovery messages.  
Used in the context of a symptom event.

##### {EVENT.CAUSE.ID}

The numeric ID of the cause event.  
Used in the context of a symptom event.

##### {EVENT.CAUSE.NAME}

The name of the cause event.  
Used in the context of a symptom event.

##### {EVENT.CAUSE.NSEVERITY}

The numeric value of the cause event severity.  
Possible values: *0* - Not classified, *1* - Information, *2* - Warning, *3* - Average, *4* - High, *5* - Disaster.  
Used in the context of a symptom event.

##### {EVENT.CAUSE.OBJECT}

The numeric value of the cause event object.  
Possible values: *0* - Trigger, *1* - Discovered host, *2* - Discovered service, *3* - Autoregistration, *4* - Item, *5* - Low-level discovery rule.  
Used in the context of a symptom event.

##### {EVENT.CAUSE.OPDATA}

The operational data of the underlying trigger of the cause problem.  
Used in the context of a symptom event.

##### {EVENT.CAUSE.SEVERITY}

The name of the cause event severity.  
Possible values: *Not classified*, *Information*, *Warning*, *Average*, *High*, *Disaster*.  
Used in the context of a symptom event.

##### {EVENT.CAUSE.SOURCE}

The numeric value of the cause event source.  
Possible values: *0* - Trigger, *1* - Discovery, *2* - Autoregistration, *3* - Internal.  
Used in the context of a symptom event.

##### {EVENT.CAUSE.STATUS}

The verbal value of the cause event.  
Used in the context of a symptom event.

##### {EVENT.CAUSE.TAGS}

A comma-separated list of cause event tags.  
Expanded to an empty string if no tags exist.  
Used in the context of a symptom event.

##### {EVENT.CAUSE.TAGSJSON}

A JSON array containing cause event tag [objects](../../api/reference/event/object.md#event-tag).  
Expanded to an empty array if no tags exist.  
Used in the context of a symptom event.

##### {EVENT.CAUSE.TAGS.<tag name>}

The cause event tag value referenced by the tag name.  
A tag name containing non-alphanumeric characters (including non-English multibyte-UTF characters) must be double quoted.
Quotes and backslashes inside a quoted tag name must be escaped with a backslash.  
Used in the context of a symptom event.

##### {EVENT.CAUSE.TIME}

The time of the cause event in `hh:mm:ss` format.  
Used in the context of a symptom event.

##### {EVENT.CAUSE.TIMESTAMP}

The UNIX timestamp of the cause event.  
Used in the context of a symptom event.

##### {EVENT.CAUSE.UPDATE.HISTORY}

The log of cause problem updates (acknowledgments, etc).  
Used in the context of a symptom event.

##### {EVENT.CAUSE.VALUE}

The numeric value of the cause event.  
Possible values: *1* - Problem, *0* - Recovering.  
Used in the context of a symptom event.

##### {EVENT.SYMPTOMS}

The list of symptom events.
Includes the following details: host name, event name, severity, age, service tags and values.  
This macro is used in the context of the cause event and returns information about symptom events.

#### Recovery event macros

##### {EVENT.RECOVERY.DATE}

The date of the recovery event in `yyyy.mm.dd` format.

##### {EVENT.RECOVERY.ID}

The numeric ID of the recovery event.

##### {EVENT.RECOVERY.NAME}

The name of the recovery event.

##### {EVENT.RECOVERY.STATUS}

The verbal value of the recovery event.

##### {EVENT.RECOVERY.TAGS}

A comma-separated list of recovery event tags.
Expanded to an empty string if no tags exist.

##### {EVENT.RECOVERY.TAGSJSON}

A JSON array containing recovery event tag [objects](../../api/reference/event/object.md#event-tag).
Expanded to an empty array if no tags exist.

##### {EVENT.RECOVERY.TIME}

The time of the recovery event in `hh:mm:ss` format.

##### {EVENT.RECOVERY.TIMESTAMP}

The UNIX timestamp of the recovery event.

##### {EVENT.RECOVERY.VALUE}

The numeric value of the recovery event.

#### Event update macros

##### {EVENT.UPDATE.ACTION}

Human-readable name of the action(s) performed during [problem update](../../events/acknowledgment.md#updating-problems).  
Resolves to the following values: *acknowledged*, *unacknowledged*, *commented*, *changed severity from (original severity) to (updated severity)* and *closed* (depending on how many actions are performed in one update).

##### {EVENT.UPDATE.ACTIONJSON}

A JSON array containing details of the action(s) performed during [problem update](../../events/acknowledgment.md#updating-problems).  
Possible JSON property values:  
- true (for `acknowledge`, `unacknowledge`, `close`, `unsuppress`, `cause`, and `symptom` properties);  
- <message string> (for `message` property);  
- timestamp (for `suppress_until` and `timestamp` properties) or 0 (for `suppress_until` property if suppressed indefinitely);  
- 0, 1, 2, 3, 4, 5 (for `old` and `new` severity properties).  
  
For example: `{"acknowledge":true,"message":"Monthly maintenance.","severity":{"old":2,"new":1},"suppress_until":1730851199,"timestamp":1730822048}`.

##### {EVENT.UPDATE.DATE}

The date of the event [update](../../config/notifications/action/update_operations.md) (acknowledgment, etc) in `yyyy.mm.dd` format.

##### {EVENT.UPDATE.HISTORY}

The log of problem updates (acknowledgments, etc).

##### {EVENT.UPDATE.MESSAGE}

The problem update message.

##### {EVENT.UPDATE.NSEVERITY}

The numeric value of the new event severity set during problem update operation.

##### {EVENT.UPDATE.SEVERITY}

The name of the new event severity set during problem update operation.

##### {EVENT.UPDATE.STATUS}

The Numeric value of the problem update status.  
Possible values: *0* - Webhook was called because of problem/recovery event, *1* - Update operation.

##### {EVENT.UPDATE.TIME}

The time of the event [update](../../config/notifications/action/update_operations.md) (acknowledgment, etc) in `hh:mm:ss` format.

##### {EVENT.UPDATE.TIMESTAMP}

The UNIX timestamp of the event [update](../../config/notifications/action/update_operations.md) (acknowledgment, etc).

#### Function macros

##### {FUNCTION.VALUE}

The value of the Nth item-based function in the trigger expression at the time of the event.  
Only functions with `/host/key` as the first parameter are counted.  
  
This macro may be used with a numeric index, e.g., {FUNCTION.VALUE[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. function in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {FUNCTION.RECOVERY.VALUE}

The value of the Nth item-based function in the recovery expression at the time of the event.\*  
Only functions with `/host/key`s as the first parameter are counted.  
  
This macro may be used with a numeric index, e.g., {FUNCTION.RECOVERY.VALUE[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. function in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

#### Host macros

##### {HOST.CONN}

The host IP address or DNS name, depending on host settings.  
In global scripts, interface IP/DNS fields and web scenarios the macro will resolve to the main agent interface.
If an agent interface is not defined, the main SNMP interface will be used.
If an SNMP interface is also not defined, the main JMX interface will be used.
If a JMX interface is not defined either, the main IPMI interface will be used.
If the host does not have any interface, the macro resolves to 'UNKNOWN'.  
  
This macro may be used with a numeric index as {HOST.CONN[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {HOST.DESCRIPTION}

The host description.  
  
This macro may be used with a numeric index as {HOST.DESCRIPTION[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {HOST.DNS}

The host DNS name.  
In global scripts, interface IP/DNS fields and web scenarios the macro will resolve to the main agent interface.
If an agent interface is not defined, the main SNMP interface will be used.
If an SNMP interface is also not defined, the main JMX interface will be used.
If a JMX interface is not defined either, the main IPMI interface will be used.
If the host does not have any interface, the macro resolves to 'UNKNOWN'.  
  
This macro may be used with a numeric index as {HOST.DNS[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {HOST.HOST}

The technical host name.  
[Macro functions](../../config/macros/macro_functions.md) are not supported for this macro if it is used as a placeholder in the first parameter of a [history function](../../config/triggers/expression/history.md), for example, `last(/{HOST.HOST}/{ITEM.KEY})`.  
  
This macro may be used with a numeric index as {HOST.HOST[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {HOST.ID}

The host ID.  
  
This macro may be used with a numeric index as {HOST.ID[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {HOST.IP}

The host IP address.  
In global scripts, interface IP/DNS fields and web scenarios the macro will resolve to the main agent interface.
If an agent interface is not defined, the main SNMP interface will be used.
If an SNMP interface is also not defined, the main JMX interface will be used.
If a JMX interface is not defined either, the main IPMI interface will be used.
If the host does not have any interface, the macro resolves to 'UNKNOWN'.  
  
This macro may be used with a numeric index as {HOST.IP[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {HOST.METADATA}

The host metadata.  
  
Used only for active agent autoregistration.

##### {HOST.NAME}

The visible host name.  
  
This macro may be used with a numeric index as {HOST.NAME[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {HOST.PORT}

The host (agent) port.  
In global scripts, interface IP/DNS fields and web scenarios the macro will resolve to the main agent interface.
If an agent interface is not defined, the main SNMP interface will be used.
If an SNMP interface is also not defined, the main JMX interface will be used.
If a JMX interface is not defined either, the main IPMI interface will be used.
If the host does not have any interface, the macro resolves to 'UNKNOWN'.  
  
This macro may be used with a numeric index as {HOST.PORT[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

#### Target host macros

##### {HOST.TARGET.CONN}

The IP address or DNS name of the target host.

##### {HOST.TARGET.DNS}

The DNS name of the target host.

##### {HOST.TARGET.HOST}

The technical name of the target host.

##### {HOST.TARGET.IP}

The IP address of the target host.

##### {HOST.TARGET.NAME}

The visible name of the target host.

### Host group macros

##### {HOSTGROUP.ID}

The host group ID.

#### Host inventory macros

##### {INVENTORY.ALIAS}

The *Alias* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.ALIAS[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.ASSET.TAG}

The *Asset tag* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.ASSET.TAG[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.CHASSIS}

The *Chassis* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.CHASSIS[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.CONTACT}

The *Contact* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.CONTACT[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.CONTRACT.NUMBER}

The *Contract number* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.CONTRACT.NUMBER[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.DEPLOYMENT.STATUS}

The *Deployment status* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.DEPLOYMENT.STATUS[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.HARDWARE}

The *Hardware* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.HARDWARE[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.HARDWARE.FULL}

The *Hardware (Full details)* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.HARDWARE.FULL[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.HOST.NETMASK}

The *Host subnet mask* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.HOST.NETMASK[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.HOST.NETWORKS}

The *Host networks* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.HOST.NETWORKS[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.HOST.ROUTER}

The *Host router* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.HOST.ROUTER[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.HW.ARCH}

The *Hardware architecture* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.HW.ARCH[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.HW.DATE.DECOMM}

The *Date hardware decommissioned* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.HW.DATE.DECOMM[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.HW.DATE.EXPIRY}

The *Date hardware maintenance expires* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.HW.DATE.EXPIRY[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.HW.DATE.INSTALL}

The *Date hardware installed* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.HW.DATE.INSTALL[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.HW.DATE.PURCHASE}

The *Date hardware purchased* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.HW.DATE.PURCHASE[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.INSTALLER.NAME}

The *Installer name* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.INSTALLER.NAME[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.LOCATION}

The *Location* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.LOCATION[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.LOCATION.LAT}

The *Location latitude* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.LOCATION.LAT[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.LOCATION.LON}

The *Location longitude* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.LOCATION.LON[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.MACADDRESS.A}

The *MAC address A* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.MACADDRESS.A[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.MACADDRESS.B}

The *MAC address B* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.MACADDRESS.B[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.MODEL}

The *Model* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.MODEL[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.NAME}

The *Name* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.NAME[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.NOTES}

The *Notes* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.NOTES[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.OOB.IP}

The *OOB IP address* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.OOB.IP[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.OOB.NETMASK}

The *OOB subnet mask* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.OOB.NETMASK[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.OOB.ROUTER}

The *OOB router* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.OOB.ROUTER[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.OS}

The *OS* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.OS[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.OS.FULL}

The *OS (Full details)* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.OS.FULL[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.OS.SHORT}

The *OS (Short)* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.OS.SHORT[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.POC.PRIMARY.CELL}

The *Primary POC cell* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.POC.PRIMARY.CELL[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.POC.PRIMARY.EMAIL}

The *Primary POC email* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.POC.PRIMARY.EMAIL[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.POC.PRIMARY.NAME}

The *Primary POC name* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.POC.PRIMARY.NAME[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.POC.PRIMARY.NOTES}

The *Primary POC notes* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.POC.PRIMARY.NOTES[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.POC.PRIMARY.PHONE.A}

The *Primary POC phone A* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.POC.PRIMARY.PHONE.A[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.POC.PRIMARY.PHONE.B}

The *Primary POC phone B* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.POC.PRIMARY.PHONE.B[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.POC.PRIMARY.SCREEN}

The *Primary POC screen name* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.POC.PRIMARY.SCREEN[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.POC.SECONDARY.CELL}

The *Secondary POC cell* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.POC.SECONDARY.CELL[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.POC.SECONDARY.EMAIL}

The *Secondary POC email* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.POC.SECONDARY.EMAIL[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.POC.SECONDARY.NAME}

The *Secondary POC name* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.POC.SECONDARY.NAME[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.POC.SECONDARY.NOTES}

The *Secondary POC notes* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.POC.SECONDARY.NOTES[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.POC.SECONDARY.PHONE.A}

The *Secondary POC phone A* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.POC.SECONDARY.PHONE.A[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.POC.SECONDARY.PHONE.B}

The *Secondary POC phone B* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.POC.SECONDARY.PHONE.B[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.POC.SECONDARY.SCREEN}

The *Secondary POC screen name* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.POC.SECONDARY.SCREEN[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.SERIALNO.A}

The *Serial number A* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.SERIALNO.A[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.SERIALNO.B}

The *Serial number B* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.SERIALNO.B[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.SITE.ADDRESS.A}

The *Site address A* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.SITE.ADDRESS.A[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.SITE.ADDRESS.B}

The *Site address B* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.SITE.ADDRESS.B[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.SITE.ADDRESS.C}

The *Site address C* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.SITE.ADDRESS.C[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.SITE.CITY}

The *Site city* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.SITE.CITY[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.SITE.COUNTRY}

The *Site country* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.SITE.COUNTRY[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.SITE.NOTES}

The *Site notes* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.SITE.NOTES[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.SITE.RACK}

The *Site rack location* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.SITE.RACK[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.SITE.STATE}

The *Site state/province* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.SITE.STATE[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.SITE.ZIP}

The *Site ZIP/postal* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.SITE.ZIP[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.SOFTWARE}

The *Software* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.SOFTWARE[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.SOFTWARE.APP.A}

The *Software application A* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.SOFTWARE.APP.A[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.SOFTWARE.APP.B}

The *Software application B* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.SOFTWARE.APP.B[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.SOFTWARE.APP.C}

The *Software application C* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.SOFTWARE.APP.C[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.SOFTWARE.APP.D}

The *Software application D* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.SOFTWARE.APP.D[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.SOFTWARE.APP.E}

The *Software application E* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.SOFTWARE.APP.E[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.SOFTWARE.FULL}

The *Software (Full details)* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.SOFTWARE.FULL[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.TAG}

The *Tag* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.TAG[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.TYPE}

The *Type* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.TYPE[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.TYPE.FULL}

The *Type (Full details)* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.TYPE.FULL[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.URL.A}

The *URL A* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.URL.A[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.URL.B}

The *URL B* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.URL.B[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.URL.C}

The *URL C* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.URL.C[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {INVENTORY.VENDOR}

The *Vendor* field in host inventory.  
  
This macro may be used with a numeric index, e.g., {INVENTORY.VENDOR[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

#### Item macros

##### {ITEM.DESCRIPTION}

The description of the Nth item in the trigger expression that caused a notification.  
  
This macro may be used with a numeric index as {ITEM.DESCRIPTION[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {ITEM.DESCRIPTION.ORIG}

The original description (with macros unresolved) of the Nth item in the trigger expression that caused a notification.  
  
This macro may be used with a numeric index as {ITEM.DESCRIPTION.ORIG[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {ITEM.ID}

The numeric ID of the Nth item in the trigger expression that caused a notification.  
  
This macro may be used with a numeric index as {ITEM.ID[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {ITEM.KEY}

The key of the Nth item in the trigger expression that caused a notification.  
[Macro functions](../../config/macros/macro_functions.md) are not supported for this macro if it is used as a placeholder in the first parameter of a [history function](../../config/triggers/expression/history.md), for example, `last(/{HOST.HOST}/{ITEM.KEY})`.  
  
This macro may be used with a numeric index as {ITEM.KEY[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {ITEM.KEY.ORIG}

The original key (with macros unresolved) of the Nth item in the trigger expression that caused a notification.  
  
This macro may be used with a numeric index as {ITEM.KEY.ORIG[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. host in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {ITEM.LASTVALUE}

The latest value of the Nth item in the trigger expression that caused a notification.  
It will resolve to \*UNKNOWN\* in the frontend if the latest history value has been collected more than the *Max history display period* time ago (set in the [*Administration* > *General*](../../web_interface/frontend_sections/administration/general.md#gui) menu section).  
When used in the problem name, the macro will not resolve to the latest item value when viewing problem events; instead, it will keep the item value from the time when the problem happened.  
When used in notifications, in some cases the macro might not resolve to the latest item value at the moment the trigger fired.
For example, if an item quickly receives two values, "A" and "B", and the trigger fires for "A", notifications might show "B" as the latest value due to a slight processing delay - the latest item value changed between the time the trigger fired and when the notification was created.
To avoid this, you can use the {ITEM.VALUE} macro, which resolves to the value at the moment the trigger fires, ensuring the correct value is used in the notification.  
It is alias to `last(/{HOST.HOST}/{ITEM.KEY})`.  
The resolved value for text/log items is truncated to 20 characters by the frontend in the following locations:  
- Operational data;  
- Trigger description;  
- Trigger URLs;  
- Trigger URL labels;  
- Description of the item value widget.  
To resolve to a full value, you may use [macro functions](../../config/macros/macro_functions.md), as no values are truncated by the server.
For example: `{{ITEM.LASTVALUE}.regsub("(.*)", \1)}`.  
  
This macro may be used with a numeric index, e.g., {ITEM.LASTVALUE[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. item in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {ITEM.LASTVALUE.AGE}

The time that elapsed between the latest item value collection and macro evaluation.  
Displayed in a human-readable format (e.g., 1m 45s).  
  
This macro may be used with a numeric index, e.g., {ITEM.LASTVALUE.AGE[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. item in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {ITEM.LASTVALUE.DATE}

The date when the latest item value was collected.  
Displayed in a `YYYYMMDD` format.  
Server time zone is used in trigger names (in *Monitoring* > *Problems* list), event names, and tag names and values.
In all other cases user time zone is used.  
  
This macro may be used with a numeric index, e.g., {ITEM.LASTVALUE.DATE[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. item in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {ITEM.LASTVALUE.TIME}

The time when the latest item value was collected.  
Displayed in an `HHMMSS` format.  
Server time zone is used in trigger names (in *Monitoring* > *Problems* list), event names, and tag names and values.
In all other cases user time zone is used.  
  
This macro may be used with a numeric index, e.g., {ITEM.LASTVALUE.TIME[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. item in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {ITEM.LASTVALUE.TIMESTAMP}

The UNIX timestamp when the latest item value was collected.  
  
This macro may be used with a numeric index, e.g., {ITEM.LASTVALUE.TIMESTAMP[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. item in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {ITEM.LOG.AGE}

The age of the log event.  
With precision down to a second.  
  
This macro may be used with a numeric index, e.g., {ITEM.LOG.AGE[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. item in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {ITEM.LOG.DATE}

The date when the log entry was written to the log.  
  
This macro may be used with a numeric index, e.g., {ITEM.LOG.DATE[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. item in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {ITEM.LOG.EVENTID}

The ID of the event in the event log.  
For Windows event log monitoring only.  
  
This macro may be used with a numeric index, e.g., {ITEM.LOG.EVENTID[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. item in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {ITEM.LOG.NSEVERITY}

The numeric severity of the event in the event log.  
For Windows event log monitoring only.  
  
This macro may be used with a numeric index, e.g., {ITEM.LOG.NSEVERITY[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. item in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {ITEM.LOG.SEVERITY}

The verbal severity of the event in the event log.  
For Windows event log monitoring only.  
  
This macro may be used with a numeric index, e.g., {ITEM.LOG.SEVERITY[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. item in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {ITEM.LOG.SOURCE}

The source of the event in the event log.  
For Windows event log monitoring only.  
  
This macro may be used with a numeric index, e.g., {ITEM.LOG.SOURCE[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. item in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {ITEM.LOG.TIME}

The time when the log entry was written to the log.  
  
This macro may be used with a numeric index, e.g., {ITEM.LOG.TIME[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. item in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {ITEM.LOG.TIMESTAMP}

The UNIX timestamp when the log entry was written to the log.  
  
This macro may be used with a numeric index, e.g., {ITEM.LOG.TIMESTAMP[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. item in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {ITEM.NAME}

The name of the item with all macros resolved.  
  
This macro may be used with a numeric index, e.g., {ITEM.NAME[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. item in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {ITEM.NAME.ORIG}

The original name (with macros unresolved) of the item.  
  
This macro may be used with a numeric index, e.g., {ITEM.NAME.ORIG[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. item in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {ITEM.STATE}

The latest state of the Nth item in the trigger expression that caused a notification.  
Possible values: *Not supported*, *Normal*.  
  
This macro may be used with a numeric index, e.g., {ITEM.STATE[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. item in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {ITEM.STATE.ERROR}

The error message with details why an item became unsupported.  
If an item goes into the unsupported state and then immediately gets supported again the error field can be empty.

##### {ITEM.VALUE}

Resolved to either:

- The historical (at-the-time-of-event) value of the Nth item in the trigger expression, if used in the context of change of trigger state, for example, when displaying events or sending notifications;
- The latest value of the Nth item in the trigger expression, if used without the context of trigger state change, for example, when displaying a list of triggers in a pop-up selection window.
  In this case works the same as {ITEM.LASTVALUE}.

In the first case it will resolve to \*UNKNOWN\* if the history value has already been deleted or has never been stored.  
In the second case, and in the frontend only, it will resolve to \*UNKNOWN\* if the latest history value has been collected more than the *Max history display period* time ago (set in the [*Administration* > *General*](../../web_interface/frontend_sections/administration/general.md#gui) menu section).  
The resolved value for text/log items is truncated to 20 characters by the frontend in the following locations:  
- Operational data;  
- Trigger description;  
- Trigger URLs;  
- Trigger URL labels;  
- Description of the item value widget.  
To resolve to a full value, you may use [macro functions](../../config/macros/macro_functions.md), as no values are truncated by the server. For example: `{{ITEM.VALUE}.regsub("(.*)", \1)}`.  
  
This macro may be used with a numeric index, e.g., {ITEM.VALUE[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. item in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {ITEM.VALUE.AGE}

The time that elapsed between the item value collection and macro evaluation.  
Displayed in a human-readable format (e.g., 1m 45s).  
  
This macro may be used with a numeric index, e.g., {ITEM.VALUE.AGE[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. item in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {ITEM.VALUE.DATE}

The date when the item value was collected.  
Displayed in a `YYYYMMDD` format.  
The server time zone is used in trigger names (in *Monitoring* > *Problems* list), event names, and tag names and values.
In all other cases user time zone is used.  
  
This macro may be used with a numeric index, e.g., {ITEM.VALUE.DATE[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. item in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {ITEM.VALUE.TIME}

The time when the item value was collected.  
Displayed in an `HHMMSS` format.  
The server time zone is used in trigger names (in *Monitoring* > *Problems* list), event names, and tag names and values.
In all other cases user time zone is used.  
  
This macro may be used with a numeric index, e.g., {ITEM.VALUE.TIME[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. item in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {ITEM.VALUE.TIMESTAMP}

The UNIX timestamp when the item value was collected.  
  
This macro may be used with a numeric index, e.g., {ITEM.VALUE.TIMESTAMP[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. item in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {ITEM.VALUETYPE}

The value type of the Nth item in the trigger expression that caused a notification.  
Possible values: *0* - Numeric float, *1* - Character, *2* - Log, *3* - Numeric unsigned, *4* - Text.  
  
This macro may be used with a numeric index, e.g., {ITEM.VALUETYPE[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. item in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

#### Low-level discovery notification macros

##### {LLDRULE.DESCRIPTION}

The description of the low-level discovery rule that caused a notification.

##### {LLDRULE.DESCRIPTION.ORIG}

The original description (with macros unresolved) of the low-level discovery rule that caused a notification.

##### {LLDRULE.ID}

The numeric ID of the low-level discovery rule that caused a notification.

##### {LLDRULE.KEY}

The key of the low-level discovery rule that caused a notification.

##### {LLDRULE.KEY.ORIG}

The original key (with macros unresolved) of the low-level discovery rule that caused a notification.

##### {LLDRULE.NAME}

The name of the low-level discovery rule that caused a notification.

##### {LLDRULE.NAME.ORIG}

The original name (with macros unresolved) of the low-level discovery rule that caused a notification.

##### {LLDRULE.STATE}

The latest state of the low-level discovery rule.  
Possible values: *Not supported*, *Normal*.  
  
This macro may be used with a numeric index, e.g., {LLDRULE.STATE[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. item in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {LLDRULE.STATE.ERROR}

The error message with details why the low-level discovery rule became unsupported.  
If a low-level discovery rule goes into the unsupported state and then immediately gets supported again the error field can be empty.

#### Map macros

##### {MAP.ID}

The network map ID.

##### {MAP.NAME}

The network map name.

#### Proxy macros

##### {PROXY.DESCRIPTION}

The proxy description.  
Resolves to either:

- Proxy of the Nth item in the trigger expression (in trigger-based notifications).
  You may use [indexed](supported_by_location.md#indexed-macros) macros here;
- Proxy, which executed discovery (in discovery notifications).
  Use {PROXY.DESCRIPTION} here, without indexing;
- Proxy to which an active agent registered (in autoregistration notifications).
  Use {PROXY.DESCRIPTION} here, without indexing.

This macro may be used with a numeric index, e.g., {PROXY.DESCRIPTION[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. item in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

##### {PROXY.NAME}

The proxy name.  
Resolves to either:

- Proxy of the Nth item in the trigger expression (in trigger-based notifications).
  You may use [indexed](supported_by_location.md#indexed-macros) macros here;
- Proxy, which executed discovery (in discovery notifications).
  Use {PROXY.NAME} here, without indexing;
- Proxy to which an active agent registered (in autoregistration notifications).
  Use {PROXY.NAME} here, without indexing.

This macro may be used with a numeric index, e.g., {PROXY.NAME[<1-9>](supported_by_location.md#indexed-macros)} to point to the first, second, third, etc. item in a trigger expression.
See [indexed macros](supported_by_location.md#indexed-macros).

#### Script macros

##### {MANUALINPUT}

The manual input value specified by user at script execution time.

#### Service macros

##### {SERVICE.DESCRIPTION}

The service description with macros resolved.

##### {SERVICE.ID}

The numeric ID of the service that triggered an action.

##### {SERVICE.NAME}

The service name with macros resolved.

##### {SERVICE.ROOTCAUSE}

The list of trigger problem events that caused a service to fail, sorted by severity and host name.  
Includes the following details: host name, event name, severity, age, service tags and values.

##### {SERVICE.TAGS}

A comma-separated list of service event tags.  
Service event tags can be defined in the service configuration tags section.
Expanded to an empty string if no tags exist.

##### {SERVICE.TAGSJSON}

A JSON array containing service event tag objects.  
Service event tags can be defined in the service configuration tags section.
Expanded to an empty array if no tags exist.

##### {SERVICE.TAGS.<tag name>}

The service event tag value referenced by the tag name.  
The service event tags can be defined in the service configuration tags section.  
A tag name containing non-alphanumeric characters (including non-English multibyte-UTF characters) must be double quoted.
Quotes and backslashes inside a quoted tag name must be escaped with a backslash.

#### Trigger macros

##### {TRIGGER.DESCRIPTION}

The trigger description.  
All macros supported in a trigger description will be expanded if `{TRIGGER.DESCRIPTION}` is used in notification text.

##### {TRIGGER.EVENTS.ACK}

The number of acknowledged events for a map element in maps, or for the trigger which generated current event in notifications.

##### {TRIGGER.EVENTS.PROBLEM.ACK}

The number of acknowledged problem events for all triggers disregarding their state.

##### {TRIGGER.EVENTS.PROBLEM.UNACK}

The number of unacknowledged problem events for all triggers disregarding their state.

##### {TRIGGER.EVENTS.UNACK}

The number of unacknowledged events for a map element in maps, or for the trigger which generated current event in notifications.

##### {TRIGGER.EXPRESSION}

The trigger expression.

##### {TRIGGER.EXPRESSION.EXPLAIN}

A partially-evaluated trigger expression.  
Item-based functions are evaluated and replaced by the results at the time of event generation whereas all other functions are displayed as written in the expression.
Can be used for debugging trigger expressions.

##### {TRIGGER.EXPRESSION.RECOVERY}

The trigger recovery expression if *OK event generation* in [trigger configuration](../../config/triggers/trigger.md) is set to "Recovery expression"; otherwise, an empty string is returned.

##### {TRIGGER.EXPRESSION.RECOVERY.EXPLAIN}

A partially-evaluated trigger recovery expression.  
Item-based functions are evaluated and replaced by the results at the time of event generation whereas all other functions are displayed as written in the expression.
Can be used for debugging trigger recovery expressions.

##### {TRIGGER.HOSTGROUP.NAME}

A sorted (by SQL query), comma-space separated list of host groups in which the trigger is defined.

##### {TRIGGER.ID}

The numeric trigger ID which triggered this action.

##### {TRIGGER.NAME}

The trigger name with macros resolved.  
Note that `{EVENT.NAME}` can be used in actions to display the triggered event/problem name with macros resolved.

##### {TRIGGER.NAME.ORIG}

The original trigger name (with macros unresolved).

##### {TRIGGER.NSEVERITY}

The numerical trigger severity.  
Possible values: *0* - Not classified, *1* - Information, *2* - Warning, *3* - Average, *4* - High, *5* - Disaster.

##### {TRIGGER.PROBLEM.EVENTS.PROBLEM.ACK}

The number of acknowledged problem events for triggers in problem state.

##### {TRIGGER.PROBLEM.EVENTS.PROBLEM.UNACK}

The number of unacknowledged problem events for triggers in problem state.

##### {TRIGGER.SEVERITY}

The trigger severity name.  
Can be defined in *Administration > General > Trigger displaying options*.

##### {TRIGGER.STATE}

The latest state of the trigger expression.  
Possible values: *Unknown*, *Normal*.

##### {TRIGGER.STATE.ERROR}

The error message with details why a trigger became unsupported.  
If a trigger goes into the unsupported state and then immediately gets supported again the error field can be empty.

##### {TRIGGER.STATUS}

The trigger value at the time of operation step execution.  
Possible values: *Problem*, *OK*.

##### {TRIGGER.TEMPLATE.NAME}

A sorted (by SQL query), comma-space separated list of templates in which the trigger is defined, or \*UNKNOWN\* if the trigger is defined in a host.

##### {TRIGGER.URL}

The trigger URL.

##### {TRIGGER.URL.NAME}

The label for the trigger URL.

##### {TRIGGER.VALUE}

The current numeric trigger value.  
Possible values: *0* - trigger is in OK state, *1* - trigger is in Problem state.

##### {TRIGGERS.ACK}

The number of acknowledged triggers for a map element, disregarding trigger state.  
A trigger is considered to be acknowledged if all of its problem events are acknowledged.

##### {TRIGGERS.PROBLEM.ACK}

The number of acknowledged problem triggers for a map element.  
A trigger is considered to be acknowledged if all of its problem events are acknowledged.

##### {TRIGGERS.PROBLEM.UNACK}

The number of unacknowledged problem triggers for a map element.  
A trigger is considered to be unacknowledged if at least one of its problem events is unacknowledged.

##### {TRIGGERS.UNACK}

The number of unacknowledged triggers for a map element, disregarding trigger state.  
A trigger is considered to be unacknowledged if at least one of its problem events is unacknowledged.

#### Username macros

##### {USER.FULLNAME}

The name, surname and username of the user who added event acknowledgment or started the script.

##### {USER.NAME}

The name of the user who started the script.

##### {USER.SURNAME}

The surname of the user who started the script.

##### 

The username of the user who started the script.

#### Indexed macros

The indexed macro syntax **{MACRO<1-9>}** can only reference the N-th item, function, or host in a trigger's *Expression* field:

- **{HOST.IP1}, {HOST.IP2}, {HOST.IP3}** resolve to the IP addresses of the first, second, and third hosts in the trigger expression (if present).
- **{ITEM.VALUE1}, {ITEM.VALUE2}, {ITEM.VALUE3}** resolve to the values of the first, second, and third items in the trigger expression at the time of the event (if present).
- **{FUNCTION.VALUE1}, {FUNCTION.VALUE2}, {FUNCTION.VALUE3}** resolve to the values of the first, second, and third item-based functions at the time of the event (if present).

In the context of triggers, indexed macros always refer to the *Expression* field of the trigger configuration, not the *Recovery expression*.
For example, in a recovery event, **{ITEM.VALUE2}** will resolve to the value of the second item from the problem expression at the time of recovery.

The **{HOST.HOST<1-9>}** macro is also supported within the `{?func(/host/key,param)}` expression macro in **graph names**.
For example, `{?func(/{HOST.HOST2}/key,param)}` in a graph name will resolve to the host of the second item in the graph.

Indexed macros will not resolve in any other context beyond the cases mentioned here.
For other contexts, use macros without an index (**{HOST.HOST}, {HOST.IP}**, etc.).
