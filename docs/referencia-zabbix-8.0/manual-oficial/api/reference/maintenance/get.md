<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/maintenance/get | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/maintenance/get> · Zabbix 8.0 · capturado em 2026-12-18

# maintenance.get

### Description

`integer/array maintenance.get(object parameters)`

The method allows you to retrieve maintenances according to the given parameters.

This method is available to users of any type.
Permissions to call the method can be revoked in user role settings.
See [User roles](../../../web_interface/frontend_sections/users/user_roles.md) for more information.

### Parameters

`(object)` Parameters defining the desired output.

The method supports the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| groupids | ID/array | Return only maintenances that are assigned to the given host groups. |
| hostids | ID/array | Return only maintenances that are assigned to the given hosts. |
| triggerids | ID/array | Return only maintenances that are assigned to the given triggers. |
| maintenanceids | ID/array | Return only maintenances with the given IDs. |
| selectHostGroups | query | Return a [`hostgroups`](../hostgroup/object.md) property with host groups assigned to the maintenance. |
| selectHosts | query | Return a [`hosts`](../host/object.md) property with hosts assigned to the maintenance. |
| selectTriggers | query | Return a [`triggers`](../host/object.md) property with triggers assigned to the maintenance. |
| selectEventNames | query | Return an [`event_names`](../host/object.md) proper,ty with event names assigned to the maintenance. |
| selectTags | query | Return a [`tags`](object.md#problem-tag) property with problem tags of the maintenance. |
| selectTimeperiods | query | Return a [`timeperiods`](object.md#time-period) property with time periods of the maintenance. |
| sortfield | string/array | Sort the result by the given properties.  Possible values: `maintenanceid`, `name`, `maintenance_type`, `active_since`, `active_till`. |
| countOutput | boolean | These parameters are described in the [reference commentary](../../reference_commentary.md#common-get-method-parameters). |
| editable | boolean |
| excludeSearch | boolean |
| filter | object |
| limit | integer |
| output | query |
| preservekeys | boolean |
| search | object |
| searchByAny | boolean |
| searchWildcardsEnabled | boolean |
| sortorder | string/array |
| startSearch | boolean |

### Return values

`(integer/array)` Returns either:

- an array of objects;
- the count of retrieved objects, if the `countOutput` parameter has been used.

### Examples

#### Retrieving maintenances

Retrieve all configured maintenances, the data about the assigned maintenance scope (host group, host, trigger, event name, tags), and defined time periods.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "maintenance.get",
    "params": {
        "output": "extend",
        "selectHostGroups": "extend",
        "selectHosts": "extend",
        "selectTriggers": "extend",
        "selectEventNames": "extend",
        "selectTags": "extend",
        "selectTimeperiods": "extend"
    },
    "id": 1
}
```

Response:

```
{
  "jsonrpc": "2.0",
  "result": [
    {
      "maintenanceid": "1",
      "name": "Regular DB maintenance",
      "maintenance_type": "0",
      "description": "",
      "active_since": "1791936000",
      "active_till": "2107555200",
      "tags_evaltype": "0",
      "hostgroups": [
        {
          "groupid": "20",
          "name": "Databases",
          "flags": "0",
          "uuid": "748ad4d098d447d492bb935c907f652f"
        }
      ],
      "triggers": [],
      "event_names": [],
      "hosts": [],
      "tags": [],
      "timeperiods": [
        {
          "timeperiod_type": "4",
          "every": "1",
          "month": "4095",
          "dayofweek": "0",
          "day": "1",
          "start_time": "64800",
          "period": "3600",
          "start_date": "0"
        }
      ]
    },
    {
      "maintenanceid": "2",
      "name": "Ad-hoc: Printer: ink OUT",
      "maintenance_type": "0",
      "description": "",
      "active_since": "1792057740",
      "active_till": "1792061340",
      "tags_evaltype": "0",
      "hostgroups": [
        {
          "groupid": "4",
          "name": "Zabbix servers",
          "flags": "0",
          "uuid": "6f6799aa69e844b4b3918f779f2abf08"
        }
      ],
      "triggers": [],
      "event_names": [
        {
          "operator": "2",
          "value": "Printer: ink OUT"
        }
      ],
      "hosts": [],
      "tags": [],
      "timeperiods": [
        {
          "timeperiod_type": "0",
          "every": "1",
          "month": "0",
          "dayofweek": "0",
          "day": "0",
          "start_time": "0",
          "period": "3600",
          "start_date": "1792057740"
        }
      ]
    }
  ],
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

CMaintenance::get() in *ui/include/classes/api/services/CMaintenance.php*.
