<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/graph/delete | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/graph/delete> · Zabbix 8.0 · capturado em 2026-12-18

# graph.delete

### Description

`object graph.delete(array graphIds)`

This method allows you to delete graphs.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(array)` IDs of the graphs to delete.

### Return values

`(object)` Returns an object containing the IDs of the deleted graphs
under the `graphids` property.

### Examples

#### Deleting multiple graphs

Delete two graphs.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "graph.delete",
    "params": [
        "652",
        "653"
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "graphids": [
            "652",
            "653"
        ]
    },
    "id": 1
}
```

### Source

CGraph::delete() in *ui/include/classes/api/services/CGraph.php*.
