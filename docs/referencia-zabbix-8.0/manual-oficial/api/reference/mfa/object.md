<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/mfa/object | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/mfa/object> · Zabbix 8.0 · capturado em 2026-12-18

# MFA object

The following objects are directly related to the `mfa` API.

### MFA

The MFA (Multi-Factor Authentication) object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| mfaid | ID | ID of the MFA method.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* - *required* for update operations |
| type | integer | Type of the MFA method.  Possible values: 1 - TOTP (Time-based One-Time Passwords); 2 - Duo Universal Prompt. |
| name | string | Unique name of the MFA method.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations |
| hash\_function | integer | Type of the hash function for generating TOTP codes.  Possible values: 1 - SHA-1; 2 - SHA-256; 3 - SHA-512.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "TOTP" |
| code\_length | integer | Verification code length.  Possible values: 6 - 6-digit long; 8 - 8-digit long.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "TOTP" |
| api\_hostname | string | API hostname provided by the Duo authentication service.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "Duo Universal Prompt" |
| clientid | string | Client ID provided by the Duo authentication service.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "Duo Universal Prompt" |
| client\_secret | string | Client secret provided by the Duo authentication service.  [Property behavior](../../reference_commentary.md#property-behavior): - *write-only* - *required* if `type` is set to "Duo Universal Prompt" |
