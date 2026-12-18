<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/events/maintenance | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/events/maintenance> · Zabbix 8.0 · capturado em 2026-12-18

# Maintenance periods

#### Overview

Maintenance is used to suppress problems during predefined time periods.

You can define maintenance periods for these entities:

- Host groups
- Hosts
- Triggers
- Event names
- Tags

If event names or tags are also specified, only problems with matching event names and tags are suppressed.

There are two maintenance types: *With data collection* and *No data collection*.

During *With data collection* maintenance, triggers are processed as usual and events are created when required.
However, if the *Pause operations for suppressed problems* option is checked in [action configuration](../config/notifications/action.md#configuring-an-action), problem escalations are paused for entities in maintenance.
In this case, escalation steps that may include sending notifications or remote commands will be ignored for as long as the maintenance period lasts.
Note that problem recovery and update operations are not suppressed during maintenance, only escalations.
Recovery notifications are not sent if the problem started during maintenance.

For example, if escalation steps are scheduled at 0, 30 and 60 minutes after a problem start, and there is a half-hour long maintenance lasting from 10 minutes to 40 minutes after a real problem arises, steps two and three will be executed a half-hour later, or at 60 minutes and 90 minutes (providing the problem still exists).
Similarly, if a problem arises during the maintenance, the escalation will start after the
maintenance.

To receive problem notifications during the maintenance normally (without delay), you have to uncheck the *Pause operations for suppressed problems* option in action configuration.

If at least one host (used in the trigger expression) is not in maintenance mode, Zabbix will send a problem notification.
This does not apply to triggers selected in the maintenance period: their problems are suppressed regardless of the maintenance status of their hosts.

Zabbix server must be running during maintenance.
Maintenances are recalculated every minute or as soon as the configuration cache is reloaded if there are changes to the maintenance period.

Timer processes check if host status must be changed to/from maintenance at 0 seconds of every minute.
Additionally, every second the timer process checks if any maintenances must be started/stopped based on whether there are changes to the [maintenance periods] after the configuration update.
Thus the speed of starting/stopping maintenance periods depends on the configuration [update interval](../concepts/server/server_params.md#cacheupdatefrequency) (10 seconds by default).
Note that maintenance period changes do not include *Active since/Active till* settings.
Also, if an entity (host group/host/trigger/etc) is added to an existing active maintenance period, the changes will only be activated by the timer process at the start of next minute.

Note that when a host enters maintenance, Zabbix server timer processes will read all open problems to check if it is required to suppress those.
This may have a performance impact if there are many open problems.
Zabbix server will also read all open problems upon startup, even if there are no maintenances configured at the time.

Note that the Zabbix server (or proxy) always collects data regardless of the maintenance type (including *No data collection* maintenance).
The data is later ignored by the server if *No data collection* is set.

When *No data collection* maintenance ends, triggers using `nodata()` function will not fire before the next check during the period they are checking.

If a log item is added while a host is in maintenance and the maintenance ends, only new logfile entries since the end of the maintenance will be gathered.

If a timestamped value is sent for a host that is in *No data collection* maintenance (e.g., using [Zabbix sender](https://www.zabbix.com/documentation/current/en/manpages/zabbix_sender)), then this value will be dropped; however it is possible to send a timestamped value in for an expired maintenance period, and it will be accepted.

If maintenance period or maintenance option (host group, host, trigger, etc) are changed by the user, the changes will only take effect after configuration cache synchronization.

#### Configuration

To start a maintenance period immediately:

1. Go to *Monitoring* > *Problems*.
2. Click on the problem name.
3. Select maintenance option from the event menu (host, trigger, event name, tags).
4. Modify maintenance parameters in the form.

To configure a planned maintenance period:

1. Go to *Data collection* > *Maintenance*.
2. Click *Create maintenance period* (or the name of an existing maintenance period).
3. Enter maintenance parameters in the form.

![](https://www.zabbix.com/documentation/current/assets/en/manual/events/maintenance.png)

All mandatory input fields are marked with a red asterisk.

| Parameter | Description |
| --- | --- |
| *Name* | Name of the maintenance period. |
| *Maintenance type* | Two types of maintenance can be set: **With data collection** - data is collected by the server during maintenance, and triggers are processed; **No data collection** - data may still be collected, but it is not saved to the database during maintenance, and triggers (including the `nodata()` function) do not fire. See [Effect of maintenance periods](../web_interface/frontend_sections/reports/availability.md#effect-of-maintenance-periods) for how each type affects the availability report. |
| *Active since* | The date and time when executing maintenance periods becomes active. *Note:* Setting this time alone does not activate a maintenance period; maintenance periods must be configured in *Periods* (see below). |
| *Active till* | The date and time when executing maintenance periods stops being active. |
| *Periods* | This block allows you to define the exact days and hours when the maintenance takes place. Clicking  opens a popup window with a flexible *Maintenance period* form where you can define maintenance schedule. See [Maintenance periods](#maintenance-period-window) for a detailed description. |
| *Host groups* | Select host groups that the maintenance will be activated for. The maintenance will be activated for all hosts from the specified host group(s). This field is auto-complete, so starting to type in it will display a dropdown of all available host groups. Specifying a parent host group implicitly selects all nested host groups. Thus the maintenance will also be activated on hosts from nested groups. |
| *Hosts* | Select hosts that the maintenance will be activated for. This field is auto-complete, so starting to type in it will display a dropdown of all available hosts.  The maintenance applies to the selected hosts and to all hosts of the selected host groups (including their nested groups). |
| *Triggers* | Select triggers that the maintenance will be activated for. This field is auto-complete, so starting to type in it will display a dropdown of all available triggers.  Problems of the selected triggers are suppressed regardless of the maintenance status of their hosts; the hosts themselves are not put into maintenance. Triggers can be specified only if the *With data collection* maintenance type is selected.  At least one host group, host, or trigger must be selected. |
| *Event name* | Specify event names to suppress only problems with matching names. Several conditions can be set.  There are two operators available for each condition: **Contains** - the event name contains the entered string; **Does not contain** - the event name does not contain the entered string.  A problem matches the conditions if its event name matches at least one *Contains* condition, or all *Does not contain* conditions. Matching is case-sensitive.  Event names can be specified only if the *With data collection* maintenance type is selected. |
| *Tags* | Specify tags to [suppress](../acknowledgment/suppression.md) only problems with matching tags. Tags do not add hosts or triggers to the maintenance. Conditions are matched against problem tags; tag names and values are case-sensitive.  There are four operators available for each condition: **Equals** - the problem has a tag with the specified name and value; **Contains** - the problem has a tag with the specified name, and its value contains the entered string; **Does not equal** - the problem does not have a tag with the specified name and value; **Does not contain** - the problem does not have a tag with the specified name whose value contains the entered string.  If the value is empty, *Contains* matches any value of the tag, and *Does not contain* matches only problems without the tag.  Conditions with the same tag name are evaluated together: a problem matches them if it matches at least one *Equals* or *Contains* condition, or all *Does not equal* and *Does not contain* conditions.  There are two calculation types for conditions: **And/Or** - a problem must match the conditions of every tag name. For example, with the conditions *service* equals *mysql*, *service* equals *postgresql*, and *env* equals *prod*, a problem is suppressed if it has the tag *service:mysql* or *service:postgresql*, and also the tag *env:prod*; **Or** - a problem must match the conditions of at least one tag name.  Tags can be specified only if the *With data collection* maintenance type is selected. |
| *Description* | Description of maintenance period. |

##### Maintenance periods

The maintenance period window is for scheduling time for a recurring or a one-time maintenance.
The form is dynamic with available fields changing based on the *Period type* selected.

![](https://www.zabbix.com/documentation/current/assets/en/manual/maintenance/maintenance_period.png)

| Period type | Description |
| --- | --- |
| *One time only* | Configure a one time only maintenance period: *Date* - date and time of the maintenance period; *Maintenance period length* - for how long the maintenance will be active. |
| *Daily* | Configure a daily maintenance period: *Every day(s)* - maintenance frequency (1 - *(default)* every day, 2 - every two days, etc.); *At (hour:minute)* - time of the day when maintenance starts; *Maintenance period length* - for how long the maintenance will be active.  When *Every day(s)* parameter is greater than "1", the starting day is the day that the *Active since* time falls on. Examples: - if *Active since* is set to "2021-01-01 12:00", *Every day(s)* is set to "2", and *At (hour:minute)* is set to "23:00", then the first maintenance period will start on January 1 at 23:00, while the second maintenance period will start on January 3 at 23:00; - if *Active since* is set to "2021-01-01 12:00", *Every day(s)* is set to "2", and *At (hour:minute)* is set to "01:00", then the first maintenance period will start on January 3 at 01:00, while the second maintenance period will start on January 5 at 01:00. |
| *Weekly* | Configure a weekly maintenance period: *Every week(s)* - maintenance frequency (1 - *(default)* every week, 2 - every two weeks, etc.); *Day of week* - on which day the maintenance should take place; *At (hour:minute)* - time of the day when maintenance starts; *Maintenance period length* - for how long the maintenance will be active.  When *Every week(s)* parameter is greater than "1", the starting week is the week that the *Active since* time falls on. For examples, see parameter *Daily* description above. |
| *Monthly* | Configure a monthly maintenance period: *Month* - select all months during which the regular maintenance is carried out; *Date: **Day of month*** - select this option if the maintenance should take place on the same date each month (for example, every 1st day of the month), and then select the required day in the field *Day of month* that appears; *Date: **Day of week*** - select this option if the maintenance should take place only on certain days (for example, every first Monday of the month), then select (in the drop-down) the required week of the month (first, second, third, fourth, or last), and then mark the checkboxes for maintenance day(s); *At (hour:minute)* - time of the day when maintenance starts; *Maintenance period length* - for how long the maintenance will be active. |

When creating a maintenance period, the [time zone](../web_interface/time_zone.md) of the user who creates it is used.
However, when recurring maintenance periods (*Daily*, *Weekly*, *Monthly*) are scheduled, the time zone of the Zabbix server is used.
To ensure predictable behavior of recurring maintenance periods, it is required to use a common time zone for all parts of Zabbix.

When done, click *Add* to add the maintenance period to the *Periods* section.

Note that Daylight Saving Time (DST) changes do not affect how long the maintenance will be.
For example, let's say that we have a two-hour maintenance configured that usually starts at 01:00 and finishes at 03:00:

- if after one hour of maintenance (at 02:00) a DST change happens and current time changes from 02:00 to 03:00, the maintenance will continue for one more hour (till 04:00);
- if after two hours of maintenance (at 03:00) a DST change happens and current time changes from 03:00 to 02:00, the maintenance will stop, because two hours have passed;
- if a maintenance period starts during the hour that is skipped by a DST change, then the maintenance will not start.

If a maintenance period is set to "1 day" (the actual period of the maintenance is 24 hours, since Zabbix calculates days in hours), starts at 00:00 and finishes at 00:00 the next day:

- the maintenance will stop at 01:00 the next day if current time changes forward one hour;
- the maintenance will stop at 23:00 that day if current time changes back one hour.

#### Display

##### Displaying hosts in maintenance

An orange wrench icon ![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/configuration/maintenance_wrench_icon.png) next to the host name indicates that this host is in maintenance in:

- *Dashboards*
- *Monitoring* > *Problems*
- *Inventory* > *Hosts* > *Host inventory details*
- *Data collection* > *Hosts* (See *Status* column)

![](https://www.zabbix.com/documentation/current/assets/en/manual/maintenance/maintenance_icon.png)

Maintenance details are displayed when the mouse pointer is positioned over the icon.

Additionally, hosts in maintenance get an orange background in *Monitoring* > *Maps*.

##### Displaying suppressed problems

Normally, problems for hosts in maintenance are suppressed, that is, not displayed in the frontend.

Suppressed problems may also be hidden because they were manually suppressed.

It is possible to display suppressed problems by selecting the *Show suppressed problems* option in these locations:

- *Dashboards* (in *Problem hosts*, *Problems*, *Problems by severity*, *Trigger overview* widget configuration)
- *Monitoring* > *Problems* (in the filter)
- *Monitoring* > *Maps* (in map configuration)
- Frontend [notifications](../web_interface/user_profile/global_notifications.md) (in user profile configuration)

When suppressed problems are displayed, the following icon is shown: ![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/icon_suppressed.png).
If suppression is due to host maintenance, the following icons are shown:

- ![icon_suppression_maintenance.png](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/icon_suppression_maintenance.png) - problem has been suppressed due to host maintenance.
- ![icon_unsuppressed_maintenance.png](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/icon_unsuppressed_maintenance.png) - problem has been unsuppressed after host maintenance.

Hovering over the icon displays more details.
In event details, you can check whether the event was suppressed because of maintenance or suppressed manually.
If both maintenance and manual suppression apply, manual suppression takes priority in the icon color.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/info_suppressed2.png)

#### Calculation of queues during maintenance

Queues displayed in the Zabbix frontend ([Administration > Queue](../web_interface/frontend_sections/administration/queue.md)) are calculated by the Zabbix server.
They do not include items in *No data collection* maintenance, and queue length is always zero for these items, even when their values are delayed.
Delayed items in *With data collection* maintenance are still counted in the queue.

The Zabbix [proxy](../concepts/proxy.md) is not aware of maintenance periods because there is no synchronization of maintenance configuration between the Zabbix server and proxy.
Internal checks calculated on Zabbix proxies (for example, [`zabbix[queue,,]`](../config/items/itemtypes/internal.md#queue) and [`zabbix[stats,,,queue,,]`](../config/items/itemtypes/internal.md#stats.queue)) report delayed items regardless of the maintenance status on the Zabbix server.

As a result, different queue lengths may be reported for the same items in *No data collection* maintenance by the Zabbix frontend and by internal checks on Zabbix proxies.
