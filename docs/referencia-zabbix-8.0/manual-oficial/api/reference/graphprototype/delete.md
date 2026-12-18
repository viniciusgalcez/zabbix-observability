<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/graphprototype/delete | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/graphprototype/delete> · Zabbix 8.0 · capturado em 2026-12-18

# graphprototype.delete

### Description

`object graphprototype.delete(array graphPrototypeIds)`

This method allows you to delete graph prototypes.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(array)` IDs of the graph prototypes to delete.

### Return values

`(object)` Returns an object containing the IDs of the deleted graph
prototypes under the `graphids` property.

### Examples

#### Deleting multiple graph prototypes

Delete two graph prototypes.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "graphprototype.delete",
    "params": [
        "652",
        "653"
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "graphids": [
            "652",
            "653"
        ]
    },
    "id": 1
}
```

### Source

CGraphPrototype::delete() in
*ui/include/classes/api/services/CGraphPrototype.php*.
