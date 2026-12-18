<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/role/delete | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/role/delete> · Zabbix 8.0 · capturado em 2026-12-18

# role.delete

### Description

`object role.delete(array roleids)`

This method allows you to delete roles.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings. See
[User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(array)` IDs of the roles to delete.

### Return values

`(object)` Returns an object containing the IDs of the deleted roles
under the `roleids` property.

### Examples

#### Deleting multiple user roles

Delete two user roles.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "role.delete",
    "params": [
        "4",
        "5"
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "roleids": [
            "4",
            "5"
        ]
    },
    "id": 1
}
```

### Source

CRole::delete() in *ui/include/classes/api/services/CRole.php*.
