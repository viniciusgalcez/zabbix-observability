<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/ceprule/resettimewindows | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/ceprule/resettimewindows> · Zabbix 8.0 · capturado em 2026-12-18

# ceprule.resettimewindows

### Description

`object ceprule.resettimewindows(object/array cep_ruleid)`

This method allows you to reset time windows for an existing CEP rule.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings. See
[User roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object)` CEP rule object must have a `cep_ruleid` property defined.

### Return values

`(object)` Returns an object containing the ID of the CEP rule whose time windows have been reset under the `cep_ruleid` property.

### Examples

#### Reset time windows for CEP rule

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "ceprule.resettimewindows",
    "params": {
        "cep_ruleid": "1"
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
      "cep_ruleid": "1"
    },
    "id": 1
}
```

### See also

- [CEP rule](object.md#cep-rule)

### Source

CCepRule::resettimewindows() in
*ui/include/classes/api/services/CCepRule.php*.
