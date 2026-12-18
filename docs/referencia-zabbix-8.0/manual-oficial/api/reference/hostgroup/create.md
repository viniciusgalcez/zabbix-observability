<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/hostgroup/create | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/hostgroup/create> · Zabbix 8.0 · capturado em 2026-12-18

# hostgroup.create

### Description

`object hostgroup.create(object/array hostGroups)`

This method allows you to create new host groups.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings. See
[User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` Host groups to create.

The method accepts host groups
with the [standard host group properties](object.md#host-group).

### Return values

`(object)` Returns an object containing the IDs of the created host
groups under the `groupids` property. The order of the returned IDs
matches the order of the passed host groups.

### Examples

#### Creating a host group

Create a host group called "Linux servers".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "hostgroup.create",
    "params": {
        "name": "Linux servers"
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
            "107819"
        ]
    },
    "id": 1
}
```

### Source

CHostGroup::create() in
*ui/include/classes/api/services/CHostGroup.php*.
