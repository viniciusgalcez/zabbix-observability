<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/script/delete | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/script/delete> · Zabbix 8.0 · capturado em 2026-12-18

# script.delete

### Description

`object script.delete(array scriptIds)`

This method allows you to delete scripts.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings. See
[User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(array)` IDs of the scripts to delete.

### Return values

`(object)` Returns an object containing the IDs of the deleted scripts
under the `scriptids` property.

### Examples

#### Delete multiple scripts

Delete two scripts.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "script.delete",
    "params": [
        "3",
        "4"
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "scriptids": [
            "3",
            "4"
        ]
    },
    "id": 1
}
```

### Source

CScript::delete() in *ui/include/classes/api/services/CScript.php*.
