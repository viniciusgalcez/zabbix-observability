<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/templategroup/massremove | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/templategroup/massremove> · Zabbix 8.0 · capturado em 2026-12-18

# templategroup.massremove

### Description

`object templategroup.massremove(object parameters)`

This method allows you to remove related objects from multiple template groups.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object)` Parameters containing the IDs of the template groups to update
and the objects that should be removed.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| groupids | ID/array | IDs of the [template groups](object.md#template-group) to be updated.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* |
| templateids | ID/array | IDs of the [templates](../template/object.md#template) to remove from all template groups.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* |

### Return values

`(object)` Returns an object containing the IDs of the updated template
groups under the `groupids` property.

### Examples

#### Removing templates from template groups

Remove two templates from the given template groups.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "templategroup.massremove",
    "params": {
        "groupids": [
            "5",
            "6"
        ],
        "templateids": [
            "30050",
            "30001"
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
            "5",
            "6"
        ]
    },
    "id": 1
}
```

### Source

CTemplateGroup::massRemove() in
*ui/include/classes/api/services/CTemplateGroup.php*.
