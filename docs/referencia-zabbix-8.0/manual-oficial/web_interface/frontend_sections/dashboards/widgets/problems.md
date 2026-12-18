<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/dashboards/widgets/problems | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/dashboards/widgets/problems> · Zabbix 8.0 · capturado em 2026-12-18

# Problems

#### Overview

The *Problems* widget displays current problems filtered by different parameters (host groups, hosts, problem names, etc.), giving you a clear view of what needs attention.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/dashboards/widgets/problems_widget_overview.png)

It displays the same data as *Monitoring > [Problems](../../monitoring/problems.md)* and can display up to 1000 records.

#### Configuration

To configure, select *Problems* as type:

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/dashboards/widgets/problems_widget.png)

You can limit how many problems are displayed in the widget in various ways - by problem status, problem name, severity, host group, host, event tag, acknowledgment status, etc.

In addition to the parameters that are [common](../widgets.md#common-parameters) for all widgets, you may set the following specific options:

|  |  |
| --- | --- |
| *Show* | Filter by problem status: **Recent problems** - unresolved and recently resolved problems are displayed (default); **Problems** - unresolved problems are displayed; **History** - history of all events is displayed. |
| *Host groups* | Select host groups to display problems of in the widget. Alternatively, select a compatible widget as the [data source](../widgets.md#dynamic-parameters) for host groups. This field is auto-complete, so starting to type the name of a group will offer a dropdown of matching groups. Specifying a parent host group implicitly selects all nested host groups. Problems from these host groups will be displayed in the widget; if no host groups are entered, problems from all host groups will be displayed. This parameter is not available when configuring the widget on a [template dashboard](../../../../config/templates/template.md#adding-dashboards). |
| *Exclude host groups* | Select host groups to hide problems of from the widget. This field is auto-complete, so starting to type the name of a group will offer a dropdown of matching groups. Specifying a parent host group implicitly selects all nested host groups. Problems from these host groups will not be displayed in the widget. For example, hosts 001, 002, 003 may be in Group A and hosts 002, 003 in Group B as well. If we select to *show* Group A and *exclude* Group B at the same time, only problems from host 001 will be displayed in the widget. This parameter is not available when configuring the widget on a [template dashboard](../../../../config/templates/template.md#adding-dashboards). |
| *Hosts* | Select hosts to display problems of in the widget. Alternatively, select a compatible widget or the dashboard as the [data source](../widgets.md#dynamic-parameters) for hosts. This field is auto-complete, so starting to type the name of a host will offer a dropdown of matching hosts. If no hosts are entered, problems of all hosts will be displayed. This parameter is not available when configuring the widget on a [template dashboard](../../../../config/templates/template.md#adding-dashboards). |
| *Problem* | You can limit the number of problems displayed by their name. If you enter a string here, only those problems whose name contains the entered string will be displayed. Macros are not expanded. |
| *Severity* | Mark problem severities to filter problems to be displayed in the widget. If no severities are marked, all problems will be displayed. |
| *Problem tags* | Specify problem tags to limit the number of problems displayed in the widget. It is possible to include as well as exclude specific tags and tag values. Several conditions can be set. Tag name matching is always case-sensitive.  There are several operators available for each condition: **Exists** - include the specified tag names; **Equals** - include the specified tag names and values (case-sensitive); **Contains** - include the specified tag names where the tag values contain the entered string (substring match, case-insensitive); **Does not exist** - exclude the specified tag names; **Does not equal** - exclude the specified tag names and values (case-sensitive); **Does not contain** - exclude the specified tag names where the tag values contain the entered string (substring match, case-insensitive).  There are two calculation types for conditions: **And/Or** - all conditions must be met, conditions having the same tag name will be grouped by the *Or* condition; **Or** - enough if one condition is met.  When filtered, the tags specified here will be displayed first with the problem, unless overridden by the *Tag display priority* (see below) list. |
| *Show tags* | Select the number of displayed tags: **None** - no *Tags* column; **1** - *Tags* column contains one tag; **2** - *Tags* column contains two tags; **3** - *Tags* column contains three tags. To see all tags for the problem roll your mouse over the three dots icon. |
| *Tag name* | Select tag name display mode: **Full** - tag names and values are displayed in full; **Shortened** - tag names are shortened to 3 symbols, but tag values are displayed in full; **None** - only tag values are displayed; no names. |
| *Tag display priority* | Enter tag display priority for a problem, as a comma-separated list of tags. Only tag names should be used, no values. Example: `Services,Applications,Application` The tags of this list will always be displayed first, overriding the natural ordering by alphabet. |
| *Show operational data* | Select the mode for displaying operational data: **None** - no operational data is displayed; **Separately** - operational data is displayed in a separate column; **With problem name** - append operational data to the problem name, using parentheses for the operational data. For details, see the description of the *Operational data* field in [trigger configuration](../../../../config/triggers/trigger.md#configuration). |
| *Show symptoms* | Mark the checkbox to display in its own line problems classified as symptoms. |
| *Show suppressed problems* | Mark the checkbox to display problems that would otherwise be suppressed (not shown) because of host maintenance or single [problem suppression](../../../../events/acknowledgment.md#problem-suppression). |
| *Acknowledgement status* | Filter to display all problems, unacknowledged problems only, or acknowledged problems only. Mark the additional checkbox to filter out those problems ever acknowledged by you. |
| *Sort entries by* | Sort entries by: **Time** (descending or ascending); **Severity** (descending or ascending); **Problem name** (descending or ascending); **Host** (descending or ascending).  Sorting entries by **Host** (descending or ascending) is not available when configuring the widget on a [template dashboard](../../../../config/templates/template.md#adding-dashboards). |
| *Show timeline* | Mark the checkbox to display a visual timeline. |
| *Highlight whole row* | Mark the checkbox to highlight the full line for unresolved problems. The problem severity color is used for highlighting. *Highlight whole row* is not available in the high-contrast themes. |
| *Show lines* | Specify the number of problem lines to display. |

#### Using the widget

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/dashboards/problems_widget_view.png)

Problems widget offers quick access to additional information:

- Click the problem date (in the Time column) or the recovery date (in the Recovery Time column) to view [event details](../../monitoring/problems.md#viewing-details).
- If the Info field is not empty, hover over the displayed icon to view additional details.
- Click the host name to open the [host menu](../../../menu/host_menu.md).
- Click the problem name to open the [event menu](../../../menu/event_menu.md).
- Hover over or click the problem duration to view [problem event popup](#problem-event-popup).
- Clicking *Update* opens an [Update problem](../../../../events/acknowledgment.md#updating-problems) window.
- Hover over or click the gray arrow icon in Actions column to view list of executed actions.

##### Problem event popup

The problem event popup includes the list of problem events for this trigger and, if defined, the trigger description and a clickable URL.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/problem_event_popup.png)

To bring up the problem event popup:

- Roll a mouse over the problem duration in the *Duration* column of the *Problems* widget.
  The popup disappears once you remove the mouse from the duration.
- Click the duration in the *Duration* column of the *Problems* widget.
  The popup disappears only if you click the duration again.
