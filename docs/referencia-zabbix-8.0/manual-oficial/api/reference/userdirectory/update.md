<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/userdirectory/update | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/userdirectory/update> · Zabbix 8.0 · capturado em 2026-12-18

# userdirectory.update

### Description

`object userdirectory.update(object/array userDirectory)`

This method allows you to update existing user directories.

This method is only available to *Super admin* user type.

### Parameters

`(object/array)` [User directory properties](object.md#user-directory) to be updated.

The `userdirectoryid` property must be defined for each user directory, all other properties are optional.
Only the passed properties will be updated, all others will remain unchanged.

### Return values

`(object)` Returns an object containing the IDs of the updated user directories
under the `userdirectoryids` property.

### Examples

##### Update bind password for user directory

Set new bind password for a user directory.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "userdirectory.update",
    "params": {
        "userdirectoryid": "3",
        "bind_password": "newldappassword"
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "userdirectoryids": [
            "3"
        ]
    },
    "id": 1
}
```

##### Update mappings for user directory

Update provisioning groups mappings and media type mappings for user directory "2".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "userdirectory.update",
    "params": {
        "userdirectoryid": "2",
        "provision_media": [
                {
                    "userdirectory_mediaid": "2"
                }
            ],
            "provision_groups": [
                {
                    "name": "Zabbix administrators",
                    "roleid": "2",
                    "user_groups": [
                        {
                            "usrgrpid": "7"
                        },
                        {
                            "usrgrpid": "8"
                        },
                        {
                            "usrgrpid": "11"
                        }
                    ]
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
        "userdirectoryids": [
            "2"
        ]
    },
    "id": 1
}
```

### Source

CUserDirectory::update() in *ui/include/classes/api/services/CUserDirectory.php*.
