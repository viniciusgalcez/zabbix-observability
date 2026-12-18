<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/module/create | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/module/create> · Zabbix 8.0 · capturado em 2026-12-18

# module.create

### Description

`object module.create(object/array modules)`

This method allows you to install new frontend modules.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings.
See [User roles](../../../web_interface/frontend_sections/users/user_roles.md) for more information.  
If `$ZBX_FEATURE_FLAGS['modules_config_enabled']` is set to `false` in the [frontend configuration file](../../../installation/frontend.md#frontend-configuration-file), the user will not be allowed to call this method.

Module files must be unpacked manually in the correct subdirectories, matching the `relative_path` property of the modules.

### Parameters

`(object/array)` Modules to create.

The method accepts modules with the [standard module properties](object.md#module).

### Return values

`(object)` Returns an object containing the IDs of the installed modules under the `moduleids` property.
The order of the returned IDs matches the order of the passed modules.

### Examples

#### Installing a module

Install a module with the status "Enabled".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "module.create",
    "params": {
        "id": "example_module",
        "relative_path": "modules/example_module",
        "status": 1
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "moduleids": [
            "25"
        ]
    },
    "id": 1
}
```

### See also

- [Module](object.md#module)
- [Frontend modules](../../../extensions/frontendmodules.md)

### Source

CModule::create() in *ui/include/classes/api/services/CModule.php*.
