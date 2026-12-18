<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/triggerprototype/create | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/triggerprototype/create> · Zabbix 8.0 · capturado em 2026-12-18

# triggerprototype.create

### Description

`object triggerprototype.create(object/array triggerPrototypes)`

This method allows you to create new trigger prototypes.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` Trigger prototypes to create.

Additionally to the [standard trigger prototype
properties](object.md#trigger-prototype) the method accepts the following
parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| dependencies | array | [Triggers](../trigger/object.md#trigger) and [trigger prototypes](object.md#trigger-prototype) that the trigger prototype is dependent on.  The triggers must have only the `triggerid` property defined. |
| tags | array | [Trigger prototype tags](object.md#trigger-prototype-tag). |

### Return values

`(object)` Returns an object containing the IDs of the created trigger
prototypes under the `triggerids` property. The order of the returned
IDs matches the order of the passed trigger prototypes.

### Examples

#### Creating a trigger prototype

Create a trigger prototype to detect when a file system has less than
20% free disk space.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "triggerprototype.create",
    "params": {
        "description": "Free disk space is less than 20% on volume {#FSNAME}",
        "expression": "last(/Zabbix server/vfs.fs.size[{#FSNAME},pfree])<20",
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
            "17372"
        ]
    },
    "id": 1
}
```

### Source

CTriggerPrototype::create() in
*ui/include/classes/api/services/CTriggerPrototype.php*.
