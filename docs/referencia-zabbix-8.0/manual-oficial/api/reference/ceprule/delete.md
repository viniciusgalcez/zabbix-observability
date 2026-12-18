<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/ceprule/delete | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/ceprule/delete> · Zabbix 8.0 · capturado em 2026-12-18

# ceprule.delete

### Description

`object ceprule.delete(array cep_ruleids)`

This method allows you to delete CEP rules.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings. See
[User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(array)` IDs of the CEP rules to delete.

### Return values

`(object)` Returns an object containing the IDs of the deleted
CEP rules under the `cep_ruleids` property.

### Example

#### Delete multiple CEP rules

Delete two CEP rules.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "ceprule.delete",
    "params": [
        "3",
        "4"
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "cep_ruleids": [
            "3",
            "4"
        ]
    },
    "id": 1
}
```

### Source

CCepRule::delete() in
*ui/include/classes/api/services/CCepRule.php*.
