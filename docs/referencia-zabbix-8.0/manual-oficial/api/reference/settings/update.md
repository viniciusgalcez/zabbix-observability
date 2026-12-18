<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/settings/update | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/settings/update> · Zabbix 8.0 · capturado em 2026-12-18

# settings.update

### Description

`object settings.update(object settings)`

This method allows you to update existing common settings.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings. See
[User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object)` [Settings properties](object.md#settings) to be updated.

### Return values

`(array)` Returns an array with the names of updated parameters.

### Examples

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "settings.update",
    "params": {
        "login_attempts": "1",
        "login_block": "1m"
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": [
        "login_attempts",
        "login_block"
    ],
    "id": 1
}
```

### Source

CSettings::update() in *ui/include/classes/api/services/CSettings.php*.
