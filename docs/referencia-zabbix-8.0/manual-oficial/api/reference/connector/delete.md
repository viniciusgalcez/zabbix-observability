<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/connector/delete | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/connector/delete> · Zabbix 8.0 · capturado em 2026-12-18

# connector.delete

### Description

`object connector.delete(array connectorids)`

This method allows you to delete connector entries.

This method is only available to *Super admin* user type. Permissions to call the method can be revoked in user role settings.
See [User roles](../../../web_interface/frontend_sections/users/user_roles.md) for more information.

### Parameters

`(array)` IDs of the connectors to delete.

### Return values

`(object)` Returns an object containing the IDs of the deleted connectors under the `connectorids` property.

### Examples

#### Deleting multiple connectors

Delete two connector entries.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "connector.delete",
    "params": [
        3,
        5
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "connectorids": [
            "3",
            "5"
        ]
    },
    "id": 1
}
```

### Source

CConnector::delete() in *ui/include/classes/api/services/CConnector.php*.
