<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/maintenance/delete | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/maintenance/delete> · Zabbix 8.0 · capturado em 2026-12-18

# maintenance.delete

### Description

`object maintenance.delete(array maintenanceIds)`

This method allows you to delete maintenance periods.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(array)` IDs of the maintenance periods to delete.

### Return values

`(object)` Returns an object containing the IDs of the deleted
maintenance periods under the `maintenanceids` property.

### Examples

#### Deleting multiple maintenance periods

Delete two maintenance periods.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "maintenance.delete",
    "params": [
        "3",
        "1"
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "maintenanceids": [
            "3",
            "1"
        ]
    },
    "id": 1
}
```

### Source

CMaintenance::delete() in
*ui/include/classes/api/services/CMaintenance.php*.
