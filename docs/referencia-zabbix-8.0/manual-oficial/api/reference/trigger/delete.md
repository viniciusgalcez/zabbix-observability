<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/trigger/delete | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/trigger/delete> · Zabbix 8.0 · capturado em 2026-12-18

# trigger.delete

### Description

`object trigger.delete(array triggerIds)`

This method allows you to delete triggers.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(array)` IDs of the triggers to delete.

### Return values

`(object)` Returns an object containing the IDs of the deleted triggers
under the `triggerids` property.

### Examples

#### Delete multiple triggers

Delete two triggers.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "trigger.delete",
    "params": [
        "12002",
        "12003"
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "triggerids": [
            "12002",
            "12003"
        ]
    },
    "id": 1
}
```

### Source

CTrigger::delete() in *ui/include/classes/api/services/CTrigger.php*.
