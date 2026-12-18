<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/proxy/delete | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/proxy/delete> · Zabbix 8.0 · capturado em 2026-12-18

# proxy.delete

### Description

`object proxy.delete(array proxies)`

This method allows you to delete proxies.

This method is only available to *Super admin* user type. Permissions to call the method can be revoked in user role
settings. See [User roles](../../../web_interface/frontend_sections/users/user_roles.md) for more information.

### Parameters

`(array)` IDs of proxies to delete.

### Return values

`(object)` Returns an object containing the IDs of the deleted proxies under the `proxyids` property.

### Examples

#### Delete multiple proxies

Delete two proxies.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "proxy.delete",
    "params": [
        "10286",
        "10285"
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "proxyids": [
            "10286",
            "10285"
        ]
    },
    "id": 1
}
```

### Source

CProxy::delete() in *ui/include/classes/api/services/CProxy.php*.
