<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/host/delete | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/host/delete> · Zabbix 8.0 · capturado em 2026-12-18

# host.delete

### Description

`object host.delete(array hosts)`

This method allows you to delete hosts.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(array)` IDs of hosts to delete.

### Return values

`(object)` Returns an object containing the IDs of the deleted hosts
under the `hostids` property.

### Examples

#### Deleting multiple hosts

Delete two hosts.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "host.delete",
    "params": [
        "13",
        "32"
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "hostids": [
            "13",
            "32"
        ]
    },
    "id": 1
}
```

### Source

CHost::delete() in *ui/include/classes/api/services/CHost.php*.
