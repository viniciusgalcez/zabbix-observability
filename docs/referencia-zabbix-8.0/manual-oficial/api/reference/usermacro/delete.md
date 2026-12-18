<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/usermacro/delete | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/usermacro/delete> · Zabbix 8.0 · capturado em 2026-12-18

# usermacro.delete

### Description

`object usermacro.delete(array hostMacroIds)`

This method allows you to delete host macros.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(array)` IDs of the host macros to delete.

### Return values

`(object)` Returns an object containing the IDs of the deleted host
macros under the `hostmacroids` property.

### Examples

#### Deleting multiple host macros

Delete two host macros.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "usermacro.delete",
    "params": [
        "32",
        "11"
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "hostmacroids": [
            "32",
            "11"
        ]
    },
    "id": 1
}
```

### Source

CUserMacro::delete() in
*ui/include/classes/api/services/CUserMacro.php*.
