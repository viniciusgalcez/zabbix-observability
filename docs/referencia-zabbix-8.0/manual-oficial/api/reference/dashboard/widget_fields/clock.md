<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/dashboard/widget_fields/clock | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/dashboard/widget_fields/clock> · Zabbix 8.0 · capturado em 2026-12-18

# 2 Clock

### Description

These parameters and the possible property values for the respective dashboard widget field objects allow you to configure the [*Clock*](../../../../web_interface/frontend_sections/dashboards/widgets/clock.md) widget in `dashboard.create` and `dashboard.update` methods.

Widget `fields` properties are not validated during the creation or update of a dashboard.
This allows users to modify [built-in widgets](../../../../web_interface/frontend_sections/dashboards/widgets.md) and create [custom widgets](https://www.zabbix.com/documentation/current/en/devel/modules/tutorials/widget), but also introduces the risk of creating or updating widgets incorrectly.
To ensure the successful creation or update of the *Clock* widget, please refer to the parameter behavior outlined in the tables below.

### Parameters

The following parameters are supported for the *Clock* widget.

| Parameter | [type](../object.md#dashboard-widget-field) | name | value |
| --- | --- | --- | --- |
| *Refresh interval* | 0 | rf\_rate | 0 - No refresh; 10 - 10 seconds; 30 - 30 seconds; 60 - 1 minute; 120 - 2 minutes; 600 - 10 minutes; 900 - *(default)* 15 minutes. |
| *Time type* | 0 | time\_type | 0 - *(default)* Local time; 1 - Server time; 2 - Host time. |
| *Clock type* | 0 | clock\_type | 0 - *(default)* Analog; 1 - Digital. |

The following parameters are supported if *Time type* is set to "Host time".

| Parameter | [type](../object.md#dashboard-widget-field) | name | value |
| --- | --- | --- | --- |
| *Item* | 4 | itemid.0 | [Item](../../item/get.md) ID.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *required* |

The following parameters are supported if *Clock type* is set to "Digital".

| Parameter | [type](../object.md#dashboard-widget-field) | name | value |
| --- | --- | --- | --- |
| *Show* | 0 | show.0 | 1 - Date; 2 - *(default)* Time; 3 - Time zone.  Note: To configure multiple values, create a dashboard widget field object for each value with an incremented number in the property name. |

#### Advanced configuration

The following advanced configuration parameters are supported if *Clock type* is set to "Digital".

| Parameter | [type](../object.md#dashboard-widget-field) | name | value |
| --- | --- | --- | --- |
| *Background color* | 1 | bg\_color | Hexadecimal color code (e.g., `FF0000`).  Default: `""` (empty). |

##### Date

The following advanced configuration parameters are supported if *Clock type* is set to "Digital", and *Show* is set to "Date".

| Parameter | [type](../object.md#dashboard-widget-field) | name | value |
| --- | --- | --- | --- |
| *Bold* | 0 | date\_bold | 0 - *(default)* Disabled; 1 - Enabled. |
| *Color* | 1 | date\_color | Hexadecimal color code (e.g., `FF0000`).  Default: `""` (empty). |

##### Time

The following advanced configuration parameters are supported if *Clock type* is set to "Digital", and *Show* is set to "Time".

| Parameter | [type](../object.md#dashboard-widget-field) | name | value |
| --- | --- | --- | --- |
| *Bold* | 0 | time\_bold | 0 - *(default)* Disabled; 1 - Enabled. |
| *Color* | 1 | time\_color | Hexadecimal color code (e.g., `FF0000`).  Default: `""` (empty). |
| *Seconds* | 0 | time\_sec | 0 - Disabled; 1 - *(default)* Enabled. |
| *Format* | 0 | time\_format | 0 - *(default)* 24-hour; 1 - 12-hour. |

##### Time zone

The following advanced configuration parameters are supported if *Clock type* is set to "Digital", and *Show* is set to "Time zone".

| Parameter | [type](../object.md#dashboard-widget-field) | name | value |
| --- | --- | --- | --- |
| *Bold* | 0 | tzone\_bold | 0 - *(default)* Disabled; 1 - Enabled. |
| *Color* | 1 | tzone\_color | Hexadecimal color code (e.g., `FF0000`).  Default: `""` (empty). |
| *Time zone* | 1 | tzone\_timezone | Valid timezone string (e.g., `Europe/Riga`, `system`, `UTC`, etc.). For the full list of supported time zones please refer to [PHP documentation](https://www.php.net/manual/en/timezones.php).  Default: `local`.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *supported* if *Time type* is set to "Local time" or "Server time" |
| *Format* | 0 | tzone\_format | 0 - *(default)* Short; 1 - Full.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *supported* if *Time type* is set to "Local time" or "Server time" |

### Examples

The following examples aim to only describe the configuration of the dashboard widget field objects for the *Clock* widget.
For more information on configuring a dashboard, see [`dashboard.create`](../create.md).

#### Configuring a *Clock* widget

Configure a *Clock* widget that displays local date, time and time zone in a customized digital clock.

[Request](../../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "dashboard.create",
    "params": {
        "name": "My dashboard",
        "display_period": 30,
        "auto_start": 1,
        "pages": [
            {
                "widgets": [
                    {
                        "type": "clock",
                        "name": "Clock",
                        "x": 0,
                        "y": 0,
                        "width": 12,
                        "height": 3,
                        "view_mode": 0,
                        "fields": [
                            {
                                "type": 0,
                                "name": "clock_type",
                                "value": 1
                            },
                            {
                                "type": 0,
                                "name": "show.0",
                                "value": 1
                            },
                            {
                                "type": 0,
                                "name": "show.1",
                                "value": 2
                            },
                            {
                                "type": 0,
                                "name": "show.2",
                                "value": 3
                            },
                            {
                                "type": 1,
                                "name": "date_color",
                                "value": "E1E1E1"
                            },
                            {
                                "type": 0,
                                "name": "time_bold",
                                "value": 1
                            },
                            {
                                "type": 1,
                                "name": "tzone_color",
                                "value": "E1E1E1"
                            },
                            {
                                "type": 1,
                                "name": "tzone_timezone",
                                "value": "Europe/Riga"
                            },
                            {
                                "type": 0,
                                "name": "tzone_format",
                                "value": 1
                            }
                        ]
                    }
                ]
            }
        ],
        "userGroups": [
            {
                "usrgrpid": 7,
                "permission": 2
            }
        ],
        "users": [
            {
                "userid": 1,
                "permission": 3
            }
        ]
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "dashboardids": [
            "3"
        ]
    },
    "id": 1
}
```

### See also

- [Dashboard widget field](../object.md#dashboard-widget-field)
- [`dashboard.create`](../create.md)
- [`dashboard.update`](../update.md)
