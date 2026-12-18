<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/map/delete | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/map/delete> · Zabbix 8.0 · capturado em 2026-12-18

# map.delete

### Description

`object map.delete(array mapIds)`

This method allows you to delete maps.

This method is available to users of any type. Permissions
to call the method can be revoked in user role settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(array)` IDs of the maps to delete.

### Return values

`(object)` Returns an object containing the IDs of the deleted maps
under the `sysmapids` property.

### Examples

#### Delete multiple maps

Delete two maps.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "map.delete",
    "params": [
        "12",
        "34"
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "sysmapids": [
            "12",
            "34"
        ]
    },
    "id": 1
}
```

### Source

CMap::delete() in *ui/include/classes/api/services/CMap.php*.
