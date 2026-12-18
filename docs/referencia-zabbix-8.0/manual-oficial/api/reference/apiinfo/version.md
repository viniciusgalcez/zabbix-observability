<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/apiinfo/version | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/apiinfo/version> · Zabbix 8.0 · capturado em 2026-12-18

# apiinfo.version

### Description

`string apiinfo.version(array)`

This method allows you to retrieve the version of the Zabbix API.

This method is only available to unauthenticated users.

### Parameters

`(array)` The method accepts an empty array.

### Return values

`(string)` Returns the version of the Zabbix API.

Starting from Zabbix 2.0.4 the version of the API matches the version of Zabbix.

### Examples

#### Retrieving the version of the API

Retrieve the version of the Zabbix API.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "apiinfo.version",
    "params": [],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": "8.0.0",
    "id": 1
}
```

### Source

CAPIInfo::version() in *ui/include/classes/api/services/CAPIInfo.php*.
