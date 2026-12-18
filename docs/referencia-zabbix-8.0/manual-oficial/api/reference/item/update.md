<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/item/update | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/item/update> · Zabbix 8.0 · capturado em 2026-12-18

# item.update

### Description

`object item.update(object/array items)`

This method allows you to update existing items.

Web items cannot be updated via the Zabbix API.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` Item properties to be updated.

The `itemid` property must be defined for each item, all other
properties are optional. Only the passed properties will be updated, all
others will remain unchanged.

Additionally to the [standard item properties](object.md#item), the method
accepts the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| preprocessing | array | [Item preprocessing](object.md#item-preprocessing) options to replace the current preprocessing options.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *read-only* for inherited objects or discovered objects |
| tags | array | [Item tags](object.md#item-tag).  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *read-only* for discovered objects |

### Return values

`(object)` Returns an object containing the IDs of the updated items
under the `itemids` property.

### Examples

#### Enabling an item

Enable an item, that is, set its status to "0".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "item.update",
    "params": {
        "itemid": "10092",
        "status": 0
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "itemids": [
            "10092"
        ]
    },
    "id": 1
}
```

#### Update dependent item

Update Dependent item name and Master item ID. Only dependencies on same
host are allowed, therefore Master and Dependent item should have same
hostid.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "item.update",
    "params": {
        "name": "Dependent item updated name",
        "master_itemid": "25562",
        "itemid": "189019"
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "itemids": [
            "189019"
        ]
    },
    "id": 1
}
```

#### Update HTTP agent item

Enable item value trapping.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "item.update",
    "params": {
        "itemid": "23856",
        "allow_traps": 1
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "itemids": [
            "23856"
        ]
    },
    "id": 1
}
```

#### Updating an item with preprocessing

Update an item with item preprocessing rule "In range".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "item.update",
    "params": {
        "itemid": "23856",
        "preprocessing": [
            {
                "type": 13,
                "params": "\n100",
                "error_handler": 1,
                "error_handler_params": ""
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
        "itemids": [
            "23856"
        ]
    },
    "id": 1
}
```

#### Updating a script item

Update a script item with a different script and remove unnecessary parameters that were used by previous script.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "item.update",
    "params": {
        "itemid": "23865",
        "parameters": [],
        "params": "Zabbix.log(3, 'Log test');\nreturn 1;"
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "itemids": [
            "23865"
        ]
    },
    "id": 1
}
```

### Source

CItem::update() in *ui/include/classes/api/services/CItem.php*.
