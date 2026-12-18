<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/hostinterface/object | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/hostinterface/object> · Zabbix 8.0 · capturado em 2026-12-18

# Host interface object

The following objects are directly related to the `hostinterface` API.

### Host interface

The host interface object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| interfaceid | ID | ID of the interface.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* - *required* for [update operations](../host/update.md) |
| available | integer | Availability of host interface.  Possible values: 0 - *(default)* unknown; 1 - available; 2 - unavailable.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| hostid | ID | ID of the host that the interface belongs to.  [Property behavior](../../reference_commentary.md#property-behavior): - *constant* - *required* for [create operations](../host/create.md) |
| type | integer | Interface type.  Possible values: 1 - Agent; 2 - SNMP; 3 - IPMI; 4 - JMX.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for [create operations](../host/create.md) |
| ip | string | IP address used by the interface.  Can be empty if the connection is made via DNS.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for [create operations](../host/create.md) |
| dns | string | DNS name used by the interface.  Can be empty if the connection is made via IP.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for [create operations](../host/create.md) |
| port | string | Port number used by the interface. Can contain user macros.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for [create operations](../host/create.md) |
| useip | integer | Whether the connection should be made via IP.  Possible values: 0 - connect using host DNS name; 1 - connect using host IP address.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for [create operations](../host/create.md) |
| main | integer | Whether the interface is used as default on the host. Only one interface of some type can be set as default on a host.  Possible values: 0 - not default; 1 - default.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for [create operations](../host/create.md) |
| details | object | Additional [details](#details) object for interface.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "SNMP" |
| disable\_until | timestamp | The next polling time of an unavailable host interface.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| error | string | Error text if host interface is unavailable.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| errors\_from | timestamp | Time when host interface became unavailable.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |

#### Details

The details object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| version | integer | SNMP interface version.  Possible values: 1 - SNMPv1; 2 - SNMPv2c; 3 - SNMPv3.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| bulk | integer | Whether to use bulk SNMP requests.  Possible values: 0 - don't use bulk requests; 1 - (default) - use bulk requests. |
| community | string | SNMP community. Used only by SNMPv1 and SNMPv2 interfaces.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `version` is set to "SNMPv1" or "SNMPv2c" |
| max\_repetitions | string | Max repetition value for [native SNMP bulk requests](../../../config/items/itemtypes/snmp.md#native-snmp-bulk-requests) (GetBulkRequest-PDUs). Used only for the `walk[]` item in SNMPv2 and SNMPv3. [User macros](../../../config/macros/user_macros.md) are supported.  Possible values: `1`â`2147483647` (INT32\_MAX). Default: `10`. |
| retries | string | Maximum number of retries if a request times out. Used for `walk[]` and `get[]` items. The retry count applies to each individual SNMP request: for `walk[]`, which may send many GetBulk/GetNext requests, the count is reset before every request, so timeouts on different requests do not add up. [User macros](../../../config/macros/user_macros.md) are supported.  Possible values: `0`â`100` (`0` - disable retries). Default: `5`. |
| securityname | string | SNMPv3 security name. Used only by SNMPv3 interfaces. |
| securitylevel | integer | SNMPv3 security level. Used only by SNMPv3 interfaces.  Possible values: 0 - (default) - noAuthNoPriv; 1 - authNoPriv; 2 - authPriv. |
| authpassphrase | string | SNMPv3 authentication passphrase. Used only by SNMPv3 interfaces. |
| privpassphrase | string | SNMPv3 privacy passphrase. Used only by SNMPv3 interfaces. |
| authprotocol | integer | SNMPv3 authentication protocol. Used only by SNMPv3 interfaces.  Possible values: 0 - (default) - MD5; 1 - SHA1; 2 - SHA224; 3 - SHA256; 4 - SHA384; 5 - SHA512. |
| privprotocol | integer | SNMPv3 privacy protocol. Used only by SNMPv3 interfaces.  Possible values: 0 - (default) - DES; 1 - AES128; 2 - AES192; 3 - AES256; 4 - AES192C; 5 - AES256C. |
| contextname | string | SNMPv3 context name. Used only by SNMPv3 interfaces. |
