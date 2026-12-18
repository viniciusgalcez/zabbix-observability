<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/templategroup/object | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/templategroup/object> · Zabbix 8.0 · capturado em 2026-12-18

# Template group object

The following objects are directly related to the `templategroup` API.

### Template group

The template group object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| groupid | ID | ID of the template group.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* - *required* for update operations |
| name | string | Name of the template group.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations |
| uuid | string | Universal unique identifier, used for linking imported template groups to already existing ones. Auto-generated, if not given. |
