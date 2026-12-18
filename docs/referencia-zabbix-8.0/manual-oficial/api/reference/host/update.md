<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/host/update | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/host/update> · Zabbix 8.0 · capturado em 2026-12-18

# host.update

### Description

`object host.update(object/array hosts)`

This method allows you to update existing hosts.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` Host properties to be updated.

The `hostid` property must be defined for each host, all other
properties are optional. Only the given properties will be updated, all
others will remain unchanged.

Note, however, that updating the host technical name will also update
the host's visible name (if not given separately) by the host's technical
name value.

Additionally to the [standard host properties](object.md#host), the method
accepts the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| groups | object/array | [Host groups](../hostgroup/object.md#host-group) to replace the current host groups the host belongs to. All host groups that are not listed in the request will be unlinked.  The host groups must have only the `groupid` property defined. |
| interfaces | object/array | [Host interfaces](../hostinterface/object.md) to replace the current host interfaces. All interfaces that are not listed in the request will be removed. |
| tags | object/array | [Host tags](object.md#host-tag) to replace the current host tags. All tags that are not listed in the request will be removed. |
| inventory | object | [Host inventory](object.md#host-inventory) properties. |
| macros | object/array | [User macros](../usermacro/object.md) to replace the current user macros. All macros that are not listed in the request will be removed. |
| templates | object/array | [Templates](../template/object.md) to replace the currently linked templates. All templates that are not listed in the request will be only unlinked.  The templates must have only the `templateid` property defined. |
| templates\_clear | object/array | [Templates](../template/object.md) to unlink and clear from the host.  The templates must have only the `templateid` property defined. |

### Return values

`(object)` Returns an object containing the IDs of the updated hosts
under the `hostids` property.

### Examples

#### Enabling a host

Enable host monitoring, that is, set its status to "0".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "host.update",
    "params": {
        "hostid": "10126",
        "status": 0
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
            "10126"
        ]
    },
    "id": 1
}
```

#### Enabling multiple hosts

Enable monitoring of two hosts, that is, set their status to "0".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "host.update",
    "params": [
        {
            "hostid": "10127",
            "status": 0
        },
        {
            "hostid": "10128",
            "status": 0
        }
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "hostids": [
            "10127",
            "10128"
        ]
    },
    "id": 1
}
```

#### Unlinking templates

Unlink and clear two templates from host.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "host.update",
    "params": {
        "hostid": "10126",
        "templates_clear": [
            {
                "templateid": "10124"
            },
            {
                "templateid": "10125"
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
            "10126"
        ]
    },
    "id": 1
}
```

#### Updating host macros

Replace all host macros with two new ones.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "host.update",
    "params": {
        "hostid": "10126",
        "macros": [
            {
                "macro": "{$PASS}",
                "value": "password"
            },
            {
                "macro": "{$DISC}",
                "value": "sda",
                "description": "Updated description"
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
            "10126"
        ]
    },
    "id": 1
}
```

#### Updating host inventory

Change inventory mode and add location

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "host.update",
    "params": {
        "hostid": "10387",
        "inventory_mode": 0,
        "inventory": {
            "location": "Latvia, Riga"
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
        "hostids": [
            "10387"
        ]
    },
    "id": 1
}
```

#### Updating host tags

Replace all host tags with a new one.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "host.update",
    "params": {
        "hostid": "10387",
        "tags": {
            "tag": "os",
            "value": "rhel-7"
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
        "hostids": [
            "10387"
        ]
    },
    "id": 1
}
```

#### Updating discovered host macros

Convert discovery rule created "automatic" macro to "manual" and change its value to "new-value".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "host.update",
    "params": {
        "hostid": "10387",
        "macros": {
            "hostmacroid": "5541",
            "value": "new-value",
            "automatic": "0"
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
        "hostids": [
            "10387"
        ]
    },
    "id": 1
}
```

#### Updating host encryption

Update the host "10590" to use PSK encryption only for connections from host to Zabbix server, and change the PSK identity and PSK key.
Note that the host has to be [pre-configured to use PSK](../../../security/using_pre_shared_keys.md#configuring-psk-for-serveragent-communication-example).

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "host.update",
    "params": {
        "hostid": "10590",
        "tls_connect": 1,
        "tls_accept": 2,
        "tls_psk_identity": "PSK 002",
        "tls_psk": "e560cb0d918d26d31b4f642181f5f570ad89a390931102e5391d08327ba434e9"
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
            "10590"
        ]
    },
    "id": 1
}
```

### See also

- [host.massadd](massadd.md)
- [host.massremove](massremove.md)
- [Host group](../hostgroup/object.md#host-group)
- [Template](../template/object.md#template)
- [User macro](../usermacro/object.md#host-macro)
- [Host interface](../hostinterface/object.md#host-interface)
- [Host inventory](object.md#host-inventory)
- [Host tag](object.md#host-tag)
- [Proxy](../proxy/object.md#proxy)
- [Proxy group](../proxygroup/object.md#proxy-group)

### Source

CHost::update() in *ui/include/classes/api/services/CHost.php*.
