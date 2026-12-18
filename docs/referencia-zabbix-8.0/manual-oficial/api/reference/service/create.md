<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/service/create | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/service/create> · Zabbix 8.0 · capturado em 2026-12-18

# service.create

### Description

`object service.create(object/array services)`

This method allows you to create new services.

This method is available to users of any type. Permissions
to call the method can be revoked in user role settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` services to create.

Additionally to the [standard service properties](object.md#service), the
method accepts the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| children | array | Child [services](object.md#service) to be linked to the service.  The child services must have only the `serviceid` property defined. |
| parents | array | Parent [services](object.md#service) to be linked to the service.  The parent services must have only the `serviceid` property defined. |
| tags | array | [Service tags](object.md#service-tag) to be created for the service. |
| problem\_tags | array | [Problem tags](object.md#problem-tag) to be created for the service. |
| status\_rules | array | [Status rules](object.md#status-rule) to be created for the service. |

### Return values

`(object)` Returns an object containing the IDs of the created services
under the `serviceids` property. The order of the returned IDs matches
the order of the passed services.

### Examples

#### Creating a service

Create a service that will be switched to problem state, if at least one
child has a problem.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "service.create",
    "params": {
        "name": "Server 1",
        "algorithm": 1,
        "sortorder": 1
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "serviceids": [
            "5"
        ]
    },
    "id": 1
}
```

### Source

CService::create() in *ui/include/classes/api/services/CService.php*.
