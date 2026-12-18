<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/notifications/media/push | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/notifications/media/push> · Zabbix 8.0 · capturado em 2026-12-18

# Push notification

This media type lets Zabbix server send push notifications to [Zabbix mobile app](https://www.zabbix.com/documentation/current/en/app) on your mobile device.

### Configuration

When [creating a media type](../media.md#configuration), select *Push* as its *Type*:

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/notifications/media/media_push.png)

The configuration form contains common media type [parameters](../media.md#configuration), [message templates](../media.md#message-templates), and [options](../media.md#options).

The form also shows whether Zabbix bridge adapter is [configured](../../../concepts/bridge_adapter.md).  
If the adapter is not configured, you can still create the media type, but it will not work.

After you have created and enabled the media type, [add a device](../../../web_interface/frontend_sections/users/devices.md) for a user to automatically add the media type to that user (or add [user media](../media.md#user-media) manually).
This lets them receive push notifications on their mobile device.

Zabbix bridge adapter can send up to 500 push notifications per day.
For details, see [push notification limit](../../../concepts/bridge_adapter.md#push-notification-limit).

### Testing

To test whether this media type works:

1. Find the media type in the [list of media types](../media.md#overview).
2. Click *Test* in the last column of the list to open the testing form.
3. In the *Send to* field, select a [device](../../../web_interface/frontend_sections/users/devices.md).
4. Click *Test* to send a test push notification to the selected device.

A success or failure message will appear in the same window:

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/notifications/media/test_push.png)
