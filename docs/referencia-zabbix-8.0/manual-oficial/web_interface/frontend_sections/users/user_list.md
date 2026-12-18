<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/users/user_list | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/users/user_list> · Zabbix 8.0 · capturado em 2026-12-18

# Users

#### Overview

In the *Users* > *Users* section users of the system are maintained.

#### Users

A listing of existing users with their details is displayed.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/users.png)

Displayed data:

| Column | Description |
| --- | --- |
| *Username* | Username for logging into Zabbix. Clicking the username opens the [user configuration form](../../../config/users_and_usergroups/user.md#general-attributes). |
| *Name* | First name of the user. |
| *Last name* | Second name of the user. |
| *User role* | [User role](user_roles.md) is displayed. |
| *Groups* | Groups that the user is a member of are listed. Clicking the user group name opens the [user group configuration form](../../../config/users_and_usergroups/usergroup.md#configuration). Disabled groups are displayed in red. |
| *Is online?* | The on-line status of the user is displayed - *Yes* or *No*. The time of last user activity is displayed in parentheses. |
| *Login* | The login status of the user is displayed - *Ok* or *Blocked*. A user can become temporarily blocked upon exceeding the number of unsuccessful login attempts set in the [*Administration* > *General* > *Other*](../administration/general.md#other) section (five by default). By clicking *Blocked* you can unblock the user. |
| *Frontend access* | Frontend access level is displayed - *System default*, *Internal*, *LDAP*, or *Disabled*, depending on the one set for the whole user group. |
| *API access* | API access status is displayed - *Enabled* or *Disabled*, depending on the one set for the user role. If API access is enabled, mouseover on *Enabled* displays the API methods of the user role under *Allowed methods* or *Denied methods*, depending on the API methods mode. *None* is displayed if no methods are specified. |
| *Devices* | Device access status is displayed - *Enabled* or *Disabled*, depending on the one set for the user role. This column is displayed if [`EnableMobileDevices`](../../../concepts/server/server_params.md#enablemobiledevices) is enabled. |
| *Debug mode* | Debug mode status is displayed - *Enabled* or *Disabled*, depending on the one set for the whole user group. |
| *Status* | User status is displayed - *Enabled* or *Disabled*, depending on the one set for the whole user group. |
| *Provisioned* | The date when the user was last provisioned is displayed. Used for users created by JIT provisioning from LDAP/SAML. |
| *Info* | Information about errors is displayed. A yellow warning is displayed for users without user groups. A red warning is displayed for users without roles, and for users without roles and user groups. |

To configure a new user, click the *Create user* button in the upper-right corner.

##### Mass editing options

Buttons below the list offer some mass-editing options:

- *Provision now* - update user information from LDAP (this option is only enabled if an [LDAP](authentication/ldap.md) user is selected)
- *Reset TOTP secret* - reset user TOTP secrets for all TOTP methods and delete the user session (this option is only enabled if [MFA](authentication/mfa.md) is enabled; for users without TOTP secrets, their session will not be deleted)
- *Unblock* - re-enable system access to blocked users
- *Delete* - delete the users

To use these options, mark the check-boxes before the respective users, then click the required button.

##### Using filter

You can use the filter to display only the users you are interested in.
For better search performance, data is searched with macros unresolved.

The *Filter* link is available above the list of users.
If you click it, a filter becomes available where you can filter users by username, name, last name, user role and user group.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/user_filter.png)
