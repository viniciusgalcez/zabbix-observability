<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/users/authentication/http | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/users/authentication/http> · Zabbix 8.0 · capturado em 2026-12-18

# HTTP

#### Overview

HTTP or web server-based [authentication](../authentication.md)
(for example: BasicAuthentication, NTLM/Kerberos) can be used to check user names and
passwords. Note that a user must exist in Zabbix as well, however its
Zabbix password will not be used.

Be careful! Make sure that web server
authentication is configured and works properly before switching it
on.

HTTP authentication configuration can be disabled by setting `$ZBX_FEATURE_FLAGS['http_auth_enabled'] = false` in the [frontend configuration file](../../../../installation/frontend.md#frontend-configuration-file) (`zabbix.conf.php`).
In this case, the *HTTP settings* tab with HTTP authentication options will be hidden.

#### Configuration

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/administration/auth_http.png)

Configuration parameters:

| Parameter | Description |
| --- | --- |
| *Enable HTTP authentication* | Mark the checkbox to enable HTTP authentication. Hovering the mouse over  will bring up a hint box warning that in the case of web server authentication, all users (even with [frontend access](../../../../config/users_and_usergroups/usergroup.md#configuration) set to LDAP/Internal) will be authenticated by the web server, not by Zabbix. |
| *Default login form* | Specify whether to direct non-authenticated users to: **Zabbix login form** - standard Zabbix login page. **HTTP login form** - HTTP login page. It is recommended to enable web-server based authentication for the `index_http.php` page only. If *Default login form* is set to 'HTTP login page' the user will be logged in automatically if web server authentication module will set valid user login in the `$_SERVER` variable. Supported `$_SERVER` keys are `PHP_AUTH_USER`, `REMOTE_USER`, `AUTH_USER`. |
| *Remove domain name* | A comma-delimited list of domain names that should be removed from the username. E.g., `comp,any` - if username is 'Admin@any', 'comp\Admin', user will be logged in as 'Admin'; if username is 'notacompany\Admin', login will be denied. |
| *Case-sensitive login* | Unmark the checkbox to disable case-sensitive login for usernames (enabled by default). Disabling case-sensitive login allows, for example, logging in as "admin" even if the Zabbix user is "Admin" or "ADMIN". Please note that if case-sensitive login is disabled and there are multiple Zabbix users with similar usernames (e.g., Admin and admin), the login for those users will always be denied with the following error message: "Authentication failed: supplied credentials are not unique." |

For internal users who are unable to log in using HTTP credentials (with HTTP login form set as default) leading to the 401 error, you may want to add a `ErrorDocument 401 /index.php?form=default` line to basic authentication directives, which will redirect to the regular Zabbix login form.
