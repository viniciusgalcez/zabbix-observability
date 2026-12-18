<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/authentication/object | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/authentication/object> · Zabbix 8.0 · capturado em 2026-12-18

# Authentication object

The following objects are directly related to the `authentication` API.

### Authentication

The authentication object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| authentication\_type | integer | Default authentication.  Possible values: 0 - *(default)* Internal; 1 - LDAP. |
| http\_auth\_enabled | integer | HTTP authentication.  Possible values: 0 - *(default)* Disabled; 1 - Enabled.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `$ZBX_FEATURE_FLAGS['http_auth_enabled']` is set to `true` in the [frontend configuration file](../../../installation/frontend.md#frontend-configuration-file). |
| http\_login\_form | integer | Default login form.  Possible values: 0 - *(default)* Zabbix login form; 1 - HTTP login form.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `$ZBX_FEATURE_FLAGS['http_auth_enabled']` is set to `true` in the [frontend configuration file](../../../installation/frontend.md#frontend-configuration-file). |
| http\_strip\_domains | string | Domain name to remove.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `$ZBX_FEATURE_FLAGS['http_auth_enabled']` is set to `true` in the [frontend configuration file](../../../installation/frontend.md#frontend-configuration-file). |
| http\_case\_sensitive | integer | HTTP case-sensitive login.  Possible values: 0 - Off; 1 - *(default)* On.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `$ZBX_FEATURE_FLAGS['http_auth_enabled']` is set to `true` in the [frontend configuration file](../../../installation/frontend.md#frontend-configuration-file). |
| ldap\_auth\_enabled | integer | LDAP authentication.  Possible values: 0 - *(default)* Disabled; 1 - Enabled. |
| ldap\_case\_sensitive | integer | LDAP case-sensitive login.  Possible values: 0 - Off; 1 - *(default)* On. |
| ldap\_userdirectoryid | ID | ID of the default user directory for LDAP authentication. Used for user groups with `gui_access` set to LDAP or System default.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `ldap_auth_enabled` is set to "Enabled" |
| saml\_auth\_enabled | integer | SAML authentication.  Possible values: 0 - *(default)* Disabled; 1 - Enabled. |
| saml\_case\_sensitive | integer | SAML case-sensitive login.  Possible values: 0 - Off; 1 - *(default)* On. |
| passwd\_min\_length | integer | Password minimal length requirement.  Possible values range from 1 to 70.  Default: 8. |
| passwd\_check\_rules | integer | Password checking rules.  Possible bitmap values: 0 - Check password length; 1 - Check if password uses uppercase and lowercase Latin letters; 2 - Check if password uses digits; 4 - Check if password uses special characters; 8 - *(default)* Check if password is not in the list of commonly used passwords and does not contain derivations of word "Zabbix" or user's name, last name, or username.  This is a bitmask field; any sum of possible bitmap values is acceptable (for example, 15 for checking all rules). |
| ldap\_jit\_status | integer | Status of LDAP provisioning.  Possible values: 0 - Disabled for configured LDAP IdPs; 1 - Enabled for configured LDAP IdPs. |
| saml\_jit\_status | integer | Status of SAML provisioning.  Possible values: 0 - Disabled for configured SAML IdPs; 1 - Enabled for configured SAML IdPs. |
| jit\_provision\_interval | string | Time interval between JIT provision requests for logged-in user. Accepts a number of seconds (e.g., `3600`), or a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `3600s`, `60m`, `1h`, `1d`, `1M`, `1y`), including support for months and years. Minimum value: 1h.  Default: 1h.  Available only for LDAP provisioning. |
| disabled\_usrgrpid | ID | ID of the user group to assign the deprovisioned user to. The user group must be disabled and cannot be enabled or deleted when configured.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `ldap_jit_status` is set to "Enabled for configured LDAP IdPs", or `saml_jit_status` is set to "Enabled for configured SAML IdPs" |
| mfa\_status | integer | [Multi-factor authentication](../../../web_interface/frontend_sections/users/authentication/mfa.md).  Possible values: 0 - Disabled (for all configured MFA methods); 1 - Enabled (for all configured MFA methods). |
| mfaid | ID | Default [MFA method](../mfa/object.md) for [user groups](../usergroup/object.md#user-group) with MFA enabled.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `mfa_status` is set to "Enabled" |
