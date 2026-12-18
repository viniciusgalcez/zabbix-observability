<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/hostprototype/create | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/hostprototype/create> · Zabbix 8.0 · capturado em 2026-12-18

# hostprototype.create

### Description

`object hostprototype.create(object/array hostPrototypes)`

This method allows you to create new host prototypes.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` Host prototypes to create.

Additionally to the [standard host prototype
properties](object.md#host-prototype), the method accepts the following
parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| groupLinks | array | [Group links](object.md#group-link) to be created for the host prototype.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* |
| ruleid | ID | ID of the LLD rule that the host prototype belongs to.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* |
| groupPrototypes | array | [Group prototypes](object.md#group-prototype) to be created for the host prototype. |
| macros | object/array | [User macros](../usermacro/object.md) to be created for the host prototype. |
| tags | object/array | [Host prototype tags](object.md#host-prototype-tag). |
| interfaces | object/array | Host prototype [custom interfaces](object.md#custom-interface). |
| templates | object/array | [Templates](../template/object.md) to be linked to the host prototype.  The templates must have only the `templateid` property defined. |

### Return values

`(object)` Returns an object containing the IDs of the created host
prototypes under the `hostids` property. The order of the returned IDs
matches the order of the passed host prototypes.

### Examples

#### Creating a host prototype

Create a host prototype "{#VM.NAME}" on LLD rule "23542" with a group
prototype "{#HV.NAME}", tag pair "datacenter": "{#DATACENTER.NAME}"
and custom SNMPv2 interface 127.0.0.1:161 with community
{$SNMP\_COMMUNITY}. Link it to host group "2".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "hostprototype.create",
    "params": {
        "host": "{#VM.NAME}",
        "ruleid": "23542",
        "custom_interfaces": "1",
        "groupLinks": [
            {
                "groupid": "2"
            }
        ],
        "groupPrototypes": [
            {
                "name": "{#HV.NAME}"
            }
        ],
        "tags": [
            {
                "tag": "datacenter",
                "value": "{#DATACENTER.NAME}"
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
            "10103"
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
- [User macro](../usermacro/object.md#host-macro)

### Source

CHostPrototype::create() in
*ui/include/classes/api/services/CHostPrototype.php*.
