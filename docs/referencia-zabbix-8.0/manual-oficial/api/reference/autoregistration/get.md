<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/autoregistration/get | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/autoregistration/get> · Zabbix 8.0 · capturado em 2026-12-18

# autoregistration.get

### Description

`object autoregistration.get(object parameters)`

The method allows you to retrieve autoregistration object according to the given parameters.

This method is only available to *Super admin* user type.
Permissions to call the method can be revoked in user role settings. See
[User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object)` Parameters defining the desired output.

The method supports only one parameter.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| output | query | This parameter is described in the [reference commentary](../../reference_commentary.md#common-get-method-parameters). |

### Return values

`(object)` Returns autoregistration object.

### Examples

[Request](../../../api.md#performing-requests):

```
{
   "jsonrpc": "2.0",
    "method": "autoregistration.get",
    "params": {
        "output": "extend"
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "tls_accept": "3"
    },
    "id": 1
}
```

### Source

CAutoregistration::get() in
*ui/include/classes/api/services/CAutoregistration.php*.
