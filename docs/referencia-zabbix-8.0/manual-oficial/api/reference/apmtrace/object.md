<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/apmtrace/object | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/apmtrace/object> · Zabbix 8.0 · capturado em 2026-12-18

# APM trace object

The following objects are directly related to the `apmtrace` API.

Each property, except `duration`, `span_count`, `error_count`, and `has_root_span`, contains the value of a column in the `otel_traces` table of the [telemetry data source](../../../web_interface/frontend_sections/administration/general.md#apm).
Most properties correspond to the column with the same name (e.g., `span_name` property corresponds to the `SpanName` column).
Where the names differ, the data source columns are specified in the tables below.
For the list of columns, see [Supported telemetry data columns](../../../config/items/itemtypes/telemetry_query.md#traces).

### APM trace

The APM trace object represents a trace (the path that a request takes through your applications and services).
A trace consists of one or more [spans](../apmspan/object.md); each span represents a single operation.

The APM trace object is based on the representative span of the trace.
The representative span is the root span (a span that starts the trace and has no parent span; if there are several, the one with the earliest start time) or, if the trace has no root span, the span with the earliest start time.
A trace may also have no root span, for example, if the root span has not been written to the data source yet, or if it is not sent to the data source.

The APM trace object has the following properties:

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| timestamp | integer | Unix time (in nanoseconds) when the representative span started.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| traceid | string | ID of the trace, shared by all spans that belong to the trace.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| spanid | string | ID of the representative span.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| trace\_state | string | Additional data, if any, that tracing tools attach to the trace (see [W3C Trace Context](https://www.w3.org/TR/trace-context/#tracestate-header)).  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| span\_name | string | Name of the operation that the representative span represents (e.g., `POST /zabbix.php`).  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| span\_kind | string | Role of the representative span.  Possible values: `Unspecified` - span kind is not specified; `Internal` - operation performed within an application; `Server` - handling of an incoming request; `Client` - outgoing request; `Producer` - creation of an asynchronous operation (e.g., sending a message); `Consumer` - processing of an asynchronous operation.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| service\_name | string | Name of the service that produced the representative span (e.g., `zabbix-nginx`), taken from the OpenTelemetry `service.name` resource attribute.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| resource\_attributes | object | Key-value [resource attributes](https://opentelemetry.io/docs/concepts/resources/) of the representative span (e.g., `host.name: eabf8c2a5ddc`).  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| scope\_name | string | Name of the [instrumentation scope](https://opentelemetry.io/docs/concepts/instrumentation-scope/) that produced the representative span.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| scope\_version | string | Version of the instrumentation scope.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| span\_attributes | object | Key-value [span attributes](https://opentelemetry.io/docs/concepts/signals/traces/#attributes) of the representative span (e.g., `http.method: POST`).  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| duration | integer | Duration of the trace, in nanoseconds, from the earliest start to the latest end of all [spans](../apmspan/object.md) of the trace.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| status\_code | string | Status of the operation that the representative span represents.  Possible values: `Unset` - no explicit status has been assigned to the representative span; `Ok` - the operation was completed successfully; `Error` - the operation was completed with an error.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| status\_message | string | Additional information, if any, about the status of the representative span.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| events | array | Array of [event](#event) objects of the representative span, that is, notable points in time during the operation (e.g., exceptions).  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| links | array | Array of [link](#link) objects of the representative span, which point to related spans in the same or another trace.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| span\_count | integer | Total number of spans in the trace.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| error\_count | integer | Number of spans in the trace with `status_code` set to `Error`.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| has\_root\_span | integer | Whether the trace has a root span.  Possible values: `0` - the trace has no root span; the representative span is the span with the earliest start time; `1` - the trace has at least one root span; the representative span is a root span.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |

#### Event

The event object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| timestamp | integer | Unix time (in nanoseconds) when the event occurred. Data source column: `Events.Timestamp` |
| name | string | Name of the event. Data source column: `Events.Name` |
| attributes | object | Key-value attributes with additional information, if any, about the event. Data source column: `Events.Attributes` |

#### Link

The link object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| traceid | string | ID of the trace that contains the linked span. Data source column: `Links.TraceId` |
| spanid | string | ID of the linked span. Together with `traceid`, uniquely identifies the linked span. Data source column: `Links.SpanId` |
| trace\_state | string | Trace state, if any, of the linked span (see [W3C Trace Context](https://www.w3.org/TR/trace-context/#tracestate-header)). Data source column: `Links.TraceState` |
| attributes | object | Key-value attributes with additional information about the link. Data source column: `Links.Attributes` |
