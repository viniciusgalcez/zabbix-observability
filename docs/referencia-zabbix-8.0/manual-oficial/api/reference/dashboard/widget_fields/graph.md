<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/dashboard/widget_fields/graph | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/dashboard/widget_fields/graph> · Zabbix 8.0 · capturado em 2026-12-18

# 8 Graph

### Description

These parameters and the possible property values for the respective dashboard widget field objects allow you to configure the [*Graph*](../../../../web_interface/frontend_sections/dashboards/widgets/graph.md) widget in `dashboard.create` and `dashboard.update` methods.

Widget `fields` properties are not validated during the creation or update of a dashboard.
This allows users to modify [built-in widgets](../../../../web_interface/frontend_sections/dashboards/widgets.md) and create [custom widgets](https://www.zabbix.com/documentation/current/en/devel/modules/tutorials/widget), but also introduces the risk of creating or updating widgets incorrectly.
To ensure the successful creation or update of the *Graph* widget, please refer to the parameter behavior outlined in the tables below.

### Parameters

The following parameters are supported for the *Graph* widget.

| Parameter | [type](../object.md#dashboard-widget-field) | name | value |
| --- | --- | --- | --- |
| *Refresh interval* | 0 | rf\_rate | 0 - No refresh; 10 - 10 seconds; 30 - 30 seconds; 60 - *(default)* 1 minute; 120 - 2 minutes; 600 - 10 minutes; 900 - 15 minutes. |
| *Reference* | 1 | reference | Any string value consisting of 5 characters (e.g., `ABCDE` or `JBPNL`). This value must be unique within the dashboard to which the widget belongs.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *required* |

#### Data set

The following parameters are supported for configuring a *Data set*.

The first number in the property name (e.g., ds.0.hosts.0, ds.0.items.0) represents the particular data set, while the second number, if present, represents the configured host or item.

| Parameter | | [type](../object.md#dashboard-widget-field) | name | value |
| --- | --- | --- | --- | --- |
| *Data set type* | | 0 | ds.0.dataset\_type | 0 - Item list; 1 - *(default)* Item patterns. |
|  | *Items* | 4 | ds.0.itemids.0 | [Item](../../item/get.md) ID.  When configuring the widget on a [template dashboard](../../templatedashboard/object.md), only items configured on the template should be set.  Note: To configure multiple items, create a dashboard widget field object for each item with an incremented number in the property name.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *required* if *Data set type* is set to "Item list" and *Items (Widget)* is not set |
| *Items (Widget)* | 1 | ds.0.itemids.0.\_reference | Instead of [Item](../../item/get.md) ID: `ABCDE._itemid` - set a [compatible widget](../../../../web_interface/frontend_sections/dashboards/widgets.md#widget-compatibility) (with its *Reference* parameter set to "`ABCDE`") as the data source for items.  Note: To configure multiple widgets, create a dashboard widget field object for each widget with an incremented number in the property name.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *required* if *Data set type* is set to "Item list" and *Items* is not set |
| *Color* | 1 | ds.0.color.0 | Hexadecimal color code (e.g., `FF0000`).  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *required* if *Data set type* is set to "Item list" |
| *Host patterns* | 1 | ds.0.hosts.0 | [Host](../../host/get.md) name or pattern (e.g., "Zabbix\*").  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *required* if *Data set type* is set to "Item patterns"  This parameter is not supported if configuring the widget on a [template dashboard](../../templatedashboard/object.md). |
| *Item patterns* | 1 | ds.0.items.0 | [Item](../../item/get.md) name or pattern (e.g., "\*: Number of processed \*values per second").  When configuring the widget on a [template dashboard](../../templatedashboard/object.md), only the patterns for items configured on the template should be set.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *required* if *Data set type* is set to "Item patterns" |
| *Color* | 1 | ds.0.color | Hexadecimal color code (e.g., `FF0000`).  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *supported* if *Data set type* is set to "Item patterns" and *Color palette* is not set |
| *Color palette* | 0 | ds.0.color\_palette | Color palette index.  Possible values range from 0 to 11.  Default: 0.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *supported* if *Data set type* is set to "Item patterns" and *Color* is not set |
| *Draw* | | 0 | ds.0.type | 0 - *(default)* Line; 1 - Points; 2 - Staircase; 3 - Bar. |
| *Stacked* | | 0 | ds.0.stacked | 0 - *(default)* Disabled; 1 - Enabled.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *supported* if *Draw* is set to "Line", "Staircase", or "Bar" |
| *Width* | | 0 | ds.0.width | Possible values range from 1 to 10.  Default: 1.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *supported* if *Draw* is set to "Line" or "Staircase" |
| *Point size* | | 0 | ds.0.pointsize | Possible values range from 1 to 10.  Default: 3.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *supported* if *Draw* is set to "Points" |
| *Transparency* | | 0 | ds.0.transparency | Possible values range from 1 to 10.  Default: 5. |
| *Fill* | | 0 | ds.0.fill | Possible values range from 1 to 10.  Default: 3.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *supported* if *Draw* is set to "Line" or "Staircase" |
| *Missing data* | | 0 | ds.0.missingdatafunc | 0 - *(default)* None; 1 - Connected; 2 - Treat as 0; 3 - Last known.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *supported* if *Draw* is set to "Line" or "Staircase" |
| *Override host* | | 1 | ds.0.override\_hostid.\_reference | `ABCDE._hostid`- set a compatible widget (with its "Reference" parameter set to "`ABCDE`") as the data source for hosts; `DASHBOARD._hostid` - set the dashboard [host selector](../../../../web_interface/time_period_selector.md#host-selector) as the data source for hosts.  This parameter is not supported if configuring the widget on a [template dashboard](../../templatedashboard/object.md). |
| *Y-axis* | | 0 | ds.0.axisy | 0 - *(default)* Left; 1 - Right. |
| *Invert values* | | 0 | ds.0.invert\_values | 0 - (default) Disabled; 1 - Enabled. |
| *Time shift* | | 1 | ds.0.timeshift | Valid time string (e.g., `3600`, `1h`, etc.). You may use [time suffixes](../../../../appendix/suffixes.md#time-suffixes). Negative values are also allowed.  Default: `""` (empty). |
| *Aggregation function* | | 0 | ds.0.aggregate\_function | 0 - *(default)* not used; 1 - min; 2 - max; 3 - avg; 4 - count; 5 - sum; 6 - first; 7 - last. |
| *Aggregation interval* | | 1 | ds.0.aggregate\_interval | Valid time string (e.g., `3600`, `1h`, etc.). You may use [time suffixes](../../../../appendix/suffixes.md#time-suffixes).  Default: `1h`. |
| *Aggregate* | | 0 | ds.0.aggregate\_grouping | 0 - *(default)* Each item; 1 - Data set.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *supported* if *Aggregation function* is set to "min", "max", "avg", "count", "sum", "first", or "last" |
| *Approximation* | | 0 | ds.0.approximation | 1 - min; 2 - *(default)* avg; 4 - max; 7 - all. |
| *Data set label* | | 1 | ds.0.data\_set\_label | Any string value.  Default: `""` (empty). |
| *Item tags* | | | | |
|  | *Evaluation type* | 0 | ds.0.item\_tags\_evaltype | 0 - *(default)* And/Or; 2 - Or. |
| *Tag name* | 1 | ds.0.item\_tags.0.tag | Any string value.  Note: The number in the property name references tag order in the tag evaluation list.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *required* if configuring *Item tags* |
| *Operator* | 0 | ds.0.item\_tags.0.operator | 0 - Contains; 1 - Equals; 2 - Does not contain; 3 - Does not equal; 4 - Exists; 5 - Does not exist.  Note: The number in the property name references tag order in the tag evaluation list.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *required* if configuring *Item tags* |
| *Tag value* | 1 | ds.0.item\_tags.0.value | Any string value.  Note: The number in the property name references tag order in the tag evaluation list.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *required* if configuring *Item tags* |

#### Display options

The following parameters are supported for configuring *Display options*.

| Parameter | | [type](../object.md#dashboard-widget-field) | name | value |
| --- | --- | --- | --- | --- |
| *History data selection* | | 0 | source | 0 - *(default)* Auto; 1 - History; 2 - Trends. |
| *Simple triggers* | | 0 | simple\_triggers | 0 - *(default)* Disabled; 1 - Enabled. |
| *Working time* | | 0 | working\_time | 0 - *(default)* Disabled; 1 - Enabled. |
| *Host names in labels* | | 0 | show\_hostnames | 0 - *(default)* Auto; 1 - Show; 2 - Hide.  This parameter is not supported if configuring the widget on a [template dashboard](../../templatedashboard/object.md). |
| *Percentile line (left)* | | | | |
|  | *Status* | 0 | percentile\_left | 0 - *(default)* Disabled; 1 - Enabled.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *supported* if *Y-axis* (in [*Data set*](#data-set) configuration) is set to "Left" |
| *Value* | 0 | percentile\_left\_value | Possible values range from 1 to 100.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *supported* if *Y-axis* (in [*Data set*](#data-set) configuration) is set to "Left" |
| *Percentile line (right)* | | | | |
|  | *Status* | 0 | percentile\_right | 0 - *(default)* Disabled; 1 - Enabled.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *supported* if *Y-axis* (in [*Data set*](#data-set) configuration) is set to "Right" |
| *Value* | 0 | percentile\_right\_value | Possible values range from 1 to 100.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *supported* if *Y-axis* (in [*Data set*](#data-set) configuration) is set to "Right" |

#### Time period

The following parameters are supported for configuring *Time period*.

| Parameter | | [type](../object.md#dashboard-widget-field) | name | value |
| --- | --- | --- | --- | --- |
| *Time period* | | 1 | time\_period.\_reference | `DASHBOARD._timeperiod` - set the dashboard [time period selector](../../../../web_interface/time_period_selector.md) as the data source; `ABCDE._timeperiod` - set a [compatible widget](../../../../web_interface/frontend_sections/dashboards/widgets.md#widget-compatibility) (with its *Reference* parameter set to "`ABCDE`") as the data source.  Default: `DASHBOARD._timeperiod`  Alternatively, you can set the time period only in the *From* and *To* parameters. |
|  | *From* | 1 | time\_period.from | Valid time string in absolute (`YYYY-MM-DD hh:mm:ss`) or [relative](../../../../web_interface/time_period_selector.md) time syntax (`now`, `now/d`, `now/w-1w`, etc.).  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *supported* if *Time period* is not set - *required* if `time_period.to` is set |
| *To* | 1 | time\_period.to | Valid time string in absolute (`YYYY-MM-DD hh:mm:ss`) or [relative](../../../../web_interface/time_period_selector.md) time syntax (`now`, `now/d`, `now/w-1w`, etc.).  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *supported* if *Time period* is not set - *required* if `time_period.from` is set |

#### Axes

The following parameters are supported for configuring *Axes*.

| Parameter | [type](../object.md#dashboard-widget-field) | name | value |
| --- | --- | --- | --- |
| *Left Y* | 0 | lefty | 0 - Disabled; 1 - *(default)* Enabled.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *supported* if *Y-axis* (in [*Data set*](#data-set) configuration) is set to "Left" |
| *Right Y* | 0 | righty | 0 - *(default)* Disabled; 1 - Enabled.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *supported* if *Y-axis* (in [*Data set*](#data-set) configuration) is set to "Right" |
| *Scale* | 0 | lefty\_scale | 0 - *(default)* Linear; 1 - Logarithmic. |
| righty\_scale |
| *Min* | 1 | lefty\_min | Any numeric value.  Default: `""` (empty). |
| righty\_min |
| *Max* | 1 | lefty\_max | Any numeric value.  Default: `""` (empty). |
| righty\_max |
| *Units* (type) | 0 | lefty\_units | 0 - *(default)* Auto; 1 - Static. |
| righty\_units |
| *Units* (value) | 1 | lefty\_static\_units | Any string value.  Default: `""` (empty). |
| righty\_static\_units |
| *X-Axis* | 0 | xaxis | 0 - Disabled; 1 - *(default)* Enabled. |
| *Unsigned* | 0 | lefty\_unsigned | 0 - *(default)* Disabled; 1 - Enabled.[Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *supported* if *Left Y* is set to "Enabled" |
| righty\_unsigned | 0 - *(default)* Disabled; 1 - Enabled.[Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *supported* if *Right Y* is set to "Enabled" |

#### Legend

The following parameters are supported for configuring *Legend*.

| Parameter | [type](../object.md#dashboard-widget-field) | name | value |
| --- | --- | --- | --- |
| *Show legend* | 0 | legend | 0 - Disabled; 1 - *(default)* Enabled. |
| *Display min/avg/max* | 0 | legend\_statistic | 0 - *(default)* Disabled; 1 - Enabled.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *supported* if *Show legend* is set to "Enabled" |
| *Show aggregation function* | 0 | legend\_aggregation | 0 - *(default)* Disabled; 1 - Enabled.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *supported* if *Show legend* is set to "Enabled" |
| *Rows* | 0 | legend\_lines\_mode | 0 - *(default)* Fixed; 1 - Variable.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *supported* if *Show legend* is set to "Enabled" |
| *Number of rows/* *Maximum number of rows* | 0 | legend\_lines | Possible values range from 1 to 10.  Default: 1.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *supported* if *Show legend* is set to "Enabled" |
| *Number of columns* | 0 | legend\_columns | Possible values range from 1 to 4.  Default: 4.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *supported* if *Show legend* is set to "Enabled", and *Display min/avg/max* is set to "Disabled" |

#### Problems

The following parameters are supported for configuring *Problems*.

| Parameter | | [type](../object.md#dashboard-widget-field) | name | value |
| --- | --- | --- | --- | --- |
| *Show problems* | | 0 | show\_problems | 0 - *(default)* Disabled; 1 - Enabled. |
| *Selected items only* | | 0 | graph\_item\_problems | 0 - Disabled; 1 - *(default)* Enabled. |
| *Problem hosts* | | 1 | problemhosts.0 | [Host](../../host/get.md) name.  Note: The number in the property name references the configured host. To configure multiple hosts, create a dashboard widget field object for each host with an incremented number in the property name.  This parameter is not supported if configuring the widget on a [template dashboard](../../templatedashboard/object.md). |
| *Severity* | | 0 | severities.0 | 0 - Not classified; 1 - Information; 2 - Warning; 3 - Average; 4 - High; 5 - Disaster.  Default: empty (all enabled).  Note: To configure multiple values, create a dashboard widget field object for each value with an incremented number in the property name. |
| *Problem* | | 1 | problem\_name | Problem [event name](../../../../config/triggers/trigger.md#configuration) (case insensitive, full name or part of it). |
| *Problem tags* | | | | |
|  | *Evaluation type* | 0 | evaltype | 0 - *(default)* And/Or; 2 - Or. |
| *Tag name* | 1 | tags.0.tag | Any string value.  Note: The number in the property name references tag order in the tag evaluation list.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *required* if configuring *Problem tags* |
| *Operator* | 0 | tags.0.operator | 0 - Contains; 1 - Equals; 2 - Does not contain; 3 - Does not equal; 4 - Exists; 5 - Does not exist.  Note: The number in the property name references tag order in the tag evaluation list.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *required* if configuring *Problem tags* |
| *Tag value* | 1 | tags.0.value | Any string value.  Note: The number in the property name references tag order in the tag evaluation list.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *required* if configuring *Problem tags* |

#### Overrides

The following parameters are supported for configuring *Overrides*.

The first number in the property name (e.g., or.0.hosts.0, or.0.items.0) represents the particular data set, while the second number, if present, represents the configured host or item.

| Parameter | [type](../object.md#dashboard-widget-field) | name | value |
| --- | --- | --- | --- |
| *Host patterns* | 1 | or.0.hosts.0 | [Host](../../host/get.md) name or pattern (e.g., `Zabbix*`).  This parameter is not supported if configuring the widget on a [template dashboard](../../templatedashboard/object.md).  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *required* if configuring *Overrides* |
| *Item patterns* | 1 | or.0.items.0 | [Item](../../item/get.md) name or pattern (e.g., `*: Number of processed *values per second`). When configuring the widget on a [template dashboard](../../templatedashboard/object.md), only the patterns for items configured on the template should be set.  [Parameter behavior](../../../reference_commentary.md#parameter-behavior): - *required* if configuring *Overrides* |
| *Base color* | 1 | or.0.color | Hexadecimal color code (e.g., `FF0000`). |
| *Width* | 0 | or.0.width | Possible values range from 1 to 10. |
| *Draw* | 0 | or.0.type | 0 - Line; 1 - Points; 2 - Staircase; 3 - Bar. |
| *Transparency* | 0 | or.0.transparency | Possible values range from 1 to 10. |
| *Fill* | 0 | or.0.fill | Possible values range from 1 to 10. |
| *Point size* | 0 | or.0.pointsize | Possible values range from 1 to 10. |
| *Missing data* | 0 | or.0.missingdatafunc | 0 - None; 1 - Connected; 2 - Treat as 0; 3 - Last known. |
| *Y-axis* | 0 | or.0.axisy | 0 - Left; 1 - Right. |
| *Invert values* | 0 | or.0.invert\_values | 0 - (default) Disabled; 1 - Enabled. |
| *Time shift* | 1 | or.0.timeshift | Valid time string (e.g., `3600`, `1h`, etc.). You may use [time suffixes](../../../../appendix/suffixes.md#time-suffixes). Negative values are allowed. |

### Examples

The following examples aim to only describe the configuration of the dashboard widget field objects for the *Graph* widget.
For more information on configuring a dashboard, see [`dashboard.create`](../create.md).

#### Configuring a *Graph* widget

Configure a *Graph* widget in the following way:

- 2 data sets for a total of 9 items on 1 host.
- The first data set is of type "Item list" and consists of 3 items that are represented by lines with a different color, but the same width, transparency, and fill.
- The second data set is of type "Item patterns", consists of 6 items, has a configured aggregation, and is represented by a line with a custom color, width, transparency, and fill.
- The second data set also has a custom data set label.
- Data in the graph are displayed for a time period of the last 3 hours.
- Problems in the graph are displayed only for the configured items.
- Graph has two Y axes of which the right Y axis displays values only for the second data set.
- Graph legend displays configured items in 4 rows, as well as minimum, maximum and average values of the data sets.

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
                        "type": "svggraph",
                        "name": "Graph",
                        "x": 0,
                        "y": 0,
                        "width": 36,
                        "height": 5,
                        "view_mode": 0,
                        "fields": [
                            {
                                "type": 0,
                                "name": "ds.0.dataset_type",
                                "value": 0
                            },
                            {
                                "type": 4,
                                "name": "ds.0.itemids.0",
                                "value": 23264
                            },
                            {
                                "type": 1,
                                "name": "ds.0.color.0",
                                "value": "FF0000"
                            },
                            {
                                "type": 4,
                                "name": "ds.0.itemids.1",
                                "value": 23269
                            },
                            {
                                "type": 1,
                                "name": "ds.0.color.1",
                                "value": "BF00FF"
                            },
                            {
                                "type": 4,
                                "name": "ds.0.itemids.2",
                                "value": 23257
                            },
                            {
                                "type": 1,
                                "name": "ds.0.color.2",
                                "value": "0040FF"
                            },
                            {
                                "type": 0,
                                "name": "ds.0.width",
                                "value": 3
                            },
                            {
                                "type": 0,
                                "name": "ds.0.transparency",
                                "value": 3
                            },
                            {
                                "type": 0,
                                "name": "ds.0.fill",
                                "value": 1
                            },
                            {
                                "type": 1,
                                "name": "ds.1.hosts.0",
                                "value": "Zabbix server"
                            },
                            {
                                "type": 1,
                                "name": "ds.1.items.0",
                                "value": "*: Number of processed *values per second"
                            },
                            {
                                "type": 1,
                                "name": "ds.1.color",
                                "value": "000000"
                            },
                            {
                                "type": 0,
                                "name": "ds.1.transparency",
                                "value": 0
                            },
                            {
                                "type": 0,
                                "name": "ds.1.fill",
                                "value": 0
                            },
                            {
                                "type": 0,
                                "name": "ds.1.axisy",
                                "value": 1
                            },
                            {
                                "type": 0,
                                "name": "ds.1.aggregate_function",
                                "value": 3
                            },
                            {
                                "type": 1,
                                "name": "ds.1.aggregate_interval",
                                "value": "1m"
                            },
                            {
                                "type": 0,
                                "name": "ds.1.aggregate_grouping",
                                "value": 1
                            },
                            {
                                "type": 1,
                                "name": "ds.1.data_set_label",
                                "value": "Number of processed values per second"
                            },
                            {
                                "type": 0,
                                "name": "graph_time",
                                "value": 1
                            },
                            {
                                "type": 1,
                                "name": "time_period.from",
                                "value": "now-3h"
                            },
                            {
                                "type": 1,
                                "name": "time_period.to",
                                "value": "now"
                            },
                            {
                                "type": 0,
                                "name": "legend_statistic",
                                "value": 1
                            },
                            {
                                "type": 0,
                                "name": "legend_lines",
                                "value": 4
                            },
                            {
                                "type": 0,
                                "name": "show_problems",
                                "value": 1
                            },
                            {
                                "type": 1,
                                "name": "reference",
                                "value": "YZABC"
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
