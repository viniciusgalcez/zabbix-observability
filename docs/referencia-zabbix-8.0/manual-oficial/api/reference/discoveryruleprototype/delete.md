<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/discoveryruleprototype/delete | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/discoveryruleprototype/delete> · Zabbix 8.0 · capturado em 2026-12-18

# discoveryruleprototype.delete

### Description

`object discoveryruleprototype.delete(array lldRuleIds)`

This method allows you to delete LLD rule prototypes.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(array)` IDs of the LLD rule prototypes to delete.

### Return values

`(object)` Returns an object containing the IDs of the deleted LLD rule prototypes
under the `ruleids` property.

### Examples

#### Deleting multiple LLD rule prototypes

Delete two LLD rule prototypes.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "discoveryruleprototype.delete",
    "params": [
        "47252",
        "47253"
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "ruleids": [
            "47252",
            "47253"
        ]
    },
    "id": 1
}
```

### Source

CDiscoveryRulePrototype::delete() in
*ui/include/classes/api/services/CDiscoveryRulePrototype.php*.
