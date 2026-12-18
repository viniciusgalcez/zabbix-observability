<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/token/delete | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/token/delete> · Zabbix 8.0 · capturado em 2026-12-18

# token.delete

### Description

`object token.delete(array tokenids)`

This method allows you to delete tokens.

The *Manage API tokens* [permission](../../../web_interface/frontend_sections/users/user_roles.md#configuration) is required for the user role to manage tokens for other users.

### Parameters

`(array)` IDs of the tokens to delete.

### Return values

`(object)` Returns an object containing the IDs of the deleted tokens
under the `tokenids` property.

### Examples

#### Delete multiple tokens

Delete two tokens.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "token.delete",
    "params": [
        "188",
        "192"
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "tokenids": [
            "188",
            "192"
        ]
    },
    "id": 1
}
```

### Source

CToken::delete() in *ui/include/classes/api/services/CToken.php*.
