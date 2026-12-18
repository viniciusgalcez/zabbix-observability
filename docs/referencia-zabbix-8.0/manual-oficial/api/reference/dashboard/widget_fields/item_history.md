<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/dashboard/widget_fields/item_history | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/dashboard/widget_fields/item_history> · Zabbix 8.0 · capturado em 2026-12-18

# 16 Item history

### Description

These parameters and the possible property values for the respective dashboard widget field objects allow you to configure the [*Item history*](../../../../web_interface/frontend_sections/dashboards/widgets/item_history.md) widget in `dashboard.create` and `dashboard.update` methods.

Widget `fields` properties are not validated during the creation or update of a dashboard.
This allows users to modify [built-in widgets](../../../../web_interface/frontend_sections/dashboards/widgets.md) and create [custom widgets](https://www.zabbix.com/documentation/current/en/devel/modules/tutorials/widget), but also introduces the risk of creating or updating widgets incorrectly.
To ensure the successful creation or update of the *Item history* widget, please refer to the parameter behavior outlined in the tables below.

### Parameters

The following parameters are supported for the *Item history* widget.

| Parameter | [type](../object.md#dashboard-widget-field) | name | value |
| --- | --- | --- | --- |
| *Refresh interval* | 0 | rf\_rate | 0 - No refresh; 10 - 10 seconds; 30 - 30 seconds; 60 - *(default)* 1 minute; 120 - 2 minutes; 600 - 10 minutes; 900 - 15 minutes. |
| *Layout* | 0 | layout | 0 - *(default)* Horizontal; 1 - Vertical. |
| *Columns* (see [below](#columns)) | | | |
| *Show lines* | 0 | show\_lines | Possible values range from 1 to 100.  Default: 25. |
| *Override host* | 1 | override\_hostid.\_reference | `ABCDE._hostid` - set a [compatible widget](../../../../web_interface/frontend_sections/dashboards/widgets.md#widget-compatibility) (with its *Reference* parameter set to "`ABCDE`") as the data source for hosts; `DASHBOARD._hostid` - set the dashboard [host selector](../../../../web_interface/time_period_selector.md#host-selector) as the data source for hosts.  This parameter is not supported if configuring the widget on a [template dashboard](../../templatedashboard/object.md). |
| *Advanced configuration* (see [below](#advanced-configuration)) | | | |
| *Reference* | 1 | reference | Any string value consisting of 5 characters (e.g., `ABCDE` or `JBPNL`). This value must be unique within the dashboard to which the widget belongs.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *required* |

#### Columns

Columns have common parameters and additional parameters depending on the configuration of the *Item* parameter.

For all parameters related to columns, the number in the property name (e.g., columns.0.name) references a column for which the parameter is configured.

The following parameters are supported for all columns.

| Parameter | [type](../object.md#dashboard-widget-field) | name | value |
| --- | --- | --- | --- |
| *Name* | 1 | columns.0.name | Any string value.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *required* |
| *Item* | 4 | columns.0.itemid | [Item](../../item/get.md) ID.  When configuring the widget on a [template dashboard](../../templatedashboard/object.md), only items configured on the template should be set.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *required* |
| *Base color* | 1 | columns.0.base\_color | Hexadecimal color code (e.g., `FF0000`).  Default: `""` (empty). |

The following column parameters are supported if the configured *Item* is a numeric type item.

| Parameter | | [type](../object.md#dashboard-widget-field) | name | value |
| --- | --- | --- | --- | --- |
| *Display* | | 0 | columns.0.display | 1 - *(default)* As is; 2 - Bar; 3 - Indicators. |
| *Min* | | 1 | columns.0.min | Any numeric value.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *supported* if *Display* is set to "Bar" or "Indicators" |
| *Max* | | 1 | columns.0.max | Any numeric value.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *supported* if *Display* is set to "Bar" or "Indicators" |
| *Thresholds* | | | | |
|  | *Color* | 1 | columns.0.thresholds.0.color | Hexadecimal color code (e.g., `FF0000`). |
| *Threshold* | 1 | columns.0.thresholds.0.threshold | Any numeric value. [Suffixes](../../../../appendix/suffixes.md) (e.g., "1d", "2w", "4K", "8G") are supported. |
| *History data* | | 0 | columns.0.history | 0 - *(default)* Auto; 1 - History; 2 - Trends. |

The following column parameters are supported if the configured *Item* is a character, text, or log type item.

| Parameter | | [type](../object.md#dashboard-widget-field) | name | value |
| --- | --- | --- | --- | --- |
| *Highlights* | | | | |
|  | *Highlight* | 1 | columns.0.highlights.0.color | Hexadecimal color code (e.g., `FF0000`). |
| *Threshold* | 1 | columns.0.highlights.0.pattern | Any regular expression. |
| *Display* | | 0 | columns.0.display | 1 - *(default)* As is; 4 - HTML; 5 - Single line. |
|  | *Single line* | 0 | columns.0.max\_length | Possible values range from 1 to 500.  Default: 100.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *supported* if *Display* is set to "Single line" |
| *Use monospace font* | | 0 | columns.0.monospace\_font | 0 - *(default)* Use default font; 1 - Use monospace font. |
| *Display local time* | | 0 | columns.0.local\_time | 0 - *(default)* Display timestamp; 1 - Display local time.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *supported* if *Item* is set to log type item, and *Show timestamp* is set to "Enabled" |

The following column parameters are supported if the configured *Item* is a binary type item.

| Parameter | [type](../object.md#dashboard-widget-field) | name | value |
| --- | --- | --- | --- |
| *Show thumbnail* | 1 | columns.0.show\_thumbnail | 0 - *(default)* Disabled; 1 - Enabled. |

#### Advanced configuration

The following advanced configuration parameters are supported for the *Item history* widget.

| Parameter | | [type](../object.md#dashboard-widget-field) | name | value |
| --- | --- | --- | --- | --- |
| *New values* | | 0 | sortorder | 0 - *(default)* Top; 1 - Bottom. |
| *Show timestamp* | | 0 | show\_timestamp | 0 - *(default)* Disabled; 1 - Enabled. |
| *Show column header* | | 0 | show\_column\_header | 0 - Off; 1 - Horizontal; 2 - *(default)* Vertical. |
| *Time period* | | 1 | time\_period.\_reference | `DASHBOARD._timeperiod` - set the dashboard [time period selector](../../../../web_interface/time_period_selector.md) as the data source; `ABCDE._timeperiod` - set a [compatible widget](../../../../web_interface/frontend_sections/dashboards/widgets.md#widget-compatibility) (with its *Reference* parameter set to "`ABCDE`") as the data source.  Default: `DASHBOARD._timeperiod`  Alternatively, you can set the time period only in the *From* and *To* parameters. |
|  | *From* | 1 | time\_period.from | Valid time string in absolute (`YYYY-MM-DD hh:mm:ss`) or [relative](../../../../web_interface/time_period_selector.md) time syntax (`now`, `now/d`, `now/w-1w`, etc.).  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *supported* if *Time period* is not set - *required* if `time_period.to` is set |
| *To* | 1 | time\_period.to | Valid time string in absolute (`YYYY-MM-DD hh:mm:ss`) or [relative](../../../../web_interface/time_period_selector.md) time syntax (`now`, `now/d`, `now/w-1w`, etc.).  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *supported* if *Time period* is not set - *required* if `time_period.from` is set |

### Examples

The following examples aim to only describe the configuration of the dashboard widget field objects for the *Item history* widget.
For more information on configuring a dashboard, see [`dashboard.create`](../create.md).

#### Configuring an *Item history* widget

Configure an *Item history* widget that displays latest data for two numeric items "42269" and "42270".
In addition, configure the item columns to be displayed vertically, with column names displayed horizontally; limit the display to 15 lines of data and include a separate timestamp column.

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
                        "type": "itemhistory",
                        "name": "Item history",
                        "x": "0",
                        "y": "0",
                        "width": "18",
                        "height": "6",
                        "view_mode": "0",
                        "fields": [
                            {
                                "type": "0",
                                "name": "layout",
                                "value": "1"
                            },
                            {
                                "type": "1",
                                "name": "columns.0.name",
                                "value": "CPU utilization"
                            },
                            {
                                "type": "4",
                                "name": "columns.0.itemid",
                                "value": "42269"
                            },
                            {
                                "type": "1",
                                "name": "columns.1.name",
                                "value": "Memory utilization"
                            },
                            {
                                "type": "4",
                                "name": "columns.1.itemid",
                                "value": "42270"
                            },
                            {
                                "type": "0",
                                "name": "show_lines",
                                "value": "15"
                            },
                            {
                                "type": "0",
                                "name": "show_timestamp",
                                "value": "1"
                            },
                            {
                                "type": "0",
                                "name": "show_column_header",
                                "value": "1"
                            },
                            {
                                "type": "1",
                                "name": "reference",
                                "value": "KIVKD"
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
