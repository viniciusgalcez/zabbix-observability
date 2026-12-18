<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/hostgroup/propagate | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/hostgroup/propagate> · Zabbix 8.0 · capturado em 2026-12-18

# hostgroup.propagate

### Description

`object hostgroup.propagate(object parameters)`

This method allows you to apply permissions and tag filters to all subgroups of a host group.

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
| groups | object/array | [Host groups](object.md) to propagate.  The host groups must have the `groupid` property defined.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* |
| permissions | boolean | Set to "true" to propagate permissions.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* if `tag_filters` is not set |
| tag\_filters | boolean | Set to "true" to propagate tag filters.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* if `permissions` is not set |

### Return values

`(object)` Returns an object containing the IDs of the propagated host
groups under the `groupids` property.

### Examples

#### Propagating host group permissions and tag filters to its subgroups.

Propagate host group permissions and tag filters to its subgroups.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "hostgroup.propagate",
    "params": {
        "groups": [
            {
                "groupid": "6"
            }
        ],
        "permissions": true,
        "tag_filters": true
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
            "6",
        ]
    },
    "id": 1
}
```

### See also

- [hostgroup.update](update.md)
- [hostgroup.massadd](massadd.md)
- [Host](../host/object.md#host)

### Source

CHostGroup::propagate() in
*ui/include/classes/api/services/CHostGroup.php*.
