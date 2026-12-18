<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/proxygroup/delete | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/proxygroup/delete> · Zabbix 8.0 · capturado em 2026-12-18

# proxygroup.delete

### Description

`object proxygroup.delete(array proxyGroupIds)`

This method allows you to delete proxy groups.

This method is only available to *Super admin* user type. Permissions to call the method can be revoked in user role
settings. See [User roles](../../../web_interface/frontend_sections/users/user_roles.md) for more information.

### Parameters

`(array)` IDs of proxy groups to delete.

### Return values

`(object)` Returns an object containing the IDs of the deleted proxy groups under the `proxy_groupids` property.

### Examples

#### Delete multiple proxy groups

Delete two proxy groups.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "proxygroup.delete",
    "params": [
        "5",
        "10"
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "proxy_groupids": [
            "5",
            "10"
        ]
    },
    "id": 1
}
```

### Source

CProxyGroup::delete() in *ui/include/classes/api/services/CProxyGroup.php*.
