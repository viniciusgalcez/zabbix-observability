<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/module/delete | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/module/delete> · Zabbix 8.0 · capturado em 2026-12-18

# module.delete

### Description

`object module.delete(array moduleids)`

This method allows you to uninstall modules.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings.
See [User roles](../../../web_interface/frontend_sections/users/user_roles.md) for more information.  
If `$ZBX_FEATURE_FLAGS['modules_config_enabled']` is set to `false` in the [frontend configuration file](../../../installation/frontend.md#frontend-configuration-file), the user will not be allowed to call this method.

Module files must be removed manually.

### Parameters

`(array)` IDs of the modules to uninstall.

### Return values

`(object)` Returns an object containing the IDs of the uninstalled modules under the `moduleids` property.

### Examples

#### Uninstalling multiple modules

Uninstall modules "27" and "28".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "module.delete",
    "params": [
        "27",
        "28"
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "moduleids": [
            "27",
            "28"
        ]
    },
    "id": 1
}
```

### Source

CModule::delete() in *ui/include/classes/api/services/CModule.php*.
