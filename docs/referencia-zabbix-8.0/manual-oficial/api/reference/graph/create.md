<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/graph/create | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/graph/create> · Zabbix 8.0 · capturado em 2026-12-18

# graph.create

### Description

`object graph.create(object/array graphs)`

This method allows you to create new graphs.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` Graphs to create.

Additionally to the [standard graph properties](object.md#graph), the
method accepts the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| gitems | array | [Graph items](../graphitem/object.md) to be created for the graph.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* |

### Return values

`(object)` Returns an object containing the IDs of the created graphs
under the `graphids` property. The order of the returned IDs matches the
order of the passed graphs.

### Examples

#### Creating a graph

Create a graph with two items.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "graph.create",
    "params": {
        "name": "MySQL bandwidth",
        "width": 900,
        "height": 200,
        "gitems": [
            {
                "itemid": "22828",
                "color": "00AA00"
            },
            {
                "itemid": "22829",
                "color": "3333FF"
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
        "graphids": [
            "652"
        ]
    },
    "id": 1
}
```

### See also

- [Graph item](../graphitem/object.md#graph-item)

### Source

CGraph::create() in *ui/include/classes/api/services/CGraph.php*.
