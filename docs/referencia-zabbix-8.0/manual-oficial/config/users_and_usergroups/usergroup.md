<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/users_and_usergroups/usergroup | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/users_and_usergroups/usergroup> · Zabbix 8.0 · capturado em 2026-12-18

# User groups

#### Overview

User groups allow you to group users both for organizational purposes and for assigning permissions to data.
Permissions to viewing and configuring data of host groups and template groups are assigned to user groups, not individual users.

It may often make sense to separate what information is available for one group of users and what - for another.
This can be accomplished by grouping users and then assigning varied permissions to host and template groups.

A user can belong to any number of groups.

#### Configuration

To configure a user group:

1. Go to *Users* > *User groups*.
2. Click *Create user group* (or the group name to edit an existing group).
3. Edit group attributes in the form.

The *User group* tab contains general group attributes:

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/user_group.png)

All mandatory input fields are marked with a red asterisk.

| Parameter | Description |
| --- | --- |
| *Group name* | Unique group name. |
| *Users* | To add users to the group start typing the name of an existing user. When the dropdown with matching user names appears, scroll down to select. Alternatively you may click the *Select* button to select users in a popup. |
| *Frontend access* | How the users of the group are authenticated. **System default** - use default authentication method (set [globally](../../web_interface/frontend_sections/users/authentication.md)) **Internal** - use Zabbix internal authentication (even if LDAP authentication is used globally). Ignored if HTTP authentication is the global default. **LDAP** - use LDAP authentication (even if internal authentication is used globally). Ignored if HTTP authentication is the global default. **Disabled** - access to Zabbix frontend is forbidden for this group |
| *LDAP server* | Select which [LDAP server](../../web_interface/frontend_sections/users/authentication/ldap.md#configuration) to use to authenticate the user. This field is enabled only if *Frontend access* is set to LDAP or System default. |
| *Multi-factor authentication* | Select which multi-factor authentication [method](../../web_interface/frontend_sections/users/authentication/mfa.md#method-configuration) to use to authenticate the user: **Default** - use the method set as default in MFA configuration; this option is selected by default for new user groups if MFA is enabled; **<Method name>** - use selected method (for example, "Zabbix TOTP"); **Disabled** - MFA is disabled for this group; this option is selected by default for new user groups if MFA is disabled. Note that if a user belongs to multiple user groups with MFA enabled (or at least one group has MFA enabled), the following authentication rules apply: if any group uses the "Default" MFA method, it will authenticate the user; otherwise, the first method (ordered alphabetically) will be used for authentication. |
| *Enabled* | Status of user group and group members. *Checked* - user group and users are enabled *Unchecked* - user group and users are disabled |
| *Debug mode* | Mark this checkbox to activate [debug mode](../../web_interface/debug_mode.md) for the users. |

The **Template permissions** tab allows you to specify user group access to template groups and, through them, to template data:

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/user_group_templates.png)

The **Host permissions** tab allows you to specify user group access to host groups and, through them, to host data:

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/user_group_hosts.png)

Click ![](https://www.zabbix.com/documentation/current/assets/en/manual/config/add_link.png) to choose the template/host groups (be it a parent or a nested group) and assign permissions to those.
Start typing the group name (a dropdown of matching groups will appear) or click *Select* for a popup window listing all groups to be opened.

Then use the option buttons to assign permissions to the chosen groups.
Possible permissions are the following:

- **Read-write** - read-write access to a group
- **Read** - read-only access to a group
- **Deny** - access to a group denied

If the same template/host group is added in several rows with different permissions set, the strictest permission will be applied.

Note that a *Super admin* user can enforce nested groups to have the same level of permissions as the parent group; this can be done in the [host](../hosts/host_groups.md)/[template](../templates/template_groups.md) group configuration form.

The **Template permissions** and **Host permissions** tabs support the same set of parameters.

Permissions affect what Admin level users can see and configure in the *Data collection* section:

- Hosts and templates that the user has only *Read* access to are not displayed in *Data collection > Hosts* and *Data collection > Templates*, so the user cannot configure them.
  These hosts and their data are still displayed in other sections, for example, in *Monitoring > Hosts*.
- If a user group has *Read-write* permissions to a host and *Deny* or no permissions to a template linked to this host, users of this group do not see the template among the host's linked templates and cannot unlink it.
  In the lists of items, triggers, and other entities inherited from this template, *Inaccessible template* is displayed instead of the template name.

Current permissions to groups are displayed in the *Permissions* block, and those can be modified or removed.

If a user group has **Read-write** permissions to a host and **Deny** or no permissions to a template linked to this host, the users of such group will not be able to edit templated items on the host, and template name will be displayed as *Inaccessible template*.

The **Proxy access list** tab allows you to specify user group access to proxies, either individually or through proxy groups:

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/user_group_proxies.png)

Use the *Proxy groups* field to apply the permission to the selected groups.
A proxy that belongs to a group can only be allowed or denied through that group.
Use the *Proxies* field to add individual proxies that do not belong to any proxy group.

*Proxies* and *Proxy groups* support the same set of parameters.

Click the *Select* button next to the *Proxies* or *Proxy groups* field to select proxies or proxy groups, respectively.
Alternatively, start typing the name of a proxy or proxy group in the corresponding field.
A dropdown list of matching proxies or proxy groups appears.

Select *Allow list* to allow the user group to access only the selected proxies and proxy groups.  
If the *Proxies* selection is empty for the *Allow list*, the user group has no access to any proxy that does not belong to a proxy group.
If the *Proxy groups* selection is empty for the *Allow list*, the user group has no access to any proxy group.

