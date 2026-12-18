<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/discoveryrule/update | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/discoveryrule/update> · Zabbix 8.0 · capturado em 2026-12-18

# discoveryrule.update

### Description

`object discoveryrule.update(object/array lldRules)`

This method allows you to update existing LLD rules.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` LLD rule properties to be updated.

The `itemid` property must be defined for each LLD rule, all other
properties are optional. Only the passed properties will be updated, all
others will remain unchanged.

Additionally to the [standard LLD rule properties](object.md#lld-rule), the
method accepts the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| filter | object | [LLD rule filter](object.md#lld-rule-filter) to replace the existing filter. |
| preprocessing | object/array | [LLD rule preprocessing](object.md#lld-rule-preprocessing) options to replace the existing preprocessing options.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *read-only* for inherited objects |
| lld\_macro\_paths | object/array | LLD rule [lld\_macro\_path](object.md#lld-macro-path) options to replace the existing lld\_macro\_path options.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *read-only* for inherited objects |
| overrides | object/array | [LLD rule overrides](object.md#lld-rule-overrides) options to replace the existing overrides options.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *read-only* for inherited objects |

### Return values

`(object)` Returns an object containing the IDs of the updated LLD rules
under the `itemids` property.

### Examples

#### Adding a filter to an LLD rule

Add a filter so that the contents of the *{#FSTYPE}* macro would match
the *@File systems for discovery* regexp.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "discoveryrule.update",
    "params": {
        "itemid": "22450",
        "filter": {
            "evaltype": 1,
            "conditions": [
                {
                    "macro": "{#FSTYPE}",
                    "value": "@File systems for discovery"
                }
            ]
        }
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
            "22450"
        ]
    },
    "id": 1
}
```

#### Adding LLD macro paths

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "discoveryrule.update",
    "params": {
        "itemid": "22450",
        "lld_macro_paths": [
            {
                "lld_macro": "{#MACRO1}",
                "path": "$.json.path"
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
            "22450"
        ]
    },
    "id": 1
}
```

#### Disable trapping

Disable LLD trapping for discovery rule.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "discoveryrule.update",
    "params": {
        "itemid": "28336",
        "allow_traps": 0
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
            "28336"
        ]
    },
    "id": 1
}
```

#### Updating LLD rule preprocessing options

Update an LLD rule with preprocessing rule "JSONPath".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "discoveryrule.update",
    "params": {
        "itemid": "44211",
        "preprocessing": [
            {
                "type": 12,
                "params": "$.path.to.json",
                "error_handler": 2,
                "error_handler_params": "5"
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
            "44211"
        ]
    },
    "id": 1
}
```

#### Updating LLD rule script

Update an LLD rule script with a different script and remove unnecessary
parameters that were used by previous script.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "discoveryrule.update",
    "params": {
        "itemid": "23865",
        "parameters": [],
        "script": "Zabbix.log(3, 'Log test');\nreturn 1;"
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
            "23865"
        ]
    },
    "id": 1
}
```

#### Updating LLD rule lifetime

Update LLD rule to disable no-longer discovered entity
after 12 hours and to delete it after 7 days.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "discoveryrule.update",
    "params": {
        "itemid": "46864",
        "lifetime_type": 0, 
        "lifetime": "7d",
        "enabled_lifetime_type": 0,
        "enabled_lifetime": "12h"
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
            "46864"
        ]
    },
    "id": 1
}
```

### Source

CDiscoveryRule::update() in
*ui/include/classes/api/services/CDiscoveryRule.php*.
