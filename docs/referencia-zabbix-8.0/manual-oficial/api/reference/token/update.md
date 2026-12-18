<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/token/update | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/token/update> · Zabbix 8.0 · capturado em 2026-12-18

# token.update

### Description

`object token.update(object/array tokens)`

This method allows you to update existing tokens.

The *Manage API tokens* [permission](../../../web_interface/frontend_sections/users/user_roles.md#configuration) is required for the user role to manage tokens for other users.

### Parameters

`(object/array)` Token properties to be updated.

The `tokenid` property must be defined for each token, all other
properties are optional. Only the passed properties will be updated, all
others will remain unchanged.

The method accepts tokens with the [standard token properties](object.md).

### Return values

`(object)` Returns an object containing the IDs of the updated tokens
under the `tokenids` property.

### Examples

#### Remove token expiry

Remove expiry date from token.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "token.update",
    "params": {
        "tokenid": "2",
        "expires_at": "0"
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "tokenids": [
            "2"
        ]
    },
    "id": 1
}
```

### Source

CToken::update() in *ui/include/classes/api/services/CToken.php*.
