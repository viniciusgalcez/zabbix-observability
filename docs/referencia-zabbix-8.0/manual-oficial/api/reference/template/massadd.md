<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/template/massadd | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/template/massadd> · Zabbix 8.0 · capturado em 2026-12-18

# template.massadd

### Description

`object template.massadd(object parameters)`

This method allows you to simultaneously add multiple related objects to the given templates.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object)` Parameters containing the IDs of the templates to update and
the objects to add to the templates.

The method accepts the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| templates | object/array | [Templates](object.md) to be updated.  The templates must have only the `templateid` property defined.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* |
| groups | object/array | [Template groups](../templategroup/object.md) to add the given templates to.  The template groups must have only the `groupid` property defined. |
| macros | object/array | [User macros](../usermacro/object.md) to be created for the given templates. |
| templates\_link | object/array | [Templates](object.md) to link to the given templates.  The templates must have only the `templateid` property defined. |

### Return values

`(object)` Returns an object containing the IDs of the updated templates
under the `templateids` property.

### Examples

#### Link a group to templates

Add template group "2" to two templates.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "template.massadd",
    "params": {
        "templates": [
            {
                "templateid": "10085"
            },
            {
                "templateid": "10086"
            }
        ],
        "groups": [
            {
                "groupid": "2"
            }
        ]
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "templateids": [
            "10085",
            "10086"
        ]
    },
    "id": 1
}
```

#### Link two templates to a template

Link templates "10106" and "10104" to template "10073".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "template.massadd",
    "params": {
        "templates": [
            {
                "templateid": "10073"
            }
        ],
        "templates_link": [
            {
                "templateid": "10106"
            },
            {
                "templateid": "10104"
            }
        ]
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "templateids": [
            "10073"
        ]
    },
    "id": 1
}
```

### See also

- [template.update](update.md)
- [Host](../host/object.md#host)
- [Template group](../templategroup/object.md#template-group)
- [User macro](../usermacro/object.md#host-macro)

### Source

CTemplate::massAdd() in *ui/include/classes/api/services/CTemplate.php*.
