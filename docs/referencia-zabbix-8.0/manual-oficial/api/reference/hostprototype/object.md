<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/hostprototype/object | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/hostprototype/object> · Zabbix 8.0 · capturado em 2026-12-18

# Host prototype object

The following objects are directly related to the `hostprototype` API.

### Host prototype

The host prototype object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| hostid | ID | ID of the host prototype.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* - *required* for update operations |
| host | string | Technical name of the host prototype.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations - *read-only* for inherited objects |
| name | string | Visible name of the host prototype.  Default: `host` property value.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* for inherited objects |
| status | integer | Status of the host prototype.  Possible values: 0 - *(default)* monitored host; 1 - unmonitored host. |
| flags | integer | [Origin](../../reference_commentary.md#entity-origin-flags) of the host prototype.  Possible values: 2 - a host prototype; 6 - a discovered host prototype  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| inventory\_mode | integer | Host inventory population mode.  Possible values: -1 - *(default)* disabled; 0 - manual; 1 - automatic. |
| templateid | ID | ID of the parent template host prototype.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| discover | integer | Host prototype discovery status.  Possible values: 0 - *(default)* new hosts will be discovered; 1 - new hosts will not be discovered and existing hosts will be marked as lost. |
| custom\_interfaces | integer | Source of [custom interfaces](#custom-interface) for hosts created by the host prototype.  Possible values: 0 - *(default)* inherit interfaces from parent host; 1 - use host prototypes custom interfaces.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* for inherited objects |
| uuid | string | Universal unique identifier, used for linking imported host prototypes to already existing ones. Auto-generated, if not given.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if the host prototype belongs to a template |

### Group link

The group link object links a host prototype with a host group.
It has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| groupid | ID | ID of the host group.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |

### Group prototype

The group prototype object defines a group that will be created for a discovered host.
It has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| group\_prototypeid | ID | ID of the group prototype.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only*. |
| name | string | Name of the group prototype.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations. |

### Host prototype tag

The host prototype tag object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| tag | string | Host prototype tag name.  [Property behavior](../../reference_commentary.md#property-behavior): - *required*. |
| value | string | Host prototype tag value. |

### Inherited host prototype tag

The inherited host prototype tag object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| tag | string | Tag name.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only*. |
| value | string | Tag value.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only*. |
| object | integer | Type of object the tag was inherited from.  Possible values: 0 - template.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only*. |
| objectid | ID | ID of the object the tag was inherited from.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only*. |

### Custom interface

Custom interfaces are supported if `custom_interfaces` of [Host prototype object](#host-prototype) is set to "use host prototypes custom interfaces".
The custom interface object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| type | integer | Interface type.  Possible values: 1 - Agent; 2 - SNMP; 3 - IPMI; 4 - JMX.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| useip | integer | Whether the connection should be made via IP.  Possible values: 0 - connect using host DNS name; 1 - connect using host IP address.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| ip | string | IP address used by the interface. Can contain macros.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `useip` is set to "connect using host IP address" |
| dns | string | DNS name used by the interface. Can contain macros.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `useip` is set to "connect using host DNS name" |
| port | string | Port number used by the interface. Can contain user and LLD macros.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| main | integer | Whether the interface is used as default on the host. Only one interface of some type can be set as default on a host.  Possible values: 0 - not default; 1 - default.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| details | object | Additional object for [custom interface details](#custom-interface-details).  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "SNMP" |

#### Custom interface details

The details object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| version | integer | SNMP interface version.  Possible values: 1 - SNMPv1; 2 - SNMPv2c; 3 - SNMPv3.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| bulk | integer | Whether to use bulk SNMP requests.  Possible values: 0 - don't use bulk requests; 1 - *(default)* - use bulk requests. |
| community | string | SNMP community.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `version` is set to "SNMPv1" or "SNMPv2c" |
| max\_repetitions | string | Max repetition value for [native SNMP bulk requests](../../../config/items/itemtypes/snmp.md#native-snmp-bulk-requests) (GetBulkRequest-PDUs). Used only for the `walk[]` item in SNMPv2 and SNMPv3. [LLD macros](../../../config/macros/lld_macros.md) and [user macros](../../../config/macros/user_macros.md) are supported.  Possible values: `1`â`2147483647` (INT32\_MAX). Default: `10`. |
| retries | string | Maximum number of retries if a request times out. Used for `walk[]` and `get[]` items. The retry count applies to each individual SNMP request: for `walk[]`, which may send many GetBulk/GetNext requests, the count is reset before every request, so timeouts on different requests do not add up. [LLD macros](../../../config/macros/lld_macros.md) and [user macros](../../../config/macros/user_macros.md) are supported. Possible values: `0`â`100` (`0` - disable retries). Default: `5`. |
| securityname | string | SNMPv3 security name.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `version` is set to "SNMPv3" |
| securitylevel | integer | SNMPv3 security level.  Possible values: 0 - *(default)* - noAuthNoPriv; 1 - authNoPriv; 2 - authPriv.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `version` is set to "SNMPv3" |
| authpassphrase | string | SNMPv3 authentication passphrase.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `version` is set to "SNMPv3" and `securitylevel` is set to "authNoPriv" or "authPriv" |
| privpassphrase | string | SNMPv3 privacy passphrase.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `version` is set to "SNMPv3" and `securitylevel` is set to "authPriv" |
| authprotocol | integer | SNMPv3 authentication protocol.  Possible values: 0 - *(default)* - MD5; 1 - SHA1; 2 - SHA224; 3 - SHA256; 4 - SHA384; 5 - SHA512.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `version` is set to "SNMPv3" and `securitylevel` is set to "authNoPriv" or "authPriv" |
| privprotocol | integer | SNMPv3 privacy protocol. Used only by SNMPv3 interfaces.  Possible values: 0 - *(default)* - DES; 1 - AES128; 2 - AES192; 3 - AES256; 4 - AES192C; 5 - AES256C.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `version` is set to "SNMPv3" and `securitylevel` is set to "authPriv" |
| contextname | string | SNMPv3 context name.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `version` is set to "SNMPv3" |
