<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/users_and_usergroups/user | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/users_and_usergroups/user> · Zabbix 8.0 · capturado em 2026-12-18

# Configuring a user

#### Overview

The initial Zabbix installation has two predefined users:

- *Admin* - a Zabbix [superuser](permissions.md#user-types) with full permissions.
- *guest* - a special Zabbix [user](permissions.md#user-types).
  The 'guest' user is disabled by default.
  To enable the user, remove the predefined *Disabled* group from the user groups.
  You may log in with this user and access monitoring pages in Zabbix.
  Note that by default, 'guest' has no permissions on Zabbix objects.

To configure a user:

1. Go to *Users*> *Users*.
2. Click *Create user* (or on a user name to edit an existing user).
3. Edit user attributes in the form.

#### General attributes

The *User* tab contains general user attributes:

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/user.png)

All mandatory input fields are marked with a red asterisk.

| Parameter | Description |
| --- | --- |
| *Username* | Unique username, used as the login name. |
| *Name* | User first name (optional). If not empty, visible in acknowledgment information and notification recipient information. |
| *Last name* | User last name (optional). If not empty, visible in acknowledgment information and notification recipient information. |
| *Groups* | Select [user groups](usergroup.md) the user belongs to. This field is auto-complete so starting to type the name of a user group will offer a dropdown of matching groups. Scroll down to select. Alternatively, click *Select* to add groups. Click 'x' to remove the selected. Adherence to user groups determines what host groups and hosts the user will have [access to](permissions.md). |
| *Password* | Two fields for entering the user password, or a *Change password* button if the user already exists. Clicking the *Change password* button opens two fields for entering a new password. For the user with the *Super admin role* changing own password, clicking the *Change password* button opens an additional field for entering the current (old) password. On a successful password change, the user for which the password was changed will be logged out of all active sessions. Note that the password can only be changed for users using Zabbix [internal authentication](../../web_interface/frontend_sections/users/authentication.md#default-authentication). |
| *Language* | Language of the Zabbix frontend. The php gettext extension is required for the translations to work. |
| *Time zone* | Select the time zone to override global [time zone](../../web_interface/time_zone.md#overview) on user level or select **System default** to use global time zone settings. |
| *Theme* | Defines how the frontend looks like: **System default** - use default system settings **Blue** - standard blue theme **Blue (classic)** - standard blue theme using legacy fonts **Dark** - alternative dark theme **Dark blue** - dark blue theme **Dark (classic)** - alternative dark theme using legacy fonts **High-contrast light** - light theme with high contrast **High-contrast dark** - dark theme with high contrast |
| *Auto-login* | Mark this checkbox to make Zabbix remember the user and log the user in automatically for 30 days.  When logging in with [*Remember for 30 days*](../../installation/guides/basic_config/login.md#persistent-login): - Auto-logout is reset (session persists for 30 days). - Auto-login is enabled for seamless re-authentication. When logging in without *Remember for 30 days*: - Auto-login is enabled for seamless re-authentication. - Auto-logout remains governed by the standard timeout setting.  Browser cookies are used for this. |
| *Auto-logout* | With this checkbox marked the user will be logged out automatically, after the set amount of seconds (minimum 90 seconds, maximum 1 day). Note, that this setting is overridden if [*Remember for 30 days*](../../installation/guides/basic_config/login.md#persistent-login) is enabled, as the session is extended for the full period. [Time suffixes](../../appendix/suffixes.md) are supported, e.g., 90s, 5m, 2h, 1d. Note that this option will not work: \* If the "Show warning if Zabbix server is down" global configuration option is enabled and Zabbix frontend is kept open. \* When Monitoring menu pages perform background information refreshes. \* If logging in with the *Remember me for 30 days* option checked. |
| *Default maintenance period* | Set the default maintenance period for ad-hoc maintenance. |
| *Refresh* | Set the refresh rate used for graphs, plain text data, etc. Can be set to 0 to disable. [Time suffixes](../../appendix/suffixes.md) are supported, e.g., 90s, 5m, 1h. |
| *Rows per page* | You can determine how many rows per page will be displayed in lists. |
| *URL (after login)* | You can make Zabbix transfer the user to a specific URL after successful login, for example, to *Problems* page. |

#### User media

The *Media* tab contains a listing of all media defined for the user.
Media are used for sending notifications.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/user_media.png)

Click *Add* to assign media to the user.

If the media type has been disabled:

- A yellow info icon is displayed after the name.
- *Disabled* is displayed in the Status column.

User permissions to change media details for themselves can be granted/revoked based on their [user role](../../web_interface/frontend_sections/users/user_roles.md) (see *Create and edit own media* option).
Super admin user permissions to change media details for others can also be granted/revoked based on their [user role](../../web_interface/frontend_sections/users/user_roles.md) (see *Create and edit user media* option)

See the [Media types](../notifications/media.md#user-media)
section for details on configuring user media.

#### Permissions

The *Permissions* tab contains information on the following elements:

- User role (mandatory for any newly created user) that can only be changed by a *Super admin* type user.

Users cannot be created without a [user role](permissions.md#user-roles) (except with Zabbix [User API](../../api/reference/user/object.md)).
Previously created users which do not have a role may still be edited without assigning a role to them.
However, once a role is assigned, it can only be changed, not removed.
  
  
Note that users without a role can log into Zabbix only using [LDAP](../../web_interface/frontend_sections/users/authentication/ldap.md) or [SAML](../../web_interface/frontend_sections/users/authentication/saml.md) authentication, provided their LDAP/SAML information matches the user group mappings configured in Zabbix.

- User type (*User*, *Admin*, *Super admin*) that is defined in the user role configuration.
- Host and template groups that the user has access to.
  - *User* and *Admin* type users, by default, do not have access to any groups, templates, and hosts.
    To grant such access, users must be included in user groups configured with permissions to the relevant entities.
- Access rights to sections and elements of Zabbix frontend, modules, and API methods.
  - Elements with allowed access are displayed in green, while those with denied access - in light gray.
  - If access to API is enabled, the API methods of the user role are listed under *Allowed methods* or *Denied methods*, depending on whether *Allow list* or *Deny list* is selected in the [user role](../../web_interface/frontend_sections/users/user_roles.md#default-permissions) configuration.
    If no API methods are specified, *None* is displayed.
    *None* under *Allowed methods* means that no API methods are allowed, while *None* under *Denied methods* means that all API methods available for the user type are allowed.
- Rights to perform specific actions.
  - Actions that the user is allowed to perform are displayed in green, while those that are denied - in light gray.

See the [Permissions](permissions.md) page for details.
