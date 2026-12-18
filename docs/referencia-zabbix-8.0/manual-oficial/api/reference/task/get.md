<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/task/get | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/task/get> · Zabbix 8.0 · capturado em 2026-12-18

# task.get

### Description

`integer/array task.get(object parameters)`

The method allows you to retrieve tasks according to the given parameters.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings. See
[User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object)` Parameters defining the desired output.

The method supports the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| taskids | ID/array | Return only tasks with the given IDs. |
| output | query | These parameters are described in the [reference commentary](../../reference_commentary.md#common-get-method-parameters). |
| preservekeys | boolean |

### Return values

`(integer/array)` Returns an array of objects.

### Examples

#### Retrieve task by ID

Retrieve all the data about the task with the ID "1".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "task.get",
    "params": {
        "output": "extend",
        "taskids": "1"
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
            "taskid": "1",
            "type": "7",
            "status": "3",
            "clock": "1601039076",
            "ttl": "3600",
            "proxyid": null,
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
            "result": {
                "data": {
                    "alerting": {
                        "alerts": 0,
                        "top": {
                            "media.alerts": []
                        },
                        "time": 0.000663
                    },
                    "lld": {
                        "rules": 0,
                        "values": 0,
                        "top": {
                            "values": []
                        },
                        "time": 0.000442
                    }
                },
                "status": "0"
            }
        }
    ],
    "id": 1
}
```

### See also

- [Task](object.md)
- ['Execute now' request object](object.md#execute-now-request-object)
- ['Refresh proxy configuration' request object](object.md#refresh-proxy-configuration-request-object)
- ['Diagnostic information' request object](object.md#diagnostic-information-request-object)

### Source

CTask::get() in *ui/include/classes/api/services/CTask.php*.
