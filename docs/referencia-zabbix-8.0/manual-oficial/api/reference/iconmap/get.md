<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/iconmap/get | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/iconmap/get> · Zabbix 8.0 · capturado em 2026-12-18

# iconmap.get

### Description

`integer/array iconmap.get(object parameters)`

The method allows you to retrieve icon maps according to the given parameters.

This method is available to users of any type. Permissions
to call the method can be revoked in user role settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object)` Parameters defining the desired output.

The method supports the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| iconmapids | ID/array | Return only icon maps with the given IDs. |
| sysmapids | ID/array | Return only icon maps that are used in the given maps. |
| selectMappings | query | Return a [`mappings`](object.md#icon-mapping) property with the icon mappings used. |
| sortfield | string/array | Sort the result by the given properties.  Possible values: `iconmapid`, `name`. |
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
- the count of retrieved objects, if the `countOutput` parameter has
  been used.

### Examples

#### Retrieve an icon map

Retrieve all data about icon map "3".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "iconmap.get",
    "params": {
        "iconmapids": "3",
        "output": "extend",
        "selectMappings": "extend"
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
            "mappings": [
                {
                    "iconmappingid": "3",
                    "iconmapid": "3",
                    "iconid": "6",
                    "inventory_link": "1",
                    "expression": "server",
                    "sortorder": "0"
                },
                {
                    "iconmappingid": "4",
                    "iconmapid": "3",
                    "iconid": "10",
                    "inventory_link": "1",
                    "expression": "switch",
                    "sortorder": "1"
                }
            ],
            "iconmapid": "3",
            "name": "Host type icons",
            "default_iconid": "2"
        }
    ],
    "id": 1
}
```

### See also

- [Icon mapping](object.md#icon-mapping)

### Source

CIconMap::get() in *ui/include/classes/api/services/CIconMap.php*.
