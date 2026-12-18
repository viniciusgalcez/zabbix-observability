<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/apmmetric/object | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/apmmetric/object> · Zabbix 8.0 · capturado em 2026-12-18

# APM metric object

The following objects are directly related to the `apmmetric` API.

Each property, except `type`, contains the value of a column in the metric tables (`otel_metrics_gauge`, `otel_metrics_sum`, `otel_metrics_histogram`, and `otel_metrics_exponential_histogram`) of the [telemetry data source](../../../web_interface/frontend_sections/administration/general.md#apm).
Most properties correspond to the column with the same name (e.g., `metric_name` property corresponds to the `MetricName` column).
Where the names differ, the data source columns are specified in the tables below.
For the list of columns, see [Supported telemetry data columns](../../../config/items/itemtypes/telemetry_query.md#supported-telemetry-data-columns).

### APM metric

The APM metric object represents a data point of a metric (the value, or aggregated values, of a measurement at a specific time).

The APM metric object has the following properties:

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| type | integer | Type of the data point.  Possible values: 0 - Gauge; 1 - Sum; 2 - Histogram; 3 - Exponential histogram.  The type is determined by the table that holds the data point: `otel_metrics_gauge`, `otel_metrics_sum`, `otel_metrics_histogram`, or `otel_metrics_exponential_histogram`.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| resource\_attributes | object | Key-value [resource attributes](https://opentelemetry.io/docs/concepts/resources/) of the data point (e.g., `host.name: eabf8c2a5ddc`).  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| resource\_schema\_url | string | URL, if any, of the OpenTelemetry [schema](https://opentelemetry.io/docs/specs/otel/schemas/) of the resource attributes.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| scope\_name | string | Name of the [instrumentation scope](https://opentelemetry.io/docs/concepts/instrumentation-scope/) that produced the data point.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| scope\_version | string | Version, if any, of the instrumentation scope.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| scope\_attributes | object | Key-value attributes of the instrumentation scope.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| scope\_schema\_url | string | URL, if any, of the OpenTelemetry [schema](https://opentelemetry.io/docs/specs/otel/schemas/) of the instrumentation scope and its attributes.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| service\_name | string | Name of the service that produced the data point (e.g., `zabbix-frontend`), taken from the OpenTelemetry `service.name` resource attribute.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| metric\_name | string | Name of the metric that the data point belongs to (e.g., `http.server.request.duration`).  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| metric\_description | string | Description, if any, of the metric.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| metric\_unit | string | Unit, if any, of the metric values (e.g., `s` or `By`; see [UCUM](https://ucum.org/)).  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| attributes | object | Key-value [data point attributes](https://opentelemetry.io/docs/specs/otel/metrics/data-model/#metric-points) (e.g., `http.request.method: POST`).  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| start\_time\_unix | integer | Unix time (in nanoseconds) when the measurement period of the data point started.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| time\_unix | integer | Unix time (in nanoseconds) of the data point. For *Sum*, *Histogram*, and *Exponential histogram* data points, this is the end of the measurement period.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| value | float | Value of the data point. Applies to *Gauge* and *Sum* data points.  Default: `0`.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| flags | integer | Bitmask of data point flags. If the least significant bit is set (value `1`), no value was recorded for the data point.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| exemplars | array | Array of [exemplar](#exemplar) objects, that is, individual measurements kept as examples, with the trace and span during which they were recorded.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| aggregation\_temporality | integer | How the values of the data point are aggregated over time. Applies to *Sum*, *Histogram*, and *Exponential histogram* data points.  Possible values: 0 - *(default)* Unspecified; 1 - Delta (aggregated over the period since the previous data point); 2 - Cumulative (aggregated over the period since `start_time_unix`).  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| is\_monotonic | boolean | Whether the sum can only increase or stay the same over time. Applies to *Sum* data points.  Default: `false`.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| count | integer | Number of measurements in the data point. Applies to *Histogram* and *Exponential histogram* data points.  Default: `0`.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| sum | float | Sum of all measurements in the data point. Applies to *Histogram* and *Exponential histogram* data points.  Default: `0`.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| bucket\_counts | array | Array of integers with the number of measurements in each histogram bucket. The buckets are defined by `explicit_bounds`. Applies to *Histogram* data points.  Default: `[]`.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| explicit\_bounds | array | Array of floats with the boundaries between histogram buckets. Applies to *Histogram* data points.  Default: `[]`.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| min | float | Smallest of the measurements in the data point. Applies to *Histogram* and *Exponential histogram* data points.  Default: `0`.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| max | float | Largest of the measurements in the data point. Applies to *Histogram* and *Exponential histogram* data points.  Default: `0`.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| scale | integer | Scale of the exponential histogram, which determines the bucket boundaries and resolution. A higher scale gives narrower buckets and finer resolution; a lower scale gives wider buckets and coarser resolution. Applies to *Exponential histogram* data points.  Default: `0`.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| zero\_count | integer | Number of measurements in the zero bucket of the exponential histogram. Applies to *Exponential histogram* data points.  Default: `0`.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| positive\_bucket\_counts | array | Array of integers with the number of positive measurements in each exponential histogram bucket. The bucket boundaries are determined by `scale`; the index of the first bucket is set in `positive_offset`. Applies to *Exponential histogram* data points.  Default: `[]`.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| positive\_offset | integer | Index of the first bucket in `positive_bucket_counts`. Applies to *Exponential histogram* data points.  Default: `0`.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| negative\_bucket\_counts | array | Array of integers with the number of negative measurements in each exponential histogram bucket. The bucket boundaries are determined by `scale`; the index of the first bucket is set in `negative_offset`. Applies to *Exponential histogram* data points.  Default: `[]`.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| negative\_offset | integer | Index of the first bucket in `negative_bucket_counts`. Applies to *Exponential histogram* data points.  Default: `0`.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |

#### Exemplar

The exemplar object has the following properties:

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| traceid | string | ID, if any, of the trace during which the measurement was recorded. Data source column: `Exemplars.TraceId`. |
| spanid | string | ID, if any, of the span during which the measurement was recorded. Data source column: `Exemplars.SpanId`. |
| value | float | Value of the measurement. Data source column: `Exemplars.Value`. |
| time\_unix | integer | Unix time (in nanoseconds) when the measurement was recorded. Data source column: `Exemplars.TimeUnix`. |
| filtered\_attributes | object | Key-value attributes of the measurement that are not included in the `attributes` of the data point. Data source column: `Exemplars.FilteredAttributes`. |
