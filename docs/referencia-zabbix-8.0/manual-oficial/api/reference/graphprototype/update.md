<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/graphprototype/update | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/graphprototype/update> · Zabbix 8.0 · capturado em 2026-12-18

# graphprototype.update

### Description

`object graphprototype.update(object/array graphPrototypes)`

This method allows you to update existing graph prototypes.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` Graph prototype properties to be updated.

The `graphid` property must be defined for each graph prototype, all
other properties are optional. Only the passed properties will be
updated, all others will remain unchanged.

Additionally to the [standard graph prototype
properties](object.md#graph-prototype), the method accepts the following
parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| gitems | array | [Graph items](../graphitem/object.md) to replace existing graph items. If a graph item has the `gitemid` property defined it will be updated; otherwise, a new graph item will be created. |

### Return values

`(object)` Returns an object containing the IDs of the updated graph
prototypes under the `graphids` property.

### Examples

#### Changing the size of a graph prototype

Change the size of a graph prototype to 1100 to 400 pixels.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "graphprototype.update",
    "params": {
        "graphid": "439",
        "width": 1100,
        "height": 400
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
            "439"
        ]
    },
    "id": 1
}
```

### Source

CGraphPrototype::update() in
*ui/include/classes/api/services/CGraphPrototype.php*.
