<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/sla/delete | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/sla/delete> · Zabbix 8.0 · capturado em 2026-12-18

# sla.delete

### Description

`object sla.delete(array slaids)`

This method allows you to delete SLA entries.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(array)` IDs of the SLAs to delete.

### Return values

`(object)` Returns an object containing the IDs of the deleted SLAs
under the `slaids` property.

### Examples

#### Deleting multiple SLAs

Delete two SLA entries.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "sla.delete",
    "params": [
        "4",
        "5"
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "slaids": [
            "4",
            "5"
        ]
    },
    "id": 1
}
```

### Source

CSla::delete() in *ui/include/classes/api/services/CSla.php*.
