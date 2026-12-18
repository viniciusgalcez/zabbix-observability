<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/hostgroup/object | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/hostgroup/object> · Zabbix 8.0 · capturado em 2026-12-18

# Host group object

The following objects are directly related to the `hostgroup` API.

### Host group

The host group object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| groupid | ID | ID of the host group.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* - *required* for update operations |
| name | string | Name of the host group.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations |
| flags | integer | Origin of the host group.  Possible values: 0 - a plain host group; 4 - a discovered host group.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| uuid | string | Universal unique identifier, used for linking imported host groups to already existing ones. Auto-generated, if not given. |
