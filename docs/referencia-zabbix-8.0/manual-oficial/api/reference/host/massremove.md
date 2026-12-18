<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/host/massremove | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/host/massremove> · Zabbix 8.0 · capturado em 2026-12-18

# host.massremove

### Description

`object host.massremove(object parameters)`

This method allows you to remove related objects from multiple hosts.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object)` Parameters containing the IDs of the hosts to update and the
objects that should be removed.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| hostids | ID/array | IDs of the hosts to be updated.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* |
| groupids | ID/array | IDs of the [host groups](../hostgroup/object.md) to remove the given hosts from. |
| interfaces | object/array | [Host interfaces](../hostinterface/object.md) to remove from the given hosts.  The host interface object must have only the `ip`, `dns` and `port` properties defined. |
| macros | string/array | [User macros](../usermacro/object.md) to delete from the given hosts. |
| templateids | ID/array | IDs of the [templates](../template/object.md) to unlink from the given hosts. |
| templateids\_clear | ID/array | IDs of the [templates](../template/object.md) to unlink and clear from the given hosts. |

### Return values

`(object)` Returns an object containing the IDs of the updated hosts
under the `hostids` property.

### Examples

#### Unlinking templates

Unlink a template from two hosts and delete all of the templated
entities.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "host.massremove",
    "params": {
        "hostids": ["69665", "69666"],
        "templateids_clear": "325"
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "hostids": [
            "69665",
            "69666"
        ]
    },
    "id": 1
}
```

### See also

- [host.update](update.md)
- [User
  macro](../usermacro/object.md#host-macro)
- [Host
  interface](../hostinterface/object.md#host-interface)

### Source

CHost::massRemove() in *ui/include/classes/api/services/CHost.php*.
