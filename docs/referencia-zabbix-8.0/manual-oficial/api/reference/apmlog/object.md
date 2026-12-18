<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/apmlog/object | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/apmlog/object> · Zabbix 8.0 · capturado em 2026-12-18

# APM log object

The following objects are directly related to the `apmlog` API.

Each property contains the value of the column with the same name in the `otel_logs` table of the [telemetry data source](../../../web_interface/frontend_sections/administration/general.md#apm) (e.g., `severity_text` contains the value of `SeverityText`).
For the list of columns, see [Supported telemetry data columns](../../../config/items/itemtypes/telemetry_query.md#logs).

### APM log

The APM log object represents a log record (a text record of an event, such as a failed payment or a database timeout).
A log record contains information about an event that occurred at a specific time, including its severity, message, and attributes.
If a log record was produced during an operation that is part of a [trace](../apmtrace/object.md), it also contains the IDs of that trace and span.

The APM log object has the following properties:

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| timestamp | integer | Unix time (in nanoseconds) when the event occurred.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| traceid | string | ID, if any, of the [trace](../apmtrace/object.md) during which the log record was produced.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| spanid | string | ID, if any, of the [span](../apmspan/object.md) during which the log record was produced.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| trace\_flags | integer | Trace flags of the trace context of the log record, as a bitmask. If the least significant bit is set (value `1`), the trace is sampled.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| severity\_text | string | Severity level of the log record, as provided by the application (e.g., `INFO`, `WARN`, or `ERROR`).  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| severity\_number | integer | Severity level of the log record, as a [number](https://opentelemetry.io/docs/specs/otel/logs/data-model/#field-severitynumber).  Possible values: 0 - UNSPECIFIED; 1-4 - TRACE; 5-8 - DEBUG; 9-12 - INFO; 13-16 - WARN; 17-20 - ERROR; 21-24 - FATAL.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| service\_name | string | Name of the service that produced the log record (e.g., `zabbix-frontend`), taken from the OpenTelemetry `service.name` resource attribute.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| body | string | Message of the log record.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| resource\_schema\_url | string | URL, if any, of the OpenTelemetry [schema](https://opentelemetry.io/docs/specs/otel/schemas/) of the resource attributes.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| resource\_attributes | object | Key-value [resource attributes](https://opentelemetry.io/docs/concepts/resources/) of the log record (e.g., `host.name: eabf8c2a5ddc`).  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| scope\_schema\_url | string | URL, if any, of the OpenTelemetry [schema](https://opentelemetry.io/docs/specs/otel/schemas/) of the instrumentation scope and its attributes.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| scope\_name | string | Name of the [instrumentation scope](https://opentelemetry.io/docs/concepts/instrumentation-scope/) that produced the log record.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| scope\_version | string | Version, if any, of the instrumentation scope.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| scope\_attributes | object | Key-value attributes of the instrumentation scope.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| log\_attributes | object | Key-value [log attributes](https://opentelemetry.io/docs/specs/otel/logs/data-model/#field-attributes) of the log record (e.g., `log.file.path: /var/log/zabbix/zabbix_frontend.log`).  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| event\_name | string | Name, if any, of the event type that the log record represents.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
