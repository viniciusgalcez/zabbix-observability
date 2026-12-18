<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/xml_export_import/templategroups | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/xml_export_import/templategroups> · Zabbix 8.0 · capturado em 2026-12-18

# Template groups

#### Overview

In the frontend, template groups can be [exported](../xml_export_import.md) only with template export.
When a template is exported, all groups it belongs to are exported with it automatically.

API allows exporting template groups independently of templates.

#### Export format

```
  template_groups:
    - uuid: 36bff6c29af64692839d077febfc7079
      name: 'Network devices'
```

#### Exported elements

| Element | Type | Description |
| --- | --- | --- |
| uuid | string | Unique identifier for this template group. |
| name | string | Group name. |
