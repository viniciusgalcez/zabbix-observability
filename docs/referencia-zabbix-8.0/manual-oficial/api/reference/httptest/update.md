<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/httptest/update | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/httptest/update> · Zabbix 8.0 · capturado em 2026-12-18

# httptest.update

### Description

`object httptest.update(object/array webScenarios)`

This method allows you to update existing web scenarios.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` Web scenario properties to be updated.

The `httptestid` property must be defined for each web scenario, all
other properties are optional. Only the passed properties will be
updated, all others will remain unchanged.

Additionally to the [standard web scenario
properties](object.md#web-scenario), the method accepts the following
parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| steps | array | [Scenario steps](object.md#scenario-step) to replace existing steps. |
| tags | array | [Web scenario tags](object.md#web-scenario-tag). |

### Return values

`(object)` Returns an object containing the IDs of the updated web
scenarios under the `httptestid` property.

### Examples

#### Enabling a web scenario

Enable a web scenario, that is, set its status to "0".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "httptest.update",
    "params": {
        "httptestid": "5",
        "status": 0
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "httptestids": [
            "5"
        ]
    },
    "id": 1
}
```

### See also

- [Scenario step](object.md#scenario-step)

### Source

CHttpTest::update() in *ui/include/classes/api/services/CHttpTest.php*.
