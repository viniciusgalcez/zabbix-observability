<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/iconmap/update | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/iconmap/update> · Zabbix 8.0 · capturado em 2026-12-18

# iconmap.update

### Description

`object iconmap.update(object/array iconMaps)`

This method allows you to update existing icon maps.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings. See
[User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` Icon map properties to be updated.

The `iconmapid` property must be defined for each icon map, all other
properties are optional. Only the passed properties will be updated, all
others will remain unchanged.

Additionally to the [standard icon map properties](object.md#icon-map), the
method accepts the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| mappings | array | [Icon mappings](object.md#icon-mapping) to replace the existing icon mappings. |

### Return values

`(object)` Returns an object containing the IDs of the updated icon maps
under the `iconmapids` property.

### Examples

#### Rename icon map

Rename an icon map to "OS icons".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "iconmap.update",
    "params": {
        "iconmapid": "1",
        "name": "OS icons"
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "iconmapids": [
            "1"
        ]
    },
    "id": 1
}
```

### See also

- [Icon mapping](object.md#icon-mapping)

### Source

CIconMap::update() in *ui/include/classes/api/services/CIconMap.php*.
