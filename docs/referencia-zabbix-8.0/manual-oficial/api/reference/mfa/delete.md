<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/mfa/delete | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/mfa/delete> · Zabbix 8.0 · capturado em 2026-12-18

# mfa.delete

### Description

`object mfa.delete(array mfaids)`

This method allows you to delete MFA methods.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings.
See [User roles](../../../web_interface/frontend_sections/users/user_roles.md) for more information.

### Parameters

`(array)` IDs of the MFA methods to delete.

### Return values

`(object)` Returns an object containing the IDs of the deleted MFA methods under the `mfaids` property.

### Examples

#### Deleting MFA methods

Delete an MFA method.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "mfa.delete",
    "params": [
        "2"
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "mfaids": [
            "2"
        ]
    },
    "id": 1
}
```

### Source

CMfa::delete() in *ui/include/classes/api/services/CMfa.php*.
