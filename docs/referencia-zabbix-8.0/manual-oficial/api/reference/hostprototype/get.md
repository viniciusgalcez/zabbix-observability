<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/hostprototype/get | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/hostprototype/get> · Zabbix 8.0 · capturado em 2026-12-18

# hostprototype.get

### Description

`integer/array hostprototype.get(object parameters)`

The method allows you to retrieve host prototypes according to the given parameters.

This method is available to users of any type.
Permissions to call the method can be revoked in user role settings.
See [User roles](../../../web_interface/frontend_sections/users/user_roles.md) for more information.

### Parameters

`(object)` Parameters defining the desired output.

The method supports the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| hostids | ID/array | Return only host prototypes with the given IDs. |
| discoveryids | ID/array | Return only host prototypes that belong to the given LLD rules. |
| inherited | boolean | If set to `true` return only items inherited from a template. |
| selectDiscoveryData | query | Return a `discoveryData` property with the host prototype discovery object data. The host prototype discovery object links a discovered host prototype to a host prototype from which it was discovered.  It has the following properties: `host` - `(string)` ID of the host; `parent_hostid` - `(string)` ID of the host prototype from which the host prototype has been created; `status` - `(int)` host prototype discovery status: 0 - *(default)* host prototype is discovered, 1 - host prototype is not discovered anymore; `ts_delete` - `(timestamp)` time when a host prototype that is no longer discovered will be deleted; `ts_disable` - `(timestamp)` time when a host prototype that is no longer discovered will be disabled; `disable_source` - `(int)` indicator of whether host prototype was disabled by an LLD rule or manually: 0 - *(default)* disabled automatically, 1 - disabled by an LLD rule. |
| selectDiscoveryRule | query | Return a [`discoveryRule`](../discoveryrule/object.md#lld-rule) property with the LLD rule that the host prototype belongs to. |
| selectDiscoveryRulePrototype | query | Return a [`discoveryRulePrototype`](../discoveryruleprototype/object.md) property with the parent LLD rule prototype that the host prototype belongs to. |
| selectInterfaces | query | Return an [`interfaces`](object.md#custom-interface) property with host prototype custom interfaces. |
| selectGroupLinks | query | Return a [`groupLinks`](object.md#group-link) property with the group links of the host prototype. |
| selectGroupPrototypes | query | Return a [`groupPrototypes`](object.md#group-prototype) property with the group prototypes of the host prototype. |
| selectInheritedTags | query | Return an [`inheritedTags`](object.md#inherited-host-prototype-tag) property with tags that are on linked templates. |
| selectMacros | query | Return a [`macros`](../usermacro/object.md) property with host prototype macros. |
| selectParentHost | query | Return a [`parentHost`](../host/object.md) property with the host that the host prototype belongs to. |
| selectTags | query | Return a [`tags`](object.md#host-prototype-tag) property with host prototype tags. |
| selectTemplates | query | Return a [`templates`](../template/object.md) property with the templates linked to the host prototype.  Supports `count`. |
| sortfield | string/array | Sort the result by the given properties.  Possible values: `hostid`, `host`, `name`, `status`, `discovered`. |
| countOutput | boolean | These parameters are described in the [reference commentary](../../reference_commentary.md#common-get-method-parameters). |
| editable | boolean |
| excludeSearch | boolean |
| filter | object |
| limit | integer |
| output | query |
| preservekeys | boolean |
| search | object |
| searchByAny | boolean |
| searchWildcardsEnabled | boolean |
| sortorder | string/array |
| startSearch | boolean |

### Return values

`(integer/array)` Returns either:

- an array of objects;
- the count of retrieved objects, if the `countOutput` parameter has been used.

### Examples

#### Retrieving host prototypes from an LLD rule

Retrieve all host prototypes, their group links, group prototypes and tags from an LLD rule.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "hostprototype.get",
    "params": {
        "output": "extend",
        "selectInterfaces": "extend",
        "selectGroupLinks": "extend",
        "selectGroupPrototypes": "extend",
        "selectTags": "extend",
        "discoveryids": "23554"
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": [
        {
            "hostid": "10092",
            "host": "{#HV.UUID}",
            "name": "{#HV.UUID}",
            "status": "0",
            "templateid": "0",
            "discover": "0",
            "custom_interfaces": "1",
            "uuid": "051a1469d4d045cbbf818fcc843a352e",
            "flags": "2",
            "inventory_mode": "-1",
            "tags": [
                {
                    "tag": "datacenter",
                    "value": "{#DATACENTER.NAME}"
                },
                {
                    "tag": "instance-type",
                    "value": "{#INSTANCE_TYPE}"
                }
            ],
            "groupLinks": [
                {
                    "group_prototypeid": "4",
                    "hostid": "10092",
                    "groupid": "7",
                    "templateid": "0"
                }
            ],
            "groupPrototypes": [
                {
                    "group_prototypeid": "7",
                    "hostid": "10092",
                    "name": "{#CLUSTER.NAME}",
                    "templateid": "0"
                }
            ],
            "interfaces": [
                {
                    "main": "1",
                    "type": "2",
                    "useip": "1",
                    "ip": "127.0.0.1",
                    "dns": "",
                    "port": "161",
                    "available": "0",
                    "error": "",
                    "errors_from": "0",
                    "disable_until": "0",
                    "details": {
                        "version": "2",
                        "bulk": "1",
                        "community": "{$SNMP_COMMUNITY}",
                        "max_repetitions": "10",
                        "retries": "5"
                    }
                }
            ]
        }
    ],
    "id": 1
}
```

### See also

- [Group link](object.md#group-link)
- [Group prototype](object.md#group-prototype)
- [User macro](../usermacro/object.md#host-macro)

### Source

CHostPrototype::get() in *ui/include/classes/api/services/CHostPrototype.php*.
