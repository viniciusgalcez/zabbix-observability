<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/notifications/action/operation/remote_command | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/notifications/action/operation/remote_command> · Zabbix 8.0 · capturado em 2026-12-18

# Remote commands

### Overview

With remote commands you can define that a certain pre-defined command is automatically executed on the monitored host upon some condition.

Thus remote commands are a powerful mechanism for smart pro-active monitoring.

In the most obvious uses of the feature you can try to:

- Automatically restart some application (web server, middleware, CRM) if it does not respond
- Use IPMI 'reboot' command to reboot some remote server if it does not answer requests
- Automatically free disk space (removing older files, cleaning /tmp) if running out of disk space
- Migrate a VM from one physical box to another depending on the CPU load
- Add new nodes to a cloud environment upon insufficient CPU (disk, memory, whatever) resources

Configuring an action for remote commands is similar to configuring an action for sending a message; the only difference is that Zabbix executes a command instead of sending a message.

Remote commands can be executed by Zabbix server, Zabbix proxy, or Zabbix agent.
Note the following:

- Remote commands on Zabbix agent can be executed directly by Zabbix server or through Zabbix proxy.
- Remote commands executed by Zabbix server are run as described in [Command execution](../../../../appendix/command_execution.md), including exit code checking.
- Remote commands are executed even if the target host is in maintenance mode.

Remote commands are disabled by default on both the Zabbix agent and Zabbix proxy.
They can be enabled as follows:

- For remote commands executed by Zabbix agent, add an `AllowKey=system.run[<command>,*]` or `AllowKeyRegexp=(?s)^system\.run\[<command>,.*\]$` parameter for each allowed command in the [agent configuration](../../../../concepts/agent/agentd_params.md), where `*` matches either execution mode (`wait` or `nowait`).
- For remote commands executed by Zabbix proxy, set the `EnableRemoteCommands` parameter to `1` in the [proxy configuration](../../../../concepts/proxy/proxy_params.md).
  Note that remote commands do not need to be enabled on Zabbix proxy when they are executed by Zabbix agent on a host monitored by the proxy.

Do not use `AllowKey=system.run[*]` unless necessary, as it allows the execution of any command on the host.
For security reasons, it is recommended to allow only exact commands, while `system.run[*]` is denied by default (`DenyKey=system.run[*]`).

See also [Restricting agent checks](../../../items/restrict_checks.md).

##### Remote command limit

Remote command limit after resolving all macros depends on the type of database and character set (non-ASCII characters require more than one byte to be stored):

| Database | Limit in characters | Limit in bytes |
| --- | --- | --- |
| MySQL | 65535 | 65535 |
| PostgreSQL | 65535 | not limited |
| SQLite (only Zabbix proxy) | 65535 | not limited |

Remote command execution output (return value) is limited to 16MB (including trailing whitespace that is truncated).
[IPMI remote command](#ipmi-remote-commands) limit is based on the installed IPMI library.
Note that [database limits](../../../items/item.md#item-data-limits) apply to all remote commands.

#### Configuration

Remote commands executed by Zabbix agent must first be allowed in the [agent configuration](../../../../concepts/agent/agentd_params.md) using the `AllowKey` or `AllowKeyRegexp` parameter.

Make sure that the `AllowKey=system.run[<command>,*]` or `AllowKeyRegexp=(?s)^system\.run\[<command>,.*\]$` parameter is added to the agent configuration for each allowed command to allow its execution in `nowait` mode.
Restart the agent daemon after changing the parameter.

Then, when [configuring a new action](../../action.md#configuring-an-action) in *Alerts* > *Actions* > *Trigger actions*:

1. Define the appropriate conditions, for example, set that the action is activated upon any disaster problems with one of Apache applications.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/notifications/action/conditions_restart.png)

2. In the [*Operations*](../operation.md#configuring-an-operation) tab, click *Add* in the *Operations*, *Recovery operations*, or *Update operations* section.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/notifications/action/operations.png)

3. Select one of the [predefined scripts](remote_command.md#predefined-scripts) from the *Operation* dropdown list and set the *Target list* for the script.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/notifications/action/operation_restart_webserver.png)

#### Predefined scripts

Scripts that are available for action operations (webhook, script, SSH, Telnet, IPMI) are defined in [global scripts](../../../../web_interface/frontend_sections/alerts/scripts.md) with *Action operation* selected as its scope.

For example:

```
sudo /etc/init.d/apache restart 
```

In this case, Zabbix will try to restart an Apache process.
With this command, make sure that the command is executed on Zabbix agent (click the *Zabbix agent* button against *Execute on*).

Note the use of `sudo` - Zabbix user does not have permissions to restart system services by default.
See below for hints on how to configure `sudo`.

Starting with Zabbix agent 7.0, remote commands can also be executed on an agent that is operating in active mode.
Zabbix agent - whether active or passive - should run on the remote host, and executes the commands in background.

Remote commands on Zabbix agent are executed without timeout by the `system.run[,nowait]` key and are not checked for execution results.
On Zabbix server and Zabbix proxy, remote commands are executed with timeout as set in the [`TrapperTimeout`](../../../../concepts/server/server_params.md#trappertimeout) parameter of `zabbix_server.conf` or `zabbix_proxy.conf` file and are [checked](../../../../appendix/command_execution.md#exit-code-checking) for execution results.
For additional information, see [*Script timeout*](../../../../web_interface/frontend_sections/alerts/scripts.md#script-timeout-on-zabbix-agent).

#### Access permissions

Make sure that the 'zabbix' user has execute permissions for configured commands.
One may be interested in using `sudo` to give access to privileged commands.
To configure access, execute as root:

```
visudo
```

Example lines that could be used in `sudoers` file:

```default
# allows 'zabbix' user to run all commands without password.
zabbix ALL=NOPASSWD: ALL

# allows 'zabbix' user to restart apache without password.
zabbix ALL=NOPASSWD: /etc/init.d/apache restart
```

On some systems `sudoers` file will prevent non-local users from executing commands.
To change this, comment out `requiretty` option in `/etc/sudoers`.

#### Remote commands with multiple interfaces

If the target system has multiple interfaces of the selected type (Zabbix agent or IPMI), remote commands will be executed on the default interface.

It is possible to execute remote commands via SSH and Telnet using another interface than the Zabbix agent one.
The available interface to use is selected in the following order:

- Zabbix agent default interface
- SNMP default interface
- JMX default interface
- IPMI default interface

#### IPMI remote commands

For IPMI remote commands the following syntax should be used:

```default
<command> [<value>]
```

where

- <command> - one of IPMI commands without spaces
- <value> - 'on', 'off' or any unsigned integer.
  <value> is an optional parameter.

#### Examples

Examples of [global scripts](../../../../web_interface/frontend_sections/alerts/scripts.md#configuring-a-global-script) that may be used as remote commands in action operations.

**Example 1**

Restart of Windows on certain condition.

In order to automatically restart Windows upon a problem detected by Zabbix, define the following script:

| Script parameter | Value |
| --- | --- |
| *Scope* | 'Action operation' |
| *Type* | 'Script' |
| *Command* | `c:\windows\system32\shutdown.exe -r -f` |

**Example 2**

Restart the host by using IPMI control.

| Script parameter | Value |
| --- | --- |
| *Scope* | 'Action operation' |
| *Type* | 'IPMI' |
| *Command* | reset |

**Example 3**

Power off the host by using IPMI control.

| Script parameter | Value |
| --- | --- |
| *Scope* | 'Action operation' |
| *Type* | 'IPMI' |
| *Command* | power off |
