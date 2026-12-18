<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/usergroup/create | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/usergroup/create> · Zabbix 8.0 · capturado em 2026-12-18

# usergroup.create

### Description

`object usergroup.create(object/array userGroups)`

This method allows you to create new user groups.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings.
See [User roles](../../../web_interface/frontend_sections/users/user_roles.md) for more information.

### Parameters

`(object/array)` User groups to create.

Additionally to the [standard user group properties](object.md#user-group), the method accepts the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| hostgroup\_rights | object/array | Host group [permissions](object.md#permission) to assign to the user group. |
| proxies | object/array | Proxies to be linked to the user group. The proxies must have only the `proxyid` property defined. |
| proxy\_groups | object/array | Proxy groups to be linked to the user group. The proxy groups must have only the `proxy_groupid` property defined. |
| templategroup\_rights | object/array | Template group [permissions](object.md#permission) to assign to the user group. |
| tag\_filters | array | [Tag-based permissions](object.md#tagbased-permission) to assign to the user group. |
| apm\_filters | object/array | [APM-based permissions](object.md#apmbased-permission) to assign to the user group. |
| users | object/array | [Users](../user/object.md) to add to the user group.  The user must have only the `userid` property defined. |

### Return values

`(object)` Returns an object containing the IDs of the created user groups under the `usrgrpids` property.
The order of the returned IDs matches the order of the passed user groups.

### Examples

#### Creating a user group

Create a user group *Operation managers* with denied access to host group "2", and add a user to it.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "usergroup.create",
    "params": {
        "name": "Operation managers",
        "hostgroup_rights": {
            "id": "2",
            "permission": 0
        },
        "users": [
            {
                "userid": "12"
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
            "20"
        ]
    },
    "id": 1
}
```

### See also

- [Permission](object.md#permission)

### Source

CUserGroup::create() in *ui/include/classes/api/services/CUserGroup.php*.
