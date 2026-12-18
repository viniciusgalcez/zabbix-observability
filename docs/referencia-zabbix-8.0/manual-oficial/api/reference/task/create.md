<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/task/create | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/task/create> · Zabbix 8.0 · capturado em 2026-12-18

# task.create

### Description

`object task.create(object/array tasks)`

This method allows you to create tasks.

This method is available to users of any type.
Permissions to call the method can be revoked in user role settings.
See [User roles](../../../web_interface/frontend_sections/users/user_roles.md) for more information.

### Parameters

`(object/array)` A task to create.

The method accepts tasks with the [standard task properties](object.md#task-object).

Note that 'Execute now' tasks can be created only for the following types of items/discovery rules:

- Zabbix agent (passive)
- Simple check
- SNMP agent (v1/v2/v3)
- Zabbix internal
- External check
- Database monitor
- HTTP agent
- IPMI agent
- SSH agent
- TELNET agent
- JMX agent
- Calculated
- Dependent item
- Script
- Browser
- Telemetry query

If the item/discovery rule is of type "Dependent item", then its master item must also be one of the above types.

### Return values

`(object)` Returns an object containing the IDs of the created tasks
under the `taskids` property. One task is created for each item and
low-level discovery rule. The order of the returned IDs matches the
order of the passed `itemids`.

### Examples

#### Creating a task

Create an 'Execute now' task for an item and a low-level discovery rule.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "task.create",
    "params": [
        {
            "type": 6,
            "request": {
                "itemid": "10092"
            }
        },
        {
            "type": 6,
            "request": {
                "itemid": "10093"
            }
        }
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "taskids": [
            "1",
            "2"
        ]
    },
    "id": 1
}
```

Create a 'Refresh proxy configuration' task for two proxies.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "task.create",
    "params": [
        {
            "type": 2,
            "request": {
                "proxyids": ["10459", "10460"]
            }
        }
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "taskids": [
            "1"
        ]
    },
    "id": 1
}
```

Create a 'Diagnostic information' task.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "task.create",
    "params": [
        {
            "type": 1,
            "request": {
                "alerting": {
                    "stats": [
                        "alerts"
                    ],
                    "top": {
                        "media.alerts": 10
                    }
                },
                "lld": {
                    "stats": "extend",
                    "top": {
                        "values": 5
                    }
                }
            },
            "proxyid": 0
        }
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "taskids": [
            "3"
        ]
    },
    "id": 1
}
```

### See also

- [Task](object.md)
- ['Execute now' request object](object.md#execute-now-request-object)
- ['Refresh proxy configuration' request object](object.md#refresh-proxy-configuration-request-object)
- ['Diagnostic information' request object](object.md#diagnostic-information-request-object)

### Source

CTask::create() in *ui/include/classes/api/services/CTask.php*.
