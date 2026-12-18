<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/template/massremove | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/template/massremove> · Zabbix 8.0 · capturado em 2026-12-18

# template.massremove

### Description

`object template.massremove(object parameters)`

This method allows you to remove related objects from multiple templates.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object)` Parameters containing the IDs of the templates to update and
the objects that should be removed.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| templateids | ID/array | IDs of the [templates](object.md#template) to be updated.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* |
| groupids | ID/array | IDs of the [template groups](../templategroup/object.md) from which to remove the given templates. |
| macros | string/array | IDs of the [user macros](../usermacro/object.md) to delete from the given templates. |
| templateids\_clear | ID/array | IDs of the [templates](object.md) to unlink and clear from the given templates (upstream). |
| templateids\_link | ID/array | IDs of the [templates](object.md) to unlink from the given templates (upstream). |

### Return values

`(object)` Returns an object containing the IDs of the updated templates
under the `templateids` property.

### Examples

#### Removing templates from a group

Remove two templates from group "2".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "template.massremove",
    "params": {
        "templateids": [
            "10085",
            "10086"
        ],
        "groupids": "2"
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

#### Unlinking templates from a host

Unlink templates "10106" and "10104" from template "10085".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "template.massremove",
    "params": {
        "templateids": "10085",
        "templateids_link": [
            "10106",
            "10104"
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
            "10085"
        ]
    },
    "id": 1
}
```

### See also

- [template.update](update.md)
- [User macro](../usermacro/object.md#host-macro)

### Source

CTemplate::massRemove() in
*ui/include/classes/api/services/CTemplate.php*.
