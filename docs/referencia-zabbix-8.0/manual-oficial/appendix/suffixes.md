<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/appendix/suffixes | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/appendix/suffixes> · Zabbix 8.0 · capturado em 2026-12-18

# Unit symbols

#### Overview

Working with large values such as 86400, 104857600, or 1000000 can be challenging and can lead to errors.
To simplify configuration and improve readability, Zabbix supports unit symbols (suffixes) that function as value multipliers.

Trigger expressions without suffixes:

```
last(/host/system.uptime)<86400
avg(/host/system.cpu.load,600s)<10
last(/host/vm.memory.size[available])<20971520
```

Trigger expressions with suffixes:

```
last(/host/system.uptime)<1d
avg(/host/system.cpu.load,10m)<10
last(/host/vm.memory.size[available])<20M
```

Suffixes can also simplify the configuration of other entities, such as items, widgets, etc., and help display item values in a human-readable format.

To see if an entity configuration field supports suffixes, always see the relevant page for the entity being configured.

#### Time suffixes

Zabbix frontend supports the following time suffixes in entity configuration:  
**s** - seconds (when used, works the same as the raw value);  
**m** - minutes;  
**h** - hours;  
**d** - days;  
**w** - weeks;  
**M** - months;  
**y** - years.

**M** and **y** are not supported in all contexts; for example, they may be used in [trend functions](../config/triggers/expression/trends.md), [history functions](../config/triggers/expression/history.md), [*Max period for time selector*](../web_interface/frontend_sections/administration/general.md#gui), etc.

Time suffixes are supported only with integer numbers.
For example, 1h is supported, but 1,5h or 1.5h is not supported; use 90m instead.

Months (`M`) and years (`y`) are supported only in:

- time periods of [trend functions](../config/triggers/expression/trends.md), for example, `trendavg(/host/key,1M:now/M)`;
- time shifts and relative time, for example, in history functions (`avg(/host/key,1h:now-1M)`), the [`fmttime`](../config/macros/macro_functions.md) macro function, and the [time period selector](../web_interface/time_period_selector.md) (`now-1M`);
- the *Time filter default period* and *Max period for time selector* fields in [*Administration* > *General* > *GUI*](../web_interface/frontend_sections/administration/general.md#gui);
- the *Provisioning period* field in [LDAP authentication](../web_interface/frontend_sections/users/authentication/ldap.md) settings;
- the *Aggregation interval* field of the [*Graph*](../web_interface/frontend_sections/dashboards/widgets/graph.md) and [*Scatter plot*](../web_interface/frontend_sections/dashboards/widgets/scatter_plot.md) widgets.

In trend function periods, time shifts, and relative time, `M` and `y` are calendar months and years.
In the other fields, `1M` is 30 days and `1y` is 365 days.

#### Memory size suffixes

Zabbix supports the following memory size suffixes:  
**K** - kilobytes  
**M** - megabytes  
**G** - gigabytes  
**T** - terabytes

#### Item value suffixes

Suffixes can also be used to display numeric item values in a human-readable format.

To enable this, use one of the following suffixes in the *Units* field when [configuring an item](../config/items/item.md#configuration):  
**B** - bytes;  
**Bps** - bytes per second;  
**s** - seconds, displayed using up to three largest non-zero time units;  
**uptime** - elapsed time in hh:mm:ss or N days, hh:mm:ss;  
**unixtime** - Unix timestamp, formatted as yyyy.mm.dd hh:mm:ss.

The following additional rules apply to how these suffixes are interpreted and displayed:

- For B and Bps, Zabbix uses base-2 conversion (1K = 1024B), following the [JEDEC](https://en.wikipedia.org/wiki/JEDEC_memory_standards) standard.
- For other units (such as Hz, W, etc.), Zabbix uses base-10 conversion (1K = 1000).
- For s (seconds):
  - The format includes yyy mmm ddd hhh mmm sss ms; only up to three largest non-zero time units are displayed (e.g., 1M 10d 4h).
  - If a unit is zero and between two non-zero units, it is omitted (e.g., 10d 56m instead of 10d 0h 56m).

When *Units* are used, the following multiplier suffixes are automatically applied to item values:  
**K**, **M**, **G**, **T** - kilo, mega, giga, tera;  
**P**, **E**, **Z**, **Y** - peta, exa, zetta, yotta *(these are applied in frontend only).*

To prevent unit conversion, use the `!` prefix (e.g., !B or !s).

The following examples show how received item values are converted based on the specified units:

```
1 B â 1 B
1024 B â 1 KB
1536 B â 1.5 KB
881764 B â 881.76 KB
881764 !B â 881764 B

0.0000155 s â 0.016ms
3470400 s â 1M 10d 4h
2606400 s â 1M 4h
2592000 s â 1M
2592001 s â 1M
2592001 !s â 2592001 s

17764 uptime â 04:56:04
86400 uptime â 1 day, 00:00:00
881764 uptime â 10 days, 04:56:04
32417764 uptime â 375 days, 04:56:04
32417764 !uptime â 32417764 uptime

881764 unixtime â 1970-01-11 04:56:04 AM

17764 Hz â 17.76 KHz
86400 Hz â 86.4 KHz
881764 Hz â 881.76 KHz
32417764 Hz â 32.42 MHz

0 ! â 0
0 !! â 0 !
```

Before Zabbix 4.0, there was a hardcoded unit stoplist consisting of `ms`, `rpm`, `RPM`, `%`.
This stoplist has been deprecated, thus the correct way to prevent converting such units is `!ms`, `!rpm`, `!RPM`, `!%`.
