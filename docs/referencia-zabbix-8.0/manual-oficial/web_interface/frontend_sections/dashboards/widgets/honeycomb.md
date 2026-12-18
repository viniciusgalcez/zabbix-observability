<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/dashboards/widgets/honeycomb | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/dashboards/widgets/honeycomb> · Zabbix 8.0 · capturado em 2026-12-18

# Honeycomb

#### Overview

The *Honeycomb* widget displays hosts or items as hexagonal cells in a grid.
This layout makes it easy to detect problem hosts/items, spot clusters of issues, compare groups at a glance, and more.

|  |  |
| --- | --- |
|  |  |

The number of displayed cells is limited by the widget size and minimum cell size (32px).
If all cells do not fit, the last cell shows an ellipsis.
The widget can be resized, with cell count, size, and positioning adjusting dynamically.

On mouseover, the focused cell enlarges for improved visibility.
Clicking a cell highlights its border until another cell is selected.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/honeycomb_mouseover.png)

The information displayed in the *Honeycomb* widget can be downloaded as a PNG image by selecting the *Download image* option in the widget *Actions* menu ![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/button_widget_menu.png) that appears when you hover over the widget.
Depending on your browser settings, the image is either automatically saved to the `Downloads` folder, or a *Save* dialog opens, allowing you to choose the location.

#### Configuration

To configure, select *Honeycomb* as type:

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/honeycomb_configuration.png)

