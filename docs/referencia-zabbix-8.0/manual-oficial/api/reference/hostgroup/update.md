<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/hostgroup/update | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/hostgroup/update> · Zabbix 8.0 · capturado em 2026-12-18

# hostgroup.update

### Description

`object hostgroup.update(object/array hostGroups)`

This method allows you to update existing hosts groups.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` [Host group properties](object.md#host-group) to be updated.

The `groupid` property must be defined for each host group, all other
properties are optional. Only the given properties will be updated, all
others will remain unchanged.

### Return values

`(object)` Returns an object containing the IDs of the updated host
groups under the `groupids` property.

### Examples

#### Renaming a host group

Rename a host group to "Linux hosts".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "hostgroup.update",
    "params": {
        "groupid": "7",
        "name": "Linux hosts"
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
            "7"
        ]
    },
    "id": 1
}
```

#### Renaming multiple host groups

Rename two host groups to include region information in their names.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "hostgroup.update",
    "params": [
        {
            "groupid": "8",
            "name": "Europe/Linux hosts"
        },
        {
            "groupid": "9",
            "name": "Europe/Windows hosts"
        }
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
            "8",
            "9"
        ]
    },
    "id": 1
}
```

### Source

CHostGroup::update() in
*ui/include/classes/api/services/CHostGroup.php*.
