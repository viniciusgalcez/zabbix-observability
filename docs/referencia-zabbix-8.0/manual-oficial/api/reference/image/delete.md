<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/image/delete | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/image/delete> · Zabbix 8.0 · capturado em 2026-12-18

# image.delete

### Description

`object image.delete(array imageIds)`

This method allows you to delete images.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings. See
[User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(array)` IDs of the images to delete.

### Return values

`(object)` Returns an object containing the IDs of the deleted images
under the `imageids` property.

### Examples

#### Delete multiple images

Delete two images.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "image.delete",
    "params": [
        "188",
        "192"
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "imageids": [
            "188",
            "192"
        ]
    },
    "id": 1
}
```

### Source

CImage::delete() in *ui/include/classes/api/services/CImage.php*.
