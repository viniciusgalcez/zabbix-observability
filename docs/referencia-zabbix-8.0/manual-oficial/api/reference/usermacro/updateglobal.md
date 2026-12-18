<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/usermacro/updateglobal | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/usermacro/updateglobal> · Zabbix 8.0 · capturado em 2026-12-18

# usermacro.updateglobal

### Description

`object usermacro.updateglobal(object/array globalMacros)`

This method allows you to update existing global macros.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings. See
[User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` [Global macro properties](object.md#global-macro) to be
updated.

The `globalmacroid` property must be defined for each global macro, all
other properties are optional. Only the passed properties will be
updated, all others will remain unchanged.

### Return values

`(object)` Returns an object containing the IDs of the updated global
macros under the `globalmacroids` property.

### Examples

#### Changing the value of a global macro

Change the value of a global macro to "public".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "usermacro.updateglobal",
    "params": {
        "globalmacroid": "1",
        "value": "public"
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "globalmacroids": [
            "1"
        ]
    },
    "id": 1
}
```

### Source

CUserMacro::updateGlobal() in
*ui/include/classes/api/services/CUserMacro.php*.
