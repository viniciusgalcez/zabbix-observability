<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/valuemap/update | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/valuemap/update> · Zabbix 8.0 · capturado em 2026-12-18

# valuemap.update

### Description

`object valuemap.update(object/array valuemaps)`

This method allows you to update existing value maps.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings. See
[User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` [Value map properties](object.md#value-map) to be updated.

The `valuemapid` property must be defined for each value map, all other
properties are optional. Only the passed properties will be updated, all
others will remain unchanged.

### Return values

`(object)` Returns an object containing the IDs of the updated value
maps under the `valuemapids` property.

### Examples

#### Changing value map name

Change value map name to "Device status".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "valuemap.update",
    "params": {
        "valuemapid": "2",
        "name": "Device status"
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
            "2"
        ]
    },
    "id": 1
}
```

#### Changing mappings for one value map.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "valuemap.update",
    "params": {
        "valuemapid": "2",
        "mappings": [
            {
                "type": "0",
                "value": "0",
                "newvalue": "Online"
            },
            {
                "type": "0",
                "value": "1",
                "newvalue": "Offline"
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
            "2"
        ]
    },
    "id": 1
}
```

### Source

CValueMap::update() in *ui/include/classes/api/services/CValueMap.php*.
