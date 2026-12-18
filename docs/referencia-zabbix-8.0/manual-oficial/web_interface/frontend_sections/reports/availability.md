<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/reports/availability | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/reports/availability> · Zabbix 8.0 · capturado em 2026-12-18

# Availability report

#### Overview

In *Reports > Availability report*, you can see what proportion of time each trigger has been in the problem/OK state.

For each state, a percentage of time is displayed, making it easy to determine the availability of various elements on your system.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/availability_host.png)

In the dropdown in the upper-right corner, you can choose the selection mode - whether to display triggers by hosts or by triggers belonging to a template.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/availability_trigger.png)

The name of the trigger is a link to the latest events of that trigger.

#### Using filter

The filter can help narrow down the number of hosts and/or triggers displayed.
For better search performance, data is searched with macros unresolved.

The filter is located below the *Availability report* section name.
It can be opened and collapsed by clicking the *Filter* tab on the right.

##### Filtering by trigger template

In *By trigger template* mode, results can be filtered by one or several of the parameters listed below.

| Parameter | Description |
| --- | --- |
| *Template group* | Filter hosts by triggers that are inherited from templates belonging to the selected template group. Specifying a parent template group implicitly selects all nested template groups. |
| *Template* | Filter hosts by triggers that are inherited from the selected template, including nested templates. If a nested template has its own triggers, those triggers will not be displayed. |
| *Template trigger* | Filter hosts by the selected trigger. Other triggers of the filtered hosts will not be displayed. |
| *Host group* | Filter hosts belonging to the selected host group. |

##### Filtering by host

In *By host* mode, results can be filtered by host or host group.
Specifying a parent host group implicitly selects all nested host groups.

#### Time period selector

The [time period selector](../../time_period_selector.md) allows you to select commonly used time periods with one click.
The selector can be expanded and collapsed by clicking the *Time period* tab next to the filter.

Clicking *Show* in the *Graph* column displays availability information in a bar graph where
each bar represents a passed week of the current year.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/availability_bar.png)

The green of a bar stands for OK time and red - for problem time.

#### Effect of maintenance periods

[Maintenance](../../../events/maintenance.md) does not automatically exclude time from the availability report.
Only maintenance [configured](../../../events/maintenance.md#configuration) as *No data collection* stops polling (so no problems are generated) and therefore leaves the availability percentage unchanged for affected triggers.
