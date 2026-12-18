<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/module/update | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/module/update> · Zabbix 8.0 · capturado em 2026-12-18

# module.update

### Description

`object module.update(object/array modules)`

This method allows you to update existing modules.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings.
See [User roles](../../../web_interface/frontend_sections/users/user_roles.md) for more information.  
If `$ZBX_FEATURE_FLAGS['modules_config_enabled']` is set to `false` in the [frontend configuration file](../../../installation/frontend.md#frontend-configuration-file), the user will not be allowed to call this method.

### Parameters

`(object/array)` Module properties to be updated.

The `moduleid` property must be defined for each module, all other properties are optional.
Only the specified properties will be updated.

The method accepts modules with the [standard module properties](object.md#module).

### Return values

`(object)` Returns an object containing the IDs of the updated modules under the `moduleids` property.

### Examples

#### Disabling a module

Disable module "25".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "module.update",
    "params": {
        "moduleid": "25",
        "status": 0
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

CModule::update() in *ui/include/classes/api/services/CModule.php*.
