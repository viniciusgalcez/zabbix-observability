<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/macros/expression_macros | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/macros/expression_macros> · Zabbix 8.0 · capturado em 2026-12-18

# Expression macros

#### Overview

Expression macros let you perform calculations in fields.

Their value is calculated by first resolving any inner macros and then evaluating the resulting expression.

Syntax:

```
{?EXPRESSION}
```

`EXPRESSION` uses the same syntax and supports the same [functions](../triggers/expression.md#functions) as [trigger expressions](../triggers/expression.md).

Example:

```
{?trendavg(/host/item1,1M:now/M)/trendavg(/host/item1,1M:now/M-1y)*100}
```

For locations that support expression macros, search for "{?EXPRESSION}" in the [supported macro](../../appendix/macros/supported_by_location.md) table.

Notes on usage:

- Use [{FUNCTION.\*}](../../appendix/macros/supported_by_location.md#function-macros) macros to reference function values of trigger expressions/recovery expressions.
- Use [{HOST.HOST<1-9>}](../../appendix/macros/supported_by_location.md#hosthost) and [{ITEM.KEY<1-9>}](../../appendix/macros/supported_by_location.md#itemkey) macros to reference hosts and items.
- In templates, use [{HOST.HOST<1-9>}](../../appendix/macros/supported_by_location.md#hosthost) macros or omit the host altogether for the first hostâfor example, `{?avg(//item1,1h)}`âinstead of template names, as template names are not replaced with host names during [template linking](../templates/linking.md).

```
{?{FUNCTION.VALUE2} - {FUNCTION.VALUE3}}
{?max(/{HOST.HOST}/{ITEM.KEY},3h)}
```

See also [Trigger expression examples](../triggers/trigger_examples.md#compare-longterm-cpu-loads) for an example of using an expression macro in an event name.
