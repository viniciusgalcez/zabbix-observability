<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/proxygroup/create | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/proxygroup/create> · Zabbix 8.0 · capturado em 2026-12-18

# proxygroup.create

### Description

`object proxygroup.create(object/array proxyGroups)`

This method allows you to create new proxy groups.

This method is only available to *Super admin* user type. Permissions to call the method can be revoked in user role
settings. See [User roles](../../../web_interface/frontend_sections/users/user_roles.md) for more information.

### Parameters

`(object/array)` Proxy groups to create.

The method accepts proxy groups with the [standard proxy group properties](object.md#proxy-group).

### Return values

`(object)` Returns an object containing the IDs of the created proxy groups under the `proxy_groupids` property.
The order of the returned IDs matches the order of the passed proxy groups.

### Examples

#### Create a proxy group

Create a proxy group with custom settings.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "proxygroup.create",
    "params": {
        "name": "Proxy group",
        "failover_delay": "5m",
        "min_online": "10"
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "proxy_groupids": [
            "5"
        ]
    },
    "id": 1
}
```

### Source

CProxyGroup::create() in *ui/include/classes/api/services/CProxyGroup.php*.
