<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/service/get | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/service/get> · Zabbix 8.0 · capturado em 2026-12-18

# service.get

### Description

`integer/array service.get(object parameters)`

The method allows you to retrieve services according to the given parameters.

This method is available to users of any type. Permissions
to call the method can be revoked in user role settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object)` Parameters defining the desired output.

The method supports the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| serviceids | ID/array | Return only services with the given IDs. |
| parentids | ID/array | Return only services that are linked to the given parent services. |
| deep\_parentids | flag | Return all direct and indirect child services. Used together with `parentids`. |
| childids | ID/array | Return only services that are linked to the given child services. |
| evaltype | integer | Tag [evaluation method](../../../web_interface/frontend_sections/services/service.md#using-filter).  Possible values: 0 - *(default)* And/Or; 2 - Or. |
| tags | object/array | Return only services with the given tags. Format: `[{"tag": "<tag>", "value": "<value>", "operator": "<operator>"}, ...]`. An empty array returns all services.  Possible [operator](../../../web_interface/frontend_sections/services/service.md#using-filter) values: 0 - *(default)* Contains; 1 - Equals; 2 - Does not contain; 3 - Does not equal; 4 - Exists; 5 - Does not exist. |
| problem\_tags | object/array | Return only services with the given problem tags. Format: `[{"tag": "<tag>", "value": "<value>", "operator": "<operator>"}, ...]`. An empty array returns all services.  Possible [operator](../../../web_interface/frontend_sections/services/service.md#using-filter) values: 0 - *(default)* Contains; 1 - Equals; 2 - Does not contain; 3 - Does not equal; 4 - Exists; 5 - Does not exist. |
| without\_problem\_tags | flag | Return only services without problem tags. |
| slaids | ID/array | Return only services that are linked to the specific SLA(s). |
| selectChildren | query | Return a `children` property with the [child services](../../../it_services/service_tree.md).  Supports `count`. |
| selectParents | query | Return a `parents` property with the [parent services](../../../it_services/service_tree.md).  Supports `count`. |
| selectTags | query | Return a [`tags`](object.md#service-tag) property with service tags.  Supports `count`. |
| selectProblemEvents | query | Return a `problem_events` property with an array of problem event objects.  The problem event object has the following properties: `eventid` - `(ID)` Event ID; `severity` - `(string)` Current event severity; `name` - `(string)` Resolved event name.  Supports `count`. |
| selectProblemTags | query | Return a [`problem_tags`](object.md#problem-tag) property with problem tags.  Supports `count`. |
| selectStatusRules | query | Return a [`status_rules`](object.md#status-rule) property with status rules.  Supports `count`. |
| selectStatusTimeline | object/array | Return a `status_timeline` property containing service state changes for given periods.  Format `[{"period_from": "<period_from>", "period_to": "<period_to>"}, ...]` - `period_from` being a starting date (inclusive; integer timestamp) and `period_to` being an ending date (exclusive; integer timestamp) for the period you're interested in.  Returns an array of entries containing a `start_value` property and an [`alarms`](object.md#service-alarm) array for the state changes within specified periods. |
| sortfield | string/array | Sort the result by the given properties.  Possible values: `serviceid`, `name`, `status`, `sortorder`, `created_at`. |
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
- the count of retrieved objects, if the `countOutput` parameter has
  been used.

### Examples

#### Retrieving all services

Retrieve all data about all services and their dependencies.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "service.get",
    "params": {
        "output": "extend",
        "selectChildren": "extend",
        "selectParents": ["serviceid", "name"]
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
            "serviceid": "1",
            "name": "Zabbix cluster",
            "status": "-1",
            "algorithm": "2",
            "sortorder": "0",
            "weight": "0",
            "propagation_rule": "0",
            "propagation_value": "0",
            "description": "",
            "uuid": "8d77bd91b62347e4b79382912eb5df95",
            "created_at": "1761742392",
            "readonly": false,
            "parents": [],
            "children": [
                {
                    "serviceid": "2",
                    "name": "Zabbix server node 1",
                    "status": "-1",
                    "algorithm": "2",
                    "sortorder": "0",
                    "weight": "0",
                    "propagation_rule": "0",
                    "propagation_value": "0",
                    "description": "",
                    "uuid": "195911d26d7f4e218d6217079bcd5929",
                    "created_at": "1761742623",
                    "readonly": false
                },
                {
                    "serviceid": "3",
                    "name": "Zabbix server node 2",
                    "status": "-1",
                    "algorithm": "2",
                    "sortorder": "0",
                    "weight": "0",
                    "propagation_rule": "0",
                    "propagation_value": "0",
                    "description": "",
                    "uuid": "9fc659a30fe244f690dff25fc2a9db5c",
                    "created_at": "1761742654",
                    "readonly": false
                }
            ]
        },
        {
            "serviceid": "2",
            "name": "Zabbix server node 1",
            "status": "-1",
            "algorithm": "2",
            "sortorder": "0",
            "weight": "0",
            "propagation_rule": "0",
            "propagation_value": "0",
            "description": "",
            "uuid": "195911d26d7f4e218d6217079bcd5929",
            "created_at": "1761742623",
            "readonly": false,
            "parents": [
                {
                    "serviceid": "1",
                    "name": "Zabbix cluster"
                }
            ],
            "children": []
        },
        {
            "serviceid": "3",
            "name": "Zabbix server node 2",
            "status": "-1",
            "algorithm": "2",
            "sortorder": "0",
            "weight": "0",
            "propagation_rule": "0",
            "propagation_value": "0",
            "description": "",
            "uuid": "9fc659a30fe244f690dff25fc2a9db5c",
            "created_at": "1761742654",
            "readonly": false,
            "parents": [
                {
                    "serviceid": "1",
                    "name": "Zabbix cluster"
                }
            ],
            "children": []
        }
    ],
    "id": 1
}
```

### Source

CService::get() in *ui/include/classes/api/services/CService.php*.
