<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/correlation/create | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/correlation/create> · Zabbix 8.0 · capturado em 2026-12-18

# correlation.create

### Description

`object correlation.create(object/array correlations)`

This method allows you to create new correlations.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings. See
[User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` Correlations to create.

Additionally to the [standard correlation
properties](object.md#correlation), the method accepts the following
parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| operations | array | [Correlation operations](object.md#correlation-operation) to create for the correlation.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* |
| filter | object | [Correlation filter](object.md#correlation-filter) object for the correlation.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* |

### Return values

`(object)` Returns an object containing the IDs of the created
correlations under the `correlationids` property. The order of the
returned IDs matches the order of the passed correlations.

### Examples

#### Create a new event tag correlation

Create a correlation using evaluation method `AND/OR` with one condition
and one operation. By default, the correlation will be enabled.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "correlation.create",
    "params": {
        "name": "new event tag correlation",
        "filter": {
            "evaltype": 0,
            "conditions": [
                {
                    "type": 1,
                    "tag": "ok"
                }
            ]
        },
        "operations": [
            {
                "type": 0
            }
        ]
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

#### Using a custom expression filter

Create a correlation that will use a custom filter condition. The
formula IDs "A" or "B" have been chosen arbitrarily. Condition type will
be "Host group" with operator "<>".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "correlation.create",
    "params": {
        "name": "new host group correlation",
        "description": "a custom description",
        "status": 0,
        "filter": {
            "evaltype": 3,
            "formula": "A or B",
            "conditions": [
                {
                    "type": 2,
                    "operator": 1,
                    "formulaid": "A"
                },
                {
                    "type": 2,
                    "operator": 1,
                    "formulaid": "B"
                }
            ]
        },
        "operations": [
            {
                "type": 1
            }
        ]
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
            "2"
        ]
    },
    "id": 1
}
```

### See also

- [Correlation filter](object.md#correlation-filter)
- [Correlation operation](object.md#correlation-operation)

### Source

CCorrelation::create() in
*ui/include/classes/api/services/CCorrelation.php*.
