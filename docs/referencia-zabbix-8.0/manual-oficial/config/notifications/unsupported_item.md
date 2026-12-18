<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/notifications/unsupported_item | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/notifications/unsupported_item> · Zabbix 8.0 · capturado em 2026-12-18

# Receiving notification on unsupported items

#### Overview

It is possible to receive notifications on unsupported items in Zabbix.

It is part of the concept of internal events in Zabbix, allowing users
to be notified on these occasions. [Internal events](../../events.md#internal-events) reflect a change of
state:

- when items go from 'normal' to 'unsupported' (and back);
- when triggers go from 'normal' to 'unknown' (and back);
- when low-level discovery rules go from 'normal' to 'unsupported' (and back).

This section presents a how-to for **receiving notification** when an
item turns unsupported.

#### Configuration

Overall, the process of setting up the notification should feel familiar
to those who have set up alerts in Zabbix before.

##### Step 1

Configure [some media](media.md), such as email, SMS, or script to use for
the notifications. Refer to the corresponding sections of the manual to
perform this task.

For notifying on internal events the default
severity ('Not classified') is used, so leave it checked when
configuring [user
media](media/email.md#user-media) if you want
to receive notifications for internal events.

##### Step 2

1. Go to *Alerts* > *Actions* > *Internal actions*.
2. Click *Create action* at the upper-right corner of the page to open an action configuration form.

##### Step 3

1. In the *Action* tab enter a name for the action.
2. Click *Add* in the *Conditions* block to add a new condition.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/notifications/report_items_actions.png)

3. In the *New condition* pop-up window select "Event type" as the condition type and then select "Item in 'not supported' state" as the event type.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/notifications/report_items_actions_details.png)

4. Click *Add* to actually list the condition in the *Conditions* block.

##### Step 4

1. In the *Operations* tab, click *Add* in the *Operations* block to add a new operation.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/notifications/report_items_operations1.png)

2. Select some recipients of the message (user groups/users) and the media type (or "All") to use for delivery.
3. Check the *Custom message* checkbox if you wish to enter the custom subject/content of the problem message.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/notifications/report_items_operations1_details.png)

4. Click *Add* to actually list the operation in the *Operations* block.

If you wish to receive more than one notification, set the operation step duration (interval between messages sent) and add another step.

##### Step 5

The *Recovery operations* block allows you to configure a recovery notification when an item goes back to the normal state.

1. Click *Add* in the *Recovery operations* block to add a new recovery operation.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/notifications/report_items_operations2.png)

2. Select the operation type "Notify all involved".
3. Select *Custom message* checkbox if you wish to enter the custom subject/content of the recovery message.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/notifications/report_items_operations2_details.png)

4. Click *Add* in the *Operation details* pop-up window to actually list the operation in the *Recovery operations* block.

##### Step 6

When finished, click the *Add* button at the bottom of the form.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/notifications/report_items_operations3.png)

And that's it, you're done!
Now you can look forward to receiving your first notification from Zabbix if some item turns unsupported.
