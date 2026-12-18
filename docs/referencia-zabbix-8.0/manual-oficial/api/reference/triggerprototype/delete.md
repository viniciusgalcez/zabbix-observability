<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/triggerprototype/delete | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/triggerprototype/delete> · Zabbix 8.0 · capturado em 2026-12-18

# triggerprototype.delete

### Description

`object triggerprototype.delete(array triggerPrototypeIds)`

This method allows you to delete trigger prototypes.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(array)` IDs of the trigger prototypes to delete.

### Return values

`(object)` Returns an object containing the IDs of the deleted trigger
prototypes under the `triggerids` property.

### Examples

#### Deleting multiple trigger prototypes

Delete two trigger prototypes.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "triggerprototype.delete",
    "params": [
        "12002",
        "12003"
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "triggerids": [
            "12002",
            "12003"
        ]
    },
    "id": 1
}
```

### Source

CTriggerPrototype::delete() in
*ui/include/classes/api/services/CTriggerPrototype.php*.
