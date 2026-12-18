<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/service/delete | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/service/delete> · Zabbix 8.0 · capturado em 2026-12-18

# service.delete

### Description

`object service.delete(array serviceIds)`

This method allows you to delete services.

This method is available to users of any type. Permissions
to call the method can be revoked in user role settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(array)` IDs of the services to delete.

### Return values

`(object)` Returns an object containing the IDs of the deleted services
under the `serviceids` property.

### Examples

#### Deleting multiple services

Delete two services.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "service.delete",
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
        "serviceids": [
            "4",
            "5"
        ]
    },
    "id": 1
}
```

### Source

CService::delete() in *ui/include/classes/api/services/CService.php*.
