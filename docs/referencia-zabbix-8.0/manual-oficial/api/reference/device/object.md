<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/device/object | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/device/object> · Zabbix 8.0 · capturado em 2026-12-18

# Device object

The Device object represents a mobile device for use with [Zabbix mobile app](https://www.zabbix.com/documentation/current/en/app).

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| deviceid | ID | Device ID (internal, e.g., `1`, `2`).  [Property behavior](../../reference_commentary.md#property-behavior): - Read-only |
| userid | ID | Device user's ID.  [Property behavior](../../reference_commentary.md#property-behavior): - Constant |
| uuid | string | Device universally unique identifier (UUIDv7) (external, e.g., `019f930e-0ea2-7c1f-9dcc-0fbb60c40664`).  [Property behavior](../../reference_commentary.md#property-behavior): - Read-only |
| name | string | Device name.  [Property behavior](../../reference_commentary.md#property-behavior): - Read-only |
| status | integer | Device status.  Possible values: `0` - New `1` - Active `2` - Unassigned  [Property behavior](../../reference_commentary.md#property-behavior): - Read-only |
| activated\_at | timestamp | Date and time the device was added in the mobile app, or `0` if not yet added.  [Property behavior](../../reference_commentary.md#property-behavior): - Read-only |
| lastaccess | timestamp | Date and time the device was last authenticated in the mobile app, or `0` if not yet authenticated.  [Property behavior](../../reference_commentary.md#property-behavior): - Read-only |
