<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/action/update | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/action/update> · Zabbix 8.0 · capturado em 2026-12-18

# action.update

### Description

`object action.update(object/array actions)`

This method allows you to update existing actions.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` Action properties to be updated.

The `actionid` property must be defined for each action, all other
properties are optional. Only the passed properties will be updated, all
others will remain unchanged.

Additionally to the [standard action properties](object.md#action), the
method accepts the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| filter | object | [Action filter](object.md#action-filter) object to replace the current filter. |
| operations | array | [Action operations](object.md#action-operation) to replace existing operations. |
| recovery\_operations | array | [Action recovery operations](object.md#action-recovery-operation) to replace existing recovery operations.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *supported* if `eventsource` of [Action object](object.md#action) is set to "event created by a trigger", "internal event", or "event created on service status update" |
| update\_operations | array | [Action update operations](object.md#action-update-operation) to replace existing update operations.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *supported* if `eventsource` of [Action object](object.md#action) is set to "event created by a trigger" or "event created on service status update" |

### Return values

`(object)` Returns an object containing the IDs of the updated actions
under the `actionids` property.

### Examples

#### Disable action

Disable an action, that is, set its status to "1".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "action.update",
    "params": {
        "actionid": "2",
        "status": "1"
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "actionids": [
            "2"
        ]
    },
    "id": 1
}
```

### See also

- [Action filter](object.md#action-filter)
- [Action operation](object.md#action-operation)

### Source

CAction::update() in *ui/include/classes/api/services/CAction.php*.
