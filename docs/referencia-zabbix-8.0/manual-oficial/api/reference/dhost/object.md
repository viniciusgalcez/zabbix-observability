<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/dhost/object | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/dhost/object> · Zabbix 8.0 · capturado em 2026-12-18

# Discovered host object

The following objects are directly related to the `dhost` API.

### Discovered host

Discovered hosts are created by the Zabbix server during network discovery and cannot be modified via the API (unlike hosts created by low-level discovery from host prototypes, which can be partially updated via `host.update`).

The discovered host object contains information about a host discovered by a network discovery rule.
It has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| dhostid | ID | ID of the discovered host. |
| druleid | ID | ID of the discovery rule that detected the host. |
| lastdown | timestamp | Time when the discovered host last went down. |
| lastup | timestamp | Time when the discovered host last went up. |
| status | integer | Whether the discovered host is up or down. A host is up if it has at least one active discovered service.  Possible values: 0 - host up; 1 - host down. |
