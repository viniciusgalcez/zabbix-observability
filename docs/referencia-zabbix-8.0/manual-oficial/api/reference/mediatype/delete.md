<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/mediatype/delete | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/mediatype/delete> · Zabbix 8.0 · capturado em 2026-12-18

# mediatype.delete

### Description

`object mediatype.delete(array mediaTypeIds)`

This method allows you to delete media types.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings.
See [User roles](../../../web_interface/frontend_sections/users/user_roles.md) for more information.  
If delivery methods are specified in the `$ZBX_FEATURE_FLAGS['media_type_denylist']` feature flag in the [frontend configuration file](../../../installation/frontend.md#frontend-configuration-file), the user is not allowed to call the method for the corresponding media types.

### Parameters

`(array)` IDs of the media types to delete.

### Return values

`(object)` Returns an object containing the IDs of the deleted media
types under the `mediatypeids` property.

### Examples

#### Deleting multiple media types

Delete two media types.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "mediatype.delete",
    "params": [
        "3",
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
        "mediatypeids": [
            "3",
            "5"
        ]
    },
    "id": 1
}
```

### Source

CMediaType::delete() in
*ui/include/classes/api/services/CMediaType.php*.
