<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/dashboards/widgets/top_items | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/dashboards/widgets/top_items> · Zabbix 8.0 · capturado em 2026-12-18

# Top items

#### Overview

The *Top items* widget displays the top/bottom values for selected items, providing a quick overview of their performance.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/top_items.png)

By default, the widget displays values from the last 24 hours.
This period can be changed in *Administration > General > [GUI](../../administration/general.md#gui)* (*Max history display period*).

If a host is in maintenance, the maintenance icon is displayed next to the host name; hovering over the icon shows the maintenance name, type, and description.

Clicking the item value opens the [item menu](../../../menu/item_menu.md).

#### Configuration

To configure, select *Top items* as type:

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/top_items_conf.png)

In addition to the parameters that are [common](../widgets.md#common-parameters)
for all widgets, you may set the following specific options:

|  |  |  |
| --- | --- | --- |
| *Host groups* | | Select host groups. Alternatively, select a compatible widget as the [data source](../widgets.md#dynamic-parameters) for host groups. This field is auto-complete so starting to type the name of a group will offer a dropdown of matching groups. This parameter is not available when configuring the widget on a [template dashboard](../../../../config/templates/template.md#adding-dashboards). |
| *Hosts* | | Select hosts. Alternatively, select a compatible widget or the dashboard as the [data source](../widgets.md#dynamic-parameters) for hosts. This field is auto-complete so starting to type the name of a host will offer a dropdown of matching hosts. This parameter is not available when configuring the widget on a [template dashboard](../../../../config/templates/template.md#adding-dashboards). |
| *Host tags* | | Specify tags to limit the number of host data displayed in the widget. It is possible to include as well as exclude specific tags and tag values. Several conditions can be set. Tag name matching is always case-sensitive.  There are several operators available for each condition: **Exists** - include the specified tag names; **Equals** - include the specified tag names and values (case-sensitive); **Contains** - include the specified tag names where the tag values contain the entered string (substring match, case-insensitive); **Does not exist** - exclude the specified tag names; **Does not equal** - exclude the specified tag names and values (case-sensitive); **Does not contain** - exclude the specified tag names where the tag values contain the entered string (substring match, case-insensitive).  There are two calculation types for conditions: **And/Or** - all conditions must be met, conditions having the same tag name will be grouped by the *Or* condition; **Or** - enough if one condition is met. |
| *Layout* | | Select the layout option: **Horizontal** - host names will be displayed on the left; **Vertical** - host names will be displayed at the top. |
| *Show problems* | | Filter which problems to display based on their status (all, unsuppressed, none). Problems are indicated with colored item values, overriding the item column display settings. Colors are based on problem severity, which can be customized in *Administration* > *General* > [*Trigger displaying options*](../../administration/general.md#trigger-displaying-options). Problem severities can be changed when [updating problems](../../../../events/acknowledgment.md#updating-problems). |
| *Items* | | Add item patterns or specific items for display (see [Column configuration](#column-configuration)). |
| ***Advanced configuration*** | | |
| *Host ordering* | | Select ordering options for the host column/row. |
|  | *Order by* | Order hosts by: **Host name** - hosts will be ordered by host name; **Item value** - hosts will be ordered by the value of selected items. |
| *Order* | Select whether to display the highest or lowest values: **TopN** - top N values; **BottomN** - bottom N values. The value of N is selected in the *Limit* field. |
| *Limit* | Enter limit for displayable hosts (range 1-1000; default 10). This value will become the value of N in the *Order* field. |
| *Item ordering* | | Select ordering options for the item column/row. |
|  | *Order by* | Order items by: **Item value** - items will be ordered by item value; **Item name** - items will be ordered by item name; **Host** - items will be ordered by the selected host pattern. |
| *Order* | Select whether to display the highest or lowest values: **TopN** - top N values; **BottomN** - bottom N values. The value of N is selected in the *Limit* field. |
| *Limit* | Enter limit for displayable items (range 1-1000; default 10). This value will become the value of N in the *Order* field. |
| *Show column header* | | Select column header display options: **Off** - do not display column header; **Horizontal** - display text horizontally in the header; **Vertical** - display text vertically in the header. |

#### Column configuration

To configure item columns, click *Add* in the *Items* parameter:

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/top_items_column.png)

Common column parameters:

|  |  |
| --- | --- |
| *Item patterns* | Specify one or several item patterns, using the wildcard character. Alternatively, select the items. When configuring the widget on a [template dashboard](../../../../config/templates/template.md#adding-dashboards), only [items configured on the template](../../../../config/templates/template.md#adding-items-triggers-graphs) can be selected. |
| *Item tags* | Specify tags to limit the number of item data displayed in the widget. It is possible to include as well as exclude specific tags and tag values. Several conditions can be set. Tag name matching is always case-sensitive.  There are several operators available for each condition: **Exists** - include the specified tag names; **Equals** - include the specified tag names and values (case-sensitive); **Contains** - include the specified tag names where the tag values contain the entered string (substring match, case-insensitive); **Does not exist** - exclude the specified tag names; **Does not equal** - exclude the specified tag names and values (case-sensitive); **Does not contain** - exclude the specified tag names where the tag values contain the entered string (substring match, case-insensitive).  There are two calculation types for conditions: **And/Or** - all conditions must be met, conditions having the same tag name will be grouped by the *Or* condition; **Or** - enough if one condition is met. |
| *Base color* | Select the column's background color or fill color if *Display* is set to "Bar" or "Indicators". Note that the base color can be overridden by threshold or highlight colors. |
| *Display value as* | Format for displaying the item value: **Numeric** or **Text**.  The selected option determines which additional parameters will be available. Refer to the parameter list for each format below. |

Column parameters for numeric values:

|  |  |
| --- | --- |
| *Display* | Define how the value should be displayed: **As is** - as regular text; **Bar** - as solid, color-filled bar; **Indicators** - as segmented, color-filled bar; **Sparkline** - mini line graph. |
| *Min* | Minimum value for bar/indicators display. |
| *Max* | Maximum value for bar/indicators display. |
| *Width* | Set the graph line thickness by using the slider or manually entering a value in the range from 0 to 10. This parameter is for sparkline display only. |
| *Fill* | Set fill color transparency level by using the slider or manually entering a value in the range from 0 to 10. This parameter is for sparkline display only. |
| *Color* | Select line and fill color. This parameter is for sparkline display only. |
| See *Advanced configuration* for description of fields related to time period and history data selection. | |
| *Thresholds* | Specify threshold values when the background/fill color should change. The list will be sorted in ascending order when saved. For sparklines, thresholds are applied only to the item last value. |
| *Decimal places* | Specify how many decimal places will be displayed with the value. |
| ***Advanced configuration*** | |
| *History data* | Take data from history or trends: **Auto** - automatic selection; **History** - take history data; **Trends** - take trend data. This parameter is available only for numeric item values. For text values data will always be taken from history. |
| *Aggregation function* | Specify which aggregation function to use within the selected *Time period*: **min** - display the smallest value; **max** - display the largest value; **avg** - display the average value; **count** - display the count of values; **sum** - display the sum of values; **first** - display the first value; **last** - display the last value. If **not used** is selected, the most recent value is displayed (no aggregation).  Aggregation allows an aggregated value to be displayed for the specified interval (5 minutes, an hour, a day), instead of the most recent value. Only numeric data can be displayed for *min*, *max*, *avg* and *sum*. For *count*, non-numeric data will be changed to numeric. |
| *Time period* | Specify the time period to use for aggregating values. Select the [data source](../widgets.md#dynamic-parameters) for the time period: **Dashboard** - use the dashboard [time period selector](../../../time_period_selector.md); **Widget** - use a compatible widget (set in the *Widget* parameter); **Custom** - use a custom time period set in the *From* and *To* parameters; if set, a clock icon will be displayed in the upper-right corner of the widget, indicating the set time on mouseover. Note that regardless of the widget's *Time period* configuration, compatible widgets can still use it as a data source for the time period. This parameter is not available if *Aggregation function* is set to "not used". |
| *Widget* | Enter or select a compatible widget as the data source for the time period. This parameter is available if *Time period* is set to "Widget". |
| *From* | Enter or select the start of the time period. [Relative time syntax](../../../time_period_selector.md) (`now`, `now/d`, `now/w-1w`, etc.) is supported. This parameter is available if *Time period* is set to "Custom". |
| *To* | Enter or select the end of the time period. [Relative time syntax](../../../time_period_selector.md) (`now`, `now/d`, `now/w-1w`, etc.) is supported. This parameter is available if *Time period* is set to "Custom". |
| *Aggregate columns* | When checked, group all items that match the column's item patterns into a single combined column/row. Values from matching items will be aggregated using the selected *Column aggregation function* and displayed under the *Combined column name*. Default: off (unchecked).This parameter is shown only when *Display value as* is **Numeric**. |
| *Column aggregation function* | Choose how values from the grouped item patterns are combined. Available options: **min**, **max**, **avg**, **count**, **sum** (default). This parameter is shown only when *Aggregate columns* is checked. |
| *Combined column name* | Enter the display name for the aggregated column. This field is mandatory when *Aggregate columns* is checked and becomes the column header for the combined values. |

Column parameters for text values:

|  |  |
| --- | --- |
| *Highlights* | Specify the regular expressions upon matching which the background/fill color should change. |
