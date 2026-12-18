<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/authentication/update | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/authentication/update> · Zabbix 8.0 · capturado em 2026-12-18

# authentication.update

### Description

`object authentication.update(object authentication)`

This method allows you to update existing authentication settings.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings. See
[User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object)` [Authentication properties](object.md#authentication) to be updated.

### Return values

`(array)` Returns an array with the names of updated parameters.

### Examples

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "authentication.update",
    "params": {
        "http_auth_enabled": 1,
        "http_case_sensitive": 0,
        "http_login_form": 1
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": [
        "http_auth_enabled",
        "http_case_sensitive",
        "http_login_form"
    ],
    "id": 1
}
```

### Source

CAuthentication::update() in *ui/include/classes/api/services/CAuthentication.php*.
