<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/dashboard/widget_fields/item_value | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/dashboard/widget_fields/item_value> · Zabbix 8.0 · capturado em 2026-12-18

# 18 Item value

### Description

These parameters and the possible property values for the respective dashboard widget field objects allow you to configure the [*Item value*](../../../../web_interface/frontend_sections/dashboards/widgets/item_value.md) widget in `dashboard.create` and `dashboard.update` methods.

Widget `fields` properties are not validated during the creation or update of a dashboard.
This allows users to modify [built-in widgets](../../../../web_interface/frontend_sections/dashboards/widgets.md) and create [custom widgets](https://www.zabbix.com/documentation/current/en/devel/modules/tutorials/widget), but also introduces the risk of creating or updating widgets incorrectly.
To ensure the successful creation or update of the *Item value* widget, please refer to the parameter behavior outlined in the tables below.

### Parameters

The following parameters are supported for the *Item value* widget.

| Parameter | | [type](../object.md#dashboard-widget-field) | name | value |
| --- | --- | --- | --- | --- |
| *Refresh interval* | | 0 | rf\_rate | 0 - No refresh; 10 - 10 seconds; 30 - 30 seconds; 60 - *(default)* 1 minute; 120 - 2 minutes; 600 - 10 minutes; 900 - 15 minutes. |
| *Item* | | 4 | itemid.0 | [Item](../../item/get.md) ID.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *required* if *Item (Widget)* is not set |
|  | *Item (Widget)* | 1 | itemid.\_reference | Instead of [Item](../../item/get.md) ID: `ABCDE._itemid` - set a [compatible widget](../../../../web_interface/frontend_sections/dashboards/widgets.md#widget-compatibility) (with its *Reference* parameter set to "`ABCDE`") as the data source for items.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *required* if *Item* is not set |
| *Show* | | 0 | show.0 | 1 - Description; 2 - Value; 3 - Time; 4 - Change indicator; 5 - Sparkline.  Default: 1, 2, 3, 4.  Note: To configure multiple values, create a dashboard widget field object for each value with an incremented number in the property name. |
| *Override host* | | 1 | override\_hostid.\_reference | `ABCDE._hostid` - set a [compatible widget](../../../../web_interface/frontend_sections/dashboards/widgets.md#widget-compatibility) (with its *Reference* parameter set to "`ABCDE`") as the data source for hosts; `DASHBOARD._hostid` - set the dashboard [host selector](../../../../web_interface/time_period_selector.md#host-selector) as the data source for hosts.  This parameter is not supported if configuring the widget on a [template dashboard](../../templatedashboard/object.md). |

#### Advanced configuration

The following advanced configuration parameters are supported for the *Item value* widget.

The number in the *Thresholds* property name (e.g., thresholds.0.color) references the threshold place in a list, sorted in ascending order.
However, if thresholds are configured in a different order, the values will be sorted in ascending order after updating widget configuration in Zabbix frontend (e.g., `"thresholds.0.threshold":"5"` â `"thresholds.0.threshold":"1"`; `"thresholds.1.threshold":"1"` â `"thresholds.1.threshold": "5"`).

| Parameter | | [type](../object.md#dashboard-widget-field) | name | value |
| --- | --- | --- | --- | --- |
| *Background color* | | 1 | bg\_color | Hexadecimal color code (e.g., `FF0000`).  Default: `""` (empty). |
| *Thresholds* | | | | |
|  | *Color* | 1 | thresholds.0.color | Hexadecimal color code (e.g., `FF0000`). |
| *Threshold* | 1 | thresholds.0.threshold | Any string value. |
| *Aggregation function* | | 0 | aggregate\_function | 0 - *(default)* not used; 1 - min; 2 - max; 3 - avg; 4 - count; 5 - sum; 6 - first; 7 - last. |
| *Time period* | | 1 | time\_period.\_reference | `DASHBOARD._timeperiod` - set the dashboard [time period selector](../../../../web_interface/time_period_selector.md) as the data source; `ABCDE._timeperiod` - set a [compatible widget](../../../../web_interface/frontend_sections/dashboards/widgets.md#widget-compatibility) (with its `reference` parameter equal to `ABCDE`) as the data source.  Default: `DASHBOARD._timeperiod`  Alternatively, you can set the time period only in the *From* and *To* parameters.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *supported* if *Aggregation function* is set to "min", "max", "avg", "count", "sum", "first", "last" |
|  | *From* | 1 | time\_period.from | Valid time string in absolute (`YYYY-MM-DD hh:mm:ss`) or [relative](../../../../web_interface/time_period_selector.md) time syntax (`now`, `now/d`, `now/w-1w`, etc.).  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *supported* if *Time period* is not set and *Aggregation function* is set to "min", "max", "avg", "count", "sum", "first", "last" - *required* if `time_period.to` is set |
| *To* | 1 | time\_period.to | Valid time string in absolute (`YYYY-MM-DD hh:mm:ss`) or [relative](../../../../web_interface/time_period_selector.md) time syntax (`now`, `now/d`, `now/w-1w`, etc.).  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *supported* if *Time period* is not set and *Aggregation function* is set to "min", "max", "avg", "count", "sum", "first", "last" - *required* if `time_period.from` is set |
| *History data* | | 0 | history | 0 - *(default)* Auto; 1 - History; 2 - Trends. |

##### Description

The following advanced configuration parameters are supported if *Show* is set to "Description".

| Parameter | [type](../object.md#dashboard-widget-field) | name | value |
| --- | --- | --- | --- |
| *Description* | 1 | description | Any string value, including macros. Supported macros: `{HOST.*}`, `{ITEM.*}`, `{INVENTORY.*}`, User macros.  Default: `{ITEM.NAME}`. |
| *Horizontal position* | 0 | desc\_h\_pos | 0 - Left; 1 - *(default)* Center; 2 - Right.  Two or more elements (Description, Value, Time) cannot share the same *Horizontal position* and *Vertical position*. |
| *Vertical position* | 0 | desc\_v\_pos | 0 - Top; 1 - Middle; 2 - *(default)* Bottom.  Two or more elements (Description, Value, Time) cannot share the same *Horizontal position* and *Vertical position*. |
| *Size* | 0 | desc\_size | Possible values range from 1 to 100.  Default: 15. |
| *Bold* | 0 | desc\_bold | 0 - *(default)* Disabled; 1 - Enabled. |
| *Color* | 1 | desc\_color | Hexadecimal color code (e.g., `FF0000`).  Default: `""` (empty). |

##### Value

The following advanced configuration parameters are supported if *Show* is set to "Value".

| Parameter | | [type](../object.md#dashboard-widget-field) | name | value |
| --- | --- | --- | --- | --- |
| *Decimal places* | | | | |
|  | *Decimal places* | 0 | decimal\_places | Possible values range from 1 to 10.  Default: 2. |
| *Size* | 0 | decimal\_size | Possible values range from 1 to 100.  Default: 35. |
| *Position* | | | | |
|  | *Horizontal position* | 0 | value\_h\_pos | 0 - Left; 1 - *(default)* Center; 2 - Right.  Two or more elements (Description, Value, Time) cannot share the same *Horizontal position* and *Vertical position*. |
| *Vertical position* | 0 | value\_v\_pos | 0 - Top; 1 - *(default)* Middle; 2 - Bottom.  Two or more elements (Description, Value, Time) cannot share the same *Horizontal position* and *Vertical position*. |
| *Size* | 0 | value\_size | Possible values range from 1 to 100.  Default: 45. |
| *Bold* | 0 | value\_bold | 0 - Disabled; 1 - *(default)* Enabled. |
| *Color* | 1 | value\_color | Hexadecimal color code (e.g., `FF0000`).  Default: `""` (empty). |
| *Units* | | | | |
|  | *Units* (checkbox) | 0 | units\_show | 0 - Disabled; 1 - *(default)* Enabled. |
| *Units* (value) | 1 | units | Any string value. |
| *Position* | 0 | units\_pos | 0 - Before value; 1 - Above value; 2 - *(default)* After value; 3 - Below value. |
| *Size* | 0 | units\_size | Possible values range from 1 to 100.  Default: 35. |
| *Bold* | 0 | units\_bold | 0 - Disabled; 1 - *(default)* Enabled. |
| *Color* | 1 | units\_color | Hexadecimal color code (e.g., `FF0000`).  Default: `""` (empty). |

##### Time

The following advanced configuration parameters are supported if *Show* is set to "Time".

| Parameter | [type](../object.md#dashboard-widget-field) | name | value |
| --- | --- | --- | --- |
| *Horizontal position* | 0 | time\_h\_pos | 0 - Left; 1 - *(default)* Center; 2 - Right.  Two or more elements (Description, Value, Time) cannot share the same *Horizontal position* and *Vertical position*. |
| *Vertical position* | 0 | time\_v\_pos | 0 - *(default)* Top; 1 - Middle; 2 - Bottom.  Two or more elements (Description, Value, Time) cannot share the same *Horizontal position* and *Vertical position*. |
| *Size* | 0 | time\_size | Possible values range from 1 to 100.  Default: 15. |
| *Bold* | 0 | time\_bold | 0 - *(default)* Disabled; 1 - Enabled. |
| *Color* | 1 | time\_color | Hexadecimal color code (e.g., `FF0000`).  Default: `""` (empty). |

##### Change indicator

The following advanced configuration parameters are supported if *Show* is set to "Change indicator".

| Parameter | [type](../object.md#dashboard-widget-field) | name | value |
| --- | --- | --- | --- |
| *Change indicator â color* | 1 | up\_color | Hexadecimal color code (e.g., `FF0000`).  Default: `""` (empty). |
| *Change indicator â color* | 1 | down\_color | Hexadecimal color code (e.g., `FF0000`).  Default: `""` (empty). |
| *Change indicator â color* | 1 | updown\_color | Hexadecimal color code (e.g., `FF0000`).  Default: `""` (empty). |

##### Sparkline

The following advanced configuration parameters are supported if *Show* is set to "Sparkline".

| Parameter | | [type](../object.md#dashboard-widget-field) | name | value |
| --- | --- | --- | --- | --- |
| *Width* | | 0 | sparkline.width | Possible values range from 0 to 10.  Default: 1. |
| *Fill* | | 0 | sparkline.fill | Possible values range from 0 to 10.  Default: 3. |
| *Color* | | 1 | sparkline.color | Hexadecimal color code (e.g., `FF0000`).  Default: `42A5F5`. |
| *Time period* | | 1 | sparkline.time\_period.\_reference | `DASHBOARD._timeperiod` - set the dashboard [time period selector](../../../../web_interface/time_period_selector.md) as the data source; `ABCDE._timeperiod` - set a [compatible widget](../../../../web_interface/frontend_sections/dashboards/widgets.md#widget-compatibility) (with its `reference` parameter equal to `ABCDE`) as the data source.  Default: `DASHBOARD._timeperiod`  Alternatively, you can set the time period only in the *From* and *To* parameters. |
|  | *From* | 1 | sparkline.time\_period.from | Valid time string in absolute (`YYYY-MM-DD hh:mm:ss`) or [relative](../../../../web_interface/time_period_selector.md) time syntax (`now`, `now/d`, `now/w-1w`, etc.).  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *required* if `sparkline.time_period.to` is set |
| *To* | 1 | sparkline.time\_period.to | Valid time string in absolute (`YYYY-MM-DD hh:mm:ss`) or [relative](../../../../web_interface/time_period_selector.md) time syntax (`now`, `now/d`, `now/w-1w`, etc.).  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *required* if `sparkline.time_period.from` is set |
| *History data* | | 0 | sparkline.history | 0 - *(default)* Auto; 1 - History; 2 - Trends. |

### Examples

The following examples aim to only describe the configuration of the dashboard widget field objects for the *Item value* widget.
For more information on configuring a dashboard, see [`dashboard.create`](../create.md).

#### Configuring an *Item value* widget

Configure an *Item value* widget that displays the item value for the item "42266" (Zabbix agent availability).
In addition, visually fine-tune the widget with multiple advanced options, including a dynamic background color
that changes based on the availability status of Zabbix agent.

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
                        "type": "item",
                        "name": "Item value",
                        "x": 0,
                        "y": 0,
                        "width": 12,
                        "height": 3,
                        "view_mode": 0,
                        "fields": [
                            {
                                "type": 4,
                                "name": "itemid.0",
                                "value": 42266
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
                                "name": "description",
                                "value": "Agent status"
                            },
                            {
                                "type": 0,
                                "name": "desc_h_pos",
                                "value": 0
                            },
                            {
                                "type": 0,
                                "name": "desc_v_pos",
                                "value": 0
                            },
                            {
                                "type": 0,
                                "name": "desc_bold",
                                "value": 1
                            },
                            {
                                "type": 1,
                                "name": "desc_color",
                                "value": "F06291"
                            },
                            {
                                "type": 0,
                                "name": "value_h_pos",
                                "value": 0
                            },
                            {
                                "type": 0,
                                "name": "value_size",
                                "value": 25
                            },
                            {
                                "type": 1,
                                "name": "value_color",
                                "value": "FFFF00"
                            },
                            {
                                "type": 0,
                                "name": "units_show",
                                "value": 0
                            },
                            {
                                "type": 0,
                                "name": "time_h_pos",
                                "value": 2
                            },
                            {
                                "type": 0,
                                "name": "time_v_pos",
                                "value": 2
                            },
                            {
                                "type": 0,
                                "name": "time_size",
                                "value": 10
                            },
                            {
                                "type": 0,
                                "name": "time_bold",
                                "value": 1
                            },
                            {
                                "type": 1,
                                "name": "time_color",
                                "value": "9FA8DA"
                            },
                            {
                                "type": 1,
                                "name": "thresholds.0.color",
                                "value": "E1E1E1"
                            },
                            {
                                "type": 1,
                                "name": "thresholds.0.threshold",
                                "value": "0"
                            },
                            {
                                "type": 1,
                                "name": "thresholds.1.color",
                                "value": "D1C4E9"
                            },
                            {
                                "type": 1,
                                "name": "thresholds.1.threshold",
                                "value": "1"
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
