<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/token/object | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/token/object> · Zabbix 8.0 · capturado em 2026-12-18

# Token object

The following objects are directly related to the `token` API.

### Token

The token object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| tokenid | ID | ID of the token.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* - *required* for update operations |
| name | string | Name of the token.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations |
| description | text | Description of the token. |
| userid | ID | ID of the user that the token has been assigned to.  Default: *current user*.  [Property behavior](../../reference_commentary.md#property-behavior): - *constant* |
| lastaccess | timestamp | Most recent date and time the token was authenticated.  "0" if the token has never been authenticated.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| status | integer | Token status.  Possible values: 0 - *(default)* enabled token; 1 - disabled token. |
| expires\_at | timestamp | Token expiration date and time.  "0" for never-expiring tokens. |
| created\_at | timestamp | Token creation date and time.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| creator\_userid | ID | ID of the user that created the token.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
