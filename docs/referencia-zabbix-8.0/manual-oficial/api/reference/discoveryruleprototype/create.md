<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/discoveryruleprototype/create | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/discoveryruleprototype/create> · Zabbix 8.0 · capturado em 2026-12-18

# discoveryruleprototype.create

### Description

`object discoveryruleprototype.create(object/array lldRules)`

This method allows you to create new LLD rule prototypes.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` LLD rule prototypes to create.

Additionally to the [standard LLD rule prototype properties](object.md#lld-rule-prototype), the
method accepts the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| filter | object | [LLD rule prototype filter](object.md#lld-rule-prototype-filter) for the LLD rule. |
| preprocessing | object/array | [LLD rule prototype preprocessing](object.md#lld-rule-prototype-preprocessing) options. |
| lld\_macro\_paths | object/array | LLD rule prototype [lld\_macro\_path](object.md#lld-macro-path) options. |
| overrides | object/array | [LLD rule prototype overrides](object.md#lld-rule-prototype-overrides) options. |

### Return values

`(object)` Returns an object containing the IDs of the created LLD rule prototypes
under the `itemids` property. The order of the returned IDs matches the
order of the passed LLD rule prototypes.

### Examples

#### Creating an LLD rule prototype

Create an LLD rule prototype (Type: Nested) to discover tablespaces in database instance.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "discoveryruleprototype.create",
    "params": {
        "name": "Discover tablespaces for {#DB}",
        "key_": "db.tablespace.discovery[{#DB}]",
        "hostid": "10084",
        "ruleid": "47251",
        "type": 23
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
            "47252"
        ]
    },
    "id": 1
}
```

### See also

- [LLD rule prototype filter](object.md#lld-rule-prototype-filter)
- [LLD macro paths](object.md#lld-macro-path)
- [LLD rule prototype preprocessing](object.md#lld-rule-prototype-preprocessing)

### Source

CDiscoveryRulePrototype::create() in
*ui/include/classes/api/services/CDiscoveryRulePrototype.php*.
