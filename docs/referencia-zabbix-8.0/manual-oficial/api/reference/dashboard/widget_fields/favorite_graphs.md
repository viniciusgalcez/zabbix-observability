<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/dashboard/widget_fields/favorite_graphs | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/dashboard/widget_fields/favorite_graphs> · Zabbix 8.0 · capturado em 2026-12-18

# 4 Favorite graphs

### Description

These parameters and the possible property values for the respective dashboard widget field objects allow you to configure the [*Favorite graphs*](../../../../web_interface/frontend_sections/dashboards/widgets/favorite_graphs.md) widget in `dashboard.create` and `dashboard.update` methods.

### Parameters

The following parameters are supported for the *Favorite graphs* widget.

| Parameter | [type](../object.md#dashboard-widget-field) | name | value |
| --- | --- | --- | --- |
| *Refresh interval* | 0 | rf\_rate | 0 - No refresh; 10 - 10 seconds; 30 - 30 seconds; 60 - 1 minute; 120 - 2 minutes; 600 - 10 minutes; 900 - *(default)* 15 minutes. |

### Examples

The following examples aim to only describe the configuration of the dashboard widget field objects for the *Favorite graphs* widget.
For more information on configuring a dashboard, see [`dashboard.create`](../create.md).

#### Configuring a *Favorite graphs* widget

Configure a *Favorite graphs* widget with the refresh interval set to 10 minutes.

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
                        "type": "favgraphs",
                        "name": "Favorite graphs",
                        "x": 0,
                        "y": 0,
                        "width": 12,
                        "height": 3,
                        "view_mode": 0,
                        "fields": [
                            {
                                "type": 0,
                                "name": "rf_rate",
                                "value": 600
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
