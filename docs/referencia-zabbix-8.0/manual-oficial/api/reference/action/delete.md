<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/action/delete | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/action/delete> · Zabbix 8.0 · capturado em 2026-12-18

# action.delete

### Description

`object action.delete(array actionIds)`

This method allows you to delete actions.

This method is only available to *Admin* and *Super admin* user types.
Permissions to call the method can be revoked in user role settings.
See [User roles](../../../web_interface/frontend_sections/users/user_roles.md) for more information.  
The user will not be able to delete an action that contains an inaccessible proxy or proxy group in its filter conditions.
See [user group configuration](../../../config/users_and_usergroups/usergroup.md#configuration) (*Proxy access list*) for more information.

### Parameters

`(array)` IDs of the actions to delete.

### Return values

`(object)` Returns an object containing the IDs of the deleted actions
under the `actionids` property.

### Examples

#### Delete multiple actions

Delete two actions.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "action.delete",
    "params": [
        "17",
        "18"
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "actionids": [
            "17",
            "18"
        ]
    },
    "id": 1
}
```

### Source

CAction::delete() in *ui/include/classes/api/services/CAction.php*.
