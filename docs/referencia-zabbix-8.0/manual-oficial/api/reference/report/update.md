<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/report/update | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/report/update> · Zabbix 8.0 · capturado em 2026-12-18

# report.update

### Description

`object report.update(object/array reports)`

This method allows you to update existing scheduled reports.

This method is only available to *Admin* and *Super admin*
user type. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` Scheduled report properties to be updated.

The `reportid` property must be defined for each scheduled report, all
other properties are optional. Only the passed properties will be
updated, all others will remain unchanged.

Additionally to the [standard scheduled report
properties](object.md#report) the method accepts the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| users | object/array | [Users](object.md#users) to replace the current users assigned to the scheduled report.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* if `user_groups` is not set |
| user\_groups | object/array | [User groups](object.md#user-groups) to replace the current user groups assigned to the scheduled report.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* if `users` is not set |

### Return values

`(object)` Returns an object containing the IDs of the updated scheduled
reports under the `reportids` property.

### Examples

#### Disabling scheduled report

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "report.update",
    "params": {
        "reportid": "1",
        "status": "0"
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "reportids": [
            "1"
        ]
    },
    "id": 1
}
```

### See also

- [Users](object.md#users)
- [User groups](object.md#user-groups)

### Source

CReport::update() in *ui/include/classes/api/services/CReport.php*.
