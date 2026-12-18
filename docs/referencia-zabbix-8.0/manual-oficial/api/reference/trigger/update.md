<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/trigger/update | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/trigger/update> · Zabbix 8.0 · capturado em 2026-12-18

# trigger.update

### Description

`object trigger.update(object/array triggers)`

This method allows you to update existing triggers.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` Trigger properties to be updated.

The `triggerid` property must be defined for each trigger, all other
properties are optional. Only the passed properties will be updated, all
others will remain unchanged.

Additionally to the [standard trigger properties](object.md#trigger) the
method accepts the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| dependencies | array | [Triggers](object.md#trigger) that the trigger is dependent on.  The triggers must have only the `triggerid` property defined. |
| tags | array | [Trigger tags](object.md#trigger-tag). |

### Return values

`(object)` Returns an object containing the IDs of the updated triggers
under the `triggerids` property.

### Examples

#### Enabling a trigger

Enable a trigger, that is, set its status to "0".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "trigger.update",
    "params": {
        "triggerid": "13938",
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
        "triggerids": [
            "13938"
        ]
    },
    "id": 1
}
```

#### Replacing triggers tags

Replace tags for trigger.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "trigger.update",
    "params": {
        "triggerid": "13938",
        "tags": [
            {
                "tag": "service",
                "value": "{{ITEM.VALUE}.regsub(\"Service (.*) has stopped\", \"\\1\")}"
            },
            {
                "tag": "error",
                "value": ""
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
        "triggerids": [
            "13938"
        ]
    },
    "id": 1
}
```

#### Replacing dependencies

Replace dependencies for trigger.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "trigger.update",
    "params": {
        "triggerid": "22713",
        "dependencies": [
            {
                "triggerid": "22712"
            },
            {
                "triggerid": "22772"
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
        "triggerids": [
            "22713"
        ]
    },
    "id": 1
}
```

### Source

CTrigger::update() in *ui/include/classes/api/services/CTrigger.php*.
