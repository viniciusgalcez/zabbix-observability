<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/dashboard/delete | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/dashboard/delete> · Zabbix 8.0 · capturado em 2026-12-18

# dashboard.delete

### Description

`object dashboard.delete(array dashboardids)`

This method allows you to delete dashboards.

This method is available to users of any type. Permissions
to call the method can be revoked in user role settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(array)` IDs of the dashboards to delete.

### Return values

`(object)` Returns an object containing the IDs of the deleted
dashboards under the `dashboardids` property.

### Examples

#### Deleting multiple dashboards

Delete two dashboards.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "dashboard.delete",
    "params": [
        "2",
        "3"
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "dashboardids": [
            "2",
            "3"
        ]
    },
    "id": 1
}
```

### Source

CDashboard::delete() in
*ui/include/classes/api/services/CDashboard.php*.
