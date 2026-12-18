<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/alerts/actions | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/alerts/actions> · Zabbix 8.0 · capturado em 2026-12-18

# Actions

#### Overview

In the *Alerts* > *Actions* section users can configure and
maintain actions.

The actions displayed are actions assigned to the selected event source
(trigger, services, discovery, autoregistration, internal actions).

To switch to a different event source, click *Actions* in the *Alerts*
menu section. It is also possible to switch between sources by using
the title dropdown in the upper-left corner.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/actions.png)

Displayed data:

| Column | Description |
| --- | --- |
| *Name* | Name of the action. Clicking the action name opens the [action configuration form](../../../config/notifications/action.md#configuring-an-action). |
| *Conditions* | Action conditions are displayed. |
| *[Operations](../../../config/notifications/action/operation.md#configuring-an-operation)* | Action operations are displayed. The operation list also displays the media type (email, SMS or script) used for notification as well as the name and surname (in parentheses after the username) of a notification recipient. Action operation can both be a [notification](../../../config/notifications/action/operation/message.md) or a [remote command](../../../config/notifications/action/operation/remote_command.md) depending on the selected type of operation. |
| *Status* | Action status is displayed - *Enabled* or *Disabled*. By clicking the status you can change it. See the [Escalations](../../../config/notifications/action/escalations.md) section for more details as to what happens if an action is disabled during an escalation in progress. |
| *Info* | If everything is working correctly, no icon is displayed in this column. In case of errors, such as missing action operations or conditions after upgrade/low-level discovery, a warning icon is displayed. Hover over the icon to see a tooltip with the error description. |

To configure a new action, click the *Create action* button in the
upper-right corner.

For users without Super admin rights actions are displayed according to
the permission settings. That means in some cases a user without Super admin
rights isn't able to view the complete action list because of certain
permission restrictions. An action is displayed to the user without
Super admin rights if the following conditions are fulfilled:

- The user has read-write access to host groups, hosts, templates, and
  triggers in action conditions
- The user has read-write access to host groups, hosts, and templates
  in action operations, recovery operations, and update operations
- The user has read access to user groups and users in action
  operations, recovery operations, and update operations

##### Mass editing options

Buttons below the list offer some mass-editing options:

- *Enable* - change the action status to *Enabled*
- *Disable* - change the action status to *Disabled*
- *Delete* - delete the actions

To use these options, mark the checkboxes before the respective actions,
then click the required button.

##### Using filter

You can use the filter to display only the actions you are interested
in. For better search performance, data is searched with macros
unresolved.

The *Filter* link is available above the list of actions. If you click
on it, a filter becomes available where you can filter actions by name
and status.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/action_filter.png)