In addition to the parameters that are [common](../widgets.md#common-parameters) for all widgets, you may set the following specific options:

|  |  |
| --- | --- |
| *Host groups* | Select host groups. Alternatively, select a compatible widget as the [data source](../widgets.md#dynamic-parameters) for host groups. This field is auto-complete, so starting to type the name of a group will offer a dropdown of matching groups. Selecting a parent host group implicitly selects all nested host groups; if no host groups are selected, the widget will display all host groups containing hosts with items matching the selected *Item pattern* (see below). This parameter is not available when configuring the widget on a [template dashboard](../../../../config/templates/template.md#adding-dashboards). |
| *Hosts* | Select hosts. Alternatively, select a compatible widget or the dashboard as the [data source](../widgets.md#dynamic-parameters) for hosts. This field is auto-complete, so starting to type the name of a host will offer a dropdown of matching hosts. If no hosts are selected, the widget will display all hosts with items matching the selected *Item pattern* (see below). This parameter is not available when configuring the widget on a [template dashboard](../../../../config/templates/template.md#adding-dashboards). |
| *Host tags* | Specify tags to limit the number of hosts displayed in the widget. It is possible to include as well as exclude specific tags and tag values. Several conditions can be set. Tag name matching is always case-sensitive.  There are several operators available for each condition: **Exists** - include the specified tag names; **Equals** - include the specified tag names and values (case-sensitive); **Contains** - include the specified tag names where the tag values contain the entered string (substring match, case-insensitive); **Does not exist** - exclude the specified tag names; **Does not equal** - exclude the specified tag names and values (case-sensitive); **Does not contain** - exclude the specified tag names where the tag values contain the entered string (substring match, case-insensitive).  There are two calculation types for conditions: **And/Or** - all conditions must be met, conditions having the same tag name will be grouped by the Or condition; **Or** - enough if one condition is met.  This parameter is not available when configuring the widget on a [template dashboard](../../../../config/templates/template.md#adding-dashboards). |
| *Item patterns* | Enter item patterns or select existing items as item patterns. Data of items that match the entered or selected patterns will be displayed on the honeycomb. The *Item patterns* parameter is mandatory.  Wildcard patterns may be used for selection (for example, `*` will return items that match zero or more characters; `Zabbix*` will return items that start with "Zabbix"). To specify a wildcard pattern, enter the string manually and press *Enter*. When you start typing, a dropdown list will show matching items limited to those belonging to selected *Hosts* or hosts within selected *Host groups*, if any. The wildcard symbol is always interpreted, therefore, it is not possible to add, for example, an item named *item\** individually, if there are other matching items (e.g., item2, item3).  When configuring the widget on a [template dashboard](../../../../config/templates/template.md#adding-dashboards), this parameter allows selecting only [items configured on the template](../../../../config/templates/template.md#adding-items-triggers-graphs). |
| *Item tags* | Specify tags to limit the number of items displayed in the widget. For more information, see *Host tags* above. |
| *Show hosts in maintenance* | Mark this checkbox to display hosts in maintenance (in this case, maintenance icon will be shown next to the host name). This parameter is labeled *Show data in maintenance* when configuring the widget on a [template dashboard](../../../../config/templates/template.md#adding-dashboards). |
| *Show* | Mark this checkbox to display the respective honeycomb cell element - primary label, secondary label. At least one element must be selected. |
| *Advanced configuration* | Click the *Advanced configuration* header to display [advanced configuration](#advanced-configuration) options. |

##### Advanced configuration

Advanced configuration options are available in the collapsible *Advanced configuration* section and only for elements selected in the *Show* field (see above) and the background color or thresholds for honeycomb cells.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/honeycomb_advanced_configuration.png)

|  |  |
| --- | --- |
| ***Primary/Secondary label*** | |
| *Type* | Select the label type: **Text** - the label will display the text specified for the *Text* parameter; **Value** - the label will display the item value with decimal places as specified for the *Decimal places* parameter. |
| *Text* | Enter the label text. This text may override the default item name. Multiline text is supported. A combination of text and [supported macros](../../../../appendix/macros/supported_by_location.md) is possible. `{HOST.\*}`, `{ITEM.\*}`, `{INVENTORY.\*}`, and [user macros](../../../../appendix/macros/supported_by_location_user.md#other-locations) are supported. Honeycomb cells are ordered alphabetically by host name, and, within each host, by item name. This parameter is available if *Type* is set to *Text*. |
| *Decimal places* | Enter the number of decimal places to display with the value. This parameter is available if *Type* is set to *Value*, and affects only items that return [numeric (float)](../../../../config/items/item.md#configuration) data. |
| *Size* | Select the label size: **Auto** - use automatically adjusted label size; **Custom** - enter a custom label size (in percent, relative to the honeycomb cell size). Note that labels that do not fit the honeycomb cell size are truncated. |
| *Bold* | Mark the checkbox to display labels in bold. |
| *Color* | Select the label color from the color picker. "D" stands for the default color, which depends on the frontend theme. To return to the default color, click the *Use default* button in the color picker. |
| ***Units*** | |
| *Units* | Mark the checkbox to display units with the item value. If you enter a unit name, it will override the units set in the [item configuration](../../../../config/items/item.md#configuration). This parameter is available if *Type* is set to *Value*. |
| *Position* | Select the position of the item units (before or after the item value). This parameter is ignored for the following [time-related units](../../../../config/items/item.md#configuration): unixtime, uptime, s. This parameter is available if *Type* is set to *Value* and the *Units* option is selected. |
| ***Background color*** | |
| *Background color* | Select the honeycomb cells background color from the color picker. "D" stands for the default color, which depends on the frontend theme. To return to the default color, click the *Use default* button in the color picker. |
| ***Thresholds*** | |
| *Color interpolation* | Mark the checkbox to enable smooth transitioning between threshold colors for honeycomb cells. This parameter is available if two or more thresholds are set. |
| *Threshold* | Click *Add* to add a threshold, select a threshold color from the color picker, and specify a numeric value. The thresholds list will be sorted in ascending order when saved. Note that the colors configured as thresholds will be displayed correctly only for numeric items. [Suffixes](../../../../appendix/suffixes.md) (for example, "1d", "2w", "4K", "8G") are supported. [Value mappings](../../../../config/items/mapping.md) are supported. |
