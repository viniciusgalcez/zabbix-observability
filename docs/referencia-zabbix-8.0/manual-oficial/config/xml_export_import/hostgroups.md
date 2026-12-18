<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/xml_export_import/hostgroups | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/xml_export_import/hostgroups> · Zabbix 8.0 · capturado em 2026-12-18

# Host groups

#### Overview

In the frontend, host groups can be [exported](../xml_export_import.md) only with host export.
When a host is exported, all groups it belongs to are exported with it automatically.

API allows exporting host groups independently of hosts.

#### Export format

```
   host_groups:
    - uuid: 6f6799aa69e844b4b3918f779f2abf08
      name: 'Zabbix servers'
```

#### Exported elements

| Element | Type | Description |
| --- | --- | --- |
| uuid | string | Unique identifier for this host group. |
| name | string | Group name. |
