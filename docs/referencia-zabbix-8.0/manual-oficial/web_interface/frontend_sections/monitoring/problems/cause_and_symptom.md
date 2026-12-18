<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/monitoring/problems/cause_and_symptom | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/monitoring/problems/cause_and_symptom> · Zabbix 8.0 · capturado em 2026-12-18

# Cause and symptom problems

#### Overview

By default, all new problems are classified as cause problems.

It is possible to:

- Manually reclassify certain problems as symptom problems of the cause problem (this page describes the manual approach).
- Use complex event processing to automatically mark first event in a series as cause, the following as symptoms (See *Cause and symptom grouping* in [complex event processing](../../../../events/complex_event_processing.md)).

For example, power outage may be the actual root cause why some host is unreachable or some service is down. In this case, "host is unreachable" and "service is down" problems must be classified as symptom problems of "power outage" - the cause problem.

The cause-symptom hierarchy supports only two levels. A problem that is already a symptom cannot be assigned "subordinate" symptom problems; any problems assigned as symptoms to a symptom problem will become symptoms of the same cause problem.

Only cause problems are counted in problem totals in maps, dashboard widgets such as *Problems by severity* or *Problem hosts*, etc. However, problem ranking does not affect services.

A symptom problem can be linked to only one cause problem. Symptom problems are not automatically resolved, if the cause problem is resolved or closed.

#### Configuration

To manually reclassify a problem as symptom problem, first select it in the list of [problems](../problems.md). One or several problems can be selected.

Then go to the cause problem, and in its context menu click the *Mark selected as symptoms* option.

![cause\_symptom\_conf.png](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/cause_symptom_conf.png)

After that, the selected problems will be updated by the server to symptom problems of the cause problem.

While the status of the problem is being updated, it is displayed in one of two ways:

- A blinking "UPDATING" status is displayed in the Status column;
- A blinking ![icon\_symptom.png](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/icon_symptom.png) or
  ![icon\_cause.png](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/icon_cause.png) icon in the Info column
  (this is in effect if *Problems* only are selected in the filter and thus the Status column is not shown).

#### Display

Symptom problems are displayed below the cause problem and marked accordingly in *Monitoring* > *Problems* (and the *Problems* dashboard widget) - with an icon, smaller font and different background.

![cause\_symptom\_display2.png](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/cause_symptom_display2.png)

In collapsed view, only the cause problem is seen; the existence of symptom problems is indicated by the number in the beginning of the line and the icon for expanding the view.

![cause\_symptom\_display.png](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/cause_symptom_display.png)

It is also possible to additionally display symptom problems in normal font and in their own line. For that select *Show symptoms* in the filter settings or the widget configuration.

#### Reverting to cause problem

A symptom problem can be reverted back to a cause problem. To do that, either:

- click the *Mark as cause* option in the context menu of the symptom problem;
- mark the *Convert to cause* option in to the [problem update](../../../../events/acknowledgment.md#updating-problems) screen and click *Update* (this option will also work if several problems are selected).
