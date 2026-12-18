<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/user_profile | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/user_profile> · Zabbix 8.0 · capturado em 2026-12-18

# User settings

#### Overview

Depending on your [user role](frontend_sections/users/user_roles.md), the *User settings* section may contain the following pages:

- *Profile* or *User profile* - for customizing certain Zabbix frontend features;
- *Notifications* - for customizing current user notifications;
- *API tokens* - for managing API tokens assigned to the current user;
- *Devices* - for managing mobile devices belonging to the current user.

The list of available pages appears upon clicking the ![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/icon_user_profile.png) user icon near the bottom of the Zabbix menu (not available for the *guest* user).
It is also possible to switch between pages by using the title dropdown in the upper-left corner.

|  |  |
| --- | --- |
|  |  |
| Third-level menu. | Title dropdown. |

#### User profile

The *User profile* section provides options to set a custom interface language, color theme, number of rows displayed in the lists, etc.
The changes made here will be applied to the current user only.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/user_profile.png)

| Parameter | Description |
| --- | --- |
| *Name* | User name and surname are displayed. In the absence of name and surname, the username is displayed. |
| *Password* | Click the *Change password* button to open three fields: *Old password*, *New password*, *New password (once again)*. On a successful password change, the user will be logged out of all active sessions. Note that the password can only be changed for users using Zabbix [internal authentication](frontend_sections/users/authentication.md#default-authentication). |
| *Language* | Select the interface language of your choice or select **System default** to use default system settings. Selecting *English (en\_US)* will also enable the US time/date format in the frontend. For more information, see [Installation of additional frontend languages](locales.md). |
| *Time zone* | Select the time zone to override the global [time zone](time_zone.md#overview) on the user level or select **System default** to use global time zone settings. |
| *Theme* | Select a color theme specifically for your profile: **System default** - use default system settings; **Blue** - standard blue theme; **Blue (classic)** - standard blue theme using legacy fonts; **Dark** - alternative dark theme; **Dark blue** - dark blue theme; **Dark (classic)** - alternative dark theme using legacy fonts; **High-contrast light** - light theme with high contrast; **High-contrast dark** - dark theme with high contrast. |
| *Auto-login* | Mark this checkbox to make Zabbix remember you and log you in automatically for 30 days.  When logging in with [*Remember for 30 days*](../installation/guides/basic_config/login.md#persistent-login) enabled: - Auto-logout timer is reset (session persists until the 30-day period ends). - Auto-login is enabled on subsequent visits within 30 days.  When logging in without *Remember for 30 days*: - Auto-login parameter is cleared. - Auto-logout follows the configured timeout as usual. Browser cookies are used for this. |
| *Auto-logout* | With this checkbox marked, you will be logged out automatically after the set amount of seconds (minimum 90 seconds, maximum 1 day). [Time suffixes](../appendix/suffixes.md) are supported, for example: 90s, 5m, 2h, 1d. Note that this option will not work in the following cases: \* When the [*Monitoring*](frontend_sections/monitoring.md) menu pages perform background information refreshes. In case pages that are refreshing data in a specific time interval (dashboards, graphs, latest data, etc.) are left open, the session lifetime is extended, respectively disabling the auto-logout feature. \* If logging in with the [*Remember me for 30 days*](../installation/guides/basic_config/login.md#persistent-login) option checked; in this case the auto-logout timer is overridden, keeping your session active for the full period. \* When authentication is performed via an SSO Identity Provider (IdP), auto-logout ends only the Zabbix session. The SSO session with the IdP remains active, so the user may be able to log back in without entering a password. *Auto-logout* can also accept "0", meaning that the auto-logout feature becomes disabled after profile settings update. |
| *Default maintenance period* | Set the default maintenance period for ad-hoc maintenance. |
| *Refresh* | Set how often the information on the [*Monitoring*](frontend_sections/monitoring.md) menu pages will be refreshed (minimum 0 seconds, maximum 1 hour). [Time suffixes](../appendix/suffixes.md) are supported, for example: 30s, 90s, 1m, 1h. |
| *Rows per page* | Set how many rows will be displayed per page in the lists. Fewer rows (and fewer records to display) result in faster loading times. |
| *URL (after login)* | Set a specific URL to be displayed after login. Instead of the default *Dashboards*, it can be, for example, the URL of *Monitoring* > *Triggers*. This field is disabled, if the URL after login is restricted to a specific page for your user role by a *Super admin* user. If the field is disabled or the user does not specify any value, the default is displayed below the field, e.g. `zabbix.php?action=dashboard.view` |

#### Notifications

The *Notifications* section provides options for customizing current user notifications.

The *Media* tab allows you to specify [media details](../config/notifications/media.md#user-media) for the user, such as media types and addresses to use and when to use them to deliver notifications.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/profile_b.png)

If the media type has been disabled:

- a yellow info icon is displayed after the name;
- "Disabled" is displayed in the *Status* column.

User permissions to change media details for themselves can be granted/revoked based on their [user role](frontend_sections/users/user_roles.md) (see *Create and edit own media* option).
Super admin user permissions to change media details for others can also be granted/revoked based on their [user role](frontend_sections/users/user_roles.md) (see *Create and edit user media* option)

Note that for provisioned users:

- provisioned user media cannot be deleted;
- provisioned user media can be disabled/enabled;
- such provisioned user media fields as *When active*, *Use if severity* and *Enabled* can be manually edited;
- additional user media can be added (for example, additional email addresses) for provisioned users manually;
- manually added user media can be deleted.

The *Frontend notifications* tab allows you to set [frontend notifications](user_profile/global_notifications.md).

#### API tokens

The *API tokens* section allows you to view tokens assigned to the user, edit token details and [create new tokens](frontend_sections/users/api_tokens.md).
This section is available to a user only if the *Manage API tokens* action is allowed in the [user role](frontend_sections/users/user_roles.md) settings.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/user_tokens.png)

You can filter API tokens by name, expiry date, or status (*Enabled/Disabled*).
Click the token status in the list to quickly enable/disable a token.
You can also enable/disable multiple tokens at once by selecting them in the list and then clicking the *Enable/Disable* buttons below the list.

Users cannot view the *Auth token* value of the tokens assigned to them in Zabbix.
The *Auth token* value is displayed only once - immediately after creating a token.
If the token has been lost, it has to be regenerated.

#### Devices

The *Devices* section lets you add or remove your mobile devices to be used with [Zabbix mobile app](https://www.zabbix.com/documentation/current/en/app).

This section is displayed if [`EnableMobileDevices`](../concepts/server/server_params.md#enablemobiledevices) is enabled.
Adding or removing devices also requires Zabbix to be [set up](https://www.zabbix.com/documentation/current/en/app/set_up_zabbix) for the app.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/user_devices.png)

To add a device:

1. Click *Add device*.
2. Scan the QR code in your Zabbix mobile app.

When you add a device, Zabbix also adds the [push notification](../config/notifications/media/push.md) media type to your [user media](../config/users_and_usergroups/user.md#user-media).
When you remove the device, that user media is also removed.
If you have multiple push notification media types configured, Zabbix adds the one that is enabled and that comes first alphabetically.

Added devices appear in a list.
It shows their name, ID, and the dates and times when they were added and last active.

You can also remove devices.
When you remove a device, its access credentials are revoked and removed from Zabbix, after which it can no longer access Zabbix.

Super admins can also manage other user devices in *Users* > [*Devices*](frontend_sections/users/devices.md).
