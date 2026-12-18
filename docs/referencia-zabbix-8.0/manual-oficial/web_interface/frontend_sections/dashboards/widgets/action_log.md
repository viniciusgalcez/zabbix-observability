<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/dashboards/widgets/action_log | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/dashboards/widgets/action_log> · Zabbix 8.0 · capturado em 2026-12-18

# Action log

#### Overview

The *Action log* widget displays details of [operations](../../../../config/notifications/action/operation.md) (notifications, remote commands) executed within an action.
The detailed log helps with auditing, troubleshooting, and monitoring each action's execution.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/action_log_overview.png)

It displays the same data as *Reports > [Action log](../../reports/action_log.md)* and can display up to 1000 records.

#### Configuration

To configure, select *Action log* as type:

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/action_log.png)

In addition to the parameters that are [common](../widgets.md#common-parameters)
for all widgets, you may set the following specific options:

|  |  |
| --- | --- |
| *Recipients* | Filter entries by recipients. This field is auto-complete, so starting to type the name of a recipient will offer a dropdown of matching recipients. If no recipients are selected, details of action operations for all recipients will be displayed. |
| *Actions* | Filter entries by actions. This field is auto-complete, so starting to type the name of an action will offer a dropdown of matching actions. If no actions are selected, details of action operations for all actions will be displayed. |
| *Media types* | Filter entries by media types. This field is auto-complete, so starting to type the name of a media type will offer a dropdown of matching media types. If no media types are selected, details of action operations for all media types will be displayed. |
| *Status* | Mark the checkbox to filter entries by the respective status: **In progress** - action operations that are in progress are displayed; **Sent/Executed** - action operations that have sent a notification or have been executed are displayed; **Failed** - action operations that have failed are displayed. |
| *Search string* | Filter entries by the content of the message/remote command. If you enter a string here, only those action operations whose message/remote command contains the entered string will be displayed. Macros are not resolved. |
| *Time period* | Filter entries by time period. Select the [data source](../widgets.md#dynamic-parameters) for the time period: **Dashboard** - use the dashboard [time period selector](../../../time_period_selector.md); **Widget** - use a compatible widget (set in the *Widget* parameter); **Custom** - use a custom time period set in the *From* and *To* parameters; if set, a clock icon will be displayed in the upper-right corner of the widget, indicating the set time on mouseover. Note that regardless of the widget's *Time period* configuration, compatible widgets can still use it as a data source for the time period. |
| *Widget* | Enter or select a compatible widget as the data source for the time period. This parameter is available if *Time period* is set to "Widget". |
| *From* | Enter or select the start of the time period. [Relative time syntax](../../../time_period_selector.md) (`now`, `now/d`, `now/w-1w`, etc.) is supported. This parameter is available if *Time period* is set to "Custom". |
| *To* | Enter or select the end of the time period. [Relative time syntax](../../../time_period_selector.md) (`now`, `now/d`, `now/w-1w`, etc.) is supported. This parameter is available if *Time period* is set to "Custom". |
| *Sort entries by* | Sort entries by: **Time** (descending or ascending); **Type** (descending or ascending); **Status** (descending or ascending); **Recipient** (descending or ascending). |
| *Show lines* | Set how many action log lines will be displayed in the widget. |
