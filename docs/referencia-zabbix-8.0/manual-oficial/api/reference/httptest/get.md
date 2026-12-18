<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/httptest/get | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/httptest/get> · Zabbix 8.0 · capturado em 2026-12-18

# httptest.get

### Description

`integer/array httptest.get(object parameters)`

The method allows you to retrieve web scenarios according to the given parameters.

This method is available to users of any type.
Permissions to call the method can be revoked in user role settings.
See [User roles](../../../web_interface/frontend_sections/users/user_roles.md) for more information.

### Parameters

`(object)` Parameters defining the desired output.

The method supports the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| groupids | ID/array | Return only web scenarios that belong to the given host groups. |
| hostids | ID/array | Return only web scenarios that belong to the given hosts. |
| httptestids | ID/array | Return only web scenarios with the given IDs. |
| inherited | boolean | If set to `true` return only web scenarios inherited from a template. |
| inheritedTags | boolean | Return web scenarios that have given `tags` also in template/host/linked templates.  Possible values: `true` - template/host/linked templates must also have given tags; `false` - *(default)* tags from template/host/linked templates are ignored. |
| monitored | boolean | If set to `true` return only enabled web scenarios that belong to monitored hosts. |
| selectInheritedTags | query | Return an [`inheritedTags`](object.md#inherited-web-scenario-tag) property with tags that are on template/host/linked templates. |
| templated | boolean | If set to `true` return only web scenarios that belong to templates. |
| templateids | ID/array | Return only web scenarios that belong to the given templates. |
| expandName | flag | Expand macros in the name of the web scenario. |
| expandStepName | flag | Expand macros in the names of scenario steps. |
| evaltype | integer | Tag [evaluation method](../../../web_interface/frontend_sections/data_collection/hosts/web.md#using-filter).  Possible values: 0 - *(default)* And/Or; 2 - Or. |
| tags | array | Return only web scenarios with the given tags. Format: `[{"tag": "<tag>", "value": "<value>", "operator": "<operator>"}, ...]`. An empty array returns all web scenarios.  Possible [operator](../../../web_interface/frontend_sections/data_collection/hosts/web.md#using-filter) values: 0 - *(default)* Contains; 1 - Equals; 2 - Does not contain; 3 - Does not equal; 4 - Exists; 5 - Does not exist. |
| selectHosts | query | Return the hosts that the web scenario belongs to as an array in the [`hosts`](../host/object.md) property. |
| selectSteps | query | Return web scenario steps in the [`steps`](object.md#scenario-step) property.  Supports `count`. |
| selectTags | query | Return web scenario tags in the [`tags`](object.md#web-scenario-tag) property. |
| sortfield | string/array | Sort the result by the given properties.  Possible values: `httptestid`, `name`. |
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

#### Retrieving a web scenario

Retrieve all data about web scenario "9".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "httptest.get",
    "params": {
        "output": "extend",
        "selectSteps": "extend",
        "httptestids": "9"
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
            "httptestid": "9",
            "name": "Homepage check",
            "delay": "1m",
            "status": "0",
            "agent": "Zabbix",
            "authentication": "0",
            "http_user": "",
            "http_password": "",
            "hostid": "10084",
            "templateid": "0",
            "http_proxy": "",
            "retries": "1",
            "ssl_cert_file": "",
            "ssl_key_file": "",
            "ssl_key_password": "",
            "verify_peer": "0",
            "verify_host": "0",
            "uuid": "",
            "headers": [],
            "variables": [],
            "steps": [
                {
                    "httpstepid": "36",
                    "httptestid": "9",
                    "name": "Homepage",
                    "no": "1",
                    "url": "http://example.com",
                    "timeout": "15s",
                    "posts": "",
                    "required": "",
                    "status_codes": "200",
                    "follow_redirects": "1",
                    "retrieve_mode": "0",
                    "post_type": "1",
                    "headers": [],
                    "variables": [
                        {
                            "name":"{var}",
                            "value":"12"
                        }
                    ],
                    "query_fields": []
                },
                {
                    "httpstepid": "37",
                    "httptestid": "9",
                    "name": "Homepage / About",
                    "no": "2",
                    "url": "http://example.com/about",
                    "timeout": "15s",
                    "posts": "",
                    "required": "",
                    "status_codes": "200",
                    "follow_redirects": "1",
                    "retrieve_mode": "0",
                    "post_type": "1",
                    "headers": [],
                    "variables": [],
                    "query_fields": []
                }
            ]
        }
    ],
    "id": 1
}
```

### See also

- [Host](../host/object.md#host)
- [Scenario step](object.md#scenario-step)

### Source

CHttpTest::get() in *ui/include/classes/api/services/CHttpTest.php*.
