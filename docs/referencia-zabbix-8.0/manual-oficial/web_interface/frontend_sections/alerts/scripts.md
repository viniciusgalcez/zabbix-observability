<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/alerts/scripts | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/alerts/scripts> · Zabbix 8.0 · capturado em 2026-12-18

# Scripts

### Overview

In the *Alerts* > *Scripts* section user-defined global scripts can be configured and maintained.

This menu is available to [SuperAdmin](../../../config/users_and_usergroups/permissions.md) user type users only.

Global scripts, depending on the configured scope and also user permissions, are available for execution:

- From the [host menu](../../menu/host_menu.md) in various frontend locations (*Dashboard*, *Problems*, *Latest data*, *Maps*, etc.).
- From the [event menu](../../menu/event_menu.md).
- Can be run as an action [operation](../../../config/notifications/action/operation.md).

The scripts are executed by Zabbix agent, Zabbix server (proxy) or Zabbix server only.
See also [Command execution](../../../appendix/command_execution.md).

Remote commands are disabled by default on both the Zabbix agent and Zabbix proxy.
They can be enabled as follows:

- For remote commands executed by Zabbix agent, add an `AllowKey=system.run[<command>,*]` or `AllowKeyRegexp=(?s)^system\.run\[<command>,.*\]$` parameter for each allowed command in the [agent configuration](../../../concepts/agent/agentd_params.md), where `*` matches either execution mode (`wait` or `nowait`).
- For remote commands executed by Zabbix proxy, set the `EnableRemoteCommands` parameter to `1` in the [proxy configuration](../../../concepts/proxy/proxy_params.md).
  Note that remote commands do not need to be enabled on Zabbix proxy when they are executed by Zabbix agent on a host monitored by the proxy.

Do not use `AllowKey=system.run[*]` unless necessary, as it allows the execution of any command on the host.
For security reasons, it is recommended to allow only exact commands, while `system.run[*]` is denied by default (`DenyKey=system.run[*]`).

Global script execution on Zabbix server can be disabled by setting `EnableGlobalScripts=0` in [server configuration](../../../concepts/server/server_params.md).
For new installations starting with Zabbix 7.0, global script execution on Zabbix server is disabled by default.

A listing of existing scripts with their details is displayed.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/scripts.png)

Displayed data:

| Column | Description |
| --- | --- |
| *Name* | Name of the script. Clicking the script name opens the [script configuration form](#configuring-a-global-script). |
| *Scope* | Scope of the script - action operation, manual host action or manual event action. This setting determines where the script is available - in remote commands of action [operations](../../../config/notifications/action/operation.md), from the [host menu](../../menu/host_menu.md), or from the [event menu](../../menu/event_menu.md) respectively. |
| *Used in actions* | All actions where the script is used are displayed, preceded by the total number of these actions. Clicking the action name opens the [action configuration form](../../../config/notifications/action.md#configuring-an-action). If the user has no permissions to the action, the name is not clickable. |
| *Type* | Script type is displayed - *URL*, *Webhook*, *Script*, *SSH*, *Telnet* or *IPMI* command. |
| *Execute on* | It is displayed whether the script will be executed on Zabbix agent, Zabbix proxy or server, or Zabbix server only. |
| *Commands* | All commands to be executed within the script are displayed. Nothing is displayed here for webhooks. |
| *User group* | The user group that the script is available to is displayed (or *All* for all user groups). |
| *Host group* | The host group that the script is available for is displayed (or *All* for all host groups). |
| *Host access* | The permission level for the host group is displayed - *Read* or *Write*. Only users with the required permission level will have access to executing the script. |

To configure a new script, click the *Create script* button in the upper-right corner.

##### Mass editing options

A button below the list offers one mass-editing option:

- *Delete* - delete the scripts

To use this option, mark the checkboxes before the respective scripts and click *Delete*.

##### Using filter

You can use the filter to display only the scripts you are interested in.
For better search performance, data is searched with macros unresolved.

The *Filter* link is available above the list of scripts.
If you click it, a filter becomes available where you can filter scripts by name and scope.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/script_filter.png)

#### Configuring a global script

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/script.png)

It is recommended to use [macro functions](../../../config/macros/macro_functions.md) instead of plain macros in global scripts to enhance security, as macros are not automatically escaped.

