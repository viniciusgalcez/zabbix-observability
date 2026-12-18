<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/users/devices | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/users/devices> · Zabbix 8.0 · capturado em 2026-12-18

# Devices

This section lets [Super admins](user_roles.md) manage mobile devices to be used with [Zabbix mobile app](https://www.zabbix.com/documentation/current/en/app).

This section is displayed if [`EnableMobileDevices`](../../../concepts/server/server_params.md#enablemobiledevices) is enabled.
Adding or removing devices also requires Zabbix to be [set up](https://www.zabbix.com/documentation/current/en/app/set_up_zabbix) for the app.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/devices.png)

To add a device:

1. Click *Add device*.
2. Select a user, then click *Add*. The user must have [access to devices](user_roles.md#default-permissions) enabled.
3. A QR code appears. The user must scan this code in their Zabbix mobile app.

When you add a device for a user, Zabbix also adds the [push notification](../../../config/notifications/media/push.md) media type to their [user media](../../../config/users_and_usergroups/user.md#user-media).
When you remove the device, that user media is also removed.
If you have multiple push notification media types configured, Zabbix adds the one that is enabled and that comes first alphabetically.

Added devices appear in a list, which you can filter.

You can also remove devices.
When you remove a device, its access credentials are revoked and removed from Zabbix, after which it can no longer access Zabbix.

The list shows these details:

| Column | Description |
| --- | --- |
| *Name* | Device name. |
| *Device ID* | Device ID. |
| *User* | User that the device was added for, or *Inaccessible user* if this user has been deleted. |
| *User role* | [User role](user_roles.md). |
| *Added on* | Date and time when the device was added. |
| *Last active* | Date and time when the device was last active. |
| *Status* | Device status: **New** - device was added without scanning the QR code, and will need to be added again. **New (Token expired)** - device was added without scanning the QR code, and the token in the QR code has expired; the device will need to be added again. **Active** - device was added, the QR code was scanned, and it may use Zabbix mobile app. **Unassigned** - device was added, but its user was deleted, and it may not use Zabbix mobile app. |

Users with enough permissions can also manage their own devices in *User settings* > [*Devices*](../../user_profile.md#devices).
