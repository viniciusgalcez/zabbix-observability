<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/usergroup/update | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/usergroup/update> · Zabbix 8.0 · capturado em 2026-12-18

# usergroup.update

### Description

`object usergroup.update(object/array userGroups)`

This method allows you to update existing user groups.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings. See
[User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` User group properties to be updated.

The `usrgrpid` property must be defined for each user group, all other
properties are optional. Only the passed properties will be updated, all
others will remain unchanged.

Additionally to the [standard user group properties](object.md#user-group),
the method accepts the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| hostgroup\_rights | object/array | Host group [permissions](object.md#permission) to replace the current permissions assigned to the user group. |
| proxies | object/array | Proxies to be linked to the user group. The proxies must have only the `proxyid` property defined. |
| proxy\_groups | object/array | Proxy groups to be linked to the user group. The proxy groups must have only the `proxy_groupid` property defined. |
| templategroup\_rights | object/array | Template group [permissions](object.md#permission) to replace the current permissions assigned to the user group. |
| tag\_filters | array | [Tag-based permissions](object.md#tagbased-permission) to replace the current permissions assigned to the user group. |
| apm\_filters | object/array | [APM-based permissions](object.md#apmbased-permission) to replace the current permissions assigned to the user group. |
| users | object/array | [Users](../user/create.md) to replace the current users assigned to the user group.  The user must have only the `userid` property defined. |

### Return values

`(object)` Returns an object containing the IDs of the updated user
groups under the `usrgrpids` property.

### Examples

#### Enabling a user group and updating permissions

Enable a user group and provide read-write access for it to host groups "2" and "4".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "usergroup.update",
    "params": {
        "usrgrpid": "17",
        "users_status": "0",
        "hostgroup_rights": [
            {
                "id": "2",
                "permission": 3
            },
            {
                "id": "4",
                "permission": 3
            }
        ]
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "usrgrpids": [
            "17"
        ]
    },
    "id": 1
}
```

### See also

- [Permission](object.md#permission)

### Source

CUserGroup::update() in
*ui/include/classes/api/services/CUserGroup.php*.
