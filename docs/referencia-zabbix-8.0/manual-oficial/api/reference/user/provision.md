<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/user/provision | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/user/provision> · Zabbix 8.0 · capturado em 2026-12-18

# user.provision

### Description

`object user.provision(object/array users)`

This method allows you to provision LDAP users.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings.
See [User roles](../../../web_interface/frontend_sections/users/user_roles.md) for more information.

### Parameters

`(array)` IDs of users to provision.

### Return values

`(object)` Returns an object containing the IDs of the provisioned users under the `userids` property.

### Examples

#### Provisioning multiple users

Provision two users.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "user.provision",
    "params": [
        "1",
        "5"
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "userids": [
            "1",
            "5"
        ]
    },
    "id": 1
}
```

### Source

CUser::provision() in *ui/include/classes/api/services/CUser.php*.
