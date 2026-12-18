<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/templategroup/propagate | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/templategroup/propagate> · Zabbix 8.0 · capturado em 2026-12-18

# templategroup.propagate

### Description

`object templategroup.propagate(object parameters)`

This method allows you to apply permissions to all template groups' subgroups.

This method is only available to *Super admin* user types.
Permissions to call the method can be revoked in user role settings.
See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object)` Parameters defining the desired output.

The method supports the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| groups | object/array | [Template groups](object.md#template-group) to propagate.  The template groups must have only the `groupid` property defined.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* |
| permissions | boolean | Set `true` if need to propagate permissions.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* |

### Return values

`(object)` Returns an object containing the IDs of the propagated template
groups under the `groupids` property.

### Examples

#### Propagating template group permissions to its subgroups.

Propagate template group permissions to its subgroups.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "templategroup.propagate",
    "params": {
        "groups": [
            {
                "groupid": "15"
            }
        ],
        "permissions": true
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
            "15",
        ]
    },
    "id": 1
}
```

### See also

- [templategroup.update](update.md)
- [templategroup.massadd](massadd.md)
- [Template](../template/object.md#template)

### Source

CTemplateGroup::propagate() in
*ui/include/classes/api/services/CTemplateGroup.php*.
