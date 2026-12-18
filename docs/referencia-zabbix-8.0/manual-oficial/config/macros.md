<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/macros | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/macros> · Zabbix 8.0 · capturado em 2026-12-18

# Macros

#### Overview

Zabbix supports a number of built-in macros which may be used in various
situations. These macros are variables, identified by a specific syntax:

```
{MACRO} 
```

Macros resolve to a specific value depending on the context.

Effective use of macros allows you to save time and make Zabbix configuration more transparent.

In one of typical uses, a macro may be used in a template. Thus a
trigger on a template may be named "Processor load is too high on
{HOST.NAME}". When the template is applied to the host, such as Zabbix
server, the name will resolve to "Processor load is too high on Zabbix
server" when the trigger is displayed in the Monitoring section.

Macros may be used in item key parameters.
A macro may be used for only a part of the parameter, for example, `item.key[server_{HOST.HOST}_local]`.
Double-quoting the parameter is not necessary as Zabbix will take care of any ambiguous special symbols, if present in the resolved macro.

There are other types of macros in Zabbix.

Zabbix supports the following macros:

- `{MACRO}` - built-in macro (see [full list](../appendix/macros/supported_by_location.md))
- `{<macro>.<func>(<params>)}` - macro [functions](macros/macro_functions.md)
- `{$MACRO}` - [user-defined macro](macros/user_macros.md), optionally [with context](macros/user_macros_context.md)
- `{#MACRO}` - macro for [low-level discovery](macros/lld_macros.md)
- `{?EXPRESSION}` - [expression macro](macros/expression_macros.md)