Select *Deny list* to deny the user group access to the selected proxies and proxy groups.
Access to all other proxies and proxy groups is allowed.  
If the *Proxies* selection is empty for the *Deny list*, the user group has full access to all proxies that does not belong to a proxy group.
If the *Proxy groups* selection is empty for the *Deny list*, the user group has full access to all proxy groups.

Permission precedence rules for users who belong to multiple user groups:

- *Deny list* overrides *Allow list*.
  If any group denies access to a proxy/proxy group, the user cannot access it.
- *Allow list* permissions are cumulative.
  If multiple groups allow access, the user can access all proxies allowed by those groups.

The **Problem tag filter** tab allows setting tag-based permissions for user groups to see problems filtered by tag name and value:

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/user_group_tags.png)

Click ![](https://www.zabbix.com/documentation/current/assets/en/manual/config/add_link.png) to choose the host groups.
To select a host group to apply a tag filter for, click *Select* to get the complete list of existing host groups or start typing the name of a host group to get a dropdown of matching groups.
Only host groups will be displayed, because problem tag filter cannot be applied to template groups.

Tag names without values can be added, but values without names cannot.
Only the first three tags (with values, if any) are displayed in the *Permissions* block; if there are more, those can be seen by clicking or hovering over the ![](https://www.zabbix.com/documentation/current/assets/en/manual/config/items/itemtypes/dependent_item_button.png) icon.

Tag filter allows separating the access to host group from the possibility to see problems.

For example, if a database administrator needs to see only "MySQL" database problems, it is required to create a user group for database administrators first, then specify "target" tag name and "mysql" value.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/user_group_tag_filter_2.png)

If "target" tag name is specified and value field is left blank, the user group will see all problems with tag name "target" for the selected host group.

Make sure tag name and tag value are correctly specified, otherwise, the user group will not see any problems.

Let's review an example when a user is a member of several user groups selected.
Filtering in this case will use OR condition for tags.

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| **User group A** | | | **User group B** | | | **Visible result for a user (member) of both groups** |
| *Tag filter* | | | | | |
| *Host group* | *Tag name* | *Tag value* | *Host group* | *Tag name* | *Tag value* |
| Databases | target | mysql | Databases | target | oracle | target:mysql or target:oracle problems visible |
| Not configured in the **Problem tag filter** | | | Databases | target | oracle | target:oracle problems visible |

The **APM filter** tab allows you to specify user group access to [APM](../../web_interface/frontend_sections/apm.md) telemetry data (traces, metrics, and logs).

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/user_group_apm.png)

Click ![](https://www.zabbix.com/documentation/current/assets/en/manual/config/add_link.png) to add [resource attributes](https://opentelemetry.io/docs/concepts/resources/) that define which incoming data the user group is allowed to access.

Specify the resource attribute:

|  |  |
| --- | --- |
| *Key* | Enter the attribute key (e.g., `deployment.environment`, `cloud.region`). |
| *Value* | Enter the attribute value (e.g., `production`, `eu-central-1`). |
| *Category* | Select the category of incoming data to which the attribute applies: *Traces*, *Metrics*, *Logs*, or *All*. |

If no filters are specified in the *APM filter* tab, members of the user group can access all incoming data.

If filters are specified, members of the user group can access only incoming data that contains at least one of the specified resource attributes for the corresponding data category or for *All*.
An attribute matches a filter only if both the key and the value match.

Access is checked against the combined list of APM filters from all user groups to which the user belongs:

- Traces: a user can access a trace if at least one of its spans has a resource attribute that matches a filter for the *Traces* or *All* category.
- Spans: a user can access a span if at least one of its resource attributes matches a filter for the *Traces* or *All* category.
- Metrics: a user can access a metric if at least one of its resource attributes matches a filter for the *Metrics* or *All* category.
- Logs: a user can access a log record if at least one of its resource attributes matches a filter for the *Logs* or *All* category.

#### Access from several user groups

A user may belong to any number of user groups.
These groups may have different access permissions to hosts or templates.

Therefore, it is important to know what entities an unprivileged user will be able to access as a result.
In the following example, consider how access to host **X** (in Hostgroup 1) will be affected in various situations for a user who is in user groups A and B.

- If Group A has only *Read* access to Hostgroup 1, but Group B *Read-write* access to Hostgroup 1, the user will get **Read-write** access to 'X'.

"Read-write" permissions have precedence over "Read" permissions.

- In the same scenario as above, if 'X' is simultaneously also in Hostgroup 2 that is **denied** to Group A or B, access to 'X' will be **unavailable**, despite a *Read-write* access to Hostgroup 1.
- If Group A has no permissions defined and Group B has a *Read-write* access to Hostgroup 1, the user will get **Read-write** access to 'X'.
- If Group A has *Deny* access to Hostgroup 1 and Group B has a *Read-write* access to Hostgroup 1, the user will get access to 'X' **denied**.

#### Other details

- An Admin level user with *Read-write* access to a host will not be able to link/unlink templates that belong to a template group they have no access to.
  With *Read* access to the template group, they can link/unlink its templates, but cannot edit them.
- Non-Super admin users (including *guest*) can see a network map only if it is empty, contains an image, or contains at least one host, host group, trigger, or map that they have at least *Read* access to (see also [map sharing](../visualization/maps/map.md)).
- Zabbix server will not send notifications to users defined as action operation recipients if access to the concerned host is denied or if they have no permissions to this host at all.
