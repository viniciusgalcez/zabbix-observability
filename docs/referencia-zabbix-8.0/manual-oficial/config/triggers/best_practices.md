<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/triggers/best_practices | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/triggers/best_practices> · Zabbix 8.0 · capturado em 2026-12-18

# Best practices for triggers

Triggers are a powerful tool, but they can also create undesired alert noise. To see more real signals, and less noise, follow these tips:

1. Desensitize triggers. Instead of alerting on the latest value (too high/too low), analyze the average for an extended period by using functions like **`avg`**, **`min`**, and **`max`**.
2. Consider using the **`percentile`** function (set it to 95% or 5%) in triggers, if you want to avoid alerts on random spikes and drops.
3. Use [hysteresis](#hysteresis) to avoid trigger flappingâfrequent changes of trigger state (OK â Problem). A continuum for the problem state can be defined by adding a recovery expression (a separate condition for problem resolution).
4. Use trigger [dependencies](best_practices/dependencies.md) to avoid alerts, which are not related to the root cause.
5. Use trigger [severity](best_practices/severity.md) to alert on the more serious problems only.
6. Define [maintenance](../../events/maintenance.md) windows.

#### Hysteresis

Sometimes an interval is needed between problem and recovery states, rather than a simple threshold.
For example, if we want to define a trigger that reports a problem when server room temperature goes above 20Â°C and we want it to stay in the problem state until the temperature drops below 15Â°C, a simple trigger threshold at 20Â°C will not be enough.

Instead, we need to define a trigger expression for the problem event first (temperature above 20Â°C).
Then we need to define an additional recovery condition (temperature below 15Â°C).
This is done by defining a *Recovery expression* when [configuring](trigger.md) a trigger.

In this case, problem recovery requires two conditions:

- The problem expression (temperature above 20Â°C) has to evaluate to FALSE
- The recovery expression (temperature below 15Â°C) has to evaluate to TRUE

The recovery expression being TRUE alone does not resolve a problem if the problem expression is still TRUE!

**Example**

Temperature in server room is too high.

Problem expression:

```default
last(/server/temp)>20
```

Recovery expression:

```default
last(/server/temp)<=15
```

It is unproductive to use the {TRIGGER.VALUE} macro in a recovery expression because this expression is only evaluated when the trigger is in the "Problem" state. Consequently, {TRIGGER.VALUE} will always resolve to "1" (which indicates a "Problem" state) while evaluating the expression.
