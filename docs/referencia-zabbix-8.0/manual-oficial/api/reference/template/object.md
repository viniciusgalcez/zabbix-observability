<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/template/object | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/template/object> · Zabbix 8.0 · capturado em 2026-12-18

# Template object

The following objects are directly related to the `template` API.

### Template

The template object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| templateid | ID | ID of the template.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* - *required* for update operations |
| description | text | Description of the template. |
| host | string | Technical name of the template.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations |
| name | string | Visible name of the template.  Default: `host` property value. |
| readme | text | Template-specific configuration instructions to display in the [Host Wizard](../../../config/hosts/host_wizard.md#configure-host). Supports Markdown formatting. |
| uuid | string | Universal unique identifier, used for linking imported templates to already existing ones. Auto-generated, if not given. |
| vendor\_name | string | Template vendor name.  For create operations, both `vendor_name` and `vendor_version` should be either set or left empty. For update operations, `vendor_version` can be left empty if it has a value in the database. |
| vendor\_version | string | Template vendor version.  For create operations, both `vendor_name` and `vendor_version` should be either set or left empty. For update operations, `vendor_name` can be left empty if it has a value in the database. |
| wizard\_ready | integer | Whether the template is available for selection in the [Host Wizard](../../../config/hosts/host_wizard.md).  Possible values: 0 - *(default)* Not available. 1 - Available. |

### Template tag

The template tag object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| tag | string | Template tag name.  [Property behavior](../../reference_commentary.md#property-behavior): - *required*. |
| value | string | Template tag value. |

### Inherited template tag

The inherited template tag object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| tag | string | Tag name.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* - *required*. |
| value | string | Tag value.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only*. |
| object | integer | Type of object the tag was inherited from.  Possible values: 0 - template.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only*. |
| objectid | ID | ID of the object the tag was inherited from.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only*. |
