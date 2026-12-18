<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/hostprototype/update | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/hostprototype/update> · Zabbix 8.0 · capturado em 2026-12-18

# hostprototype.update

### Description

`object hostprototype.update(object/array hostPrototypes)`

This method allows you to update existing host prototypes.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` Host prototype properties to be updated.

The `hostid` property must be defined for each host prototype, all other
properties are optional. Only the passed properties will be updated, all
others will remain unchanged.

Additionally to the [standard host prototype
properties](object.md#host-prototype), the method accepts the following
parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| groupLinks | array | [Group links](object.md#group-link) to replace the current group links on the host prototype.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *read-only* for inherited objects |
| groupPrototypes | array | [Group prototypes](object.md#group-prototype) to replace the existing group prototypes on the host prototype.  All group prototypes that are not listed in the request will be removed.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *read-only* for inherited objects |
| macros | object/array | [User macros](../usermacro/object.md) to replace the current user macros. All macros that are not listed in the request will be removed. |
| tags | object/array | [Host prototype tags](object.md#host-prototype-tag) to replace the current tags. All tags that are not listed in the request will be removed.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *read-only* for inherited objects |
| interfaces | object/array | Host prototype [custom interfaces](object.md#custom-interface) to replace the current interfaces. Custom interface object should contain all its parameters. All interfaces that are not listed in the request will be removed.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *supported* if `custom_interfaces` of [Host prototype object](object.md#host-prototype) is set to "use host prototypes custom interfaces" - *read-only* for inherited objects |
| templates | object/array | [Templates](../template/object.md) to replace the currently linked templates.  The templates must have only the `templateid` property defined. |

### Return values

`(object)` Returns an object containing the IDs of the updated host
prototypes under the `hostids` property.

### Examples

#### Disabling a host prototype

Disable a host prototype, that is, set its status to "1".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "hostprototype.update",
    "params": {
        "hostid": "10092",
        "status": 1
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "hostids": [
            "10092"
        ]
    },
    "id": 1
}
```

#### Updating host prototype tags

Replace host prototype tags with new ones.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "hostprototype.update",
    "params": {
        "hostid": "10092",
        "tags": [
            {
                "tag": "datacenter",
                "value": "{#DATACENTER.NAME}"
            },
            {
                "tag": "instance-type",
                "value": "{#INSTANCE_TYPE}"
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
        "hostids": [
            "10092"
        ]
    },
    "id": 1
}
```

#### Updating host prototype custom interfaces

Replace inherited interfaces with host prototype custom interfaces.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "hostprototype.update",
    "params": {
        "hostid": "10092",
        "custom_interfaces": "1",
        "interfaces": [
            {
                "main": "1",
                "type": "2",
                "useip": "1",
                "ip": "127.0.0.1",
                "dns": "",
                "port": "161",
                "details": {
                    "version": "2",
                    "bulk": "1",
                    "community": "{$SNMP_COMMUNITY}"
                }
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
        "hostids": [
            "10092"
        ]
    },
    "id": 1
}
```

### See also

- [Group link](object.md#group-link)
- [Group prototype](object.md#group-prototype)
- [Host prototype tag](object.md#host-prototype-tag)
- [Custom interface](object.md#custom-interface)
- [User
  macro](../usermacro/object.md#host-macro)

### Source

CHostPrototype::update() in
*ui/include/classes/api/services/CHostPrototype.php*.
