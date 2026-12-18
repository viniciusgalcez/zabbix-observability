<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/triggers | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/triggers> · Zabbix 8.0 · capturado em 2026-12-18

# Problem detection with triggers

Problem detection in Zabbix is based on **triggers**.

A trigger describes the problem condition, allowing Zabbix to react if the problem happens.

The full workflow of problem detection is:

1. Make sure you have an [item](items.md) collecting data.
2. Define the trigger for this item. Without a trigger, Zabbix just collects data, but never reacts on it.
3. Observe detected problems:

   - In *Monitoring* > *[Problems](../web_interface/frontend_sections/monitoring/problems.md)*
   - In the *Problems* [widget](../web_interface/frontend_sections/dashboards/widgets/problems.md)
4. Receive notifications, execute remote commands (if defined).

Note that official Zabbix templates contain pre-defined triggers.
See guide for applying template to [monitor Linux](../installation/guides/monitor_linux.md).

#### What is a "trigger"?

A trigger describes the *problem condition*, by means of the [trigger expression](triggers/expression.md).

The problem condition, when it occurs in real life, is when the trigger "fires" (a problem is created in Zabbix).

The problem condition can be based on the latest value, the average value, a discovered string, and many other [functions](triggers/expression.md#functions). Triggers cannot be created for items returning values with the binary or JSON [data type](items/item.md#configuration).

A simple trigger expression calculates the function (for example, **`max()`** for the maximum value) for the data specified in parentheses (typically data item and time window), and then compares this calculation to a threshold.

For example:

```default
max(/host/vfs.fs.size[/,free],5m)<10G
```

This trigger fires if free [disk space](items/itemtypes/zabbix_agent.md#vfs.fs.size), measured over 5 minutes, has constantly been under 10 GB.

A trigger may have the following states:

| Trigger state | Description | In Zabbix |
| --- | --- | --- |
| **OK** | Trigger expression has evaluated to "0" (or FALSE) | No problem created Problem is resolved (if existed) |
| **Problem** | Trigger expression has evaluated to "1" (or TRUE) | Problem is created |

Sometimes the trigger expression evaluation is not possible for some reason. See [Unknown expression state](triggers/expression.md#unknown-expression-state).

Other resources:

- [Trigger examples](triggers/trigger_examples.md)
- [Configuring a trigger](triggers/trigger.md)
- [Best practices](triggers/best_practices.md)

#### Calculation frequency

A trigger is recalculated every time Zabbix server receives a **new value** that is part of the expression.
When a new value is received, each function that is included in the expression is recalculated (not just the one that received the new value).

In addition, a trigger is recalculated every 30 seconds (by the history syncer) if the expression contains either:

- [Date and time](triggers/expression/time.md) functions
- [nodata()](triggers/expression/history.md#nodata) function

While many trigger functions use item value [history](items/history_and_trends.md) data, [trend](triggers/expression/trends.md) functions use trend data.
Triggers with trend functions are also evaluated on a schedule, once per the smallest time unit used in the time shifts of their trend functions (for example, once per day for `now/d`).
These scheduled evaluations run even if no new values are received.
To avoid load peaks, they are spread over a time window; the exact time within the window depends on the trigger ID.

| Time shift rounded to | Scheduled evaluation time (Zabbix server local time) |
| --- | --- |
| hour (`/h`) | 10â20 minutes past each hour |
| day (`/d`) | 00:10â01:10 every day |
| week (`/w`) | 00:10â11:10 every Monday |
| month (`/M`) | 00:10â23:10 on the first day of each month |
| year (`/y`) | 00:10â23:10 on January 1 |
