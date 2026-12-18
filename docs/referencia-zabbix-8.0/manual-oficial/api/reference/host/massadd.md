<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/host/massadd | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/host/massadd> · Zabbix 8.0 · capturado em 2026-12-18

# host.massadd

### Description

`object host.massadd(object parameters)`

This method allows you to simultaneously add multiple related objects to all the given hosts.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object)` Parameters containing the IDs of the hosts to update and the
objects to add to all the hosts.

The method accepts the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| hosts | object/array | [Hosts](object.md) to be updated.  The hosts must have only the `hostid` property defined.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* |
| groups | object/array | [Host groups](../hostgroup/object.md) to add to the given hosts.  The host groups must have only the `groupid` property defined. |
| interfaces | object/array | [Host interfaces](../hostinterface/object.md) to be created for the given hosts. |
| macros | object/array | [User macros](../usermacro/object.md) to be created for the given hosts. |
| templates | object/array | [Templates](../template/object.md) to link to the given hosts.  The templates must have only the `templateid` property defined. |

### Return values

`(object)` Returns an object containing the IDs of the updated hosts
under the `hostids` property.

### Examples

#### Adding macros

Add two new macros to two hosts.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "host.massadd",
    "params": {
        "hosts": [
            {
                "hostid": "10160"
            },
            {
                "hostid": "10167"
            }
        ],
        "macros": [
            {
                "macro": "{$TEST1}",
                "value": "MACROTEST1"
            },
            {
                "macro": "{$TEST2}",
                "value": "MACROTEST2",
                "description": "Test description"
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
        "hostids": [
            "10160",
            "10167"
        ]
    },
    "id": 1
}
```

### See also

- [host.update](update.md)
- [Host group](../hostgroup/object.md#host-group)
- [Template](../template/object.md#template)
- [User
  macro](../usermacro/object.md#host-macro)
- [Host
  interface](../hostinterface/object.md#host-interface)

### Source

CHost::massAdd() in *ui/include/classes/api/services/CHost.php*.
