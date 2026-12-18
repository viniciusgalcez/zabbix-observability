<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/password_reset | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/password_reset> · Zabbix 8.0 · capturado em 2026-12-18

# Resetting password

### Overview

This section describes the steps for resetting user passwords in Zabbix.

### Steps

Turn to your Zabbix administrator if you have forgotten your Zabbix password and cannot log in.

A Super administrator user can change passwords for all users in the [user configuration form](../config/users_and_usergroups/user.md#general-attributes).

If a Super administrator has forgotten their password and cannot log in, the following SQL query must be run to apply the default password to the Super admin user (replace 'Admin' with the appropriate Super admin username):

```
UPDATE users SET passwd = '$2a$10$ZXIvHAEP2ZM.dLXTm6uPHOMVlARXX7cqjbhM6Fn0cANzkCQBWpMrS' WHERE username = 'Admin';
```

After running this query, the user password will be set to *zabbix*. Make sure to change the default password on the first login.
