<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/templategroup/get | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/templategroup/get> · Zabbix 8.0 · capturado em 2026-12-18

# templategroup.get

### Description

`integer/array templategroup.get(object parameters)`

The method allows you to retrieve template groups according to the given parameters.

This method is available to users of any type. Permissions
to call the method can be revoked in user role settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object)` Parameters defining the desired output.

The method supports the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| graphids | ID/array | Return only template groups that contain templates with the given graphs. |
| groupids | ID/array | Return only template groups with the given template group IDs. |
| templateids | ID/array | Return only template groups that contain the given templates. |
| triggerids | ID/array | Return only template groups that contain templates with the given triggers. |
| with\_graphs | boolean | Return only template groups that contain templates with graphs. |
| with\_graph\_prototypes | boolean | Return only template groups that contain templates with graph prototypes. |
| with\_httptests | boolean | Return only template groups that contain templates with web checks. |
| with\_items | boolean | Return only template groups that contain templates with items.  Overrides the `with_simple_graph_items` parameters. |
| with\_item\_prototypes | boolean | Return only template groups that contain templates with item prototypes.  Overrides the `with_simple_graph_item_prototypes` parameter. |
| with\_simple\_graph\_item\_prototypes | boolean | Return only template groups that contain templates with item prototypes, which are enabled for creation and have numeric type of information. |
| with\_simple\_graph\_items | boolean | Return only template groups that contain templates with numeric items. |
| with\_templates | boolean | Return only template groups that contain templates. |
| with\_triggers | boolean | Return only template groups that contain templates with triggers. |
| selectTemplates | query | Return a [`templates`](../template/object.md) property with the templates that belong to the template group.  Supports `count`. |
| limitSelects | integer | Limits the number of records returned by subselects.  Applies to the following subselects: `selectTemplates` - results will be sorted by `template`. |
| sortfield | string/array | Sort the result by the given properties.  Possible values: `groupid`, `name`. |
| countOutput | boolean | These parameters are described in the [reference commentary](../../reference_commentary.md#common-get-method-parameters). |
| editable | boolean |
| excludeSearch | boolean |
| filter | object |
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

#### Retrieving data by name

Retrieve all data about two template groups named "Templates/Databases" and
"Templates/Modules".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "templategroup.get",
    "params": {
        "output": "extend",
        "filter": {
            "name": [
                "Templates/Databases",
                "Templates/Modules"
            ]
        }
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
            "groupid": "13",
            "name": "Templates/Databases",
            "uuid": "748ad4d098d447d492bb935c907f652f"
        },
        {
            "groupid": "8",
            "name": "Templates/Modules",
            "uuid": "57b7ae836ca64446ba2c296389c009b7"
        }
    ],
    "id": 1
}
```

### See also

- [Template](../template/object.md#template)

### Source

CTemplateGroup::get() in *ui/include/classes/api/services/CTemplateGroup.php*.
