<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/drule/update | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/drule/update> · Zabbix 8.0 · capturado em 2026-12-18

# drule.update

### Description

`object drule.update(object/array discoveryRules)`

This method allows you to update existing discovery rules.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` Discovery rule properties to be updated.

The `druleid` property must be defined for each discovery rule, all
other properties are optional. Only the passed properties will be
updated, all others will remain unchanged.

Additionally to the [standard discovery rule
properties](object.md#discovery-rule), the method accepts the following
parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| dchecks | array | [Discovery checks](../dcheck/object.md) to replace existing checks. |

### Return values

`(object)` Returns an object containing the IDs of the updated discovery
rules under the `druleids` property.

### Examples

#### Change the IP range of a discovery rule

Change the IP range of a discovery rule to "192.168.2.1-255".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "drule.update",
    "params": {
        "druleid": "6",
        "iprange": "192.168.2.1-255"
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "druleids": [
            "6"
        ]
    },
    "id": 1
}
```

### See also

- [Discovery
  check](../dcheck/object.md#discovery-check)

### Source

CDRule::update() in *ui/include/classes/api/services/CDRule.php*.
