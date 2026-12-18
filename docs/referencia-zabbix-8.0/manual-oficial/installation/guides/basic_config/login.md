<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/installation/guides/basic_config/login | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/installation/guides/basic_config/login> · Zabbix 8.0 · capturado em 2026-12-18

# Login and configuring user

#### Overview

In this section, you will learn how to log in and set up a system user in Zabbix.

#### Login

Open the Zabbix frontend URL in a browser:

- For Apache: http://<server\_ip\_or\_name>/zabbix
- For NGINX: http://<server\_ip\_or\_name>

![](https://www.zabbix.com/documentation/current/assets/en/manual/quickstart/login.png)

This is the Zabbix welcome screen.
Enter the user name **Admin** with password **zabbix** to log in as a [Zabbix superuser](../../../config/users_and_usergroups/permissions.md).
Access to all menu sections will be granted.

For security reasons, it is strongly recommended to change the default [password](../../../web_interface/user_profile.md#user-profile) for the Admin account immediately after the first login.

If the frontend displays the message *Zabbix server is not running: the information displayed may not be current*, the frontend cannot connect to Zabbix server.
Check that Zabbix server is running (for example, with `systemctl status zabbix-server`) and look for errors, such as a wrong database password, in the server log file (see the [LogFile](../../../concepts/server/server_params.md#logfile) parameter).
If the server is running but the frontend is on a different machine, set the [NodeAddress](../../../concepts/server/server_params.md#nodeaddress) server parameter to an address that the frontend can reach (`localhost:10051` by default).

##### Persistent login

To stay logged in for up to 30 days, select *Remember for 30 days* before clicking *Sign in*.

Remember for 30 days enabled:

- Your session remains active for 30 days.
- [*Auto-logout*](../../../web_interface/user_profile.md#user-profile) is overridden, keeping you signed in until the period ends.
- You will be autoâlogged in on future visits within 30 days without reâentering credentials.

Remember for 30 days disabled:

- Any previously enabled auto-login is cleared.
- Session will expire according to the configured *Autoâlogout* interval.

##### Protection against brute force attacks

In case of five consecutive failed login attempts, Zabbix interface will pause for 30 seconds in order to prevent brute force and dictionary attacks.

The IP address of a failed login attempt will be displayed after a successful login.

#### Adding user

To view information about users, go to *Users* > *Users* in the sidebar's vertical menu.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/users.png)

To add a new user, select *Create user* in the upper-right corner.

In the new user form, make sure to add your user to one of the existing [user groups](../../../config/users_and_usergroups/usergroup.md), for example 'Zabbix administrators'.

![](https://www.zabbix.com/documentation/current/assets/en/manual/quickstart/new_user.png)

All mandatory input fields are marked with a red asterisk.
For details about input fields on this configuration form, refer to the [User settings](../../../web_interface/user_profile.md) page.

By default, new users have no media (notification delivery methods) defined for them.
To create one, go to the *Media* tab and click *Add*.

![](https://www.zabbix.com/documentation/current/assets/en/manual/quickstart/new_media_tab.png)

In the pop-up, enter the user's email address.  
All media types are disabled by default and can be enabled in *Alerts* > [*Media types*](../../../web_interface/frontend_sections/alerts/mediatypes.md).

You can specify a time period when the medium will be active (see [Time period specification](../../../appendix/time_period.md) page for a description of the format).
By default, a medium is always active.
You can also customize [trigger severity](../../../config/triggers/best_practices/severity.md) levels for which the medium will be active, but leave all of them enabled for now.

![](https://www.zabbix.com/documentation/current/assets/en/manual/quickstart/new_media.png)

Click *Add* to save the medium, then go to the *Permissions* tab.

Permissions tab has a mandatory field *Role*.
The role determines which frontend elements the user can view and which actions he is allowed to perform.
Click *Select* and select one of the roles from the list.
For example, select *Admin role* to allow access to all Zabbix frontend sections, except *Administration*.
Later on, you can modify permissions or create more user roles.
Upon selecting a role, permissions will appear in the same tab:

![user\_permissions.png](https://www.zabbix.com/documentation/current/assets/en/manual/config/user_permissions.png)

Click *Add* in the user properties form to save the user.
The new user appears in the userlist.

![](https://www.zabbix.com/documentation/current/assets/en/manual/quickstart/userlist2.png)

##### Adding permissions

By default, a new user has no permissions to access hosts and templates.
To grant the user rights, click the group of the user in the *Groups* column (in this case - *Zabbix administrators*).
In the *User groups* properties form, go to the *Host permissions* tab to assign permissions to host groups.
Click ![](https://www.zabbix.com/documentation/current/assets/en/manual/config/add_link.png) for the host group selection field to be displayed:

![](https://www.zabbix.com/documentation/current/assets/en/manual/quickstart/group_permissions.png)

Then click *Select* next to the field to see the list of the host groups.
This user is to have read-only access to *Linux servers* group, so mark the appropriate checkbox in the list and click *Select* to confirm your choice.

![](https://www.zabbix.com/documentation/current/assets/en/manual/quickstart/add_permissions.png)

Click the *Read* button to set the permission level and then *Update* to save the changes made to the user group configuration.

To grant permissions to templates, you will need to switch to the *Template permissions* tab and specify template groups.
The steps are identical to assigning permissions to host groups.
An overview of templates is available in the [New template](template.md) section of this Quickstart.

In Zabbix, access rights to hosts and templates are assigned to [user groups](../../../config/users_and_usergroups/usergroup.md), not individual users.

Done! You may try to log in using the credentials of the new user.
