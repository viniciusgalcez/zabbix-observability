<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/template/create | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/template/create> · Zabbix 8.0 · capturado em 2026-12-18

# template.create

### Description

`object template.create(object/array templates)`

This method allows you to create new templates.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` Templates to create.

Additionally to the [standard template properties](object.md#template), the
method accepts the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| groups | object/array | [Template groups](../templategroup/object.md) to add the template to.  The template groups must have only the `groupid` property defined.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* |
| tags | object/array | [Template tags](object.md#template-tag). |
| templates | object/array | [Templates](object.md) to be linked to the template.  The templates must have only the `templateid` property defined. |
| macros | object/array | [User macros](../usermacro/object.md) to be created for the template. |

### Return values

`(object)` Returns an object containing the IDs of the created templates
under the `templateids` property. The order of the returned IDs matches
the order of the passed templates.

### Examples

#### Creating a template

Create a template with tags and link two templates to this template.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "template.create",
    "params": {
        "host": "Linux template",
        "groups": {
            "groupid": 1
        },
        "templates": [
            {
                "templateid": "11115"
            },
            {
                "templateid": "11116"
            }
        ],
        "tags": [
            {
                "tag": "host-name",
                "value": "{HOST.NAME}"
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
            "11117"
        ]
    },
    "id": 1
}
```

### Source

CTemplate::create() in *ui/include/classes/api/services/CTemplate.php*.
