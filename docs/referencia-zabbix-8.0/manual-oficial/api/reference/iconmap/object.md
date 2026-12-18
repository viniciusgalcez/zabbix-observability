<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/iconmap/object | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/iconmap/object> · Zabbix 8.0 · capturado em 2026-12-18

# Icon map object

The following objects are directly related to the `iconmap` API.

### Icon map

The icon map object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| iconmapid | ID | ID of the icon map.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* - *required* for update operations |
| default\_iconid | ID | ID of the default icon.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations |
| name | string | Name of the icon map.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations |

### Icon mapping

The icon mapping object defines a specific icon to be used for hosts with a certain inventory field value.
It has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| iconid | ID | ID of the icon used by the icon mapping.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| expression | string | Expression to match the inventory field against. Using a [global regular expression](../../../config/regular_expressions.md#global-regular-expressions) in icon mapping has been deprecated since Zabbix 8.0.2.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| inventory\_link | integer | ID of the host inventory field.  Refer to the [host inventory object](../host/object.md#host-inventory) for a list of supported inventory fields.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| sortorder | integer | Position of the icon mapping in the icon map.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
