<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/user/resettotp | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/user/resettotp> · Zabbix 8.0 · capturado em 2026-12-18

# user.resettotp

### Description

`object user.resettotp(object/array users)`

This method allows you to reset user TOTP secrets.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings.
See [User roles](../../../web_interface/frontend_sections/users/user_roles.md) for more information.

### Parameters

`(array)` IDs of users for which to reset TOTP secrets.

User sessions for the specified users will also be deleted (except for the user sending the request).

### Return values

`(object)` Returns an object containing the IDs of the users for which TOTP secrets have been reset, under the `userids` property.

### Examples

#### Resetting TOTP secrets for multiple users

Reset TOTP secrets for two users.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "user.resettotp",
    "params": [
        "1",
        "5"
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "userids": [
            "1",
            "5"
        ]
    },
    "id": 1
}
```

### See also

- [MFA object](../mfa/object.md)

### Source

CUser::resettotp() in *ui/include/classes/api/services/CUser.php*.
