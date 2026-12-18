<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/time_zone | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/time_zone> · Zabbix 8.0 · capturado em 2026-12-18

# Time zones

#### Overview

The frontend time zone can be set globally in the frontend and adjusted for individual users.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/time_zone_global.png)

If *System* is selected, the frontend will use the web server time zone set by `date.timezone` in the web server's PHP configuration (e.g., `php.ini`), or UTC if `date.timezone` is not set, while Zabbix server will use the time zone of the machine it is running on.

Zabbix server will only use the specified global/user time zone when expanding macros in notifications (e.g., `{EVENT.TIME}` can expand to a different time zone per user) and for the time limit when notifications are sent (see "When active" setting in the [user media configuration](../config/notifications/media.md#user-media)).

The choice of time zone does not affect the frontend time/date format. Instead, you may adjust the interface language (either at installation or under [user settings](user_profile.md#user-profile)) - selecting *English (en\_US)* will also enable the US time/date format in the frontend.

#### Configuration

The global time zone:

- Can be set manually when [installing](../installation/frontend.md) the frontend.
- Can be modified in *Administration* > *General* > [*GUI*](frontend_sections/administration/general.md#gui).

User-level time zone:

- Can be set when [configuring/updating](../config/users_and_usergroups/user.md#general-attributes) a user.
- Can be set by each user in their [user profile](user_profile.md#user-profile).

**See also:** Aligning time zones when using [scheduling intervals](../config/items/item/custom_intervals.md#aligning-time-zones-for-proxies-and-agent).
