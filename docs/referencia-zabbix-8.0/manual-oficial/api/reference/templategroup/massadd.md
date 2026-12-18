<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/templategroup/massadd | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/templategroup/massadd> · Zabbix 8.0 · capturado em 2026-12-18

# templategroup.massadd

### Description

`object templategroup.massadd(object parameters)`

This method allows you to simultaneously add multiple related objects to all the given template groups.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object)` Parameters containing the IDs of the template groups to update
and the objects to add to all the template groups.

The method accepts the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| groups | object/array | [Template groups](object.md#template-group) to be updated.  The template groups must have only the `groupid` property defined.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* |
| templates | object/array | [Templates](../template/object.md#template) to add to all template groups.  The templates must have only the `templateid` property defined.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* |

### Return values

`(object)` Returns an object containing the IDs of the updated template
groups under the `groupids` property.

### Examples

#### Adding templates to template groups

Add two templates to template groups with IDs 12 and 13.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "templategroup.massadd",
    "params": {
        "groups": [
            {
                "groupid": "12"
            },
            {
                "groupid": "13"
            }
        ],
        "templates": [
            {
                "templateid": "10486"
            },
            {
                "templateid": "10487"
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
        "groupids": [
            "12",
            "13"
        ]
    },
    "id": 1
}
```

### See also

- [Template](../template/object.md#template)

### Source

CTemplateGroup::massAdd() in
*ui/include/classes/api/services/CTemplateGroup.php*.
