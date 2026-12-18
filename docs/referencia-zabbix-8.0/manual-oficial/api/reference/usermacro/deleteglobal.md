<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/usermacro/deleteglobal | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/usermacro/deleteglobal> · Zabbix 8.0 · capturado em 2026-12-18

# usermacro.deleteglobal

### Description

`object usermacro.deleteglobal(array globalMacroIds)`

This method allows you to delete global macros.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings. See
[User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(array)` IDs of the global macros to delete.

### Return values

`(object)` Returns an object containing the IDs of the deleted global
macros under the `globalmacroids` property.

### Examples

#### Deleting multiple global macros

Delete two global macros.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "usermacro.deleteglobal",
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
        "globalmacroids": [
            "32",
            "11"
        ]
    },
    "id": 1
}
```

### Source

CUserMacro::deleteGlobal() in
*ui/include/classes/api/services/CUserMacro.php*.
