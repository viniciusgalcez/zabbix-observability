<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/usergroup/object | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/usergroup/object> · Zabbix 8.0 · capturado em 2026-12-18

# User group object

The following objects are directly related to the `usergroup` API.

### User group

The user group object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| usrgrpid | ID | ID of the user group.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* - *required* for update operations |
| name | string | Name of the user group.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations |
| debug\_mode | integer | Whether debug mode is enabled or disabled.  Possible values: 0 - *(default)* disabled; 1 - enabled. |
| gui\_access | integer | Frontend authentication method of the users in the group.  Possible values: 0 - *(default)* use the system default authentication method; 1 - use internal authentication; 2 - use LDAP authentication; 3 - disable access to the frontend. |
| mfa\_status | integer | Whether MFA is enabled or disabled for the users in the group.  Possible values: 0 - disabled (for all configured MFA methods); 1 - enabled (for all configured MFA methods). |
| mfaid | ID | [MFA method](../mfa/object.md) used for the users in the group.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* for *Super admin* type users - *supported* if `mfa_status` of [Authentication object](../authentication/object.md#authentication) is set to "Enabled" |
| proxy\_mode | integer | Mode for handling access to proxies that are not included in proxy groups.  Possible values: 0 - Deny list; 1 - *(default)* Allow list.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* for *Super admin* type users. |
| proxy\_group\_mode | integer | Mode for handling access to proxy groups (and their proxies).  Possible values: 0 - Deny list; 1 - *(default)* Allow list.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* for *Super admin* type users. |
| users\_status | integer | Whether the user group is enabled or disabled. For [deprovisioned](../../../web_interface/frontend_sections/users/authentication.md#configuration) users, the user group cannot be enabled.  Possible values: 0 - *(default)* enabled; 1 - disabled. |
| userdirectoryid | ID | ID of the user directory used for authentication.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* for *Super admin* type users - *supported* if `gui_access` is set to "use the system default authentication method" or "use LDAP authentication" |

### Permission

The permission object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| id | ID | ID of the host group or template group to add permission to.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| permission | integer | Access level to the host group or template group.  Possible values: 0 - access denied; 2 - read-only access; 3 - read-write access.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations |

### Tag-based permission

The tag-based permission object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| groupid | ID | ID of the host group to add permission to.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| tag | string | Tag name. |
| value | string | Tag value. |

### APM-based permission

The APM-based permission object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| key | string | APM resource attribute key.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| value | string | APM resource attribute value. |
| signal\_type | integer | APM resource attribute category.  Possible values: -1 - *(default)* All; 0 - Traces; 1 - Metrics; 2 - Logs. |
