<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/notifications/action/recovery_operations | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/notifications/action/recovery_operations> · Zabbix 8.0 · capturado em 2026-12-18

# Recovery operations

### Overview

Recovery operations allow you to be notified when problems are resolved.

Both messages and remote commands are supported in recovery operations.
While several operations can be added, escalation is not supported - all
operations are assigned to a single step and therefore will be performed
simultaneously.

### Use cases

Some use cases for recovery operations are as follows:

1. Notify on a recovery all users that were notified on the problem:

   - Select *Notify all involved* as operation type.
2. Have multiple operations upon recovery: send a notification and execute a remote command:

   - Add operation types for sending a message and executing a command.
3. Open a ticket in external helpdesk/ticketing system and close it when the problem is resolved:

   - Create an external script that communicates with the helpdesk system.
   - Create an action having operation that executes this script and thus opens a ticket.
   - Have a recovery operation that executes this script with other parameters and closes the ticket.
   - Use the {EVENT.ID} macro to reference the original problem.

### Configuring a recovery operation

To configure a recovery operation, follow these steps:

1. Go to the *Operations* tab in the [action configuration](../action.md#configuring-an-action) form.
2. To configure a new recovery operation, click *Add* in the *Recovery operations* section.
   To edit an existing operation, click *Edit* next to the operation.
3. Configure the [operation details](recovery_operations.md#recovery-operation-details).

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/notifications/action_operation.png)

#### Recovery operation details

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/recovery_operation_details.png)

Three operation types are available for recovery events:

- **Send message** - send recovery message to specified user;
- **Notify all involved** - send recovery message to all users who were notified on the problem event;
- **<remote command name>** - execute a remote command. Commands are available for execution if previously defined in [global scripts](../../../web_interface/frontend_sections/alerts/scripts.md#configuring-a-global-script) with *Action operation* selected as its scope.

Parameters for each operation type are described below. All mandatory input fields are marked with a red asterisk.
When done, click *Add* to add operation to the list of *Recovery operations*.

Note that if the same recipient is defined in several operation types without specified *Custom message*,
duplicate notifications are not sent.

#### Operation type: [send message](operation/message.md)

| Parameter | | Description |
| --- | --- | --- |
| *Send to user groups* | | Select user groups to send the recovery message to. The user group must have at least "read" [permissions](../../users_and_usergroups/permissions.md) to the host in order to be notified. |
| *Send to users* | | Select users to send the recovery message to. The user must have at least "read" [permissions](../../users_and_usergroups/permissions.md) to the host in order to be notified. |
| *Send to media type* | | Send default recovery message to all available (configured and enabled) media types or a specific one only. |
| *Custom message* | | If selected, a custom message can be defined. |
|  | *Subject* | Subject of the custom message. The subject may contain macros. |
| *Message* | The custom message. The message may contain macros. |

#### Operation type: [remote command](operation/remote_command.md)

| Parameter | Description |
| --- | --- |
| *Target list* | Select targets to execute the command on: **Current host** - command is executed on the host of the trigger that caused the problem event. This option will not work if there are multiple hosts in the trigger. **Host** - select host(s) to execute the command on. **Host group** - select host group(s) to execute the command on. Specifying a parent host group implicitly selects all nested host groups. Thus the remote command will also be executed on hosts from nested groups. A command on a host is executed only once, even if the host matches more than once (e.g., from several host groups; individually and from a host group). The target list is meaningless if the command is executed on Zabbix server. Selecting more targets in this case only results in the command being executed on the server more times. Note that for global scripts, the target selection also depends on the *Host group* setting in the [global script configuration](../../../web_interface/frontend_sections/alerts/scripts.md#configuring-a-global-script). |

#### Operation type: notify all involved

| Parameter | | Description |
| --- | --- | --- |
| *Custom message* | | If selected, a custom message can be defined. |
|  | *Subject* | Subject of the custom message. The subject may contain macros. |
| *Message* | The custom message. The message may contain macros. |
