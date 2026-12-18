<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/httptest/delete | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/httptest/delete> · Zabbix 8.0 · capturado em 2026-12-18

# httptest.delete

### Description

`object httptest.delete(array webScenarioIds)`

This method allows you to delete web scenarios.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(array)` IDs of the web scenarios to delete.

### Return values

`(object)` Returns an object containing the IDs of the deleted web
scenarios under the `httptestids` property.

### Examples

#### Deleting multiple web scenarios

Delete two web scenarios.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "httptest.delete",
    "params": [
        "2",
        "3"
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "httptestids": [
            "2",
            "3"
        ]
    },
    "id": 1
}
```

### Source

CHttpTest::delete() in *ui/include/classes/api/services/CHttpTest.php*.
