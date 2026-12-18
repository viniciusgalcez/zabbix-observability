<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/apmspan/object | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/apmspan/object> · Zabbix 8.0 · capturado em 2026-12-18

# APM span object

The following objects are directly related to the `apmspan` API.

Each property contains the value of a column in the `otel_traces` table of the [telemetry data source](../../../web_interface/frontend_sections/administration/general.md#apm).
For the list of columns, see [Supported telemetry data columns](../../../config/items/itemtypes/telemetry_query.md#traces).

### APM span

The APM span object represents a span (a single operation within a [trace](../apmtrace/object.md), such as an HTTP request, a database query, or a function call).

Spans form a hierarchy, starting from the root span, which represents the first operation of the request.
Every other span is a child span of the span during which its operation was started.

The APM span object has the following properties:

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| timestamp | integer | Unix time (in nanoseconds) when the span started.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| traceid | string | ID of the trace that the span belongs to.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| spanid | string | ID of the span.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| parent\_spanid | string | ID of the parent span. Empty if the span has no parent span.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| trace\_state | string | Additional data, if any, that tracing tools attach to the trace (see [W3C Trace Context](https://www.w3.org/TR/trace-context/#tracestate-header)).  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| span\_name | string | Name of the operation that the span represents (e.g., `mysqli_query`).  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| span\_kind | string | Role of the span.  Possible values: `Unspecified` - span kind is not specified; `Internal` - operation performed within an application; `Server` - handling of an incoming request; `Client` - outgoing request; `Producer` - creation of an asynchronous operation (e.g., sending a message); `Consumer` - processing of an asynchronous operation.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| service\_name | string | Name of the service that produced the span (e.g., `zabbix-frontend`), taken from the OpenTelemetry `service.name` resource attribute.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| resource\_attributes | object | Key-value [resource attributes](https://opentelemetry.io/docs/concepts/resources/) of the span (e.g., `host.name: eabf8c2a5ddc`).  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| scope\_name | string | Name of the [instrumentation scope](https://opentelemetry.io/docs/concepts/instrumentation-scope/) that produced the span.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| scope\_version | string | Version of the instrumentation scope.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| span\_attributes | object | Key-value [span attributes](https://opentelemetry.io/docs/concepts/signals/traces/#attributes) of the span (e.g., `db.system: mysql`).  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| duration | integer | Nanoseconds of the duration of the span.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| status\_code | string | Status of the operation that the span represents.  Possible values: `Unset` - no explicit status has been assigned to the span; `Ok` - the operation was completed successfully; `Error` - the operation was completed with an error.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| status\_message | string | Additional information, if any, about the status of the span.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| events | array | Array of [event](../apmtrace/object.md#event) objects of the span, that is, notable points in time during the operation (e.g., exceptions).  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| links | array | Array of [link](../apmtrace/object.md#link) objects of the span, which point to related spans in the same or another trace.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
