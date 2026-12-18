<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/triggerprototype/update | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/triggerprototype/update> · Zabbix 8.0 · capturado em 2026-12-18

# triggerprototype.update

### Description

`object triggerprototype.update(object/array triggerPrototypes)`

This method allows you to update existing trigger prototypes.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` Trigger prototype properties to be updated.

The `triggerid` property must be defined for each trigger prototype, all
other properties are optional. Only the passed properties will be
updated, all others will remain unchanged.

Additionally to the [standard trigger prototype
properties](object.md#trigger-prototype) the method accepts the following
parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| dependencies | array | [Triggers](../trigger/object.md#trigger) and [trigger prototypes](object.md#trigger-prototype) that the trigger prototype is dependent on.  The triggers must have only the `triggerid` property defined. |
| tags | array | [Trigger prototype tags](object.md#trigger-prototype-tag). |

### Return values

`(object)` Returns an object containing the IDs of the updated trigger
prototypes under the `triggerids` property.

### Examples

#### Enabling a trigger prototype

Enable a trigger prototype, that is, set its status to "0".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "triggerprototype.update",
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

#### Replacing trigger prototype tags

Replace tags for one trigger prototype.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "triggerprototype.update",
    "params": {
        "triggerid": "17373",
        "tags": [
            {
                "tag": "volume",
                "value": "{#FSNAME}"
            },
            {
                "tag": "type",
                "value": "{#FSTYPE}"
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
            "17373"
        ]
    },
    "id": 1
}
```

### Source

CTriggerPrototype::update() in
*ui/include/classes/api/services/CTriggerPrototype.php*.
