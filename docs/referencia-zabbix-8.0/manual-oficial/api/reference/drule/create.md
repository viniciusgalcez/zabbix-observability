<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/drule/create | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/drule/create> · Zabbix 8.0 · capturado em 2026-12-18

# drule.create

### Description

`object drule.create(object/array discoveryRules)`

This method allows you to create new discovery rules.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` Discovery rules to create.

Additionally to the [standard discovery rule
properties](object.md#discovery-rule), the method accepts the following
parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| dchecks | array | [Discovery checks](../dcheck/object.md) to create for the discovery rule.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* |

### Return values

`(object)` Returns an object containing the IDs of the created
discovery rules under the `druleids` property. The order of the
returned IDs matches the order of the passed discovery rules.

### Examples

#### Create a discovery rule

Create a discovery rule to find machines running the Zabbix agent in the
local network. The rule must use a single Zabbix agent check on port
10050.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "drule.create",
    "params": {
        "name": "Zabbix agent discovery",
        "iprange": "192.168.1.1-255",
        "concurrency_max": "10",
        "dchecks": [
            {
                "type": "9",
                "key_": "system.uname",
                "ports": "10050",
                "uniq": "0"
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

CDRule::create() in *ui/include/classes/api/services/CDRule.php*.
