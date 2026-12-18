<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/proxy/create | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/proxy/create> · Zabbix 8.0 · capturado em 2026-12-18

# proxy.create

### Description

`object proxy.create(object/array proxies)`

This method allows you to create new proxies.

This method is only available to *Super admin* user type. Permissions to call the method can be revoked in user role
settings. See [User roles](../../../web_interface/frontend_sections/users/user_roles.md) for more information.

### Parameters

`(object/array)` Proxies to create.

Additionally to the [standard proxy properties](object.md#proxy), the method accepts the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| hosts | array | [Hosts](../host/object.md) to be monitored by the proxy. If a host is already monitored by a different proxy, it will be reassigned to the current proxy.  The hosts must have only the `hostid` property defined. |
| apm | object | [Application performance monitoring (APM)](object.md#application-performance-monitoring-apm) settings of the proxy. |

### Return values

`(object)` Returns an object containing the IDs of the created proxies under the `proxyids` property. The order of the
returned IDs matches the order of the passed proxies.

### Examples

#### Create an active proxy

Create an action proxy "Active proxy" and assign a host to be monitored by it.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "proxy.create",
    "params": {
        "name": "Active proxy",
        "operating_mode": "0",
        "hosts": [
            {
                "hostid": "10279"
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
            "10280"
        ]
    },
    "id": 1
}
```

#### Create a passive proxy

Create a passive proxy "Passive proxy" and assign two hosts to be monitored by it.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "proxy.create",
    "params": {
        "name": "Passive proxy",
        "operating_mode": "1",
        "address": "127.0.0.1",
        "port": "10051",
        "hosts": [
            {
                "hostid": "10192"
            },
            {
                "hostid": "10139"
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
            "10284"
        ]
    },
    "id": 1
}
```

#### Creating a proxy and adding it to a proxy group

Create an active proxy "Active proxy" and add it to proxy group with ID "1".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "proxy.create",
    "params": {
        "name": "Active proxy",
        "proxy_groupid": "1",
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
            "5"
        ]
    },
    "id": 1
}
```

#### Creating a proxy with certificate-based encryption

Create an active proxy with certificate-based [encryption](../../../security/using_certificates.md#zabbix-proxy). The proxy is configured to monitor host "10785".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "proxy.create",
    "params": {
        "name": "Active proxy",
        "operating_mode": "0",
        "hosts": [
            {
                "hostid": "10785"
            }
        ],
        "tls_accept": "4",
        "tls_issuer": "CN=Signing CA,OU=Development group,O=Zabbix SIA,DC=zabbix,DC=com",
        "tls_subject": "CN=Zabbix server,OU=Development group,O=Zabbix SIA,DC=zabbix,DC=com"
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
            "2"
        ]
    },
    "id": 1
}
```

#### Creating a proxy with APM enabled

Create an active proxy "Active proxy" with APM enabled.
The proxy accepts up to 1000 messages per second, adds the `deployment.environment` resource attribute to traces, and adds the `cloud.region` resource attribute to metrics.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "proxy.create",
    "params": {
        "name": "Active proxy",
        "operating_mode": "0",
        "apm": {
            "data_collection_status": "1",
            "max_messages_per_second": "1000",
            "additional_resource_attributes": [
                {
                    "key": "deployment.environment",
                    "value": "production",
                    "signal_type": "0"
                },
                {
                    "key": "cloud.region",
                    "value": "eu-central-1",
                    "signal_type": "1"
                }
            ]
        }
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
            "3"
        ]
    },
    "id": 1
}
```

### See also

- [Host](../host/object.md#host)
- [Proxy group](../proxygroup/object.md#proxy-group)

### Source

CProxy::create() in *ui/include/classes/api/services/CProxy.php*.
