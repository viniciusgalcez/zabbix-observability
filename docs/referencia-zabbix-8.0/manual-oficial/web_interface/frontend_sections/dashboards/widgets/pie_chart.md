<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/dashboards/widgets/pie_chart | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/dashboards/widgets/pie_chart> · Zabbix 8.0 · capturado em 2026-12-18

# Pie chart

#### Overview

The *Pie chart* widget displays numeric item data as a vector-based pie or doughnut chart.
This widget can help you visualize how items or hosts contribute to the overall dataset.

|  |  |
| --- | --- |
|  |  |

On mouseover, the hovered sector expands and shows its legend; clicking the sector keeps it expanded and its legend visible until closed.

The information displayed in the *Pie chart* widget can be downloaded as a PNG image by selecting the *Download image* option in the widget *Actions* menu ![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/button_widget_menu.png) that appears when you hover over the widget.
Depending on your browser settings, the image is either automatically saved to the `Downloads` folder, or a *Save* dialog opens, allowing you to choose the location.

#### Configuration

To configure, select *Pie chart* as type:

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/pie_dataset.png)

#### Data set

The **Data set** tab allows selecting data for the pie chart by adding data sets.
Two types of data sets can be added:

- *Item patterns* - data from matching items is displayed.
  You can pick a single base color or select a palette row to assign distinct colors to each matched item.
- *Item list* - data from selected items is displayed.
  You can choose each item's color individually from the picker.

By default, an *Item patterns* data set is added.

