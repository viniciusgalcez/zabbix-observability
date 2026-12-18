<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/monitoring/problems | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/monitoring/problems> · Zabbix 8.0 · capturado em 2026-12-18

# Problems

#### Overview

In *Monitoring > Problems* you can see what problems you currently have.
Problems are those triggers that are in the "Problem" state.

By default, all new problems are classified as cause problems.
It is possible to reclassify certain problems as symptom problems of the cause problem:

- In [complex event processing](../../../events/complex_event_processing.md)
- Manually (see [cause and symptom events](problems/cause_and_symptom.md)).

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/problems.png)

Problem details are displayed in a customizable table.
The ![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/configuration/button_customize_table.png) *Customize table* button in the table header lets you show, hide, or reorder columns, and reset the layout to default.
These options are also available:

- *Compact view* - reduces row height to fit more problems on screen.
- *Highlight full row* - uses the problem severity color to highlight unresolved problems (not available in high-contrast themes).

You can also resize each column by dragging its right border; double-click the border to reset.
All customizations are applied immediately and always remembered for the current user within the active [filter](#using-filter) tab (default or saved).

The following columns are available:

| Column | Description |
| --- | --- |
| *Checkbox* | Checkboxes for problem selection are displayed. Icons next to the checkboxes have the following meaning: icon_number.png - the number of symptom events for the cause problem; icon_expand.png - expand to show symptom events; icon_collapse.png - collapse to hide symptom events; icon_symptom.png - this is a symptom event. |
| *Time* | Problem start time is displayed. Clicking the  *Options* button in the column header gives you access to the *Show timeline* option, which toggles the visual timeline and problem grouping (not available when *Compact view* is enabled). |
| *Severity* | Problem severity is displayed. Problem severity is originally based on the severity of the underlying problem trigger, however, after the event has happened it can be updated using the *Update problem* [screen](../../../events/acknowledgment.md#updating-problems). Color of the problem severity is used as cell background during problem time. |
| *Recovery time* | Problem resolution time is displayed This column is not available when *Show* in the [filter](#using-filter) is set to *Problems*. |
| *Status* | Problem status is displayed: **Problem** - unresolved problem **Resolved** - recently resolved problem. You can hide recently resolved problems using the filter. New and recently resolved problems blink for 2 minutes. Resolved problems are displayed for 5 minutes in total. Both of these values are configurable in *Administration* > *General* > *[Trigger displaying options](../administration/general.md#trigger-displaying-options)*. This column is not available when *Show* in the [filter](#using-filter) is set to *Problems*. |
| *Info* | A green information icon is displayed if a problem is closed by global correlation or manually when updating the problem. Hovering over the icon displays more details: info.png If a suppressed problem is shown, the following icon is displayed: icon_suppression.png. When the event is suppressed by host maintenance, the icon is shown in orange: icon_suppression_maintenance.png. If both maintenance and manual suppression apply, manual suppression takes priority in the icon color. Hovering over the icon displays more details: |
| *Host* | Problem host is displayed.  Clicking the host name brings up the [host menu](../../menu/host_menu.md). |
| *Problem* | Problem name is displayed. Problem name is based on the name of the underlying problem trigger. Macros in the trigger name are resolved at the time of the problem happening and the resolved values do not update any more. Clicking the problem name brings up the [event menu](../../menu/event_menu.md). Hovering on the  icon after the problem name will bring up the trigger description (for those problems that have it). Clicking the  *Options* button in the column header gives you access to two options: - *Show operational data* that displays operational data after the problem name in parentheses (only if the *Operational data* field is not empty in the [trigger configuration](../../../config/triggers/trigger.md#configuration)). - *Show trigger expression* that displays the problem's trigger expression below the problem name (not available when *Compact view* is enabled). |
| *Operational data* | Dynamic, real-time data for the problem is displayed. The content depends on the *Operational data* field in [trigger configuration](../../../config/triggers/trigger.md#configuration): if a string with macros is defined, it is shown here; if the field is left empty, the latest values of all items in the trigger expression are shown instead. |
| *Duration* | Problem duration is displayed. See also: [Negative problem duration](#negative-problem-duration) |
| *Update* | Click the *Update* link to go to the [problem update](../../../events/acknowledgment.md#updating-problems) screen where various actions can be taken on the problem, including commenting and acknowledging the problem. |
| *Actions* | History of activities about the problem is displayed using symbolic icons: icon_acknowledged_green.png - problem has been acknowledged. This icon is always displayed first. icon_comment.png - comments have been made. The number of comments is also displayed. icon_sev_up1.png - problem severity has been increased (e.g., Information > Warning). icon_sev_down1.png - problem severity has been decreased (e.g., Warning > Information). icon_severity_back.png - problem severity has been changed, but returned to the original level (e.g., Warning > Information > Warning). icon_suppression.png - problem has been suppressed. icon_unsuppressed.png - problem has been unsuppressed. icon_suppression_maintenance.png - problem has been suppressed due to host maintenance. icon_unsuppressed_maintenance.png - problem has been unsuppressed after host maintenance. icon_actions.png - actions have been taken. The number of actions is also displayed. icon_actions_progress1.png - actions have been taken, at least one is in progress. The number of actions is also displayed. icon_actions_failed.png - actions have been taken, at least one has failed. The number of actions is also displayed. icon_cep_action.png - CEP operation has been performed (details in the description). When rolling the mouse over the icons, popups with details about the activity are displayed. See [viewing details](#viewing-details) to learn more about icons used in the popup for actions taken. |
| *Tags* | Problem [tags](../../../events/tagging.md) are displayed. In addition, tags from an external ticketing system may also be displayed (see the *Process tags* option when configuring [webhooks](../../../config/notifications/media/webhook.md)). Hovering or clicking the  three dots icon after the displayed tags opens a pop-up with all tags. Clicking the  *Options* button in the column header lets you set the number of tags displayed (1-3), choose how tag names are displayed (full, shortened, or none), set tag display priority, or duplicate the column (duplicated columns can be renamed or deleted). |
| *Tag value* | Problem [tag](../../../events/tagging.md) values are displayed. Clicking the  *Options* button in the column header lets you rename the column, choose which tag values to display, or duplicate the column (duplicated columns can be renamed or deleted). |
| *Custom text* | Custom text, macro values, or a combination of both is displayed. Clicking the  *Options* button in the column header lets you rename the column, enter the custom text or macros, or duplicate the column (duplicated columns can be renamed or deleted). [Supported macros](../../../appendix/macros/supported_by_location.md): `{HOST.*}` (except `{HOST.METADATA}`), `{INVENTORY.*}`, `{ITEM.*}` (except `{ITEM.STATE.ERROR}`), `{TRIGGER.ID}`, `{EVENT.ID}`, and [user macros](../../../config/macros/user_macros.md). |

#### Negative problem duration

It is actually possible in some common situations to have negative problem duration i.e. when the problem resolution time is earlier than problem creation time, e. g.:

- If some host is monitored by proxy and a network error happens, leading to no data received from the proxy for a while, the nodata(/host/key) trigger will be fired by the server.
  When the connection is restored, the server will receive item data from the proxy having a time from the past.
  Then, the nodata(/host/key) problem will be resolved and it will have a negative problem duration;
- When item data that resolve the problem event are sent by Zabbix sender and contain a timestamp earlier than the problem creation time, a negative problem duration will also be displayed.

Negative problem duration is not affecting [SLA calculation](../../../it_services.md) or [Availability report](../reports/availability.md) of a particular trigger in any way; it neither reduces nor expands problem time.

##### Mass editing options

Buttons below the list offer some mass-editing options:

- *Mass update* - update the selected problems by navigating to the [problem update](../../../events/acknowledgment.md#updating-problems) screen

To use this option, mark the checkboxes before the respective problems, then click the *Mass update* button.

##### Buttons

The button to the right offers the following option:

|  |  |
| --- | --- |
|  | Export content from all pages to a CSV file. |

View mode buttons, being common for all sections, are described on the [Web interface](../../../web_interface.md#kiosk-mode) page.

#### Using filter

You can use the filter to display only the problems you are interested in.
For better search performance, data is searched with macros unresolved.

The filter is located above the table.
Favorite filter settings can be saved as tabs and then quickly accessed by clicking the [tabs above the filter](problems.md#tabs-for-favorite-filters).

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/problem_filter.png)

| Parameter | Description |
| --- | --- |
| *Show* | Filter by problem status: **Recent problems** - unresolved and recently resolved problems are displayed (default) **Problems** - unresolved problems are displayed **History** - history of all events is displayed |
| *Host groups* | Filter by one or more host groups. Specifying a parent host group implicitly selects all nested host groups. |
| *Hosts* | Filter by one or more hosts. |
| *Triggers* | Filter by one or more triggers. |
| *Problem* | Filter by problem name. |
| *Severity* | Filter by trigger (problem) severity. |
| *Age less than* | Filter by how old the problem is. |
| *Host inventory* | Filter by inventory type and value. |
| *Tags* | Filter by [event tag](../../../events/tagging.md) name and value. It is possible to include as well as exclude specific tags and tag values. Several conditions can be set. Tag name matching is always case-sensitive. There are several operators available for each condition: **Exists** - include the specified tag names **Equals** - include the specified tag names and values (case-sensitive) **Contains** - include the specified tag names where the tag values contain the entered string (substring match, case-insensitive) **Does not exist** - exclude the specified tag names **Does not equal** - exclude the specified tag names and values (case-sensitive) **Does not contain** - exclude the specified tag names where the tag values contain the entered string (substring match, case-insensitive) There are two calculation types for conditions: **And/Or** - all conditions must be met, conditions having the same tag name will be grouped by the Or condition **Or** - enough if one condition is met When filtered, the tags specified here will be displayed first with the problem, unless overridden by the *Tag display priority* (see below) list. |
| *Show symptoms* | Mark the checkbox to display in its own line problems classified as symptoms. |
| *Show suppressed problems* | Mark the checkbox to display problems that would otherwise be suppressed and hidden because of host maintenance or [suppressed](../../../events/acknowledgment.md#problem-suppression) manually by a user. |
| *Acknowledgement status* | Filter to display all problems, unacknowledged problems only, or acknowledged problems only. Mark the additional checkbox to filter out those problems ever acknowledged by you. |

##### Tabs for favorite filters

Frequently used sets of filter parameters can be saved in tabs.

To save a new set of filter parameters, open the main tab, and configure the filter settings, then click the *Save as* button.
In a new popup window, define *Filter properties*.

![problem\_filter0.png](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/filter_properties.png)

| Parameter | Description |
| --- | --- |
| *Name* | The name of the filter to display in the tab list. |
| *Show number of records* | Check, if you want the number of problems to be displayed next to the tab name. |
| *Override time period selector* | Check to set specific default time period for this filter set. If set, you will only be able to change the time period for this tab by updating filter settings. For tabs without a custom time period, the time range can be changed by clicking the time selector button in the upper-right corner (button name depends on selected time interval: This week, Last 30 minutes, Yesterday, etc.). This option is available only for filters in *Monitoring > Problems*. |
| *From/To* | [Time period](../../time_period_selector.md) start and end in absolute (`Y-m-d H:i:s`) or relative time syntax (`now-1d`). Available if *Set custom time period* is checked. |

When saved, the filter is created as a named filter tab and immediately activated.

To edit the filter properties of an existing filter, click the gear symbol next to the active tab name.

![problem\_filter2.png](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/filter_properties_link.png)

Notes:

- To hide the filter area, click the name of the current tab.
  Click the active tab name again to open the filter area again.
- Keyboard navigation is supported: use arrows to switch between tabs, press *Enter* to open.
- The left/right buttons above the filter may be used to switch between saved filters.
  Alternatively, the downward pointing button opens a drop-down menu with all saved filters and you can click the one you need.
- If the settings of a saved filter have been changed (but not saved), a green dot is displayed after the filter name.
  To update the filter according to the new settings, click the *Update* button, which is displayed instead of the *Save as* button.
- Table column layout is saved per filter tab.
  To customize the layout of a saved filter, open that filter tab first, then customize the columns.
- Filter tabs, filter settings, and table column layout for each tab are remembered in the user profile and restored when the user opens the page again.

To share filters, copy and send to others a URL of an active filter.
After opening this URL, other users will be able to save this set of parameters as a permanent filter in their Zabbix account.  
See also: [Page parameters](../../page_parameters.md).

##### Filter buttons

|  |  |
| --- | --- |
| filter\_apply.png | Apply specified filtering criteria (without saving). |
| filter\_reset.png | Reset current filter and return to saved parameters of the current tab. On the main tab, this will clear the filter. |
| filter\_save\_as.png | Save current filter parameters in a new tab. Only available on the main tab. |
| filter\_update.png | Replace tab parameters with currently specified parameters. Not available on the main tab. |

#### Viewing details

The times for problem start and recovery in *Monitoring > Problems* are links.
Clicking them opens more details of the event.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/event_details.png)

In event details, you can see whether the event was suppressed because of maintenance or suppressed manually by a user.

Note that the problem severity may differ for the trigger and the problem event - if it has been updated for the problem event using the *Update problem* [screen](../../../events/acknowledgment.md#updating-problems).

In the action list, the following icons are used to denote the activity type:

- ![icon_generated.png](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/icon_generated.png) - problem event generated.
- ![icon_message.png](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/icon_message.png) - message has been sent.
- ![icon_acknowledged.png](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/icon_acknowledged.png) - problem event acknowledged.
- ![icon_unacknowledged.png](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/icon_unacknowledged.png) - problem event unacknowledged.
- ![icon_comment2.png](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/icon_comment2.png) - a comment has been added.
- ![icon_sev_up1.png](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/icon_sev_up1.png) - problem severity has been increased (e.g., Information > Warning).
- ![icon_sev_down1.png](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/icon_sev_down1.png) - problem severity has been decreased (e.g., Warning > Information).
- ![icon_severity_back.png](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/icon_severity_back.png) - problem severity has been changed, but returned to the original level (e.g., Warning > Information > Warning).
- ![icon_remote.png](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/icon_remote.png) - a remote command has been executed.
- ![icon_recovery.png](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/icon_recovery.png) - problem event has recovered.
- ![icon_closed.png](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/icon_closed.png) - the problem has been closed manually.
- ![icon_suppression.png](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/icon_suppression.png) - the problem has been suppressed.
- ![icon_unsuppressed.png](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/icon_unsuppressed.png) - the problem has been unsuppressed.
- ![icon_suppression_maintenance.png](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/icon_suppression_maintenance.png) - problem has been suppressed due to host maintenance.
- ![icon_unsuppressed_maintenance.png](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/icon_unsuppressed_maintenance.png) - problem has been unsuppressed after host maintenance.
- ![icon_symptom.png](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/icon_symptom.png) - the problem has been converted to a symptom problem.
- ![icon_cause.png](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/icon_cause.png) - the problem has been converted to a cause problem.
- ![icon_cep_action.png](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/icon_cep_action.png) - CEP operation has been performed (details in the description).
