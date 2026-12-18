<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/notifications/action/update_operations | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/notifications/action/update_operations> · Zabbix 8.0 · capturado em 2026-12-18

# Update operations

#### Overview

Update operations are available in actions with the following event
sources:

- *Triggers* - when problems are
  [updated](../../../events/acknowledgment.md#updating-problems) by other users,
  i.e. commented upon, acknowledged, severity has been changed, closed
  (manually);
- *Services* - when the severity of a service has changed but the
  service is still not recovered.

Please note that users do not receive notifications about their own updates.

Both messages and remote commands are supported in update operations.
While several operations can be added, escalation is not supported - all
operations are assigned to a single step and therefore will be performed
simultaneously.

#### Configuring an update operation

To configure an update operation, follow these steps:

1. Go to the *Operations* tab in the [action configuration](../action.md#configuring-an-action) form.
2. To configure a new update operation, click *Add* in the *Update operations* section.
   To edit an existing operation, click *Edit* next to the operation.
3. Configure the [operation details](update_operations.md#update-operation-details).

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/notifications/action_operation.png)

#### Update operation details

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/update_operation_details.png)

Update operations offer the same set of parameters as [Recovery operations](recovery_operations.md#recovery-operation-details).
