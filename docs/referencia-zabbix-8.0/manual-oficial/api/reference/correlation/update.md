<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/correlation/update | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/correlation/update> · Zabbix 8.0 · capturado em 2026-12-18

# correlation.update

### Description

`object correlation.update(object/array correlations)`

This method allows you to update existing correlations.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings. See
[User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` Correlation properties to be updated.

The `correlationid` property must be defined for each correlation, all
other properties are optional. Only the passed properties will be
updated, all others will remain unchanged.

Additionally to the [standard correlation
properties](object.md#correlation), the method accepts the following
parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| filter | object | [Correlation filter](object.md#correlation-filter) object to replace the current filter. |
| operations | array | [Correlation operations](object.md#correlation-operation) to replace existing operations. |

### Return values

`(object)` Returns an object containing the IDs of the updated
correlations under the `correlationids` property.

### Examples

#### Disable correlation

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "correlation.update",
    "params": {
        "correlationid": "1",
        "status": "1"
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "correlationids": [
            "1"
        ]
    },
    "id": 1
}
```

#### Replace conditions, but keep the evaluation method

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "correlation.update",
    "params": {
        "correlationid": "1",
        "filter": {
            "conditions": [
                {
                    "type": 3,
                    "oldtag": "error",
                    "newtag": "ok"
                }
            ]
        }
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "correlationids": [
            "1"
        ]
    },
    "id": 1
}
```

### See also

- [Correlation filter](object.md#correlation-filter)
- [Correlation operation](object.md#correlation-operation)

### Source

CCorrelation::update() in
*ui/include/classes/api/services/CCorrelation.php*.
