<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/history/clear | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/history/clear> · Zabbix 8.0 · capturado em 2026-12-18

# history.clear

### Description

`object history.clear(array itemids)`

This method allows you to clear item history.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(array)` IDs of items to clear.

### Return values

`(object)` Returns an object containing the IDs of the cleared items
under the `itemids` property.

### Examples

#### Clear history

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "history.clear",
    "params": [
        "10325",
        "13205"
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "itemids": [
            "10325",
            "13205"
        ]
    },
    "id": 1
}
```

### Source

CHistory::clear() in *ui/include/classes/api/services/CHistory.php*.
