<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/autoregistration/object | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/autoregistration/object> · Zabbix 8.0 · capturado em 2026-12-18

# Autoregistration object

The following objects are directly related to the `autoregistration`
API.

### Autoregistration

The autoregistration object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| tls\_accept | integer | Type of allowed incoming connections for autoregistration.  Possible values: 1 - allow unencrypted connections; 2 - allow TLS with PSK; 3 - allow both unencrypted and TLS with PSK connections. |
| tls\_psk\_identity | string | PSK identity; must be paired with only one PSK (across [autoregistration](object.md), [hosts](../host/object.md), and [proxies](../proxy/object.md)).  Do not include sensitive information in the PSK identity, as it is sent unencrypted over the network to inform the receiver which PSK to use.  [Property behavior](../../reference_commentary.md#property-behavior): - *write-only* |
| tls\_psk | string | Pre-shared key (PSK); must be at least 32 hex digits.  [Property behavior](../../reference_commentary.md#property-behavior): - *write-only* |
