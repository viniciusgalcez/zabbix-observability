<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/apm | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/apm> · Zabbix 8.0 · capturado em 2026-12-18

# APM

### Overview

The *APM* menu is for application performance monitoring (APM) features of Zabbix.
It displays telemetry data that your applications and services send using [OpenTelemetry](https://opentelemetry.io/docs/what-is-opentelemetry/), an open standard for collecting telemetry data.
This data helps you see how requests flow through your applications and services, measure their performance, and find the cause of slow or failed operations.

The menu contains the following sections that correspond to OpenTelemetry [signal types](https://opentelemetry.io/docs/concepts/signals/):

- [Traces](apm/traces.md)
- [Metrics](apm/metrics.md)
- [Logs](apm/logs.md)

Unlike *Monitoring* > [*Latest data*](monitoring/latest_data.md), which displays values collected by Zabbix items, the *APM* sections display telemetry data directly from the data source, so you don't need to create any items.
To display data in the *APM* sections:

1. Make sure that the [php-curl](../../installation/requirements.md#frontend) extension is installed.
2. Specify a telemetry data source in *Administration* > *General* > [*APM*](administration/general.md#apm) (before Zabbix 8.0.1, in the *Administration* > *Data Source* section).
3. Make sure that telemetry data is written to the data source by Zabbix proxy with [APM enabled](../../concepts/proxy/distributed_monitoring.md#adding-proxies), or by an OpenTelemetry collector.
   Note that Zabbix server cannot receive telemetry data; only Zabbix proxy can.

To use telemetry data in triggers or graphs, use the [telemetry query](../../config/items/itemtypes/telemetry_query.md) item.

For a step-by-step example of setting up APM, see [Monitor application performance using OpenTelemetry](../../installation/guides/more/monitor_opentelemetry.md).
