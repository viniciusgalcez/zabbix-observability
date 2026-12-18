<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/users/user_roles | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/users/user_roles> · Zabbix 8.0 · capturado em 2026-12-18

# User roles

#### Overview

In the *Users > User roles* section you may create user roles.

User roles allow you to create fine-grained permissions based on the initially selected user type (*User*, *Admin*, *Super admin*).

Upon selecting a user type, all available permissions for this user type are granted (checked by default).

Permissions can only be revoked from the subset that is available for the user type; they cannot be extended beyond what is available for the user type.

Checkboxes for unavailable permissions are grayed out; users will not be able to access the element even by entering a direct URL to this element into the browser.

Restricting access to some UI elements only prevents opening that pageâit does not remove the ability to access underlying data on other parts of the interface.

User roles can be assigned to system users.
Each user may have only one role assigned.

#### Default user roles

By default, Zabbix is configured with four user roles, which have a pre-defined set of permissions:

- Guest role
- User role
- Admin role
- Super admin role

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/user_roles.png)

These are based on the main user types in Zabbix.
The list of all users assigned the respective role is displayed.
The users included in disabled groups are stated in red.
The *Guest role* is a user-type role with the only permissions to view some frontend sections.

The default *Super admin role* cannot be modified or deleted, because at least one Super admin user with unlimited privileges must exist in Zabbix.
Users of type *Super admin* can modify settings of their own role, but not the user type.

#### Configuration

To create a new role, click the *Create user role* button at the upper-right corner.
To update an existing role, click the role name to open the configuration form.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/user_role.png)

Available permissions are displayed.
To revoke a certain permission, unmark its checkbox.

Available permissions along with the defaults for each pre-configured user role in Zabbix are described below.

#### Default permissions

**Access to UI elements**

