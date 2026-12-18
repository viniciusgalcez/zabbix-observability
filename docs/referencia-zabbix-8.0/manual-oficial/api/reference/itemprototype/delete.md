<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/itemprototype/delete | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/itemprototype/delete> · Zabbix 8.0 · capturado em 2026-12-18

# itemprototype.delete

### Description

`object itemprototype.delete(array itemPrototypeIds)`

This method allows you to delete item prototypes.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(array)` IDs of the item prototypes to delete.

### Return values

`(object)` Returns an object containing the IDs of the deleted item
prototypes under the `prototypeids` property.

### Examples

#### Deleting multiple item prototypes

Delete two item prototypes.  
Dependent item prototypes are removed automatically if master item or item prototype is deleted.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "itemprototype.delete",
    "params": [
        "27352",
        "27356"
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "prototypeids": [
            "27352",
            "27356"
        ]
    },
    "id": 1
}
```

### Source

CItemPrototype::delete() in
*ui/include/classes/api/services/CItemPrototype.php*.
