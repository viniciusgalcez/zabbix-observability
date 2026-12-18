<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/hostdashboard/get | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/hostdashboard/get> · Zabbix 8.0 · capturado em 2026-12-18

# hostdashboard.get

### Description

`integer/array hostdashboard.get(object parameters)`

The method allows to retrieve host dashboards according to the given parameters.

This method is available to users of any type.
Permissions to call the method can be revoked in user role settings.
See [User roles](../../../web_interface/frontend_sections/users/user_roles.md) for more information.

### Parameters

`(object)` Parameters defining the desired output.

The method supports the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| hostids | ID/array | Return only host dashboards that belong to the given hosts.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* |
| dashboardids | ID/array | Return only host dashboards inherited from the given template dashboard IDs. |
| selectPages | query | Return a [`pages`](object.md#host-dashboard-page) property with host dashboard pages, correctly ordered. |
| sortfield | string/array | Sort the result by the given properties.  Possible values: `hostid`, `dashboardid`, `name`. |
| countOutput | boolean | These parameters are described in the [reference commentary](../../reference_commentary.md#common-get-method-parameters). |
| editable | boolean |
| excludeSearch | boolean |
| filter | object |
| limit | integer |
| output | query |
| search | object |
| searchByAny | boolean |
| searchWildcardsEnabled | boolean |
| sortorder | string/array |
| startSearch | boolean |

### Return values

`(integer/array)` Returns either:

- an array of objects;
- the count of retrieved objects, if the `countOutput` parameter has been used.

### Examples

#### Retrieving host dashboards

Retrieve all host dashboards with widgets for a specified host.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "hostdashboard.get",
    "params": {
        "output": "extend",
        "hostids": ["10001"],
        "selectPages": "extend"
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": [
        {
            "hostid": "10001",
            "dashboardid": "23",
            "name": "Docker overview",
            "display_period": "30",
            "auto_start": "1",
            "templateid": "10184",
            "pages": [
                {
                    "dashboard_pageid": "1",
                    "name": "",
                    "display_period": "0",
                    "widgets": [
                        {
                            "widgetid": "220",
                            "type": "graph",
                            "name": "",
                            "x": "0",
                            "y": "0",
                            "width": "36",
                            "height": "5",
                            "view_mode": "0",
                            "fields": [
                                {
                                    "type": "6",
                                    "name": "graphid",
                                    "value": "1125"
                                }
                            ]
                        },
                        {
                            "widgetid": "221",
                            "type": "graph",
                            "name": "",
                            "x": "12",
                            "y": "0",
                            "width": "36",
                            "height": "5",
                            "view_mode": "0",
                            "fields": [
                                {
                                    "type": "6",
                                    "name": "graphid",
                                    "value": "1129"
                                }
                            ]
                        },
                        {
                            "widgetid": "222",
                            "type": "graph",
                            "name": "",
                            "x": "0",
                            "y": "5",
                            "width": "36",
                            "height": "5",
                            "view_mode": "0",
                            "fields": [
                                {
                                    "type": "6",
                                    "name": "graphid",
                                    "value": "1128"
                                }
                            ]
                        },
                        {
                            "widgetid": "223",
                            "type": "graph",
                            "name": "",
                            "x": "12",
                            "y": "5",
                            "width": "36",
                            "height": "5",
                            "view_mode": "0",
                            "fields": [
                                {
                                    "type": "6",
                                    "name": "graphid",
                                    "value": "1126"
                                }
                            ]
                        },
                        {
                            "widgetid": "224",
                            "type": "graph",
                            "name": "",
                            "x": "0",
                            "y": "10",
                            "width": "36",
                            "height": "5",
                            "view_mode": "0",
                            "fields": [
                                {
                                    "type": "6",
                                    "name": "graphid",
                                    "value": "1127"
                                }
                            ]
                        }
                    ]
                }
            ]
        }
    ],
    "id": 1
}
```

### See also

- [Host dashboard page](object.md#host-dashboard-page)
- [Host dashboard widget](object.md#host-dashboard-widget)
- [Host dashboard widget field](object.md#host-dashboard-widget-field)

### Source

CHostDashboard::get() in
*ui/include/classes/api/services/CHostDashboard.php*.
