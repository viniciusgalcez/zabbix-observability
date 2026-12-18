<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/user/logout | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/user/logout> · Zabbix 8.0 · capturado em 2026-12-18

# user.logout

### Description

`string/object user.logout(array)`

This method allows you to log out of the API and invalidates the current authentication token.

This method is available to users of any type. Permissions
to call the method can be revoked in user role settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(array)` The method accepts an empty array.

### Return values

`(boolean)` Returns `true` if the user has been logged out successfully.

### Examples

#### Logging out

Log out from the API.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "user.logout",
    "params": [],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": true,
    "id": 1
}
```

### See also

- [user.login](login.md)

### Source

CUser::login() in *ui/include/classes/api/services/CUser.php*.
