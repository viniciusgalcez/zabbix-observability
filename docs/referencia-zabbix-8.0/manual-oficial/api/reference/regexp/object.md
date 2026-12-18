<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/regexp/object | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/regexp/object> · Zabbix 8.0 · capturado em 2026-12-18

# Regular expression object

The following objects are directly related to the `regexp` API.

### Regular expression

The global regular expression object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| regexpid | ID | ID of the regular expression.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* - *required* for update operations |
| name | string | Name of the regular expression.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations |
| description | text | Description of the regular expression |
| test\_string | string | Test string |

### Expressions

The expressions object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| expression | string | Regular expression.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| expression\_type | integer | Type of Regular expression.  Possible values: 0 - Contains string; 1 - Contains any substring from list; 2 - Does not contain string; 3 - Matches regular expression; 4 - Does not match regular expression.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| exp\_delimiter | string | Expression delimiter.  Default value: `","`.  Possible values: `","` or `"."`, or `"/"`.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `expression_type` is set to *Contains any substring from list*. |
| case\_sensitive | integer | Case sensitivity.  Default value: `0`.  Possible values: 0 - Case insensitive; 1 - Case sensitive. |
