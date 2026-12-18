<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/users_and_usergroups | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/users_and_usergroups> · Zabbix 8.0 · capturado em 2026-12-18

# Users and user groups

#### Overview

All users in Zabbix access the Zabbix application through the web-based frontend.
Each user is assigned a unique login name and a password.

All user passwords are encrypted and stored in the Zabbix database.
Users cannot use their user id and password to log directly into the UNIX server unless they have also been set up accordingly to UNIX.
Communication between the web server and the user browser can be protected using SSL.

With a flexible [user permission schema](users_and_usergroups/permissions.md), you can restrict and differentiate rights to:

- Access administrative Zabbix frontend functions.
- Perform certain actions in the frontend.
- Access monitored hosts in host groups.
- Use specific API methods.
