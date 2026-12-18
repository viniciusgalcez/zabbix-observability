<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/event/acknowledge | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/event/acknowledge> · Zabbix 8.0 · capturado em 2026-12-18

# event.acknowledge

### Description

`object event.acknowledge(object/array parameters)`

This method allows you to update events.
The following update actions can be performed:

- Close event.
  If the event is already resolved, this action will be skipped.
- Acknowledge event.
  If the event is already acknowledged, this action will be skipped.
- Unacknowledge event.
  If the event is not acknowledged, this action will be skipped.
- Add message.
- Change event severity.
  If the event already has the same severity, this action will be skipped.
- Suppress event.
  If the event is already suppressed, this action will be skipped.
- Unsuppress event.
  If the event is not suppressed, this action will be skipped.
- Change event rank to cause.
  If the event is already ranked as cause, this action will be skipped.
- Change event rank to symptom.
  If the event is already ranked as symptom, this action will be skipped.

Only trigger events can be updated.  
Only problem events can be updated.  
Read/Write rights for trigger are required to close the event or to change event's severity.  
To close an event, manual close should be allowed in the trigger.

This method is available to users of any type.
Permissions to call the method can be revoked in user role settings.
See [User roles](../../../web_interface/frontend_sections/users/user_roles.md) for more information.

### Parameters

`(object/array)` Parameters containing the IDs of the events and update operations that should be performed.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| eventids | ID/array | IDs of the [events](object.md#event) to acknowledge.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* |
| action | integer | Event update action(s).  Possible bitmap values: 1 - close problem; 2 - acknowledge event; 4 - add message; 8 - change severity; 16 - unacknowledge event; 32 - suppress event; 64 - unsuppress event; 128 - change event rank to cause; 256 - change event rank to symptom.  This is a bitmask field; any sum of possible bitmap values is acceptable (for example, 6 for acknowledging an event and leaving a message, or 34 for acknowledging and suppressing an event).  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* |
| cause\_eventid | ID | Cause event ID.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* if `action` contains the "change event rank to symptom" bit |
| message | string | Text of the message.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* if `action` contains the "add message" bit |
| severity | integer | New severity for events.  Possible values: 0 - not classified; 1 - information; 2 - warning; 3 - average; 4 - high; 5 - disaster.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* if `action` contains the "change severity" bit |
| suppress\_until | integer | Unix timestamp until which event must be suppressed.  If set to "0", the suppression will be indefinite.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* if `action` contains the "suppress event" bit |

### Return values

`(object)` Returns an object containing the IDs of the updated events under the `eventids` property.

### Examples

#### Acknowledging an event

Acknowledge a single event and leave a message.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "event.acknowledge",
    "params": {
        "eventids": "20427",
        "action": 6,
        "message": "Problem resolved."
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "eventids": [
            "20427"
        ]
    },
    "id": 1
}
```

#### Changing event's severity

Change severity for multiple events and leave a message.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "event.acknowledge",
    "params": {
        "eventids": ["20427", "20428"],
        "action": 12,
        "message": "Maintenance required to fix it.",
        "severity": 4
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "eventids": [
            "20427",
            "20428"
        ]
    },
    "id": 1
}
```

#### Suppressing an event indefinitely

Suppress a single event without an expiration time.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "event.acknowledge",
    "params": {
        "eventids": "20427",
        "action": 32,
        "suppress_until": 0
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "eventids": [
            20427
        ]
    },
    "id": 1
}
```

#### Unsuppressing an event

Unsuppress a single previously suppressed event.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "event.acknowledge",
    "params": {
        "eventids": "20427",
        "action": 64
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "eventids": [
            20427
        ]
    },
    "id": 1
}
```

#### Acknowledge and suppress an event

Acknowledge one or more events, add a message, and suppress them in the same request.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "event.acknowledge",
    "params": {
        "eventids": [
            "20427",
            "20428"
        ],
        "action": 38,
        "message": "Suppressing during planned maintenance.",
        "suppress_until": 0
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "eventids": [
            20427,
            20428
        ]
    },
    "id": 1
}
```

### Source

CEvent::acknowledge() in *ui/include/classes/api/services/CEvent.php*.
