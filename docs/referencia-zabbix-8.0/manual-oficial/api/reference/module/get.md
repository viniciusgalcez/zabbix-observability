<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/module/get | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/module/get> · Zabbix 8.0 · capturado em 2026-12-18

# module.get

### Description

`integer/array module.get(object parameters)`

The method allows you to retrieve modules according to the given parameters.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings.
See [User roles](../../../web_interface/frontend_sections/users/user_roles.md) for more information.  
If `$ZBX_FEATURE_FLAGS['modules_config_enabled']` is set to `false` in the [frontend configuration file](../../../installation/frontend.md#frontend-configuration-file), the user will not be allowed to call this method.

### Parameters

`(object)` Parameters defining the desired output.

The method supports the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| moduleids | ID/array | Return only modules with the given IDs. |
| sortfield | string/array | Sort the result by the given properties.  Possible values: `moduleid`, `relative_path`. |
| countOutput | boolean | These parameters are described in the [Reference commentary](../../reference_commentary.md#common-get-method-parameters). |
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

#### Retrieving a module by ID

Retrieve all data about modules "1", "2", and "25".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "module.get",
    "params": {
        "output": "extend",
        "moduleids": [
            "1",
            "2",
            "25"
        ]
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
            "moduleid": "1",
            "id": "actionlog",
            "relative_path": "widgets/actionlog",
            "status": "1",
            "config": []
        },
        {
            "moduleid": "2",
            "id": "clock",
            "relative_path": "widgets/clock",
            "status": "1",
            "config": []
        },
        {
            "moduleid": "25",
            "id": "example",
            "relative_path": "modules/example_module",
            "status": "1",
            "config": []
        }
    ],
    "id": 1
}
```

### See also

- [Module](object.md#module)
- [Dashboard widget](../dashboard/object.md#dashboard-widget)
- [Frontend modules](../../../extensions/frontendmodules.md)

### Source

CModule::get() in *ui/include/classes/api/services/CModule.php*.
