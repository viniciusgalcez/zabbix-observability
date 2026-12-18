<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/triggers/expression/time | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/triggers/expression/time> · Zabbix 8.0 · capturado em 2026-12-18

# Date and time functions

All functions listed here are supported in:

- [Trigger expressions](../expression.md)
- [Calculated item formulas](../../items/itemtypes/calculated.md)
- [Expression macros](../../macros/expression_macros.md)

Date and time functions cannot be used in the expression by themselves; at least one function from [another group](../expression.md#functions), referencing the host item, must be included in the expression (except the [nodata()](history.md#nodata) function). For detailed information on how date and time functions work within expressions, see [Calculation time](../../triggers.md#calculation-frequency).

The functions are listed without additional information. Click the function to see the full details.

| Function | Description |
| --- | --- |
| [date](#date) | The current date in YYYYMMDD format. |
| [dayofmonth](#dayofmonth) | The day of month in range of 1 to 31. |
| [dayofweek](#dayofweek) | The day of week in range of 1 to 7. |
| [now](#now) | The number of seconds since the Epoch (00:00:00 UTC, January 1, 1970). |
| [time](#time) | The current time in HHMMSS format. |

### Function details

##### date

The current date in YYYYMMDD format.

Example:

```
date()<20220101
```

##### dayofmonth

The day of month in range of 1 to 31.

Example:

```
dayofmonth()=1
```

##### dayofweek

The day of week in range of 1 to 7 (Mon - 1, Sun - 7).

Example (only weekdays):

```
dayofweek()<6
```

Example (only weekend):

```
dayofweek()>5
```

##### now

The number of seconds since the Epoch (00:00:00 UTC, January 1, 1970).

Example:

```
now()<1640998800
```

##### time

The current time in HHMMSS format.

Example (only nighttime, 00:00-06:00):

```
time()<060000
```

See [all supported functions](../expression.md#functions).
