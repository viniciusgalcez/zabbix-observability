<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/discoveryruleprototype/update | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/discoveryruleprototype/update> · Zabbix 8.0 · capturado em 2026-12-18

# discoveryruleprototype.update

### Description

`object discoveryruleprototype.update(object/array lldRules)`

This method allows you to update existing LLD rule prototypes.

Note that the updating of already discovered prototypes is limited.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` LLD rule prototype properties to be updated.

The `itemid` property must be defined for each LLD rule prototype, all other
properties are optional. Only the passed properties will be updated, all
others will remain unchanged.

Additionally to the [standard LLD rule prototype properties](object.md#lld-rule-prototype), the
method accepts the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| filter | object | [LLD rule prototype filter](object.md#lld-rule-prototype-filter) to replace the existing filter. |
| preprocessing | object/array | [LLD rule prototype preprocessing](object.md#lld-rule-prototype-preprocessing) options to replace the existing preprocessing options.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *read-only* for inherited objects |
| lld\_macro\_paths | object/array | LLD rule prototype [lld\_macro\_path](object.md#lld-macro-path) options to replace the existing lld\_macro\_path options.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *read-only* for inherited objects |
| overrides | object/array | [LLD rule prototype overrides](object.md#lld-rule-prototype-overrides) options to replace the existing overrides options.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *read-only* for inherited objects |

### Return values

`(object)` Returns an object containing the IDs of the updated LLD rule prototypes
under the `itemids` property.

### Examples

#### Updating LLD rule prototype preprocessing options

Update an LLD rule prototype with a JSONPath preprocessing rule.
[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "discoveryruleprototype.update",
    "params": {
        "itemid": "47253",
        "preprocessing": [
            {
                "type": 12,
                "params": "$.tablespaces",
                "error_handler": 1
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
        "itemids": [
            "47253"
        ]
    },
    "id": 1
}
```

### Source

CDiscoveryRulePrototype::update() in
*ui/include/classes/api/services/CDiscoveryRulePrototype.php*.
