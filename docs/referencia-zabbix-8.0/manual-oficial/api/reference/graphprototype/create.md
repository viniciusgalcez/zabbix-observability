<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/graphprototype/create | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/graphprototype/create> · Zabbix 8.0 · capturado em 2026-12-18

# graphprototype.create

### Description

`object graphprototype.create(object/array graphPrototypes)`

This method allows you to create new graph prototypes.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` Graph prototypes to create.

Additionally to the [standard graph prototype
properties](object.md#graph-prototype), the method accepts the following
parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| gitems | array | [Graph items](../graphitem/object.md) to be created for the graph prototypes. Graph items can reference both items and item prototypes, but at least one item prototype must be present.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* |

### Return values

`(object)` Returns an object containing the IDs of the created graph
prototypes under the `graphids` property. The order of the returned IDs
matches the order of the passed graph prototypes.

### Examples

#### Creating a graph prototype

Create a graph prototype with two items.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "graphprototype.create",
    "params": {
        "name": "Disk space usage {#FSNAME}",
        "width": 900,
        "height": 200,
        "gitems": [
            {
                "itemid": "22828",
                "color": "00AA00"
            },
            {
                "itemid": "22829",
                "color": "3333FF"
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
        "graphids": [
            "652"
        ]
    },
    "id": 1
}
```

### See also

- [Graph item](../graphitem/object.md#graph-item)

### Source

CGraphPrototype::create() in
*ui/include/classes/api/services/CGraphPrototype.php*.