|  |  |  |
| --- | --- | --- |
| *Data set* | | For **Item patterns** data set: Select or enter host and item patterns; data of items that match the entered patterns will be displayed on the pie chart; up to 50 items may be displayed. Wildcard patterns may be used for selection (for example, `*` will return results that match zero or more characters). To specify a wildcard pattern, enter the string manually and press *Enter*. The wildcard symbol is always interpreted, so it is not possible to add, for example, an item named *item\** individually if there are other matching items (for example, *item2*, *item3*). Specifying host and item patterns is mandatory for "Item patterns" data sets. See also: [Data set configuration details](#data-set-configuration-details).  For **Item list** data set: Select items for the pie chart by clicking the *Add item* button. The *Type* dropdown after the item name allows you to select the display type for each item: **Normal** - item value is represented proportionally on the pie chart (default); **Total** - item value takes up the whole pie chart. Note that only one "Total" item can exist per pie chart, and it will be placed first on the pie chart legend. If an item is set to "Total", the *Data set aggregation* parameter (see below) will be disabled and set to "not used". You may also select compatible widgets as the [data source](../widgets.md#dynamic-parameters) for items by clicking the *Add widget* button. The same options apply to widgets as to individual items. Specifying items or widgets is mandatory for "Item list" data sets. See also: [Data set configuration details](#data-set-configuration-details).  Note that only numeric item types are allowed.  When configuring the widget on a [template dashboard](../../../../config/templates/template.md#adding-dashboards), the parameter for specifying host patterns is not available, and the parameter for specifying an item list allows you to select only the [items configured on the template](../../../../config/templates/template.md#adding-items-triggers-graphs). |
|  | *Aggregation function* | Specify which aggregation function to use for each item in the data set within the selected [*Time period*](#time-period): **min** - display the smallest value; **max** - display the largest value; **avg** - display the average value; **sum** - display the sum of values; **count** - display the count of values; **first** - display the first value; **last** - display the last value (default).  Aggregation allows an aggregated value to be displayed for the specified interval (5 minutes, an hour, a day). Only numeric data can be displayed for *min*, *max*, *avg* and *sum*. For *count*, non-numeric data will be changed to numeric. |
| *Data set aggregation* | Specify which aggregation function to use for the whole data set: **not used** - no aggregation, items are displayed separately (default); **min** - display the smallest value; **max** - display the largest value; **avg** - display the average value; **sum** - display the sum of values; **count** - display the count of values.  Aggregation allows an aggregated value to be displayed for the specified interval (5 minutes, an hour, a day) selected in the *Time period* tab or used for the whole dashboard. |
| *Data set label* | Specify a custom label for the data set. The label is displayed in the data set configuration and the pie chart legend (for aggregated data sets). All data sets are numbered including those with a specified *Data set label*. If no label is specified, the data set will be labeled automatically according to its number (e.g., "Data set #2", "Data set #3", etc.). Data set numbering is recalculated after reordering/dragging data sets. Data set labels that are too long will be shortened to fit where displayed (e.g., "Number of proc..."). |
| *Item tags* | Specify tags to filter the items displayed in the widget. It is possible to include as well as exclude specific tags and tag values. Several conditions can be set. Tag name matching is always case-sensitive.  There are several operators available for each condition: **Exists** - include the specified tag names; **Equals** - include the specified tag names and values (case-sensitive); **Contains** - include the specified tag names where the tag values contain the entered string (substring match, case-insensitive); **Does not exist** - exclude the specified tag names; **Does not equal** - exclude the specified tag names and values (case-sensitive); **Does not contain** - exclude the specified tag names where the tag values contain the entered string (substring match, case-insensitive).  There are two calculation types for conditions: **And/Or** - all conditions must be met, conditions having the same tag name will be grouped by the Or condition; **Or** - enough if one condition is met. |

##### Data set configuration details

Existing data sets are displayed in a list.
You can rearrange, expand/collapse, change colors, and clone these data sets.

For more information, see data set configuration details in the [*Graph*](graph.md#data-set-configuration-details) widget.
These details also apply to the *Pie chart* widget.

#### Displaying options

The **Displaying options** tab allows you to define history data selection and visualization options for the pie chart:

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/pie_displaying_options.png)

|  |  |  |  |
| --- | --- | --- | --- |
| *History data selection* | | | Select the data source: **Auto** - data is sourced according to the classic [algorithm](../../../../config/visualization/graphs/simple.md#generating-from-historytrends) (default); **History** - data from history; **Trends** - data from trends. |
| *Draw* | | | Select the visualization style of the pie chart: **Pie** - a full pie (sectors take up 100% of the radius); **Doughnut** - a pie with empty circle in the middle (sectors use up to 50% of radius). |
| *Space between sectors* | | | Select the space size (in units of 0-10) between sectors (default is "1"). |
| *Merge sectors smaller than N%* | | | Mark the checkbox to merge sectors smaller than the N%. If enabled, select the color for the merged sectors and the percentage threshold (N) for merging small sectors. |
| *Draw style: **Doughnut*** | | | |
|  | *Width* | | Select the doughnut width: 20, 30, 40 or 50% (default) of the radius. |
| *Stroke width* | | Select the width of the doughnut sector border (0-10). |
| *Show total value* | | Mark the checkbox to show the total value in the middle of the doughnut chart. |
|  | *Size* | Select the size option for the total value: **Auto** - the text is sized automatically to fit the doughnut middle readably; **Custom** - specify the text size as height percentage from the total widget height. |
| *Decimal places* | Specify the number of decimal places for the total value (0-6). |
| *Units* | Specify the units for the total value. |
| *Bold* | Mark the checkbox to display the total value in bold. |
| *Color* | Select the color for the total value. |

#### Time period

The **Time period** tab allows you to set a custom time period for the aggregation settings of the pie chart:

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/pie_time_period.png)

|  |  |
| --- | --- |
| *Time period* | Select the [data source](../widgets.md#dynamic-parameters) for the time period: **Dashboard** - use the dashboard [time period selector](../../../time_period_selector.md); **Widget** - use a compatible widget (set in the *Widget* parameter); **Custom** - use a custom time period specified in the *From* and *To* parameters; if set, a clock icon will be displayed in the upper-right corner of the widget, indicating the set time on mouseover. Note that regardless of the widget's *Time period* configuration, compatible widgets can still use it as a data source for the time period. |
| *Widget* | Enter or select a compatible widget (*Graph*, *Graph (classic)*, *Graph prototype*) as the data source for the time period. This parameter is available if *Time period* is set to "Widget". |
| *From* | Enter or select the start of the time period. [Relative time syntax](../../../time_period_selector.md) (`now`, `now/d`, `now/w-1w`, etc.) is supported. This parameter is available if *Time period* is set to "Custom". |
| *To* | Enter or select the end of the time period. [Relative time syntax](../../../time_period_selector.md) (`now`, `now/d`, `now/w-1w`, etc.) is supported. This parameter is available if *Time period* is set to "Custom". |

#### Legend

The **Legend** tab allows you to customize the pie chart legend:

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/pie_legend.png)

|  |  |
| --- | --- |
| *Show legend* | Unmark this checkbox to hide the legend on the pie chart (marked by default). |
| *Show value* | Mark this checkbox to show the value of the item in the legend. |
| *Show aggregation function* | Mark this checkbox to show the aggregation function in the legend. |
| *Rows* | Select the display mode for legend rows: **Fixed** - the number of rows displayed is determined by the *Number of rows* parameter value; **Variable** - the number of rows displayed is determined by the amount of configured items while not exceeding the *Maximum number of rows* parameter value. |
| *Number of rows/* *Maximum number of rows* | If *Rows* is set to "Fixed", set the number of legend rows to be displayed (1-10). If *Rows* is set to "Variable", set the maximum number of legend rows to be displayed (1-10). |
| *Number of columns* | Set the number of legend columns to be displayed (1-4). This parameter is available if *Show value* is unmarked. |
