<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/graph/get | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/graph/get> · Zabbix 8.0 · capturado em 2026-12-18

# graph.get

### Description

`integer/array graph.get(object parameters)`

The method allows you to retrieve graphs according to the given parameters.

This method is available to users of any type. Permissions
to call the method can be revoked in user role settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object)` Parameters defining the desired output.

The method supports the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| graphids | ID/array | Return only graphs with the given IDs. |
| groupids | ID/array | Return only graphs that belong to hosts or templates in the given host groups or template groups. |
| templateids | ID/array | Return only graph that belong to the given templates. |
| hostids | ID/array | Return only graphs that belong to the given hosts. |
| itemids | ID/array | Return only graphs that contain the given items. |
| templated | boolean | If set to `true` return only graphs that belong to templates. |
| inherited | boolean | If set to `true` return only graphs inherited from a template. |
| expandName | flag | Expand macros in the graph name. |
| selectDiscoveryData | query | Return a `discoveryData` property with the graph discovery object data. The graph discovery object links a discovered graph to a graph prototype from which it was discovered.  It has the following properties: `parent_graphid` - `(ID)` ID of the graph prototype from which the graph has been created; `status` - `(int)` graph discovery status: 0 - *(default)* graph is discovered, 1 - graph is not discovered anymore; `ts_delete` - `(timestamp)` time when a graph that is no longer discovered will be deleted. |
| selectDiscoveryRule | query | Return a [`discoveryRule`](../drule/object.md) property with the low-level discovery rule that created the graph. |
| selectHostGroups | query | Return a [`hostgroups`](../hostgroup/object.md) property with the host groups that the graph belongs to. |
| selectTemplateGroups | query | Return a [`templategroups`](../templategroup/object.md) property with the template groups that the graph belongs to. |
| selectTemplates | query | Return a [`templates`](../template/object.md) property with the templates that the graph belongs to. |
| selectHosts | query | Return a [`hosts`](../host/object.md) property with the hosts that the graph belongs to. |
| selectItems | query | Return an [`items`](../item/object.md) property with the items used in the graph. |
| selectGraphItems | query | Return a [`gitems`](../graphitem/object.md) property with the items used in the graph. |
| filter | object | Return only those results that exactly match the given filter.  Accepts an object, where the keys are property names, and the values are either a single value or an array of values to match against.  Does not support properties of `text` [data type](../../reference_commentary.md#data-types).  Supports additional properties: `host` - technical name of the host that the graph belongs to; `hostid` - ID of the host that the graph belongs to. |
| sortfield | string/array | Sort the result by the given properties.  Possible values: `graphid`, `name`, `graphtype`. |
| countOutput | boolean | These parameters are described in the [reference commentary](../../reference_commentary.md#common-get-method-parameters). |
| editable | boolean |
| excludeSearch | boolean |
| limit | integer |
| output | query |
| preservekeys | boolean |
| search | object |
| searchByAny | boolean |
| searchWildcardsEnabled | boolean |
| sortorder | string/array |
| startSearch | boolean |
| selectGraphDiscovery | query | Return a `graphDiscovery` property with the graph discovery object. The graph discovery objects links the graph to a graph prototype from which it was created.  This query is **deprecated**, please use `selectDiscoveryData` instead. |

### Return values

`(integer/array)` Returns either:

- an array of objects;
- the count of retrieved objects, if the `countOutput` parameter has
  been used.

### Examples

#### Retrieving graphs from hosts

Retrieve all graphs from host "10107" and sort them by name.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "graph.get",
    "params": {
        "output": "extend",
        "hostids": 10107,
        "sortfield": "name"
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
            "graphid": "612",
            "name": "CPU jumps",
            "width": "900",
            "height": "200",
            "yaxismin": "0",
            "yaxismax": "100",
            "templateid": "439",
            "show_work_period": "1",
            "show_triggers": "1",
            "graphtype": "0",
            "show_legend": "1",
            "show_3d": "0",
            "percent_left": "0",
            "percent_right": "0",
            "ymin_type": "0",
            "ymax_type": "0",
            "ymin_itemid": "0",
            "ymax_itemid": "0",
            "flags": "0"
        },
        {
            "graphid": "613",
            "name": "CPU load",
            "width": "900",
            "height": "200",
            "yaxismin": "0",
            "yaxismax": "100",
            "templateid": "433",
            "show_work_period": "1",
            "show_triggers": "1",
            "graphtype": "0",
            "show_legend": "1",
            "show_3d": "0",
            "percent_left": "0",
            "percent_right": "0",
            "ymin_type": "1",
            "ymax_type": "0",
            "ymin_itemid": "0",
            "ymax_itemid": "0",
            "flags": "0"
        },
        {
            "graphid": "614",
            "name": "CPU utilization",
            "width": "900",
            "height": "200",
            "yaxismin": "0",
            "yaxismax": "100",
            "templateid": "387",
            "show_work_period": "1",
            "show_triggers": "0",
            "graphtype": "1",
            "show_legend": "1",
            "show_3d": "0",
            "percent_left": "0",
            "percent_right": "0",
            "ymin_type": "1",
            "ymax_type": "1",
            "ymin_itemid": "0",
            "ymax_itemid": "0",
            "flags": "0"
        },
        {
            "graphid": "645",
            "name": "Disk space usage /",
            "width": "600",
            "height": "340",
            "yaxismin": "0",
            "yaxismax": "0",
            "templateid": "0",
            "show_work_period": "0",
            "show_triggers": "0",
            "graphtype": "2",
            "show_legend": "1",
            "show_3d": "1",
            "percent_left": "0",
            "percent_right": "0",
            "ymin_type": "0",
            "ymax_type": "0",
            "ymin_itemid": "0",
            "ymax_itemid": "0",
            "flags": "4"
        }
    ],
    "id": 1
}
```

### See also

- [Discovery
  rule](../discoveryrule/object.md#lld-rule)
- [Graph item](../graphitem/object.md#graph-item)
- [Item](../item/object.md#item)
- [Host](../host/object.md#host)
- [Host group](../hostgroup/object.md#host-group)
- [Template](../template/object.md#template)
- [Template group](../templategroup/object.md#template-group)

### Source

CGraph::get() in *ui/include/classes/api/services/CGraph.php*.