Script attributes:

| Parameter | | Description |
| --- | --- | --- |
| *Name* | | Unique name of the script. E.g., `Clear /tmp filesystem` |
| *Scope* | | Scope of the script - action operation, manual host action or manual event action. This setting determines where the script can be used - in remote commands of action [operations](../../../config/notifications/action/operation.md), from the [host menu](../../menu/host_menu.md) or from the [event menu](../../menu/event_menu.md) respectively. Setting the scope to 'Action operation' makes the script available for all users with access to *Alerts* > *Actions*. If a script is actually used in an action, its scope cannot be changed away from 'action operation'. **Macro support** The scope affects the range of available macros. For example, user-related macros (`{USER.*}`) are supported in scripts to allow passing information about the user that launched the script. However, they are not supported if the script scope is action operation, as action operations are executed automatically. A `{MANUALINPUT}` macro allows you to specify manual input at script execution time. It is supported for manual host action and manual event action scripts. To find out which other macros are supported, do a search for 'Trigger-based notifications and commands/Trigger-based commands', 'Manual host action scripts' and 'Manual event action scripts' in the [supported macro](../../../appendix/macros/supported_by_location.md) table. Note that if a macro may resolve to a value with spaces (for example, host name), don't forget to quote as needed. |
| *Menu path* | | The desired menu path to the script. For example, `Default` or `Default/`, will display the script in the respective directory. Menus can be nested, e.g., `Main menu/Sub menu1/Sub menu2`. When accessing scripts through the host/event menu in monitoring sections, they will be organized according to the given directories. This field is displayed only if 'Manual host action' or 'Manual event action' is selected as *Scope*. |
| *Type* | | Click the respective button to select script type: **URL**, **Webhook**, **Script**, **SSH**, **Telnet** or **[IPMI](../../../config/notifications/action/operation/remote_command.md#ipmi-remote-commands)** command.  The type **URL** is available only when 'Manual host action' or 'Manual event action' is selected as *Scope*. |
|  | Script type: **URL** | |
| *URL* | Specify the URL for quick access from the [host menu](../../menu/host_menu.md) or [event menu](../../menu/event_menu.md). [Macros](../../../appendix/macros/supported_by_location.md) and custom [user macros](../../../config/macros/user_macros.md) are supported. Macro support depends on the scope of the script (see *Scope* above). Use the {MANUALINPUT} macro in this field to be able to specify manual input at script execution time, for example: `http://{MANUALINPUT}/zabbix/zabbix.php?action=dashboard.view` Macro values must not be URL-encoded. |
| *Open in new window* | Determines whether the URL should be opened in a new or the same browser tab. |
|  | Script type: **Webhook** | |
| *Parameters* | Specify the webhook variables as attribute-value pairs. See also: [Webhook](../../../config/notifications/media/webhook.md) media configuration. [Macros](../../../appendix/macros/supported_by_location.md) and custom [user macros](../../../config/macros/user_macros.md) are supported in parameter values. Macro support depends on the scope of the script (see *Scope* above). |
| *Script* | Enter the JavaScript code in the modal editor that opens when clicking in the parameter field or on the pencil icon next to it. Macro support depends on the scope of the script (see *Scope* above). See also: [Webhook](../../../config/notifications/media/webhook.md) media configuration, [Additional Javascript objects](../../../config/items/preprocessing/javascript/javascript_objects.md). |
| *Timeout* | JavaScript execution timeout (1-60s, default 30s). [Time suffixes](../../../appendix/suffixes.md#time-suffixes) are supported (e.g., `30s`, `1m`). |
|  | Script type: **Script** | |
| *Execute on* | Click the respective button to execute the shell script on: **Zabbix agent** - the script will be executed by Zabbix agent (if the system.run item is [allowed](../../../config/items/restrict_checks.md)) on the host **Zabbix proxy or server** - the script will be executed by Zabbix proxy or server - depending on whether the host is monitored by proxy or server. It will be executed on the proxy if enabled by [EnableRemoteCommands](../../../concepts/proxy/proxy_params.md#enableremotecommands). It will be executed on the server if global scripts are enabled by the [EnableGlobalScripts](../../../concepts/server/server_params.md#enableglobalscripts) server parameter. **Zabbix server** - the script will be executed by Zabbix server only. This option will not be available if global scripts are disabled by the [EnableGlobalScripts](../../../concepts/server/server_params.md#enableglobalscripts) server parameter. |
| *Commands* | Enter full path to the commands to be executed within the script. Macro support depends on the scope of the script (see *Scope* above). Custom [user macros](../../../config/macros/user_macros.md) are supported. |
|  | Script type: **SSH** | |
| *Authentication method* | Select authentication method - password or public key. |
| *Username* | Enter the username. |
| *Password* | Enter the password. This field is available if 'Password' is selected as the authentication method. |
| *Public key file* | Enter the path to the public key file. This field is available if 'Public key' is selected as the authentication method. |
| *Private key file* | Enter the path to the private key file. This field is available if 'Public key' is selected as the authentication method. |
| *Passphrase* | Enter the passphrase. This field is available if 'Public key' is selected as the authentication method. |
| *Port* | Enter the remote SSH service port on the target host that Zabbix will connect to. |
| *Commands* | Enter the commands. Macro support depends on the scope of the script (see *Scope* above). Custom [user macros](../../../config/macros/user_macros.md) are supported. |
|  | Script type: **Telnet** | |
| *Username* | Enter the username. |
| *Password* | Enter the password. |
| *Port* | Enter the remote Telnet service port on the target host that Zabbix will connect to. |
| *Commands* | Enter the commands. Macro support depends on the scope of the script (see *Scope* above). Custom [user macros](../../../config/macros/user_macros.md) are supported. |
|  | Script type: **IPMI** | |
| *Command* | Enter the IPMI command. Macro support depends on the scope of the script (see *Scope* above). Custom [user macros](../../../config/macros/user_macros.md) are supported. |
| *Description* | | Enter a description for the script. |
| *Host group* | | Select the host group that the script will be available for (or *All* for all host groups). |
| *User group* | | Select the user group that the script will be available to (or *All* for all user groups). This field is displayed only if 'Manual host action' or 'Manual event action' is selected as *Scope*. |
| *Required host permissions* | | Select the permission level for the host group - *Read* or *Write*. Only users with the required permission level will have access to executing the script. This field is displayed only if 'Manual host action' or 'Manual event action' is selected as *Scope*. |
| *Advanced configuration* | | Click the *Advanced configuration* header to display [advanced configuration](#advanced-configuration) options. This field is displayed only if 'Manual host action' or 'Manual event action' is selected as *Scope*. |

#### Advanced configuration

Advanced configuration options are available in a collapsible *Advanced configuration* section:

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/script_advanced.png)

| Parameter | Description |
| --- | --- |
| *Enable user input* | Mark the checkbox to enable manual user input before executing the script. Manual user input will replace the {MANUALINPUT} macro value in the script. See also: [Manual user input](#manual-user-input). |
| *Input prompt* | Enter custom text prompting for custom user input. This text will be displayed above the input field in the *Manual input* popup. To see a preview of the *Manual input* popup, click *Test user input*. The preview also allows you to test if the input string complies with the input validation rule (see parameters below). Macro and user macro support depends on the scope of the script (see *Scope* in general script configuration parameters). |
| *Input type* | Select the manual input type: **String** - single string; **Dropdown** - value is selected from multiple dropdown options. |
| *Dropdown options* | Enter unique values for the user input dropdown in a comma-delimited list. To include an empty option in the dropdown, add an extra comma at the beginning, middle, or end of the list. This field is displayed only if 'Dropdown' is selected as *Input type*. |
| *Default input string* | Enter the default string for user input (or none). This field will be validated against the regular expression provided in the *Input validation rule* field. The value entered here will be displayed by default in the *Manual input* popup. This field is displayed only if 'String' is selected as *Input type*. |
| *Input validation rule* | Enter a regular expression to validate the user input string. This field is displayed only if 'String' is selected as *Input type*. |
| *Enable confirmation* | Mark the checkbox to display a confirmation message before executing the script. This feature might be especially useful with potentially dangerous operations (like a reboot script) or ones that might take a long time. |
| *Confirmation text* | Enter custom confirmation text for the confirmation popup enabled with the checkbox above (for example, *Remote system will be rebooted. Are you sure?*). To see how the text will look like, click *Test confirmation* next to the field. [Macros](../../../appendix/macros/supported_by_location.md) and custom [user macros](../../../config/macros/user_macros.md) are supported. *Note:* the macros will not be expanded when testing the confirmation message. |

If both manual user input and a confirmation message are configured, they will be displayed in consecutive popup windows.

#### Manual user input

Manual user input allows a custom parameter to be supplied on each execution of the script.
This saves the necessity to create multiple similar user scripts with only a single parameter difference.

For example, you may want to supply a different integer or a different URL address to the script during execution.

To enable manual user input:

- use the {MANUALINPUT} macro in the script (commands, script, script parameter) where required; or in the URL field of URL scripts;
- in [advanced script configuration](#advanced-configuration), enable manual user input and configure input options.

With user input enabled, before script execution, a *Manual input* popup will appear to the user asking to supply a custom value.
The supplied value will replace {MANUALINPUT} in the script.

Depending on the configuration, the user will be asked to enter a string value:

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/manual_input_field.png)

Or select the value from a dropdown of pre-determined options:

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/manual_input_field2.png)

Manual user input is available only for scripts where the scope is 'Manual host action' or 'Manual event action'.

#### Script execution and result

Scripts run by Zabbix server are executed in the order described in the [command execution page](../../../appendix/command_execution.md).

The script result is displayed in a pop-up window that appears after the script is run.
The return value of the script is a standard output:

- If the script finishes successfully ([exit code](../../../appendix/command_execution.md#exit-code-checking) `0`), the return value is limited to 16MB (including trailing whitespace that is truncated).
- If the script exits with an error (non-zero exit code), the return value is a standard error limited to 2KB.

Zabbix does not store extended script output by default.
To preserve full output details, you can implement logging within the script itself (e.g., redirect output to a local log file).

Note that for scripts executed either on Zabbix server or Zabbix proxy, [database limits](../../../config/items/item.md#item-data-limits) also apply.

Below is an example of a script and the result window:

```
uname -v
/tmp/non_existing_script.sh
echo "This script was started by {USER.USERNAME}"
```

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/administration/script_result.png)

The script result does not display the script itself.

#### Script timeout on Zabbix agent

You may encounter a situation when a timeout occurs while executing a script.

See an example of a script running on Zabbix agent and the result window below:

```
sleep 5
df -h
```

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/administration/script_timeout_1.png)

The error message, in this case, is the following:

```default
Timeout while executing a shell script.
```

To avoid such situations, it is advised to optimize the script itself (in the example above, "5") instead of adjusting the `Timeout` parameter in Zabbix [agent configuration](../../../concepts/agent/agentd_params.md#timeout) and Zabbix [server configuration](../../../concepts/server/server_params.md#timeout).

In case the `Timeout` parameter has been changed in Zabbix [agent configuration](../../../concepts/agent/agentd_params.md), the following error message will appear:

```default
Get value from agent failed: ZBX_TCP_READ() timed out.
```

It means that the modification has been made in Zabbix [agent configuration](../../../concepts/agent/agentd_params.md), but it is required to modify the `Timeout` parameter in Zabbix [server configuration](../../../concepts/server/server_params.md) as well.

#### Script timeout on active agents

It is possible to execute [scripts](scripts.md) on agents operating in active mode only.
Once the script execution is triggered by action [operation](../../../config/notifications/action/operation.md) or manual script execution, the command is included in active check configuration and executed once the active agent receives it.

Manual scripts are sent to the active agent along with the server/proxy timeout for script execution.
Please increase the default [server](../../../concepts/server/server_params.md#timeout)/[proxy](../../../concepts/proxy/proxy_params.md#timeout) timeout for script execution.
The timeout must be higher than the active check refresh frequency; otherwise, the timeout is exceeded before the active agent receives the script and is able to return the result.

#### Script timeout on Zabbix server/proxy

See an example of a script running on Zabbix server and the result window below:

```
sleep 11
df -h
```

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/administration/script_timeout_3.png)

It is also advised to optimize the script itself (instead of adjusting `TrapperTimeout` parameter to a corresponding value (in our case, > `11`) by modifying the Zabbix [server configuration](../../../concepts/server/server_params.md)).
