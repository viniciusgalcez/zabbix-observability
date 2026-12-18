<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/valuemap/delete | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/valuemap/delete> · Zabbix 8.0 · capturado em 2026-12-18

# valuemap.delete

### Description

`object valuemap.delete(array valuemapids)`

This method allows you to delete value maps.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings. See
[User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(array)` IDs of the value maps to delete.

### Return values

`(object)` Returns an object containing the IDs of the deleted value
maps under the `valuemapids` property.

### Examples

#### Deleting multiple value maps

Delete two value maps.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "valuemap.delete",
    "params": [
        "1",
        "2"
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "valuemapids": [
            "1",
            "2"
        ]
    },
    "id": 1
}
```

### Source

CValueMap::delete() in *ui/include/classes/api/services/CValueMap.php*.
