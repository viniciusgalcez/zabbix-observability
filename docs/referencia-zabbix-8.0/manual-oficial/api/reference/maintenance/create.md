<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/maintenance/create | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/maintenance/create> · Zabbix 8.0 · capturado em 2026-12-18

# maintenance.create

### Description

`object maintenance.create(object/array maintenances)`

This method allows you to create new maintenances.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` Maintenances to create.

Additionally to the [standard maintenance
properties](object.md#maintenance), the method accepts the following
parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| groups | object/array | [Host groups](../hostgroup/object.md) to be put into maintenance.  The host groups must have only the `groupid` property defined.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* if `hosts` is not set |
| hosts | object/array | [Hosts](../host/object.md) to be put into maintenance.  The hosts must have only the `hostid` property defined.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* if `groups` is not set |
| triggers | object/array | [Triggers](../trigger/object.md) to be put into maintenance.  The triggers must have only the `triggerid` property defined.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* if `groups` and `hosts` are not set - *supported* if maintenance\_type=0 (with data collection) |
| event\_names | object/array | [Event names](object.md#event-name) to define problems to be put into by maintenance.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *supported* if maintenance\_type=0 (with data collection) |
| tags | object/array | [Problem tags](object.md#problem-tag) to define problems to be put into maintenance.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *supported* if `maintenance_type` of [Maintenance object](object.md#maintenance) is set to "with data collection" |
| timeperiods | object/array | Maintenance [time periods](object.md#time-period).  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* |

### Return values

`(object)` Returns an object containing the IDs of the created
maintenances under the `maintenanceids` property. The order of the
returned IDs matches the order of the passed maintenances.

### Examples

#### Creating a maintenance

Create a maintenance with data collection for host group with ID "20", and with problem tags **service:mysqld** and **error**.
It must be active from 17.03.2026 till 17.03.2027, come in effect each Sunday at 18:00 and last for one hour.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "maintenance.create",
    "params": {
        "name": "Sunday maintenance",
        "active_since": 1773720240,
        "active_till": 1805256240,
        "tags_evaltype": 0,
        "groups": [
            {"groupid": "20"}
        ],
        "timeperiods": [
            {
                "period": 3600,
                "timeperiod_type": 3,
                "start_time": 64800,
                "every": 1,
                "dayofweek": 64
            }
        ],
        "tags": [
            {
                "tag": "service",
                "operator": "0",
                "value": "mysqld"
            },
            {
                "tag": "error",
                "operator": "2",
                "value": ""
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
        "maintenanceids": [
            "3"
        ]
    },
    "id": 1
}
```

#### Creating ad-hoc maintenance

Create a one hour ad-hoc maintenance with data collection for host group with ID "4", trigger with ID "12345", and event name **Printer: ink low**.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "maintenance.create",
    "params": {
        "name": "Ad-hoc maintenance",
        "active_since": 1792057740,
        "active_till": 1792061340,
        "tags_evaltype": 0,
        "groups": [
            {"groupid": "4"}
        ],
        "triggers": [
            {"triggerid": "12345"}
        ],
        "timeperiods": [
            {
                "period": 3600,
                "timeperiod_type": 0,
                "start_date": 1792057740
            }
        ],
        "event_names": [
            {
                "operator": "2",
                "value": "Printer: ink low"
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
        "maintenanceids": [
            "4"
        ]
    },
    "id": 1
}
```

### See also

- [Host](../host/object.md#host)
- [Host group](../hostgroup/object.md#host-group)
- [Trigger](../trigger/object.md#trigger)
- [Event name](object.md#event-name)
- [Problem tag](object.md#problem-tag)
- [Time period](object.md#time-period)

### Source

CMaintenance::create() in
*ui/include/classes/api/services/CMaintenance.php*.
