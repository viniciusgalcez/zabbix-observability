<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/templategroup/create | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/templategroup/create> · Zabbix 8.0 · capturado em 2026-12-18

# templategroup.create

### Description

`object templategroup.create(object/array templateGroups)`

This method allows you to create new template groups.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings. See
[User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` Template groups to create. The method accepts template groups
with the [standard template group properties](object.md#template-group).

### Return values

`(object)` Returns an object containing the IDs of the created template
groups under the `groupids` property. The order of the returned IDs
matches the order of the passed template groups.

### Examples

#### Creating a template group

Create a template group called "Templates/Databases".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "templategroup.create",
    "params": {
        "name": "Templates/Databases"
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
            "107820"
        ]
    },
    "id": 1
}
```

### Source

CTemplateGroup::create() in
*ui/include/classes/api/services/CTemplateGroup.php*.
