<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/usermacro/createglobal | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/usermacro/createglobal> · Zabbix 8.0 · capturado em 2026-12-18

# usermacro.createglobal

### Description

`object usermacro.createglobal(object/array globalMacros)`

This method allows you to create new global macros.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings. See
[User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` Global macros to create.

The method accepts global macros with the [standard global macro
properties](object.md#global-macro).

### Return values

`(object)` Returns an object containing the IDs of the created global
macros under the `globalmacroids` property. The order of the returned
IDs matches the order of the passed global macros.

### Examples

#### Creating a global macro

Create a global macro `{$SNMP_COMMUNITY}` with value "public".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "usermacro.createglobal",
    "params":  {
        "macro": "{$SNMP_COMMUNITY}",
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
            "6"
        ]
    },
    "id": 1
}
```

### Source

CUserMacro::createGlobal() in
*ui/include/classes/api/services/CUserMacro.php*.
