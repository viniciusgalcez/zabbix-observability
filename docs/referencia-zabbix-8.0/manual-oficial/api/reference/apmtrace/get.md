<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/apmtrace/get | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/apmtrace/get> · Zabbix 8.0 · capturado em 2026-12-18

# apmtrace.get

### Description

`integer/array apmtrace.get(object parameters)`

The method allows you to retrieve traces according to the given parameters.

This method is available to users of any type.
Permissions to call the method can be revoked in user role settings.
See [User roles](../../../web_interface/frontend_sections/users/user_roles.md) for more information.

### Parameters

`(object)` Parameters defining the desired output.

The method supports the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| time\_from | timestamp | Return only traces in which the [representative span](object.md#apm-trace) started at or after the given time.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* |
| time\_till | timestamp | Return only traces in which the representative span started before the given time.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* |
| traceids | string/array | Return only traces with the given IDs. |
| resource\_attributes | object/array | Return only traces that have at least one span with the given resource attributes. Format: `[{"key": "<key>", "value": "<value>", "operator": "<operator>"}, ...]`. An empty array returns all traces.  If combined with `span_attributes`, `filter`, or `search`, the same span must match all of them.  Possible [operator](../../../web_interface/frontend_sections/apm/traces.md#using-filter) values: 0 - *(default)* Contains; 1 - Equals; 2 - Does not contain; 3 - Does not equal; 4 - Exists; 5 - Does not exist. |
| resource\_attributes\_evaltype | integer | [Evaluation method](../../../web_interface/frontend_sections/apm/traces.md#using-filter) for the conditions in `resource_attributes`.  Possible values: 0 - *(default)* And/Or; 2 - Or. |
| span\_attributes | object/array | Return only traces that have at least one span with the given span attributes. Format: `[{"key": "<key>", "value": "<value>", "operator": "<operator>"}, ...]`. An empty array returns all traces.  If combined with `resource_attributes`, `filter`, or `search`, the same span must match all of them.  Possible [operator](../../../web_interface/frontend_sections/apm/traces.md#using-filter) values: 0 - *(default)* Contains; 1 - Equals; 2 - Does not contain; 3 - Does not equal; 4 - Exists; 5 - Does not exist. |
| span\_attributes\_evaltype | integer | [Evaluation method](../../../web_interface/frontend_sections/apm/traces.md#using-filter) for the conditions in `span_attributes`.  Possible values: 0 - *(default)* And/Or; 2 - Or. |
| min\_duration | integer | Return only traces whose [`duration`](object.md#apm-trace) is greater than or equal to the given value, in nanoseconds. |
| max\_duration | integer | Return only traces whose `duration` is less than or equal to the given value, in nanoseconds. |
| filter | object | Return only traces that have at least one span that exactly matches the given filter.  Accepts an object, where the keys are property names, and the values are either a single value or an array of values to match against.  If combined with `resource_attributes`, `span_attributes`, or `search`, the same span must match all of them.  Supported properties: `traceid`, `spanid`, `trace_state`, `span_name`, `span_kind`, `service_name`, `scope_name`, `scope_version`, `status_code`, `status_message`. |
| search | object | Return only traces that have at least one span that matches the given pattern (case-insensitive).  Accepts an object, where the keys are property names, and the values are strings to search for. If no additional options are given, this will perform a `LIKE "%â¦%"` search.  If combined with `resource_attributes`, `span_attributes`, or `filter`, the same span must match all of them.  An empty search string matches any string, including an empty one. For example, `{"service_name": ""}` matches all traces.  A trace must match the patterns for all of the given properties (or for any of them if `searchByAny` is set to `true`).  Supported properties: `trace_state`, `span_name`, `service_name`, `scope_name`, `scope_version`, `status_message`. |
| searchByAny | boolean | If set to `true`, return traces that match the pattern for any of the properties given in the `search` parameter. |
| excludeSearch | boolean | Exclude from the results traces that match the `search` criteria. |
| sortfield | string/array | Sort the result by the given properties.  Possible values: `timestamp`, `traceid`, `spanid`, `trace_state`, `span_name`, `span_kind`, `service_name`, `scope_name`, `scope_version`, `duration`, `status_code`, `status_message`. |
| offset | integer | Number of records to skip before returning the result. |
| countOutput | boolean | These parameters are described in the [reference commentary](../../reference_commentary.md#common-get-method-parameters). |
| limit | integer |
| output | query |
| searchWildcardsEnabled | boolean |
| sortorder | string/array |
| startSearch | boolean |

If your traces can be longer than one hour, see [`APM_TRACE_MAX_DURATION`](../../../web_interface/definitions.md).

### Return values

`(integer/array)` Returns either:

- an array of objects;
- the count of retrieved objects, if the `countOutput` parameter has been used.

### Examples

#### Retrieving slow traces

Retrieve the two slowest traces of the `zabbix-nginx` service.
Search traces from 10:00 to 11:00 on October 1, 2026 (UTC), and include only those that took 1 second or longer.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "apmtrace.get",
    "params": {
        "output": ["timestamp", "traceid", "span_name", "service_name", "duration", "status_code", "span_count", "error_count"],
        "time_from": 1790848800,
        "time_till": 1790852400,
        "filter": {
            "service_name": "zabbix-nginx"
        },
        "min_duration": 1000000000,
        "sortfield": "duration",
        "sortorder": "DESC",
        "limit": 2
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
            "timestamp": "1790849274910226417",
            "traceid": "8a4f1c7e2b9d4e6fa0c3b5d7e9f1a2c4",
            "span_name": "POST /zabbix.php",
            "service_name": "zabbix-nginx",
            "duration": "30412907815",
            "status_code": "Error",
            "span_count": "49",
            "error_count": "2"
        },
        {
            "timestamp": "1790850512338104952",
            "traceid": "dee625f33cb0994e86c5cd4640e3b09c",
            "span_name": "POST /zabbix.php",
            "service_name": "zabbix-nginx",
            "duration": "1104826531",
            "status_code": "Unset",
            "span_count": "27",
            "error_count": "0"
        }
    ],
    "id": 1
}
```

### See also

- [APM span](../apmspan/object.md)
- [APM metric](../apmmetric/object.md)
- [APM log](../apmlog/object.md)

### Source

CApmTrace::get() in *ui/include/classes/api/services/CApmTrace.php*.
