<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/users_and_usergroups/permissions | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/users_and_usergroups/permissions> · Zabbix 8.0 · capturado em 2026-12-18

# Permissions

#### Overview

Permissions in Zabbix depend on the user type, customized user roles and access to hosts, which is specified based on the user group.

#### User types

Permissions in Zabbix depend, primarily, on the user type:

- *User* - has limited access rights to menu sections (see below) and no access to any resources by default.
  Any permissions to host or template groups must be explicitly assigned.
- *Admin* - has incomplete access rights to menu sections (see below).
  The user has no access to any host groups by default.
  Any permissions to host or template groups must be explicitly given.
- *Super admin* - has access to all menu sections.
  The user has a read-write access to all host and template groups.
  Permissions cannot be revoked by denying access to specific groups.

**Menu access**

Restricted access to some UI elements only prevents opening that pageâit does not remove the ability to access underlying data on other parts of the interface.

The following table illustrates access to Zabbix menu sections per user type:

| Menu section | | User | Admin | Super admin |
| --- | --- | --- | --- | --- |
| **Dashboards** | | + | + | + |
| **Monitoring** | | + | + | + |
|  | *Problems* | + | + | + |
| *Hosts* | + | + | + |
| *Latest data* | + | + | + |
| *Maps* | + | + | + |
| *Discovery* |  | + | + |
| **APM** | | + | + | + |
|  | *Traces* | + | + | + |
|  | *Metrics* | + | + | + |
|  | *Logs* | + | + | + |
| **Services** | | + | + | + |
|  | *Services* | + | + | + |
| *SLA* |  | + | + |
| *SLA report* | + | + | + |
| **Inventory** | | + | + | + |
|  | *Overview* | + | + | + |
| *Hosts* | + | + | + |
| **Reports** | | + | + | + |
|  | *System information* |  | + | + |
| *Scheduled reports* |  | + | + |
| *Availability report* | + | + | + |
| *Top 100 triggers* | + | + | + |
| *Audit log* |  |  | + |
| *Action log* |  |  | + |
| *Notifications* |  | + | + |
| **Data collection** | |  | + | + |
|  | *Template groups* |  | + | + |
| *Host groups* |  | + | + |
| *Templates* |  | + | + |
| *Hosts* |  | + | + |
| *Maintenance* |  | + | + |
| *Event processing* |  |  | + |
| *Discovery* |  | + | + |
| **Alerts** | |  | + | + |
|  | *Trigger actions* |  | + | + |
|  | *Service actions* |  | + | + |
|  | *Discovery actions* |  | + | + |
|  | *Autoregistration actions* |  | + | + |
|  | *Internal actions* |  | + | + |
| *Media types* |  |  | + |
| *Scripts* |  |  | + |
| **Users** | |  |  | + |
|  | *User groups* |  |  | + |
| *User roles* |  |  | + |
| *Users* |  |  | + |
| *API tokens* |  |  | + |
| *Authentication* |  |  | + |
| *Devices* |  |  | + |
| **Administration** | |  |  | + |
|  | *General* |  |  | + |
| *Audit log* |  |  | + |
| *Housekeeping* |  |  | + |
| *Proxy groups* |  |  | + |
| *Proxies* |  |  | + |
| *Macros* |  |  | + |
| *Queue* |  |  | + |

#### User roles

User roles allow making custom adjustments to the permissions defined by the user type.
While no permissions can be added (that would exceed those of the user type), some permissions can be revoked.

Furthermore, a user role determines access not only to menu sections, but also to services, modules, API methods and various actions in the frontend.

[User roles](../../web_interface/frontend_sections/users/user_roles.md) are configured in the *Users > User roles* section by Super admin users.

User roles are assigned to users in the [user configuration form](user.md#general-attributes), *Permissions* tab, by Super admin users.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/user_permissions.png)

#### Access to hosts

Access to any host and template data in Zabbix is granted to [user groups](usergroup.md) on the host/template group level only.

That means that an individual user cannot be directly granted access to a host (or host group).
It can only be granted access to a host by being part of a user group that is granted access to the host group that contains the host.

Similarly, a user can only be granted access to a template by being part of a user group that is granted access to the template group that contains the template.

The exception is users with a *Super admin* type role: they have read-write access to all host and template groups (see [User types](#user-types)).

To avoid adding every new host group to user groups, organize host groups as subgroups of a common parent group (for example, *Customers/ACME* and *Customers/Globex*) and grant permissions to the parent group.
When a subgroup is created under an existing host group, it inherits the user group permissions of that group; this also applies to host groups created by low-level discovery and to template groups.
For more information, see [Configuring a host group](../hosts/host_groups.md#permissions-to-host-groups).

If the access users actually have does not match the configured user group permissions, the permission cache can be rebuilt using the `permissions_rebuild` [runtime control](../../concepts/server.md#runtime-control) option.
