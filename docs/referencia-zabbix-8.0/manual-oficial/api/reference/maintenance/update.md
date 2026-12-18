<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/maintenance/update | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/maintenance/update> · Zabbix 8.0 · capturado em 2026-12-18

# maintenance.update

### Description

`object maintenance.update(object/array maintenances)`

This method allows you to update existing maintenances.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` Maintenance properties to be updated.

The `maintenanceid` property must be defined for each maintenance, all
other properties are optional. Only the passed properties will be
updated, all others will remain unchanged.

Additionally to the [standard maintenance
properties](object.md#maintenance), the method accepts the following
parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| groups | object/array | [Host groups](../hostgroup/object.md) to replace the current groups.  The host groups must have only the `groupid` property defined.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* if `hosts` is not set |
| hosts | object/array | [Hosts](../host/object.md) to replace the current hosts.  The hosts must have only the `hostid` property defined.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* if `groups` is not set |
| triggers | object/array | [Triggers](../trigger/object.md) to replace the current triggers.  The triggers must have only the `triggerid` property defined.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* if `groups` and `hosts` are not set - *supported* if maintenance\_type=0 (with data collection) |
| event\_names | object/array | [Event names](../event/object.md) to replace the current event names.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *supported* if maintenance\_type=0 (with data collection) |
| tags | object/array | [Problem tags](object.md#problem-tag) to replace the current tags.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *supported* if `maintenance_type` of [Maintenance object](object.md#maintenance) is set to "with data collection" |
| timeperiods | object/array | Maintenance [time periods](object.md#time-period) to replace the current periods. |

### Return values

`(object)` Returns an object containing the IDs of the updated
maintenances under the `maintenanceids` property.

### Examples

#### Assigning different hosts

Replace the hosts currently assigned to maintenance with two different ones.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "maintenance.update",
    "params": {
        "maintenanceid": "3",
        "hosts": [
            {"hostid": "10085"},
            {"hostid": "10084"}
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
        "maintenanceids": [
            "3"
        ]
    },
    "id": 1
}
```

### See also

- [Time period](object.md#time-period)

### Source

CMaintenance::update() in
*ui/include/classes/api/services/CMaintenance.php*.
