<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/trend/object | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/trend/object> · Zabbix 8.0 · capturado em 2026-12-18

# Trend object

The following objects are directly related to the `trend` API.

Trend objects differ depending on the item's type of
information. They are created by the Zabbix server and cannot be
modified via the API.

### Float trend

The float trend object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| clock | timestamp | Timestamp of an hour for which the value was calculated. For example, timestamp of "04:00:00" means values calculated for period "04:00:00-04:59:59". |
| itemid | ID | ID of the related item. |
| num | integer | Number of values that were available for the hour. |
| value\_min | float | Hourly minimum value. |
| value\_avg | float | Hourly average value. |
| value\_max | float | Hourly maximum value. |

### Integer trend

The integer trend object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| clock | timestamp | Timestamp of an hour for which the value was calculated. For example, timestamp of "04:00:00" means values calculated for period "04:00:00-04:59:59". |
| itemid | ID | ID of the related item. |
| num | integer | Number of values that were available for the hour. |
| value\_min | integer | Hourly minimum value. |
| value\_avg | integer | Hourly average value. |
| value\_max | integer | Hourly maximum value. |
