<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/usergroup/get | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/usergroup/get> · Zabbix 8.0 · capturado em 2026-12-18

# usergroup.get

### Description

`integer/array usergroup.get(object parameters)`

The method allows you to retrieve user groups according to the given parameters.

This method is available to users of any type. Permissions
to call the method can be revoked in user role settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object)` Parameters defining the desired output.

The method supports the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| mfaids | ID/array | Return only user groups with the given MFA methods.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *supported* for *Super admin* type users |
| mfa\_status | integer | Return only user groups with the given MFA status.  Refer to the [user group page](object.md#user-group) for a list of supported statuses. |
| proxyids | ID/array | Return only user groups that contain the given proxies.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *supported* for *Super admin* type users. |
| proxy\_groupids | ID/array | Return only user groups that contain the given proxy groups.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *supported* for *Super admin* type users. |
| selectProxies | ID/array | Return a `proxies` property with user group proxies.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *supported* for *Super admin* type users. |
| selectProxyGroups | ID/array | Return a `proxy_groups` property with user group proxy groups.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *supported* for *Super admin* type users. |
| status | integer | Return only user groups with the given status.  Refer to the [user group page](object.md#user-group) for a list of supported statuses. |
| userids | ID/array | Return only user groups that contain the given users. |
| usrgrpids | ID/array | Return only user groups with the given IDs. |
| selectTagFilters | query | Return user group tag-based permissions in the [`tag_filters`](object.md#tagbased-permission) property. |
| selectApmFilters | query | Return user group APM-based permissions in the [`apm_filters`](object.md#apmbased-permission) property.  Supported properties: `key`, `value`, `signal_type`.  Default: `extend`. |
| selectUsers | query | Return the users from the user group in the [`users`](../user/object.md#user) property.  See [`user.get`](../user/get.md) for restrictions based on user type. |
| selectHostGroupRights | query | Return user group host group [permissions](object.md#permission) in the `hostgroup_rights` property.  Refer to the [user group page](object.md#permission) for a list of access levels to host groups. |
| selectTemplateGroupRights | query | Return user group template group [permissions](object.md#permission) in the `templategroup_rights` property.  Refer to the [user group page](object.md#permission) for a list of access levels to template groups. |
| limitSelects | integer | Limits the number of records returned by subselects. |
| output | query | [User group object](object.md) properties to be returned.  *Admin* and *User* type users may retrieve only the following properties: `usrgrpid`, `name`, `gui_access`, `users_status`, `debug_mode`, `mfa_status`.  Default: `extend`. |
| sortfield | string/array | Sort the result by the given properties.  Possible values: `usrgrpid`, `name`. |
| countOutput | boolean | These parameters are described in the [reference commentary](../../reference_commentary.md#common-get-method-parameters). |
| editable | boolean |
| excludeSearch | boolean |
| filter | object |
| limit | integer |
| preservekeys | boolean |
| search | object |
| searchByAny | boolean |
| searchWildcardsEnabled | boolean |
| sortorder | string/array |
| startSearch | boolean |

### Return values

`(integer/array)` Returns either:

- an array of objects;
- the count of retrieved objects, if the `countOutput` parameter has
  been used.

### Examples

#### Retrieving enabled user groups

Retrieve all enabled user groups.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "usergroup.get",
    "params": {
        "output": "extend",
        "status": 0
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": [
        {
            "usrgrpid": "7",
            "name": "Zabbix administrators",
            "gui_access": "0",
            "users_status": "0",
            "debug_mode": "1",
            "userdirectoryid": "0",
            "mfa_status": "0",
            "mfaid": "0"
        },
        {
            "usrgrpid": "8",
            "name": "Guests",
            "gui_access": "0",
            "users_status": "0",
            "debug_mode": "0",
            "userdirectoryid": "0",
            "mfa_status": "0",
            "mfaid": "0"
        },
        {
            "usrgrpid": "11",
            "name": "Enabled debug mode",
            "gui_access": "0",
            "users_status": "0",
            "debug_mode": "1",
            "userdirectoryid": "0",
            "mfa_status": "0",
            "mfaid": "0"
        },
        {
            "usrgrpid": "12",
            "name": "No access to the frontend",
            "gui_access": "2",
            "users_status": "0",
            "debug_mode": "0",
            "userdirectoryid": "0",
            "mfa_status": "0",
            "mfaid": "0"
        },
        {
            "usrgrpid": "14",
            "name": "Read only",
            "gui_access": "0",
            "users_status": "0",
            "debug_mode": "0",
            "userdirectoryid": "0",
            "mfa_status": "0",
            "mfaid": "0"
        },
        {
            "usrgrpid": "18",
            "name": "Deny",
            "gui_access": "0",
            "users_status": "0",
            "debug_mode": "0",
            "userdirectoryid": "0",
            "mfa_status": "0",
            "mfaid": "0"
        }
    ],
    "id": 1
}
```

### See also

- [User](../user/object.md#user)

### Source

CUserGroup::get() in *ui/include/classes/api/services/CUserGroup.php*.
