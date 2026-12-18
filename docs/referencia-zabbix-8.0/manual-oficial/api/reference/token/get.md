<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/token/get | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/token/get> · Zabbix 8.0 · capturado em 2026-12-18

# token.get

### Description

`integer/array token.get(object parameters)`

The method allows you to retrieve tokens according to the given parameters.

Only *Super admin* user type is allowed to view tokens for
other users.

### Parameters

`(object)` Parameters defining the desired output.

The method supports the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| tokenids | ID/array | Return only tokens with the given IDs. |
| userids | ID/array | Return only tokens created for the given users. |
| token | string | Return only tokens created for the given *Auth token*. |
| valid\_at | timestamp | Return only tokens, which are valid (not expired) at the given date and time. |
| expired\_at | timestamp | Return only tokens, which are expired (not valid) at the given date and time. |
| sortfield | string/array | Sort the result by the given properties.  Possible values: `tokenid`, `name`, `lastaccess`, `status`, `expires_at`, `created_at`. |
| countOutput | boolean | These parameters are described in the [reference commentary](../../reference_commentary.md#common-get-method-parameters). |
| excludeSearch | boolean |
| filter | object |
| limit | integer |
| output | query |
| preservekeys | boolean |
| search | object |
| searchByAny | boolean |
| searchWildcardsEnabled | boolean |
| sortorder | string/array |
| startSearch | boolean |

### Return values

`(integer/array)` Returns either:

- an array of objects;
- the count of retrieved objects, if the `countOutput` parameter has
  been used.

### Examples

#### Retrieve a token

Retrieve all data for the token with ID "2".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "token.get",
    "params": {
        "output": "extend",
        "tokenids": "2"
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": [
        {
            "tokenid": "1",
            "name": "The Token",
            "description": "",
            "userid": "1",
            "lastaccess": "0",
            "status": "0",
            "expires_at": "1609406220",
            "created_at": "1611239454",
            "creator_userid": "1"
        }
    ],
    "id": 1
}
```

### Source

CToken::get() in *ui/include/classes/api/services/CToken.php*.
