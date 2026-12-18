<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/items/itemtypes/telemetry_query | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/items/itemtypes/telemetry_query> · Zabbix 8.0 · capturado em 2026-12-18

# Telemetry query

This item type lets you retrieve or aggregate telemetry data.
Telemetry data is used for application performance monitoring ([APM](../../../web_interface/frontend_sections/apm.md)), which helps you see how requests flow through your applications and services, measure their performance, and find the cause of slow or failed operations.

Telemetry data comes in three types: traces (the path that a request takes through your applications and services), metrics (measurements, such as response time), and logs (text records of events).
By using the telemetry query item, you can, for example, find all traces where a service returned an error, get the average response time from your metrics, or search your logs for a specific error message.

When you configure a telemetry query item, you define a set of instructions (a query) that tells Zabbix which telemetry data to ask for, how to filter it, and how to aggregate it.
When the item check is executed, Zabbix sends this query to the telemetry data source and retrieves the result based on the query.

To use this item, specify the [telemetry data source](../../../web_interface/frontend_sections/administration/general.md#apm) and set the `StartTelemetryQueryPollers` parameter in the [Zabbix server](../../../concepts/server/server_params.md#starttelemetryquerypollers) or [Zabbix proxy](../../../concepts/proxy/proxy_params.md#starttelemetryquerypollers) configuration, depending on which of them monitors the item's host.

For an example of creating telemetry query items, see [Monitor application performance using OpenTelemetry](../../../installation/guides/more/monitor_opentelemetry.md#step-7-create-items-and-triggers-from-telemetry-data).

### Configuration

When [creating an item](../item.md), set its type to *Telemetry query*:

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/items/itemtypes/configuration_item_telemetry_query.png)

| Parameter | Description |
| --- | --- |
| *Name* | See [parameters](../item.md#configuration) common to all items. |
| *Type* | Select *Telemetry query*. |
| *Key* | See [parameters](../item.md#configuration) common to all items. |
| *Type of information* |
| *Category* | Select the [signal](https://opentelemetry.io/docs/concepts/signals/) type that you want to query: *Traces*, *Metrics*, or *Logs*. |
| *Metric points* | Select the [metric point](https://opentelemetry.io/docs/specs/otel/metrics/data-model/#metric-points) type that you want to query: *Sum*, *Gauge*, *Histogram*, or *Exponential histogram*.  This parameter is available if *Category* is set to *Metrics*. |
| *Columns* | Add [telemetry data columns](#supported-telemetry-data-columns) that you want to query. For columns that hold key-value pairs, also enter the key name. The records from these columns will be included in the item value as is. |
| *Aggregated columns* | Add [telemetry data columns](#supported-telemetry-data-columns) that you want to query, and how to calculate a value from their records: **Function** - select the function to apply to the column records: *min*, *max*, *avg*, *count*, *sum*, or *percentile*. **Percentage** - enter the percentile to calculate from the column records (if *Function* is set to *percentile*). **Column** - select the column to calculate from (if *Function* is not set to *count*). **Alias** - enter a unique name for the calculated value, used to identify it in the item value. |
| *Type of calculation* | Select how to evaluate the conditions set in the *Conditions* parameter below: **And/Or** - all conditions must be met; conditions with the same *Type* and *Attribute key* are combined with *Or*. **And** - all conditions must be met. **Or** - at least one condition must be met. **Custom expression** - conditions must be met as specified in the formula, for example, `A and (B or C)`.  This parameter is available if you have set two or more conditions. |
| *Conditions* | Add conditions for filtering [telemetry data column](#supported-telemetry-data-columns) records: **Type** - select the telemetry data column that the condition will apply to. **Attribute key** - enter the key that the condition will apply to (if *Type* is set to a column with key-value pairs). **Operator** - select the comparison to use (see below) between the record's value and *Attribute value*. **Attribute value** - enter the value to compare the record's value against (if *Operator* is not set to *Exists*).  For columns that hold text values, you can use these operators: **Equals** - match records that equal *Attribute value* (case-sensitive). **Does not equal** - match records that do not equal *Attribute value* (case-sensitive). **Contains** - match records that contain *Attribute value* (case-sensitive). **Does not contain** - match records that do not contain *Attribute value* (case-sensitive).  For columns that hold numeric values, you can use these operators: **Equals** - match records that equal *Attribute value*. **Does not equal** - match records that do not equal *Attribute value*. **Is greater than or equals** - match records that are greater than or equal to *Attribute value*. **Is less than or equals** - match records that are less than or equal to *Attribute value*.  For columns that hold key-value pairs, you can use these operators: **Equals** - match records where *Attribute key* exists and its value equals *Attribute value* (case-sensitive). **Does not equal** - match records where *Attribute key* exists and its value does not equal *Attribute value* (case-sensitive). **Exists** - match records where *Attribute key* exists (case-sensitive).  If *Type* is set to a column that holds text or numeric values, the condition will apply to the column's record; if the column holds an array of values, the condition will match the record if at least one value in the array meets the condition.  If *Type* is set to a column that holds key-value pairs, the condition will apply to the value of the key specified in *Attribute key*; if the column holds an array of key-value pairs, the condition will match the record if at least one pair with the specified *Attribute key* meets the condition.  *Attribute key* and *Attribute value* support [user macros](../../macros/user_macros.md), and [LLD macros](../../macros/lld_macros.md) in item and LLD rule prototypes. |
| *Units* | See [parameters](../item.md#configuration) common to all items. |
| *Update interval* |
| *Custom intervals* |
| *Time shift* | Enter the minimum time between the end of the [query time range](#query-time-range) and the current time.  Supports a number of seconds (e.g., `1`, `60`, `300`), a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`, `2h`, `1d`), or [user macros](../../macros/user_macros.md). |
| *Lookback limit* | Enter how far back (before the end of the [query time range](#query-time-range)) to start the query time range if: - There is no previous query to continue from (e.g., on the item's first run). - Continuing from the previous query would make the query time range longer than *Lookback limit* (e.g., because Zabbix server was down).  Supports a number of seconds (e.g., `1`, `60`, `300`), a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`, `2h`, `1d`), or [user macros](../../macros/user_macros.md).  If this item's host becomes monitored by a different entity (e.g., a different proxy from a [proxy group](../../../concepts/proxy/ha.md)), the item may no longer know when the previous query ended. This can cause duplicate values. |
| *Granularity* | Enter the length of a bucket that the [query time range](#query-time-range) is split into.  Supports a number of seconds (e.g., `1`, `60`, `300`), a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`, `2h`, `1d`), or [user macros](../../macros/user_macros.md).  The value cannot be longer than *Lookback limit*. |
| *Timeout* | See [parameters](../item.md#configuration) common to all items. |
| *History* |
| *Trends* |
| *Value mapping* |
| *Populates host inventory field* |
| *Description* |
| *Enabled* |

### Query time range

When a telemetry query item check is executed, the item queries data for a specific time range:

- The query time range usually starts where the previous query's time range ended (with exceptions, see examples below).
- The query time range ends at most *Time shift* before the current time.
- The query time range is split into buckets of *Granularity* length (it contains only whole buckets; remaining time is queried after).

Depending on the parameter values, the query time ranges of consecutive item checks can follow each other (tumbling aggregation), overlap (hopping aggregation), or leave gaps (hopping aggregation with gaps).
The examples below assume that item checks are executed on time, every *Update interval*.
Delayed or [manually executed](../check_now.md) checks may leave gaps or overlaps.

**Tumbling aggregation** occurs if *Update interval* is not shorter than *Granularity* and not longer than *Lookback limit*.
For example, with *Update interval* set to `1m`, *Time shift* to `15s`, *Lookback limit* to `10m`, and *Granularity* to `15s`, each query time range is 1 minute long and split into four 15-second buckets:

```default
                                                   Time shift (15s)        Time shift (15s)
      11:58:00                11:59:00             |  12:00:00 (Check 1)   |  12:01:00 (Check 2)
      â                       â                    â  â                    â  â
| 15s | 15s | 15s | 15s | 15s | 15s | 15s | 15s | 15s | 15s | 15s | 15s | 15s | 15s |
                        |<------ Range 1 ------>|<------ Range 2 ------>|
```

**Hopping aggregation** occurs if *Granularity* is longer than *Update interval*.
For example, with *Update interval* set to `1m`, *Time shift* to `15s`, *Lookback limit* to `10m`, and *Granularity* to `2m`, each query time range is 2 minutes long (one bucket) and overlaps with the previous one by 1 minute:

```default
                                                   Time shift (15s)        Time shift (15s)
      11:58:00                11:59:00             |  12:00:00 (Check 1)   |  12:01:00 (Check 2)
      â                       â                    â  â                    â  â
| 15s | 15s | 15s | 15s | 15s | 15s | 15s | 15s | 15s | 15s | 15s | 15s | 15s | 15s |
|<------------------ Range 1 ------------------>|                       |
                        |<------------------ Range 2 ------------------>|
```

**Hopping aggregation with gaps** occurs if *Update interval* is longer than *Lookback limit*.
For example, with *Update interval* set to `1m`, *Time shift* to `15s`, *Lookback limit* to `45s`, and *Granularity* to `15s`, each query time range is 45 seconds long (three buckets) and leaves a 15-second gap after the previous one:

```default
                                                   Time shift (15s)        Time shift (15s)
      11:58:00                11:59:00             |  12:00:00 (Check 1)   |  12:01:00 (Check 2)
      â                       â                    â  â                    â  â
| 15s | 15s | 15s | 15s | 15s | 15s | 15s | 15s | 15s | 15s | 15s | 15s | 15s | 15s |
                              |<--- Range 1 --->|     |<--- Range 2 --->|
```

When configuring the query time range, consider the following:

- In most cases, set *Update interval*, *Lookback limit*, and *Granularity* to the same value (e.g., `1m`).
  Equal *Lookback limit* and *Granularity* make each check query a single bucket, and an equal *Update interval* makes consecutive query time ranges follow each other without overlaps or gaps.
- Set *Time shift* to cover the delay before telemetry data is written to the data source.
  Otherwise, the item may query a time range before all of its data is written, and the missing data may not be queried again.
- Set *Lookback limit* longer than *Update interval* only if the item must query the data it missed (e.g., while Zabbix server was down).
  A longer *Lookback limit* may reduce performance when the item uses it, especially when the telemetry data source holds a large amount of data (e.g., over a million records per hour).

### Supported telemetry data columns

This section lists the columns supported in these item [parameters](#configuration): *Columns*, *Aggregated columns*, and *Conditions*.
These are the columns used by ClickHouse to store telemetry data, following the OpenTelemetry [ClickHouse exporter](https://github.com/open-telemetry/opentelemetry-collector-contrib/blob/main/exporter/clickhouseexporter/README.md) schema.

To determine which operators you can use in *Conditions*, see the *Values* column in the tables below.

Select the *Category*:

- [Traces](#traces)
- [Metrics: Sum](#metrics-sum)
- [Metrics: Gauge](#metrics-gauge)
- [Metrics: Histogram](#metrics-histogram)
- [Metrics: Exponential histogram](#metrics-exponential-histogram)
- [Logs](#logs)

#### Traces

| Column | Values | *Columns* | *Aggregated columns* | *Conditions* |
| --- | --- | --- | --- | --- |
| Duration | Numeric | â | â | â |
| Events.Attributes | Key-value pairs (array) | â | â | â |
| Events.Name | Text (array) | â | â | â |
| ParentSpanId | Text | â | â | â |
| ResourceAttributes | Key-value pairs | â | â | â |
| ScopeName | Text | â | â | â |
| ScopeVersion | Text | â | â | â |
| ServiceName | Text | â | â | â |
| SpanAttributes | Key-value pairs | â | â | â |
| SpanId | Text | â | â | â |
| SpanKind | Text | â | â | â |
| SpanName | Text | â | â | â |
| StatusCode | Text | â | â | â |
| StatusMessage | Text | â | â | â |
| Timestamp | Numeric (time) | â | â | â |
| TraceId | Text | â | â | â |
| TraceState | Text | â | â | â |

#### Metrics: Sum

| Column | Values | *Columns* | *Aggregated columns* | *Conditions* |
| --- | --- | --- | --- | --- |
| AggregationTemporality | Numeric | â | â | â |
| Attributes | Key-value pairs | â | â | â |
| Exemplars.FilteredAttributes | Key-value pairs (array) | â | â | â |
| Exemplars.Value | Numeric (array) | â | â | â |
| Flags | Numeric | â | â | â |
| IsMonotonic | Numeric (1 or 0) | â | â | â |
| MetricDescription | Text | â | â | â |
| MetricName | Text | â | â | â |
| MetricUnit | Text | â | â | â |
| ResourceAttributes | Key-value pairs | â | â | â |
| ResourceSchemaUrl | Text | â | â | â |
| ScopeAttributes | Key-value pairs | â | â | â |
| ScopeDroppedAttrCount | Numeric | â | â | â |
| ScopeName | Text | â | â | â |
| ScopeSchemaUrl | Text | â | â | â |
| ScopeVersion | Text | â | â | â |
| ServiceName | Text | â | â | â |
| StartTimeUnix | Numeric (time) | â | â | â |
| TimeUnix | Numeric (time) | â | â | â |
| Value | Numeric | â | â | â |

#### Metrics: Gauge

| Column | Values | *Columns* | *Aggregated columns* | *Conditions* |
| --- | --- | --- | --- | --- |
| Attributes | Key-value pairs | â | â | â |
| Exemplars.FilteredAttributes | Key-value pairs (array) | â | â | â |
| Exemplars.Value | Numeric (array) | â | â | â |
| Flags | Numeric | â | â | â |
| MetricDescription | Text | â | â | â |
| MetricName | Text | â | â | â |
| MetricUnit | Text | â | â | â |
| ResourceAttributes | Key-value pairs | â | â | â |
| ResourceSchemaUrl | Text | â | â | â |
| ScopeAttributes | Key-value pairs | â | â | â |
| ScopeDroppedAttrCount | Numeric | â | â | â |
| ScopeName | Text | â | â | â |
| ScopeSchemaUrl | Text | â | â | â |
| ScopeVersion | Text | â | â | â |
| ServiceName | Text | â | â | â |
| StartTimeUnix | Numeric (time) | â | â | â |
| TimeUnix | Numeric (time) | â | â | â |
| Value | Numeric | â | â | â |

#### Metrics: Histogram

| Column | Values | *Columns* | *Aggregated columns* | *Conditions* |
| --- | --- | --- | --- | --- |
| AggregationTemporality | Numeric | â | â | â |
| Attributes | Key-value pairs | â | â | â |
| Count | Numeric | â | â | â |
| Exemplars.FilteredAttributes | Key-value pairs (array) | â | â | â |
| Exemplars.Value | Numeric (array) | â | â | â |
| Flags | Numeric | â | â | â |
| Max | Numeric | â | â | â |
| MetricDescription | Text | â | â | â |
| MetricName | Text | â | â | â |
| MetricUnit | Text | â | â | â |
| Min | Numeric | â | â | â |
| ResourceAttributes | Key-value pairs | â | â | â |
| ResourceSchemaUrl | Text | â | â | â |
| ScopeAttributes | Key-value pairs | â | â | â |
| ScopeDroppedAttrCount | Numeric | â | â | â |
| ScopeName | Text | â | â | â |
| ScopeSchemaUrl | Text | â | â | â |
| ScopeVersion | Text | â | â | â |
| ServiceName | Text | â | â | â |
| StartTimeUnix | Numeric (time) | â | â | â |
| Sum | Numeric | â | â | â |
| TimeUnix | Numeric (time) | â | â | â |

#### Metrics: Exponential histogram

| Column | Values | *Columns* | *Aggregated columns* | *Conditions* |
| --- | --- | --- | --- | --- |
| AggregationTemporality | Numeric | â | â | â |
| Attributes | Key-value pairs | â | â | â |
| Count | Numeric | â | â | â |
| Exemplars.FilteredAttributes | Key-value pairs (array) | â | â | â |
| Exemplars.Value | Numeric (array) | â | â | â |
| Flags | Numeric | â | â | â |
| Max | Numeric | â | â | â |
| MetricDescription | Text | â | â | â |
| MetricName | Text | â | â | â |
| MetricUnit | Text | â | â | â |
| Min | Numeric | â | â | â |
| NegativeOffset | Numeric | â | â | â |
| PositiveOffset | Numeric | â | â | â |
| ResourceAttributes | Key-value pairs | â | â | â |
| ResourceSchemaUrl | Text | â | â | â |
| Scale | Numeric | â | â | â |
| ScopeAttributes | Key-value pairs | â | â | â |
| ScopeDroppedAttrCount | Numeric | â | â | â |
| ScopeName | Text | â | â | â |
| ScopeSchemaUrl | Text | â | â | â |
| ScopeVersion | Text | â | â | â |
| ServiceName | Text | â | â | â |
| StartTimeUnix | Numeric (time) | â | â | â |
| Sum | Numeric | â | â | â |
| TimeUnix | Numeric (time) | â | â | â |
| ZeroCount | Numeric | â | â | â |

#### Logs

| Column | Values | *Columns* | *Aggregated columns* | *Conditions* |
| --- | --- | --- | --- | --- |
| Body | Text | â | â | â |
| EventName | Text | â | â | â |
| LogAttributes | Key-value pairs | â | â | â |
| ResourceAttributes | Key-value pairs | â | â | â |
| ResourceSchemaUrl | Text | â | â | â |
| ScopeAttributes | Key-value pairs | â | â | â |
| ScopeName | Text | â | â | â |
| ScopeSchemaUrl | Text | â | â | â |
| ScopeVersion | Text | â | â | â |
| SpanId | Text | â | â | â |
| ServiceName | Text | â | â | â |
| SeverityNumber | Numeric | â | â | â |
| SeverityText | Text | â | â | â |
| Timestamp | Numeric (time) | â | â | â |
| TraceFlags | Numeric | â | â | â |
| TraceId | Text | â | â | â |