The default access to menu sections depends on the user type.
See the Permissions page for [details](../../../config/users_and_usergroups/permissions.md#user-types).

**Access to other options**

Some of the sections described in the table below may be hidden:

- *Access to modules* is hidden if `$ZBX_FEATURE_FLAGS['modules_config_enabled']` is set to `false` in the [frontend configuration file](../../../installation/frontend.md#frontend-configuration-file).
- *Devices* is hidden if [`EnableMobileDevices`](../../../concepts/server/server_params.md#enablemobiledevices) is disabled.

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| **Parameter** | | **Description** | **Default user roles** | | | |
|  | | | *Super admin role* | *Admin role* | *User role* | *Guest role* |
| *Default access to new UI elements* | | This option specifies how new menu sections will be accessible after a Zabbix upgrade. Existing menu sections of modules remain unaffected. | Yes | Yes | Yes | Yes |
| **User profile settings** | | | | | | |
|  | Enforce redirect after login | Mark the checkbox to restrict users to redirect URL after login. If unmarked, users can set their personal URL after login in their profile; redirect URL after login is used only as fallback. | Yes | No | No | No |
| Redirect URL after login | Specify the redirect URL after login. |
| **Access to services** | | | | | | |
|  | Read-write access to services | Select read-write access to services: **None** - no access at all **All** - access to all services is read-write **Service list** - select services for read-write access  The read-write access, if granted, takes precedence over the read-only access settings and is dynamically inherited by the child services. | All | All | None | None |
| Read-write access to services with tag | Specify tag name and, optionally, value to additionally grant read-write access to services matching the tag. This option is available if 'Service list' is selected in the *Read-write access to services* parameter. The read-write access, if granted, takes precedence over the read-only access settings and is dynamically inherited by the child services. |
| Read-only access to services | Select read-only access to services: **None** - no access at all **All** - access to all services is read-only **Service list** - select services for read-only access  The read-only access does not take precedence over the read-write access and is dynamically inherited by the child services. | All | All |
| Read-only access to services with tag | Specify tag name and, optionally, value to additionally grant read-only access to services matching the tag. This option is available if 'Service list' is selected in the *Read-only access to services* parameter. The read-only access does not take precedence over the read-write access and is dynamically inherited by the child services. |
| **Access to modules** | | | | | | |
|  | <Module name> | Allow/deny access to a specific module. Only enabled modules are shown in this section. It is not possible to grant or restrict access to a module that is currently disabled. | Yes | Yes | Yes | Yes |
| *Default access to new modules* | This option specifies how new modules and widgets will be accessible after a Zabbix upgrade. It also applies to modules and widgets added in the *Administration > General > Modules section*. |
| **Access to API** | | | | | | |
|  | *Enabled* | Enable/disable access to API. | Yes | No | No | No |
| *API methods* | Select either *Allow list* to allow, or *Deny list* to deny the API methods specified in the search field. Note that it is not possible to allow some API methods and deny others.  In the search field, start typing the method name, then select the method from the auto-complete list. You can also click the *Select* button and select methods from the full list available for this user type. Note that if certain action from the Access to actions block is unchecked, users will not be able to use API methods related to this action.  Wildcards are supported. Examples: `dashboard.*` (all methods of 'dashboard.' API service) `*` (any method), `*.export` (methods with '.export' name from all API services).  If no methods are specified, *Allow list* denies access to all API methods, while *Deny list* allows access to all API methods available for the user type. To allow all methods with *Allow list*, specify `*`. To block API access completely, clear the *Enabled* checkbox instead of leaving the *Allow list* empty.  The API methods list does not apply to methods that do not require authentication, such as `apiinfo.version` and `user.login`. |
| **Access to actions** | | | | | | |
|  | Create and edit dashboards | Clearing this checkbox will also revoke the rights to use `.create`, `.update` and `.delete` API methods for the corresponding elements. | Yes | Yes | Yes | No |
| Create and edit maps |  |
| Create and edit maintenance | No |
| Add problem comments | Clearing this checkbox will also revoke the rights to perform corresponding action via `event.acknowledge` API method. | Yes |
| Change severity |  |
| Acknowledge problems |
| Suppress problems |
| Close problems |
| Execute scripts | Clearing this checkbox will also revoke the rights to use the `script.execute` API method. |
| Manage API tokens | Clearing this checkbox will also revoke the rights to use all `token.` API methods. |
| Manage scheduled reports | Clearing this checkbox will also revoke the rights to use all `report.` API methods. | No |
| Manage SLA | Enable/disable the rights to manage [SLA](../services/sla.md). |
| Invoke "Execute now" on read-only hosts | Allow users to use the "Execute now" option in Latest data for items on read-only hosts. | Yes |
| Change problem ranking | Allow users to change the problem ranking from cause to symptom and vice versa. |
| Create and edit own media | Allow users to create and edit their own media. |
| Create and edit user media | Allow users to create and edit media for other users. This option is only available for Super admin users. | No | No |
| Select "Server" for monitoring and discovery | Clearing this checkbox restricts the creation of hosts monitored by the server and network discovery rules executed by the server, as well as the testing of items with the server. The *Server* option will be disabled in the [host configuration](../../../config/hosts/host.md#configuration) for the *Monitored by* parameter, in the [network discovery rule configuration](../../../discovery/network_discovery/rule.md#rule-attributes) for the *Discovery by* parameter, and in [item testing](../../../config/items/item.md#item-testing) for the *Test with* parameter. | Yes | No |
| Default access to new actions | This option specifies how new actions will be accessible after a Zabbix upgrade. | Yes | Yes |
| **Devices** | | | | | | |
|  | Enabled | Enable/disable access to *User settings* > [*Devices*](../../user_profile.md#devices) (accessible to all users) and *Users* > [*Devices*](devices.md) (accessible only to Super admins). | Yes | No | No | No |
| Manage own devices | Allow users to manage their own devices in *User settings* > [*Devices*](../../user_profile.md#devices). |
| Manage user devices | Allow users to manage devices belonging to other users in *Users* > [*Devices*](devices.md). |
| Default access to new actions | This option specifies how new actions will be accessible after a Zabbix upgrade. |

See also:

- [Configuring a user](../../../config/users_and_usergroups/user.md)
