<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/dashboard/widget_fields/geomap | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/dashboard/widget_fields/geomap> · Zabbix 8.0 · capturado em 2026-12-18

# 7 Geomap

### Description

These parameters and the possible property values for the respective dashboard widget field objects allow you to configure the [*Geomap*](../../../../web_interface/frontend_sections/dashboards/widgets/geomap.md) widget in `dashboard.create` and `dashboard.update` methods.

Widget `fields` properties are not validated during the creation or update of a dashboard.
This allows users to modify [built-in widgets](../../../../web_interface/frontend_sections/dashboards/widgets.md) and create [custom widgets](https://www.zabbix.com/documentation/current/en/devel/modules/tutorials/widget), but also introduces the risk of creating or updating widgets incorrectly.
To ensure the successful creation or update of the *Geomap* widget, please refer to the parameter behavior outlined in the tables below.

### Parameters

The following parameters are supported for the *Geomap* widget.

| Parameter | | [type](../object.md#dashboard-widget-field) | name | value |
| --- | --- | --- | --- | --- |
| *Refresh interval* | | 0 | rf\_rate | 0 - No refresh; 10 - 10 seconds; 30 - 30 seconds; 60 - *(default)* 1 minute; 120 - 2 minutes; 600 - 10 minutes; 900 - 15 minutes. |
| *Host groups* | | 2 | groupids.0 | [Host group](../../hostgroup/get.md) ID.  Note: To configure multiple host groups, create a dashboard widget field object for each host group with an incremented number in the property name.  This parameter is not supported if configuring the widget on a [template dashboard](../../templatedashboard/object.md). |
|  | *Host groups (Widget)* | 1 | groupids.\_reference | Instead of [Host group](../../hostgroup/get.md) ID: `ABCDE._hostgroupids` - set a [compatible widget](../../../../web_interface/frontend_sections/dashboards/widgets.md#widget-compatibility) (with its *Reference* parameter set to "`ABCDE`") as the data source for host groups.  This parameter is not supported if configuring the widget on a [template dashboard](../../templatedashboard/object.md). |
| *Hosts* | | 3 | hostids.0 | [Host](../../host/get.md) ID.  Note: To configure multiple hosts, create a dashboard widget field object for each host with an incremented number in the property name. For multiple hosts, the parameter *Host groups* must either be not configured at all or configured with at least one host group that the configured hosts belong to.  This parameter is not supported if configuring the widget on a [template dashboard](../../templatedashboard/object.md). |
|  | *Hosts (Widget/Dashboard)* | 1 | hostids.\_reference | Instead of [Host](../../host/get.md) ID: `DASHBOARD.hostids` - set the dashboard [host selector](../../../../web_interface/time_period_selector.md#host-selector) as the data source for hosts; `ABCDE._hostids` - set a [compatible widget](../../../../web_interface/frontend_sections/dashboards/widgets.md#widget-compatibility) (with its *Reference* parameter set to "`ABCDE`") as the data source for hosts.  This parameter is not supported if configuring the widget on a [template dashboard](../../templatedashboard/object.md). |
| *Tags* | | | | |
|  | *Evaluation type* | 0 | evaltype | 0 - *(default)* And/Or; 2 - Or.  This parameter is not supported if configuring the widget on a [template dashboard](../../templatedashboard/object.md). |
| *Tag name* | 1 | tags.0.tag | Any string value.  Note: The number in the property name references tag order in the tag evaluation list.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *required* if configuring *Tags*  This parameter is not supported if configuring the widget on a [template dashboard](../../templatedashboard/object.md). |
| *Operator* | 0 | tags.0.operator | 0 - Contains; 1 - Equals; 2 - Does not contain; 3 - Does not equal; 4 - Exists; 5 - Does not exist.  Note: The number in the property name references tag order in the tag evaluation list.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *required* if configuring *Tags*  This parameter is not supported if configuring the widget on a [template dashboard](../../templatedashboard/object.md). |
| *Tag value* | 1 | tags.0.value | Any string value.  Note: The number in the property name references tag order in the tag evaluation list.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *required* if configuring *Tags*  This parameter is not supported if configuring the widget on a [template dashboard](../../templatedashboard/object.md). |
| *Initial view* | | 1 | default\_view | Comma separated *latitude*, *longitude*, *zoom level* (*optional*, possible values range from 0 to 30). Example: `40.6892494,-74.0466891,10`. |
| *Clustering* | | | | |
|  | *Clustering mode* | 0 | clustering\_mode | 0 - *(default)* Auto; 1 - Zoom level. |
| *Clustering zoom level* | 0 | clustering\_zoom\_level | Possible values range from 0 to 30.  Default: 0.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *supported* if *Clustering mode* is set to "Zoom level" |
| *Reference* | | 1 | reference | Any string value consisting of 5 characters (e.g., `ABCDE` or `JBPNL`). This value must be unique within the dashboard to which the widget belongs.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *required* |

### Examples

The following examples aim to only describe the configuration of the dashboard widget field objects for the *Geomap* widget.
For more information on configuring a dashboard, see [`dashboard.create`](../create.md).

#### Configuring a *Geomap* widget

Configure a *Geomap* widget that displays hosts from host groups "2" and "22" based on the following tag configuration:
tag with the name "component" contains value "node", and tag with the name "location" equals value "New York".
In addition, set the map initial view to coordinates "40.6892494" (latitude), "-74.0466891" (longitude) with the zoom level "10".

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
                        "type": "geomap",
                        "name": "Geomap",
                        "x": 0,
                        "y": 0,
                        "width": 36,
                        "height": 5,
                        "view_mode": 0,
                        "fields": [
                            {
                                "type": 2,
                                "name": "groupids.0",
                                "value": 22
                            },
                            {
                                "type": 2,
                                "name": "groupids.1",
                                "value": 2
                            },
                            {
                                "type": 1,
                                "name": "default_view",
                                "value": "40.6892494,-74.0466891,10"
                            },
                            {
                                "type": 0,
                                "name": "evaltype",
                                "value": 2
                            },
                            {
                                "type": 1,
                                "name": "tags.0.tag",
                                "value": "component"
                            },
                            {
                                "type": 0,
                                "name": "tags.0.operator",
                                "value": 0
                            },
                            {
                                "type": 1,
                                "name": "tags.0.value",
                                "value": "node"
                            },
                            {
                                "type": 1,
                                "name": "tags.1.tag",
                                "value": "location"
                            },
                            {
                                "type": 0,
                                "name": "tags.1.operator",
                                "value": 1
                            },
                            {
                                "type": 1,
                                "name": "tags.1.value",
                                "value": "New York"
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
