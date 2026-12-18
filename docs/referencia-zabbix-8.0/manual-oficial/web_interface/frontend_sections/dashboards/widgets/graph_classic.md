<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/dashboards/widgets/graph_classic | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/dashboards/widgets/graph_classic> · Zabbix 8.0 · capturado em 2026-12-18

# Graph (classic)

#### Overview

The *Graph (classic)* widget displays numeric item data as an image-based [custom graph](../../../../config/visualization/graphs/custom.md) or [simple graph](../../../../config/visualization/graphs/simple.md).
It supports time period selection, trigger lines, and optional legend display.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/dashboards/widgets/graph_classic_overview.png)

The information displayed in the *Graph (classic)* widget can be downloaded as a PNG image by selecting the *Download image* option in the widget *Actions* menu ![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/button_widget_menu.png) that appears when you hover over the widget.
Depending on your browser settings, the image is either automatically saved to the `Downloads` folder, or a *Save* dialog opens, allowing you to choose the location.

#### Configuration

To configure, select *Graph (classic)* as type:

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/dashboards/widgets/graph_classic.png)

In addition to the parameters that are [common](../widgets.md#common-parameters) for all widgets, you may set the following specific options:

|  |  |
| --- | --- |
| *Source* | Select the graph type: **Graph** - [custom graph](../../../../config/visualization/graphs/custom.md); **Simple graph** - [simple graph](../../../../config/visualization/graphs/simple.md). |
| *Graph* | Select the custom graph to display. Alternatively, select a compatible widget as the [data source](../widgets.md#dynamic-parameters) for graphs. This parameter is available if *Source* is set to "Graph". |
| *Item* | Select the item to display in a simple graph. Alternatively, select a compatible widget as the [data source](../widgets.md#dynamic-parameters) for items. This parameter is available if *Source* is set to "Simple graph". |
| *Time period* | Set a time period for which to display data in the graph. Select the [data source](../widgets.md#dynamic-parameters) for the time period: **Dashboard** - use the dashboard [time period selector](../../../time_period_selector.md); **Widget** - use a compatible widget (set in the *Widget* parameter); **Custom** - use a custom time period set in the *From* and *To* parameters; if set, a clock icon will be displayed in the upper-right corner of the widget, indicating the set time on mouseover. Note that regardless of the widget's *Time period* configuration, compatible widgets can still use it as a data source for the time period. |
| *Widget* | Enter or select a compatible widget as the data source for the time period. This parameter is available if *Time period* is set to "Widget". |
| *From* | Enter or select the start of the time period. [Relative time syntax](../../../time_period_selector.md) (`now`, `now/d`, `now/w-1w`, etc.) is supported. This parameter is available if *Time period* is set to "Custom". |
| *To* | Enter or select the end of the time period. [Relative time syntax](../../../time_period_selector.md) (`now`, `now/d`, `now/w-1w`, etc.) is supported. This parameter is available if *Time period* is set to "Custom". |
| *Show legend* | Unmark this checkbox to hide the legend on the graph (marked by default). |
| *Override host* | Select a compatible widget or the dashboard [host selector](../../../time_period_selector.md#host-selector) as the [data source](../widgets.md#dynamic-parameters) for hosts. This parameter is not available when configuring the widget on a [template dashboard](../../../../config/templates/template.md#adding-dashboards). |

The legend of the graph consists of three sections:

- Items and their aggregated values
- Percentiles (if configured)
- Triggers (if any are associated with the displayed items)

If the height of the graph within the widget is insufficient, the legend may not be displayed or may be displayed only partially.
Triggers and percentiles are hidden first, followed by the item legend.
To display the full legend, increase the widget's vertical size.

No more than 3 trigger lines can be displayed.
If there are more triggers then the triggers with lower severity are prioritized for display.
