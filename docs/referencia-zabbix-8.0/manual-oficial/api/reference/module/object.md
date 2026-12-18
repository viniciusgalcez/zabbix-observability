<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/module/object | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/module/object> · Zabbix 8.0 · capturado em 2026-12-18

# Module object

The following objects are directly related to the `module` API.

### Module

The module object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| moduleid | ID | ID of the module as stored in the database.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* - *required* for update operations |
| id | string | Unique module ID as defined by a developer in the [`manifest.json`](https://www.zabbix.com/documentation/current/en/devel/modules/file_structure/manifest) file of the module.  Possible values for built-in modules: see property "type" description in [Dashboard widget](../dashboard/object.md#dashboard-widget).  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations |
| relative\_path | string | Path to the directory of the module relative to the directory of the Zabbix frontend.  Possible values: `widgets/*` - for built-in widget modules; `modules/*` - for third-party modules.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations |
| status | integer | Whether the module is enabled or disabled.  Possible values: 0 - *(default)* Disabled; 1 - Enabled. |
| config | object | [Module configuration](../../../extensions/frontendmodules.md). |
