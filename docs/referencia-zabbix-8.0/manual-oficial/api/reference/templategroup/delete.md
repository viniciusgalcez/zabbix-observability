<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/templategroup/delete | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/templategroup/delete> · Zabbix 8.0 · capturado em 2026-12-18

# templategroup.delete

### Description

`object templategroup.delete(array templateGroupIds)`

This method allows you to delete template groups.

A template group cannot be deleted if it contains templates that belong to this group only.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(array)` IDs of the template groups to delete.

### Return values

`(object)` Returns an object containing the IDs of the deleted template
groups under the `groupids` property.

### Examples

#### Deleting multiple template groups

Delete two template groups.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "templategroup.delete",
    "params": [
        "107814",
        "107815"
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "groupids": [
            "107814",
            "107815"
        ]
    },
    "id": 1
}
```

### Source

CTemplateGroup::delete() in
*ui/include/classes/api/services/CTemplateGroup.php*.
