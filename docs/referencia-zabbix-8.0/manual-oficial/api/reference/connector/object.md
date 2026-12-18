<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/connector/object | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/connector/object> · Zabbix 8.0 · capturado em 2026-12-18

# Connector object

The following objects are directly related to the `connector` API.

### Connector

The connector object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| connectorid | ID | ID of the connector.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* - *required* for update operations |
| name | string | Name of the connector.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations |
| url | string | Endpoint URL, that is, URL of the receiver. User macros are supported.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations |
| protocol | integer | Communication protocol.  Possible values: 0 - *(default)* Zabbix Streaming Protocol v1.0. |
| data\_type | integer | Data type.  Possible values: 0 - *(default)* Item values; 1 - Events. |
| item\_value\_type | integer | A sum of item value types to be sent.  Possible values: 1 - Numeric (float); 2 - Character; 4 - Log; 8 - Numeric (unsigned); 16 - Text; 32 - Binary; 64 - JSON.  Default: 31 - All item types (except binary and JSON).  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `data_type` is set to "Item values". |
| max\_records | integer | Maximum number of events or items that can be sent within one message.  Possible values: 0-2147483647 (max value of 32-bit signed integer).  Default: 0 - Unlimited. |
| max\_senders | integer | Number of sender processes to run for this connector.  Possible values: 1-100.  Default: 1. |
| max\_attempts | integer | Number of attempts.  Possible values: 1-5.  Default: 1. |
| attempt\_interval | string | The interval between retry attempts. Accepts seconds.  Possible values: 0s-10s.  Default: 5s.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `max_attempts` is greater than 1. |
| timeout | string | Timeout. [Time suffixes](../../../appendix/suffixes.md#time-suffixes) are supported (e.g., `30s`, `1m`). User macros are supported.  Possible values: 1s-60s.  Default: 5s. |
| http\_proxy | string | HTTP(S) proxy connection string given as  *[protocol]://[username[:password]@]proxy.example.com[:port]*.  User macros are supported. |
| authtype | integer | HTTP authentication method.  Possible values: 0 - *(default)* None; 1 - Basic; 2 - NTLM; 3 - Kerberos; 4 - Digest; 5 - Bearer. |
| username | string | User name. User macros are supported.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `authtype` is set to "Basic", "NTLM", "Kerberos", or "Digest" |
| password | string | Password. User macros are supported.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `authtype` is set to "Basic", "NTLM", "Kerberos", or "Digest" |
| token | string | Bearer token. User macros are supported.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `authtype` is set to "Bearer" |
| verify\_peer | integer | Whether to validate that the host's certificate is authentic.  Possible values: 0 - Do not validate; 1 - *(default)* Validate. |
| verify\_host | integer | Whether to validate that the host name for the connection matches the one in the host's certificate.  Possible values: 0 - Do not validate; 1 - *(default)* Validate. |
| ssl\_cert\_file | string | Public SSL Key file path. User macros are supported. |
| ssl\_key\_file | string | Private SSL Key file path. User macros are supported. |
| ssl\_key\_password | string | Password for SSL Key file. User macros are supported. |
| description | text | Description of the connector. |
| status | integer | Whether the connector is enabled.  Possible values: 0 - Disabled; 1 - *(default)* Enabled. |
| tags\_evaltype | integer | Tag [evaluation method](../../../config/export/streaming.md#configuration).  Possible values: 0 - *(default)* And/Or; 2 - Or. |

### Tag filter

The tag filter allows you to export only matching item values or events.
If not set, everything will be exported.
The tag filter object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| tag | string | Tag name.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| operator | integer | Condition [operator](../../../config/export/streaming.md#configuration).  Possible values: 0 - *(default)* Equals; 1 - Does not equal; 2 - Contains; 3 - Does not contain; 12 - Exists; 13 - Does not exist. |
| value | string | Tag value. |
