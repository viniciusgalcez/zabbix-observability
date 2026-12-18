<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/housekeeping/update | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/housekeeping/update> · Zabbix 8.0 · capturado em 2026-12-18

# housekeeping.update

### Description

`object housekeeping.update(object housekeeping)`

This method allows you to update existing housekeeping settings.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings. See
[User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object)` [Housekeeping properties](object.md#housekeeping) to be updated.

### Return values

`(array)` Returns an array with the names of updated parameters.

### Examples

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "housekeeping.update",
    "params": {
        "hk_events_mode": "1",
        "hk_events_trigger": "200d",
        "hk_events_internal": "2d",
        "hk_events_discovery": "2d"
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": [
        "hk_events_mode",
        "hk_events_trigger",
        "hk_events_internal",
        "hk_events_discovery"
    ],
    "id": 1
}
```

### Source

CHousekeeping::update() in
*ui/include/classes/api/services/CHousekeeping.php*.
