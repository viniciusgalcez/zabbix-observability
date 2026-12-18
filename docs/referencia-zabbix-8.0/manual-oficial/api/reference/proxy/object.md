<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/proxy/object | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/proxy/object> · Zabbix 8.0 · capturado em 2026-12-18

# Proxy object

The following objects are directly related to the `proxy` API.

### Proxy

The proxy object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| proxyid | ID | ID of the proxy.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* - *required* for update operations |
| name | string | Name of the proxy.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations |
| proxy\_groupid | ID | ID of the proxy group.  0 - proxy is not assigned to any proxy group. |
| local\_address | string | Address for active agents. IP address or DNS name to connect to.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `proxy_groupid` is not `0` |
| local\_port | string | Local proxy port number to connect to.  User macros are supported.  Default: 10051.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `proxy_groupid` is not `0` |
| operating\_mode | integer | Type of proxy.  Possible values: 0 - active proxy; 1 - passive proxy.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations |
| description | text | Description of the proxy. |
| lastaccess | timestamp | Time when the proxy last connected to the server.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| address | string | IP address or DNS name to connect to.  User macros are supported.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if the Zabbix proxy operating mode is passive |
| port | string | Port number to connect to.  User macros are supported.  Default: 10051.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if the Zabbix proxy operating mode is passive |
| allowed\_addresses | string | Comma-delimited IP addresses or DNS names of active Zabbix proxy. |
| tls\_connect | integer | Connections to proxy.  Possible values: 1 - *(default)* No encryption; 2 - PSK; 4 - certificate. |
| tls\_accept | integer | Connections from proxy.  Possible bitmap values: 1 - *(default)* No encryption; 2 - PSK; 4 - certificate.  This is a bitmask field; any sum of possible bitmap values is acceptable (for example, 6 for PSK and certificate). |
| tls\_issuer | string | Certificate issuer. |
| tls\_subject | string | Certificate subject. |
| tls\_psk\_identity | string | PSK identity; must be paired with only one PSK (across [autoregistration](../autoregistration/object.md), [hosts](../host/object.md), and [proxies](object.md)).  Do not include sensitive information in the PSK identity, as it is sent unencrypted over the network to inform the receiver which PSK to use.  [Property behavior](../../reference_commentary.md#property-behavior): - *write-only* - *required* if `tls_connect` is set to "PSK", or `tls_accept` contains the "PSK" bit |
| tls\_psk | string | Pre-shared key (PSK); must be at least 32 hex digits.  [Property behavior](../../reference_commentary.md#property-behavior): - *write-only* - *required* if `tls_connect` is set to "PSK", or `tls_accept` contains the "PSK" bit |
| custom\_timeouts | integer | Whether to override global item timeouts on the proxy level.  Possible values: 0 - *(default)* use global settings; 1 - override timeouts. |
| timeout\_zabbix\_agent | string | Spend no more than `timeout_*` seconds on processing. Accepts a number of seconds (e.g., `1`, `60`, `300`), or a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`). Also accepts user macros. Used only if `custom_timeouts` is set to "override timeouts"; otherwise, the value is ignored.  Possible values range: 1-600s.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `custom_timeouts` is set to "override timeouts" |
| timeout\_simple\_check |
| timeout\_snmp\_agent |
| timeout\_external\_check |
| timeout\_db\_monitor |
| timeout\_http\_agent |
| timeout\_ssh\_agent |
| timeout\_telnet\_agent |
| timeout\_script |
| timeout\_browser |
| timeout\_telemetry\_query |
| version | integer | Version of proxy.  Three-part Zabbix version number, where two decimal digits are used for each part, e.g., 60401 for version 6.4.1, 70002 for version 7.0.2, etc. 0 - Unknown proxy version.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| compatibility | integer | Version of proxy compared to Zabbix server version.  Possible values: 0 - Undefined; 1 - Current version (proxy and server have the same major version); 2 - Outdated version (proxy version is older than server version, but is partially supported); 3 - Unsupported version (proxy version is older than server previous LTS release version or server major version is older than proxy major version).  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| state | integer | State of the proxy.  Possible values: 0 - Unknown; 1 - Offline; 2 - Online.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |

### Application performance monitoring (APM)

The APM object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| data\_collection\_status | integer | Whether telemetry data collection is enabled on the proxy.  Possible values: 0 - *(default)* Disabled; 1 - Enabled. |
| max\_messages\_per\_second | integer | Maximum number of messages per second the proxy accepts.  Possible values range: 0 (unlimited) â 2147483647.  Default: 0.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `data_collection_status` is set to "Enabled" |
| additional\_resource\_attributes | array | Array of [resource attributes](#resource-attributes) to add to incoming telemetry data. If incoming data already contains a resource attribute with the same name, the incoming attribute is kept instead of the one specified here.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `data_collection_status` is set to "Enabled" |

#### Resource attributes

The resource attributes object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| key | string | Resource attribute key. Must be unique for the specified `signal_type`.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| value | string | Resource attribute value. Can be empty. |
| signal\_type | integer | The category of telemetry data the attribute applies to.  Possible values: 0 - Traces; 1 - Metrics; 2 - Logs.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
