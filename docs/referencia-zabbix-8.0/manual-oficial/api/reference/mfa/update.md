<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/mfa/update | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/mfa/update> · Zabbix 8.0 · capturado em 2026-12-18

# mfa.update

### Description

`object mfa.update(object/array MFA methods)`

This method allows you to update existing MFA methods.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings.
See [User roles](../../../web_interface/frontend_sections/users/user_roles.md) for more information.

### Parameters

`(object/array)` MFA method properties to be updated.

The `mfaid` property must be defined for each item, all other properties are optional.
Only the passed properties will be updated, all others will remain unchanged.

The method accepts MFA methods with the [standard MFA method properties](object.md#mfa).

### Return values

`(object)` Returns an object containing the IDs of the updated MFA methods under the `mfaids` property.

### Examples

#### Updating method properties

Update the hash function for generating TOTP codes and the verification code length for the "Zabbix TOTP" MFA method utilizing time-based one-time passwords (TOTP).

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "mfa.update",
    "params": {
        "mfaid": "1",
        "hash_function": 3,
        "code_length": 8
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "mfaids": [
            "1"
        ]
    },
    "id": 1
}
```

### Source

CMfa::update() in *ui/include/classes/api/services/CMfa.php*.
