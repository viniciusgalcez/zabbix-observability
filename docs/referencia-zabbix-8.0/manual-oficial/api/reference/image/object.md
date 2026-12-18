<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/image/object | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/image/object> · Zabbix 8.0 · capturado em 2026-12-18

# Image object

The following objects are directly related to the `image` API.

### Image

The image object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| imageid | ID | ID of the image.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* - *required* for update operations |
| name | string | Name of the image.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations |
| imagetype | integer | Type of image.  Possible values: 1 - *(default)* icon; 2 - background image.  [Property behavior](../../reference_commentary.md#property-behavior): - *constant* - *required* for create operations |
| image | string | Base64 encoded image. The maximum size of the encoded image is 1 MB. Maximum size can be adjusted by changing `ZBX_MAX_IMAGE_SIZE` constant value. Supported image formats: PNG, JPEG, GIF, and WebP.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations |
