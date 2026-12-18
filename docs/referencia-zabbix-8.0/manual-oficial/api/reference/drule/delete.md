<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/drule/delete | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/drule/delete> · Zabbix 8.0 · capturado em 2026-12-18

# drule.delete

### Description

`object drule.delete(array discoveryRuleIds)`

This method allows you to delete discovery rules.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(array)` IDs of the discovery rules to delete.

### Return values

`(object)` Returns an object containing the IDs of the deleted discovery
rules under the `druleids` property.

### Examples

#### Delete multiple discovery rules

Delete two discovery rules.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "drule.delete",
    "params": [
        "4",
        "6"
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "druleids": [
            "4",
            "6"
        ]
    },
    "id": 1
}
```

### Source

CDRule::delete() in *ui/include/classes/api/services/CDRule.php*.
