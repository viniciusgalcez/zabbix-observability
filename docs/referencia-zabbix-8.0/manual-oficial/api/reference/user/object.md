<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/user/object | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/user/object> · Zabbix 8.0 · capturado em 2026-12-18

# User object

The following objects are directly related to the `user` API.

### User

The user object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| userid | ID | ID of the user.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* - *required* for update operations |
| username | string | User's name.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations - *read-only* for [provisioned users](../../../web_interface/frontend_sections/users/authentication.md#default-authentication) if the user is linked to a [user directory](../userdirectory/object.md) (`userdirectoryid` is set to a valid value that is not "0"), and user directory provisioning status is enabled (`provision_status` of [User directory object](../userdirectory/object.md#user-directory) is set to "1"), and authentication status of all LDAP or SAML provisioning is enabled (`ldap_jit_status` of [Authentication object](../authentication/object.md#authentication) is set to "Enabled for configured LDAP IdPs" or `saml_jit_status` of [Authentication object](../authentication/object.md#authentication) is set to "Enabled for configured SAML IdPs") |
| passwd | string | User's password.  The value of this parameter can be an empty string if the user is linked to a [user directory](../userdirectory/object.md).  [Property behavior](../../reference_commentary.md#property-behavior): - *write-only* |
| roleid | ID | ID of the role of the user.  Note that users without a role can log into Zabbix only using [LDAP](../../../web_interface/frontend_sections/users/authentication/ldap.md) or [SAML](../../../web_interface/frontend_sections/users/authentication/saml.md) authentication, provided their LDAP/SAML information matches the user group mappings configured in Zabbix. |
| attempt\_clock | timestamp | Time of the last unsuccessful login attempt.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| attempt\_failed | integer | Recent failed login attempt count.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| attempt\_ip | string | IP address from where the last unsuccessful login attempt came from.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| autologin | integer | Whether to enable auto-login.  Possible values: 0 - *(default)* auto-login disabled; 1 - auto-login enabled. |
| autologout | string | User session life time. Accepts a number of seconds (e.g., `1`, `60`, `300`), or a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`, `2h`). If set to 0s, the session will never expire.  Default: 15m. |
| default\_maintenance\_period | string | Default maintenance period for a maintenance created via shortcut. Accepts seconds or time unit with suffix (300s, 5m, 1h, 1d, 1w). The given value will be rounded down to whole minutes.  Default: 1h. |
| lang | string | Language code of the user's language, for example, `en_US`.  Default: `default` - system default. |
| name | string | Name of the user. |
| provisioned | integer | Whether the user has been [provisioned](provision.md).  Possible values: 0 - not provisioned; 1 - provisioned.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| refresh | string | Automatic refresh period. Accepts a number of seconds (e.g., `1`, `60`, `300`), or a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`, `1h`).  Default: 30s. |
| rows\_per\_page | integer | Amount of object rows to show per page.  Default: 50. |
| surname | string | Surname of the user. |
| theme | string | User's theme.  Possible values: `default` - *(default)* system default; `blue-theme` - Blue; `blue-classic-theme` - Blue (classic); `dark-theme` - Dark; `dark-blue-theme` - Dark blue; `dark-classic-theme` - Dark (classic); `hc-light` - High-contrast light; `hc-dark` - High-contrast dark. |
| ts\_provisioned | timestamp | Time when the latest [provisioning](provision.md) operation was made.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* - *supported* for *Super admin* type users |
| url | string | URL of the page to redirect the user to after logging in. |
| userdirectoryid | ID | ID of the [user directory](../userdirectory/object.md) that the user in linked to.  Used for provisioning (creating or updating), as well as to login a user that is linked to a user directory.  For login operations the value of this property will have priority over the `userdirectoryid` property of [user groups](../usergroup/object.md#user-group) that the user belongs to.  Default: 0.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* - *supported* for *Super admin* type users |
| timezone | string | User's time zone, for example, `Europe/London`, `UTC`.  Default: `default` - system default.  For the full list of supported time zones please refer to [PHP documentation](https://www.php.net/manual/en/timezones.php). |

### Media

The media object has the following properties.

| Property | Type | Description |
| --- | --- | --- |
| mediaid | ID | ID of the user's media.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| mediatypeid | ID | ID of the media type used by the user's media.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| sendto | string/array | Address, user name or other identifier of the recipient.  If `type` of [Media type](../mediatype/object.md#media-type) is set to "Email" or "Push", values are represented as array. For "Push", the array can contain either a wildcard (`*`), or one or more mobile device IDs.  If `type` of [Media type](../mediatype/object.md#media-type) is set to "Script", "SMS", or "Webhook", value is represented as a string.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| active | integer | Whether the media is enabled.  Possible values: 0 - *(default)* enabled; 1 - disabled. |
| severity | integer | Trigger severities to send notifications about.  Possible bitmap values: 1 - Not classified; 2 - Information; 4 - Warning; 8 - Average; 16 - High; 32 - Disaster.  This is a bitmask field; any sum of possible bitmap values is acceptable (for example, 48 for Average, High, and Disaster).  Default: 63. |
| period | string | Time when the notifications can be sent as a [time period](../../../appendix/time_period.md) or user macros separated by a semicolon.  Default: 1-7,00:00-24:00. |
| provisioned | integer | Whether the user has been [provisioned](provision.md).  Possible values: 0 - not provisioned; 1 - provisioned. |
| userdirectory\_mediaid | ID | User directory media mapping ID for provisioned media.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* - *supported* for *Super admin* type users |
