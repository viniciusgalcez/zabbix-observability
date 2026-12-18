<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/templates_out_of_the_box/otlp | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/templates_out_of_the_box/otlp> · Zabbix 8.0 · capturado em 2026-12-18

# OTLP template operation

Zabbix provides a range of ready-to-use templates for collecting and monitoring OpenTelemetry traces, metrics, and logs using [*Telemetry query*](../items/itemtypes/telemetry_query.md) items.

Steps to ensure correct operation of the templates:

1. Check the template's `README` file for any template-specific configuration requirements.
2. Create a host in Zabbix that corresponds to the monitoring target.
3. Ensure the `TelemetryProvider` parameter is configured in the Zabbix [server](../../concepts/server/server_params.md) or Zabbix [proxy](../../concepts/proxy/proxy_params.md) configuration file.
4. [Link the template](../templates/linking.md#linking-a-template) to the created host (if the template is not available in your Zabbix installation, you may need to [import](../templates_out_of_the_box.md#template-upgrade) the template first).
5. If necessary, adjust the values of template-level macros.

A detailed description of templates, including the full list of macros, items, and triggers, is available in the template's `README` file, which you can access by clicking the template name.

The following templates are available:

- [Envoy Proxy by OTLP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/envoy_proxy_otlp/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Generic OpenTelemetry by OTLP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/otlp/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [OpenRouter traces by OTLP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/openrouter/otlp/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Proxmox VE by OTLP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/proxmox/otlp/README.md?at=refs%2Fheads%2Frelease%2F8.0)
