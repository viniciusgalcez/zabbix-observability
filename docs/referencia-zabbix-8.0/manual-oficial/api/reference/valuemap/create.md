<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/valuemap/create | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/valuemap/create> · Zabbix 8.0 · capturado em 2026-12-18

# valuemap.create

### Description

`object valuemap.create(object/array valuemaps)`

This method allows you to create new value maps.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings. See
[User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` Value maps to create.

The method accepts value maps with the [standard value map
properties](object.md#value-map).

### Return values

`(object)` Returns an object containing the IDs of the created value
maps the `valuemapids` property. The order of the returned IDs matches
the order of the passed value maps.

### Examples

#### Creating a value map

Create one value map with two mappings.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "valuemap.create",
    "params": {
        "hostid": "50009",
        "name": "Service state",
        "mappings": [
            {
                "type": "1",
                "value": "1",
                "newvalue": "Up"
            },
            {
                "type": "5",
                "newvalue": "Down"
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
        "valuemapids": [
            "1"
        ]
    },
    "id": 1
}
```

### Source

CValueMap::create() in *ui/include/classes/api/services/CValueMap.php*.
