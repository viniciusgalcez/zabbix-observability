<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/iconmap/delete | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/iconmap/delete> · Zabbix 8.0 · capturado em 2026-12-18

# iconmap.delete

### Description

`object iconmap.delete(array iconMapIds)`

This method allows you to delete icon maps.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings. See
[User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(array)` IDs of the icon maps to delete.

### Return values

`(object)` Returns an object containing the IDs of the deleted icon maps
under the `iconmapids` property.

### Examples

#### Delete multiple icon maps

Delete two icon maps.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "iconmap.delete",
    "params": [
        "2",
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
        "iconmapids": [
            "2",
            "5"
        ]
    },
    "id": 1
}
```

### Source

CIconMap::delete() in *ui/include/classes/api/services/CIconMap.php*.
