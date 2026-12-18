<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/usergroup/delete | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/usergroup/delete> · Zabbix 8.0 · capturado em 2026-12-18

# usergroup.delete

### Description

`object usergroup.delete(array userGroupIds)`

This method allows you to delete user groups.

[Deprovisioned](../../../web_interface/frontend_sections/users/authentication.md#configuration) users group
(the user group specified for `disabled_usrgrpid` in [Authentication](../authentication/object.md)) cannot be deleted.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings.
See [User roles](../../../web_interface/frontend_sections/users/user_roles.md) for more information.

### Parameters

`(array)` IDs of the user groups to delete.

### Return values

`(object)` Returns an object containing the IDs of the deleted user
groups under the `usrgrpids` property.

### Examples

#### Deleting multiple user groups

Delete two user groups.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "usergroup.delete",
    "params": [
        "20",
        "21"
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "usrgrpids": [
            "20",
            "21"
        ]
    },
    "id": 1
}
```

### Source

CUserGroup::delete() in
*ui/include/classes/api/services/CUserGroup.php*.
