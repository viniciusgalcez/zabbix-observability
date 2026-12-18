<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/graphprototype/get | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/graphprototype/get> · Zabbix 8.0 · capturado em 2026-12-18

# graphprototype.get

### Description

`integer/array graphprototype.get(object parameters)`

The method allows you to retrieve graph prototypes according to the given parameters.

This method is available to users of any type. Permissions
to call the method can be revoked in user role settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object)` Parameters defining the desired output.

The method supports the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| discoveryids | ID/array | Return only graph prototypes that belong to the given discovery rules. |
| graphids | ID/array | Return only graph prototypes with the given IDs. |
| groupids | ID/array | Return only graph prototypes that belong to hosts or templates in the given host groups or template groups. |
| hostids | ID/array | Return only graph prototypes that belong to the given hosts. |
| inherited | boolean | If set to `true` return only graph prototypes inherited from a template. |
| itemids | ID/array | Return only graph prototypes that contain the given item prototypes. |
| templated | boolean | If set to `true` return only graph prototypes that belong to templates. |
| templateids | ID/array | Return only graph prototypes that belong to the given templates. |
| selectDiscoveryData | query | Return a `discoveryData` property with the graph prototype discovery object data. The graph prototype discovery object links a discovered graph prototype to a graph prototype from which it was discovered.  It has the following properties: `parent_graphid` - `(ID)` ID of the graph prototype from which the graph has been created; `status` - `(int)` graph discovery status: 0 - *(default)* graph prototype is discovered, 1 - graph prototype is not discovered anymore; `ts_delete` - `(timestamp)` time when a graph prototype that is no longer discovered will be deleted. |
| selectDiscoveryRule | query | Return a [`discoveryRule`](../discoveryrule/object.md#lld-rule) property with the LLD rule that the graph prototype belongs to. |
| selectDiscoveryRulePrototype | query | Return a [`discoveryRulePrototype`](../discoveryruleprototype/object.md) property with the parent LLD rule prototype that the graph prototype belongs to. |
| selectGraphItems | query | Return a [`gitems`](../graphitem/object.md) property with the graph items used in the graph prototype. |
| selectHostGroups | query | Return a [`hostgroups`](../hostgroup/object.md) property with the host groups that the graph prototype belongs to. |
| selectHosts | query | Return a [`hosts`](../host/object.md) property with the hosts that the graph prototype belongs to. |
| selectItems | query | Return an `items` property with the [items](../item/object.md) and [item prototypes](../itemprototype/object.md) used in the graph prototype. |
| selectTemplateGroups | query | Return a [`templategroups`](../templategroup/object.md) property with the template groups that the graph prototype belongs to. |
| selectTemplates | query | Return a [`templates`](../template/object.md) property with the templates that the graph prototype belongs to. |
| filter | object | Return only those results that exactly match the given filter.  Accepts an object, where the keys are property names, and the values are either a single value or an array of values to match against.  Does not support properties of `text` [data type](../../reference_commentary.md#data-types).  Supports additional properties: `host` - technical name of the host that the graph prototype belongs to; `hostid` - ID of the host that the graph prototype belongs to. |
| sortfield | string/array | Sort the result by the given properties.  Possible values: `graphid`, `name`, `graphtype`, `discovered`. |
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

### Return values

`(integer/array)` Returns either:

- an array of objects;
- the count of retrieved objects, if the `countOutput` parameter has
  been used.

### Examples

#### Retrieving graph prototypes from an LLD rule

Retrieve all graph prototypes from an LLD rule.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "graphprototype.get",
    "params": {
        "output": "extend",
        "discoveryids": "27426"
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
            "graphid": "1017",
            "name": "Disk space usage {#FSNAME}",
            "width": "600",
            "height": "340",
            "yaxismin": "0.0000",
            "yaxismax": "0.0000",
            "templateid": "442",
            "show_work_period": "0",
            "show_triggers": "0",
            "graphtype": "2",
            "show_legend": "1",
            "show_3d": "1",
            "percent_left": "0.0000",
            "percent_right": "0.0000",
            "ymin_type": "0",
            "ymax_type": "0",
            "ymin_itemid": "0",
            "ymax_itemid": "0",
            "flags": "2"
            "discover": "0"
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

CGraphPrototype::get() in
*ui/include/classes/api/services/CGraphPrototype.php*.
