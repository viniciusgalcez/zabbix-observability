<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/debug_mode | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/debug_mode> · Zabbix 8.0 · capturado em 2026-12-18

# Debug mode

#### Overview

Debug mode may be used to diagnose performance problems with frontend
pages.

#### Configuration

Debug mode can be activated for individual users who belong to a user
group:

- when configuring a [user
  group](../config/users_and_usergroups/usergroup.md#configuration);
- when viewing configured [user
  groups](frontend_sections/users/user_groups.md).

When *Debug mode* is enabled for a user group, its users will see a
*Debug* button in the lower-right corner of the browser window:

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/debug_button.png)

Clicking the *Debug* button opens a new window below the page
contents which contains the SQL statistics of the page, along with a
list of API calls and individual SQL statements:

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/debug_mode.png)

In case of performance problems with the page, this window may be used
to search for the root cause of the problem.

Enabled *Debug mode* negatively affects frontend
performance.
