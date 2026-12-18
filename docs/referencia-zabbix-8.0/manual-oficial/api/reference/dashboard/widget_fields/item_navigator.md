<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/dashboard/widget_fields/item_navigator | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/dashboard/widget_fields/item_navigator> · Zabbix 8.0 · capturado em 2026-12-18

# 17 Item navigator

### Description

These parameters and the possible property values for the respective dashboard widget field objects allow you to configure the [*Item navigator*](../../../../web_interface/frontend_sections/dashboards/widgets/item_navigator.md) widget in `dashboard.create` and `dashboard.update` methods.

Widget `fields` properties are not validated during the creation or update of a dashboard.
This allows users to modify [built-in widgets](../../../../web_interface/frontend_sections/dashboards/widgets.md) and create [custom widgets](https://www.zabbix.com/documentation/current/en/devel/modules/tutorials/widget), but also introduces the risk of creating or updating widgets incorrectly.
To ensure the successful creation or update of the *Item navigator* widget, please refer to the parameter behavior outlined in the tables below.

### Parameters

The following parameters are supported for the *Item navigator* widget.

| Parameter | | [type](../object.md#dashboard-widget-field) | name | value |
| --- | --- | --- | --- | --- |
| *Refresh interval* | | 0 | rf\_rate | 0 - No refresh; 10 - 10 seconds; 30 - 30 seconds; 60 - *(default)* 1 minute; 120 - 2 minutes; 600 - 10 minutes; 900 - 15 minutes. |
| *Host groups* | | 2 | groupids.0 | [Host group](../../hostgroup/get.md) ID.  Note: To configure multiple host groups, create a dashboard widget field object for each host group with an incremented number in the property name.  This parameter is not supported if configuring the widget on a [template dashboard](../../templatedashboard/object.md). |
|  | *Host groups (Widget)* | 1 | groupids.\_reference | Instead of [Host group](../../hostgroup/get.md) ID: `ABCDE._hostgroupids` - set a [compatible widget](../../../../web_interface/frontend_sections/dashboards/widgets.md#widget-compatibility) (with its *Reference* parameter set to "`ABCDE`") as the data source for host groups.  This parameter is not supported if configuring the widget on a [template dashboard](../../templatedashboard/object.md). |
| *Hosts* | | 3 | hostids.0 | [Host](../../host/get.md) ID.  Note: To configure multiple hosts, create a dashboard widget field object for each host with an incremented number in the property name. For multiple hosts, the parameter *Host groups* must either be not configured at all or configured with at least one host group that the configured hosts belong to.  This parameter is not supported if configuring the widget on a [template dashboard](../../templatedashboard/object.md). |
|  | *Hosts (Widget/Dashboard)* | 1 | hostids.\_reference | Instead of [Host](../../host/get.md) ID: `DASHBOARD.hostid` - set the dashboard [host selector](../../../../web_interface/time_period_selector.md#host-selector) as the data source for hosts; `ABCDE._hostid` - set a [compatible widget](../../../../web_interface/frontend_sections/dashboards/widgets.md#widget-compatibility) (with its *Reference* parameter set to "`ABCDE`") as the data source for hosts.  This parameter is not supported if configuring the widget on a [template dashboard](../../templatedashboard/object.md). |
| *Host tags* | | | | |
|  | *Evaluation type* | 0 | host\_tags\_evaltype | 0 - *(default)* And/Or; 2 - Or.  This parameter is not supported if configuring the widget on a [template dashboard](../../templatedashboard/object.md). |
| *Tag name* | 1 | host\_tags.0.tag | Any string value.  Note: The number in the property name references tag order in the tag evaluation list.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *required* if configuring *Host tags*  This parameter is not supported if configuring the widget on a [template dashboard](../../templatedashboard/object.md). |
| *Operator* | 0 | host\_tags.0.operator | 0 - Contains; 1 - Equals; 2 - Does not contain; 3 - Does not equal; 4 - Exists; 5 - Does not exist.  Note: The number in the property name references tag order in the tag evaluation list.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *required* if configuring *Host tags*  This parameter is not supported if configuring the widget on a [template dashboard](../../templatedashboard/object.md). |
| *Tag value* | 1 | host\_tags.0.value | Any string value.  Note: The number in the property name references tag order in the tag evaluation list.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *required* if configuring *Host tags*  This parameter is not supported if configuring the widget on a [template dashboard](../../templatedashboard/object.md). |
| *Item patterns* | | 1 | items.0 | [Item](../../item/get.md) name or pattern.  Note: To configure multiple item patterns, create a dashboard widget field object for each item pattern with an incremented number in the property name. |
| *Item tags* | | | | |
|  | *Evaluation type* | 0 | item\_tags\_evaltype | 0 - *(default)* And/Or; 2 - Or. |
| *Tag name* | 1 | item\_tags.0.tag | Any string value.  Note: The number in the property name references tag order in the tag evaluation list.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *required* if configuring *Item tags* |
| *Operator* | 0 | item\_tags.0.operator | 0 - Contains; 1 - Equals; 2 - Does not contain; 3 - Does not equal; 4 - Exists; 5 - Does not exist.  Note: The number in the property name references tag order in the tag evaluation list.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *required* if configuring *Item tags* |
| *Tag value* | 1 | item\_tags.0.value | Any string value.  Note: The number in the property name references tag order in the tag evaluation list.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *required* if configuring *Item tags* |
| *State* | | 0 | state | -1 - *(default)* All; 0 - Normal; 1 - Not supported. |
| *Show problems* | | 0 | show\_problems | 0 - All; 1 - *(default)* Unsuppressed; 2 - None. |
| *Group by* | | | | |
|  | *Attribute* | 0 | group\_by.0.attribute | 0 - Host group; 1 - Host name; 2 - Host tag value; 3 - Item tag value.  Note: The number in the property name references attribute order in the grouping attribute list.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *required* if configuring *Group by* |
| *Value* | 1 | group\_by.0.tag\_name | Any string value.  Note: The number in the property name references the grouping attribute set in the *Attribute* parameter.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *required* if configuring *Group by* and *Attribute* is set to "Host tag value" or "Item tag value" |
| *Item limit* | | 0 | show\_lines | Possible values range from 1 to 9999.  Default: 100. |
| *Reference* | | 1 | reference | Any string value consisting of 5 characters (e.g., `ABCDE` or `JBPNL`). This value must be unique within the dashboard to which the widget belongs.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *required* |

### Examples

The following examples aim to only describe the configuration of the dashboard widget field objects for the *Item navigator* widget.
For more information on configuring a dashboard, see [`dashboard.create`](../create.md).

#### Configuring an *Item navigator* widget

Configure an *Item navigator* widget that displays up to 1000 items grouped by their host and, then, by the "component" item tag value.

[Request](../../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "dashboard.create",
    "params": {
        "name": "My dashboard",
        "display_period": "30",
        "auto_start": "1",
        "pages": [
            {
                "widgets": [
                    {
                        "type": "itemnavigator",
                        "name": "Item navigator",
                        "x": "0",
                        "y": "0",
                        "width": "12",
                        "height": "5",
                        "view_mode": "0",
                        "fields": [
                            {
                                "type": 0,
                                "name": "group_by.0.attribute",
                                "value": 0
                            },
                            {
                                "type": 0,
                                "name": "group_by.1.attribute",
                                "value": 3
                            },
                            {
                                "type": 1,
                                "name": "group_by.1.tag_name",
                                "value": "component"
                            },
                            {
                                "type": 0,
                                "name": "show_lines",
                                "value": 1000
                            },
                            {
                                "type": 1,
                                "name": "reference",
                                "value": "DFNLK"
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
