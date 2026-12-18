<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/discoveryrule/delete | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/discoveryrule/delete> · Zabbix 8.0 · capturado em 2026-12-18

# discoveryrule.delete

### Description

`object discoveryrule.delete(array lldRuleIds)`

This method allows you to delete LLD rules.

This method is only available to *Admin* and *Super admin* user types.
Permissions to call the method can be revoked in user role settings.
See [User roles](../../../web_interface/frontend_sections/users/user_roles.md) for more information.  
The user will not be able to delete a LLD rule that discover entities using inaccessible proxy.
See [user group configuration](../../../config/users_and_usergroups/usergroup.md#configuration) (*Proxy access list*) for more information.

### Parameters

`(array)` IDs of the LLD rules to delete.

### Return values

`(object)` Returns an object containing the IDs of the deleted LLD rules
under the `ruleids` property.

### Examples

#### Deleting multiple LLD rules

Delete two LLD rules.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "discoveryrule.delete",
    "params": [
        "27665",
        "27668"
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
            "27665",
            "27668"
        ]
    },
    "id": 1
}
```

### Source

CDiscoveryRule::delete() in
*ui/include/classes/api/services/CDiscoveryRule.php*.
