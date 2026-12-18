<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/user/create | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/user/create> · Zabbix 8.0 · capturado em 2026-12-18

# user.create

### Description

`object user.create(object/array users)`

This method allows you to create new users.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings.
See [User roles](../../../web_interface/frontend_sections/users/user_roles.md) for more information.

The strength of user password is validated according to the password policy rules defined by Authentication API.
See [authentication object](../authentication/object.md#authentication) for more information.

### Parameters

`(object/array)` Users to create.

Additionally to the [standard user properties](object.md#user), the method
accepts the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| usrgrps | array | [User groups](../usergroup/object.md#user-group) to add the user to.  The user groups must have only the `usrgrpid` property defined. |
| medias | array | [User media](object.md#media) to be created. |

### Return values

`(object)` Returns an object containing the IDs of the created users
under the `userids` property. The order of the returned IDs matches the
order of the passed users.

### Examples

#### Creating a user

Create a new user, add him to a user group and create a new media for
him.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "user.create",
    "params": {
        "username": "John",
        "passwd": "Doe12345",
        "roleid": "5",
        "usrgrps": [
            {
                "usrgrpid": "7"
            }
        ],
        "medias": [
            {
                "mediatypeid": "1",
                "sendto": [
                    "[email protected]"
                ],
                "active": 0,
                "severity": 63,
                "period": "1-7,00:00-24:00"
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
        "userids": [
            "12"
        ]
    },
    "id": 1
}
```

### See also

- [Authentication](../authentication.md)
- [Media](object.md#media)
- [User group](../usergroup/object.md#user-group)
- [Role](../role/object.md#role)

### Source

CUser::create() in *ui/include/classes/api/services/CUser.php*.
