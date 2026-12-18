<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/security/access_control | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/security/access_control> · Zabbix 8.0 · capturado em 2026-12-18

# Access control

### Overview

This section contains best practices for setting up access control in a secure way.

#### Principle of least privilege

User accounts, at all times, should run with as few privileges as possible.
This means that user accounts in Zabbix frontend, database users, or the user for Zabbix server/proxy/agent processes should only have the privileges that are essential for performing the intended functions.

Giving extra privileges to the 'zabbix' user will allow it to access configuration files and execute operations that can compromise the infrastructure security.

When configuring user account privileges, Zabbix [frontend user types](../config/users_and_usergroups/permissions.md) should be considered.
Note that although the *Admin* user type has fewer privileges than the *Super Admin* user type, it can still manage configuration and execute custom scripts.

Some information is available even for non-privileged users.
For example, while *Alerts* > *Scripts* is available only for *Super Admin* users, scripts can also be retrieved through Zabbix API.
In this case, limiting script permissions and excluding sensitive information from scripts (for example, access credentials) can help avoid exposing sensitive information available in global scripts.

#### Secure user for Zabbix agent

By default, Zabbix server, proxy, and agent (or agent 2) processes share one `zabbix` user.
To prevent Zabbix agent/agent 2 (running on the same machine as server/proxy) from accessing sensitive details in the server/proxy configuration (for example, database credentials), the agent should be run under a different user:

For Zabbix agent:

1. Create a secure [group and user](../installation/install/sources.md#2-create-user-account) (e.g., `zabbix-agent`).
2. Set this user in the agent configuration file [User](../concepts/agent/agentd_params.md#user) parameter.
3. [Restart agent](../concepts/agent.md#if-installed-as-package) to drop privileges to the new user.

For Zabbix agent 2, the configuration must be applied at the [service](https://www.freedesktop.org/software/systemd/man/latest/systemd.exec.html) level, because the [agent 2 configuration file](../concepts/agent2/agent2_params.md) does not support the `User` parameter.
For an example, see [ZBX-26442](https://support.zabbix.com/browse/ZBX-26442).

#### Revoke write access to SSL configuration (Windows)

If you have compiled Zabbix agent on Windows, with OpenSSL located in an unprotected directory (e.g., `C:\zabbix`, `c:\openssl-64bit`, `C:\OpenSSL-Win64-111-static`, or `C:\dev\openssl`), make sure to revoke write access from non-administrator users to this directory.
Otherwise, the agent loads SSL settings from a path that can be modified by unprivileged users, resulting in a potential security vulnerability.

#### Hardening security of Zabbix components

Some functionality can be switched off to harden the security of Zabbix components:

- Global script execution on Zabbix server can be disabled by setting `EnableGlobalScripts=0` in [server configuration](../concepts/server/server_params.md).
- Global script execution on Zabbix proxy is disabled by default (can be enabled by setting `EnableRemoteCommands=1` in [proxy configuration](../concepts/proxy/proxy_params.md)).
- Global script execution on Zabbix agents is disabled by default (can be enabled by adding an `AllowKey=system.run[<command>,*]` or `AllowKeyRegexp=(?s)^system\.run\[<command>,.*\]$` parameter for each allowed command in [agent configuration](../concepts/agent/agentd_params.md)).
- Access to the configuration of user [HTTP authentication](../web_interface/frontend_sections/users/authentication/http.md) is enabled by default; can be disabled by setting `$ZBX_FEATURE_FLAGS['http_auth_enabled'] = false` in [frontend configuration](../web_interface/frontend_conf_params.md).
- Access to the [modules](../web_interface/frontend_sections/administration/general.md#modules) configuration is enabled by default; can be disabled by setting `$ZBX_FEATURE_FLAGS['modules_config_enabled'] = false` in [frontend configuration](../web_interface/frontend_conf_params.md).
- Editing of specific [media types](../web_interface/frontend_sections/alerts/mediatypes.md) can be restricted by setting `$ZBX_FEATURE_FLAGS['media_type_denylist'] = [<value1>, <value2>, ...]` in [frontend configuration](../web_interface/frontend_conf_params.md).
  Possible values: `'email'`, `'script'`, `'sms'`, `'webhook'`, and `'push'`.
  One or more values can be specified.

Reinstalling the frontend by running `setup.php` is restricted if the `zabbix.conf.php` configuration file exists.

#### UNC path access on Windows by Zabbix agent

Zabbix agents on Windows follow UNC paths (SMB shares like `\\server\share\file.txt`) in items like `vfs.file.*`, `vfs.dir.*`, `modbus.get`, and `perf_counter*`. This can be a security risk in some contexts.

When Windows is asked to access a UNC path, it tries to authenticate on that server.
This means that a malicious request to Zabbix agent can expose the NTLM hash to the requesters server.
Users can mitigate this by configuring the [AllowKey](../concepts/agent/agentd_params_win.md#allowkey), [AllowKeyRegexp](../concepts/agent/agentd_params_win.md#allowkeyregexp), [DenyKey](../concepts/agent/agentd_params_win.md#denykey), and [DenyKeyRegexp](../concepts/agent/agentd_params_win.md#denykeyregexp) configuration parameters as needed.
