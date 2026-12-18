<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/role/create | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/role/create> · Zabbix 8.0 · capturado em 2026-12-18

# role.create

### Description

`object role.create(object/array roles)`

This method allows you to create new roles.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings. See
[User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` Roles to create.

Additionally to the [standard role properties](object.md#role), the method
accepts the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| rules | array | [Role rules](object.md#role-rules) to be created for the role. |

### Return values

`(object)` Returns an object containing the IDs of the created roles
under the `roleids` property. The order of the returned IDs matches the
order of the passed roles.

### Examples

#### Creating a role

Create a role with type "User" and denied access to two UI elements.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "role.create",
    "params": {
        "name": "Operator",
        "type": "1",
        "rules": {
            "ui": [
                {
                    "name": "monitoring.hosts",
                    "status": "0"
                },
                {
                    "name": "monitoring.maps",
                    "status": "0"
                }
            ]
        }
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "roleids": [
            "5"
        ]
    },
    "id": 1
}
```

### See also

- [Role rules](object.md#role-rules)
- [UI element](object.md#ui-element)
- [Module](object.md#module)
- [Action](object.md#action)

### Source

CRole::create() in *ui/include/classes/api/services/CRole.php*.
