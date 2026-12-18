<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/hostprototype/delete | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/hostprototype/delete> · Zabbix 8.0 · capturado em 2026-12-18

# hostprototype.delete

### Description

`object hostprototype.delete(array hostPrototypeIds)`

This method allows you to delete host prototypes.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(array)` IDs of the host prototypes to delete.

### Return values

`(object)` Returns an object containing the IDs of the deleted host
prototypes under the `hostids` property.

### Examples

#### Deleting multiple host prototypes

Delete two host prototypes.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "hostprototype.delete",
    "params": [
        "10103",
        "10105"
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "hostids": [
            "10103",
            "10105"
        ]
    },
    "id": 1
}
```

### Source

CHostPrototype::delete() in
*ui/include/classes/api/services/CHostPrototype.php*.
