<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/dashboard/widget_fields/system | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/dashboard/widget_fields/system> · Zabbix 8.0 · capturado em 2026-12-18

# 27 System information

### Description

These parameters and the possible property values for the respective dashboard widget field objects allow you to configure the [*System Information*](../../../../web_interface/frontend_sections/dashboards/widgets/system.md) widget in `dashboard.create` and `dashboard.update` methods.

Widget `fields` properties are not validated during the creation or update of a dashboard.
This allows users to modify [built-in widgets](../../../../web_interface/frontend_sections/dashboards/widgets.md) and create [custom widgets](https://www.zabbix.com/documentation/current/en/devel/modules/tutorials/widget), but also introduces the risk of creating or updating widgets incorrectly.
To ensure the successful creation or update of the *System information* widget, please refer to the parameter behavior outlined in the tables below.

### Parameters

The following parameters are supported for the *System Information* widget.

| Parameter | [type](../object.md#dashboard-widget-field) | name | value |
| --- | --- | --- | --- |
| *Refresh interval* | 0 | rf\_rate | 0 - No refresh; 10 - 10 seconds; 30 - 30 seconds; 60 - 1 minute; 120 - 2 minutes; 600 - 10 minutes; 900 - *(default)* 15 minutes. |
| *Show* | 0 | info\_type | 0 - *(default)* System stats; 1 - High availability nodes. |
| *Show software update check details* | 0 | show\_software\_update\_check\_details | 0 - *(default)* Disabled; 1 - Enabled.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *supported* if [`AllowSoftwareUpdateCheck`](../../../../concepts/server/server_params.md#allowsoftwareupdatecheck) in Zabbix server configuration is enabled and *Show* is set to "System stats" |

### Examples

The following examples aim to only describe the configuration of the dashboard widget field objects for the *System information* widget.
For more information on configuring a dashboard, see [`dashboard.create`](../create.md).

#### Configuring a *System information* widget

Configure a *System information* widget that displays system stats with a refresh interval of 10 minutes and software update check enabled.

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
                        "type": "systeminfo",
                        "name": "System information",
                        "x": 0,
                        "y": 0,
                        "width": 36,
                        "height": 5,
                        "view_mode": 0,
                        "fields": [
                            {
                                "type": 0,
                                "name": "rf_rate",
                                "value": 600
                            },
                            {
                                "type": 0,
                                "name": "show_software_update_check_details",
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
