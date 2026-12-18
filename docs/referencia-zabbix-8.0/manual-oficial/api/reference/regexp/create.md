<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/regexp/create | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/regexp/create> · Zabbix 8.0 · capturado em 2026-12-18

# regexp.create

### Description

`object regexp.create(object/array regularExpressions)`

This method allows you to create new global regular expressions.

This method is only available to *Super admin* user types.
Permissions to call the method can be revoked in user role settings. See
[User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` Regular expressions to create.

Additionally to the [standard properties](object.md), the method accepts
the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| expressions | array | [Expressions](object.md#expressions) options.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* |

### Return values

`(object)` Returns an object containing the IDs of the created regular
expressions under the `regexpids` property.

### Examples

#### Creating a new global regular expression.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "regexp.create",
    "params": {
        "name": "Storage devices for SNMP discovery",
        "description": "Global regular expression used to discover and identify memory resources on the monitored host",
        "test_string": "/boot",
        "expressions": [
            {
                "expression": "^(Physical memory|Virtual memory|Memory buffers|Cached memory|Swap space)$",
                "expression_type": "4",
                "case_sensitive": "1"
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
        "regexpids": [
            "9"
        ]
    },
    "id": 1
}
```

### Source

CRegexp::create() in *ui/include/classes/api/services/CRegexp.php*.
