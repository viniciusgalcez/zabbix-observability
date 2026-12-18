<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/regexp/delete | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/regexp/delete> · Zabbix 8.0 · capturado em 2026-12-18

# regexp.delete

### Description

`object regexp.delete(array regexpids)`

This method allows you to delete global regular expressions.

This method is only available to *Super admin* user types.
Permissions to call the method can be revoked in user role settings. See
[User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(array)` IDs of the regular expressions to delete.

### Return values

`(object)` Returns an object containing the IDs of the deleted regular
expressions under the `regexpids` property.

### Examples

#### Deleting multiple global regular expressions.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "regexp.delete",
    "params": [
        "16",
        "17"
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "regexpids": [
            "16",
            "17"
        ]
    },
    "id": 1
}
```

### Source

CRegexp::delete() in *ui/include/classes/api/services/CRegexp.php*.
