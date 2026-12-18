<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/proxygroup/get | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/proxygroup/get> · Zabbix 8.0 · capturado em 2026-12-18

# proxygroup.get

### Description

`integer/array proxygroup.get(object parameters)`

The method allows you to retrieve proxy groups according to the given parameters.

This method is available to users of any type.
Permissions to call the method can be revoked in user role settings.
See [User roles](../../../web_interface/frontend_sections/users/user_roles.md) for more information.
Only proxy groups allowed by the *Proxy access list* of the user's [user groups](../../../config/users_and_usergroups/usergroup.md#configuration) are returned.

### Parameters

`(object)` Parameters defining the desired output.

The method supports the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| proxy\_groupids | ID/array | Return only proxy groups with the given IDs. |
| proxyids | ID/array | Return only proxy groups that contain the given proxies. |
| selectProxies | query | Return a [`proxies`](../proxy/object.md) property with the proxies that belong to the proxy group.  Supports `count`. |
| sortfield | string/array | Sort the result by the given properties.  Possible values: `proxy_groupid`, `name`. |
| countOutput | boolean | These parameters are described in the [reference commentary](../../reference_commentary.md#common-get-method-parameters). |
| editable | boolean |
| excludeSearch | boolean |
| filter | object |
| limit | integer |
| output | query |
| preservekeys | boolean |
| search | object |
| searchByAny | boolean |
| searchWildcardsEnabled | boolean |
| sortorder | string/array |
| startSearch | boolean |

### Return values

`(integer/array)` Returns either:

- an array of objects;
- the count of retrieved objects, if the `countOutput` parameter has been used.

### Examples

#### Retrieve all proxy groups

Retrieve all configured proxy groups with proxies.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "proxygroup.get",
    "params": {
        "output": "extend",
        "selectProxies": ["proxyid", "name"]
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": [
        {
            "proxy_groupid": "1",
            "name": "Proxy group 1",
            "failover_delay": "1m",
            "min_online": "3",
            "description": "",
            "state": "1",
            "proxies": [
                {
                    "proxyid": "1",
                    "name": "proxy 1"
                },
                {
                    "proxyid": "2",
                    "name": "proxy 2"
                }
            ]
        },
        {
            "proxy_groupid": "2",
            "name": "Proxy group 2",
            "failover_delay": "10m",
            "min_online": "3",
            "description": "",
            "state": "3",
            "proxies": [
                {
                    "proxyid": "3",
                    "name": "proxy 3"
                },
                {
                    "proxyid": "4",
                    "name": "proxy 4"
                },
                {
                    "proxyid": "5",
                    "name": "proxy 5"
                }
            ]
        }
    ],
    "id": 1
}
```

### See also

- [Proxy](../proxy/object.md#proxy)

### Source

CProxyGroup::get() in *ui/include/classes/api/services/CProxyGroup.php*.
