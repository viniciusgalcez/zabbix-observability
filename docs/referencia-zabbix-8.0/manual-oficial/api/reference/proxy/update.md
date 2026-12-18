<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/proxy/update | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/proxy/update> · Zabbix 8.0 · capturado em 2026-12-18

# proxy.update

### Description

`object proxy.update(object/array proxies)`

This method allows you to update existing proxies.

This method is only available to *Super admin* user type. Permissions to call the method can be revoked in user role
settings. See [User roles](../../../web_interface/frontend_sections/users/user_roles.md) for more information.

### Parameters

`(object/array)` Proxy properties to be updated.

The `proxyid` property must be defined for each proxy, all other properties are optional. Only the passed properties
will be updated, all others will remain unchanged.

Additionally to the [standard proxy properties](object.md#proxy), the method accepts the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| hosts | array | [Hosts](../host/object.md) to be monitored by the proxy. If a host is already monitored by a different proxy, it will be reassigned to the current proxy.  The hosts must have only the `hostid` property defined. |
| apm | object | [Application performance monitoring (APM)](object.md#application-performance-monitoring-apm) settings of the proxy. |

### Return values

`(object)` Returns an object containing the IDs of the updated proxies under the `proxyids` property.

### Examples

#### Change hosts monitored by a proxy

Update the proxy to monitor the two given hosts.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "proxy.update",
    "params": {
        "proxyid": "10293",
        "hosts": [
            {
                "hostid": "10294"
            },
            {
                "hostid": "10295"
            }
        ]
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "proxyids": [
            "10293"
        ]
    },
    "id": 1
}
```

#### Change proxy status

Change the proxy to an active proxy and rename it to "Active proxy".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "proxy.update",
    "params": {
        "proxyid": "10293",
        "name": "Active proxy",
        "operating_mode": "0"
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "proxyids": [
            "10293"
        ]
    },
    "id": 1
}
```

#### Add a proxy to a proxy group

Update proxy with ID "5" and add it to proxy group with ID "1".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "proxy.create",
    "params": {
        "proxyid": "5",
        "proxy_groupid": "1",
        "local_address": "127.0.0.1"
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "proxyids": [
            "5"
        ]
    },
    "id": 1
}
```

### See also

- [Host](../host/object.md#host)
- [Proxy group](../proxygroup/object.md#proxy-group)

### Source

CProxy::update() in *ui/include/classes/api/services/CProxy.php*.
