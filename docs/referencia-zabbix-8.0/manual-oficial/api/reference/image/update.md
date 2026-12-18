<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/image/update | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/image/update> · Zabbix 8.0 · capturado em 2026-12-18

# image.update

### Description

`object image.update(object/array images)`

This method allows you to update existing images.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings. See
[User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` Image properties to be updated.

The `imageid` property must be defined for each image, all other properties are optional.
Only the passed properties will be updated, all others will remain unchanged.

The method accepts images with the [standard image properties](object.md#image).

### Return values

`(object)` Returns an object containing the IDs of the updated images
under the `imageids` property.

### Examples

#### Rename image

Rename image to "Cloud icon".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "image.update",
    "params": {
        "imageid": "2",
        "name": "Cloud icon"
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "imageids": [
            "2"
        ]
    },
    "id": 1
}
```

### Source

CImage::update() in *ui/include/classes/api/services/CImage.php*.
