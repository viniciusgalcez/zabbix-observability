<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/mediatype/update | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/mediatype/update> · Zabbix 8.0 · capturado em 2026-12-18

# mediatype.update

### Description

`object mediatype.update(object/array mediaTypes)`

This method allows you to update existing media types.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings.
See [User roles](../../../web_interface/frontend_sections/users/user_roles.md) for more information.  
If delivery methods are specified in the `$ZBX_FEATURE_FLAGS['media_type_denylist']` feature flag in the [frontend configuration file](../../../installation/frontend.md#frontend-configuration-file), the user is not allowed to call the method for the corresponding media types.

### Parameters

`(object/array)` Media type properties to be updated.

The `mediatypeid` property must be defined for each media type, all
other properties are optional. Only the passed properties will be
updated, all others will remain unchanged.

Additionally to the [standard media type properties](object.md#media-type),
the method accepts the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| message\_templates | array | [Message templates](object.md#message-template) to replace the current message templates. |

### Return values

`(object)` Returns an object containing the IDs of the updated media
types under the `mediatypeids` property.

### Examples

#### Enabling a media type

Enable a media type, that is, set its status to "0".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "mediatype.update",
    "params": {
        "mediatypeid": "6",
        "status": "0"
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "mediatypeids": [
            "6"
        ]
    },
    "id": 1
}
```

### Source

CMediaType::update() in
*ui/include/classes/api/services/CMediaType.php*.
