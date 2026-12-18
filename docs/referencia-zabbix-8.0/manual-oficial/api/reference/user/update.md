<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/user/update | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/user/update> · Zabbix 8.0 · capturado em 2026-12-18

# user.update

### Description

`object user.update(object/array users)`

This method allows you to update existing users.

This method is available to users of any type. Permissions
to call the method can be revoked in user role settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

The strength of user password is validated according the
password policy rules defined by Authentication API. See [Authentication
API](../authentication.md) for more
information.

### Parameters

`(object/array)` User properties to be updated.

The `userid` property must be defined for each user, all other
properties are optional. Only the passed properties will be updated, all
others will remain unchanged.

Additionally to the [standard user properties](object.md#user), the method
accepts the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| current\_passwd | string | User's current password.  The value of this parameter can be an empty string if the user is linked to a [user directory](../userdirectory/object.md).  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *write-only* - *required* if `passwd` of [User object](object.md#user) is set and user changes own user password |
| usrgrps | array | [User groups](../usergroup/object.md#user-group) to replace existing user groups.  The user groups must have only the `usrgrpid` property defined. |
| medias | array | [User media](object.md#media) to replace existing, non-provisioned media. Provisioned media can be omitted when updating media. |

### Return values

`(object)` Returns an object containing the IDs of the updated users
under the `userids` property.

### Examples

#### Renaming a user

Rename a user to John Doe.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "user.update",
    "params": {
        "userid": "1",
        "name": "John",
        "surname": "Doe"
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
            "1"
        ]
    },
    "id": 1
}
```

#### Changing user role

Change a role of a user.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "user.update",
    "params": {
        "userid": "12",
        "roleid": "6"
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

### Source

CUser::update() in *ui/include/classes/api/services/CUser.php*.
