<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/discovery/low_level_discovery/examples/windows_perf_instances | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/discovery/low_level_discovery/examples/windows_perf_instances> · Zabbix 8.0 · capturado em 2026-12-18

# Discovery of Windows performance counter instances

#### Overview

It is possible to discover object instances of Windows performance counters.
This is useful for multi-instance performance counters.

#### Item key

To configure the [discovery rule](../../low_level_discovery.md#discovery-rule), use the Zabbix agent item key [`perf_instance.discovery[object]`](../../../config/items/itemtypes/zabbix_agent/win_keys.md#perf.instance.discovery).

Note that the object name may be localized. For example:

```
perf_instance.discovery[Processor] # The object name is in English.
perf_instance.discovery[Processador] # The object name is in Portuguese.
```

Alternatively, to ensure that the object name is provided in English, independent of OS localization, use the following item:

- `perf_instance_en.discovery[object]`

For example:

```
perf_instance_en.discovery[Processor]
perf_instance_en.discovery[Memory]
```

#### Supported macros

The discovery process will return all instances of the specified object in the `{#INSTANCE}` macro:

```
[
    {"{#INSTANCE}":"0"},
    {"{#INSTANCE}":"1"},
    {"{#INSTANCE}":"_Total"}
]
```

This macro may be used in the prototypes of `perf_counter[]` and `perf_counter_en[]` items.

For example, if the item key used in the discovery rule is `perf_instance.discovery[Processor]`, you may create the following item prototype:

```
perf_counter["\Processor({#INSTANCE})\% Processor Time"]
```

Note:

- If the specified object is not found or does not support variable instances, the discovery item will become NOTSUPPORTED.
- If the specified object supports variable instances but currently does not have any instances, an empty JSON array will be returned.
- Duplicate instances will be skipped.
