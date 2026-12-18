<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/device/offboard | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/device/offboard> · Zabbix 8.0 · capturado em 2026-12-18

# device.offboard

This method allows you to remove (offboard) mobile devices for use with [Zabbix mobile app](https://www.zabbix.com/documentation/current/en/app).

The method is available to *User*, *Admin*, and *Super admin* users if [`EnableMobileDevices`](../../../concepts/server/server_params.md#enablemobiledevices) is enabled and the user has [access to devices](../../../web_interface/frontend_sections/users/user_roles.md#default-permissions).
Access to API methods can be revoked in [user role configuration](../../../web_interface/frontend_sections/users/user_roles.md#configuration).

*User* and *Admin* users can only remove their own devices.

[Method signature](../../reference_commentary.md#method-signature): `object device.offboard(object parameters)`

Method source: `CDevice::offboard()` in `ui/include/classes/api/services/CDevice.php`

### Parameters

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| uuid | string | Device universally unique identifier (UUIDv7). Matches `deviceid`. |
| force | boolean | Set `true` to ignore the "Device not found" error and forcibly remove the device.  Default: `false` |

### Return values

Returns an object containing the UUID of the removed device.

### Examples

#### Remove device

Remove a device with the given UUID, ignoring the "Device not found" error.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "device.offboard",
    "params": {
        "uuid": "019d0106-5eef-7154-a159-bb29e35d38e5",
        "force": true
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "uuid": "019d0106-5eef-7154-a159-bb29e35d38e5"
    },
    "id": 1
}
```
