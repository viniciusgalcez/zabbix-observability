<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/templatedashboard/create | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/templatedashboard/create> · Zabbix 8.0 · capturado em 2026-12-18

# templatedashboard.create

### Description

`object templatedashboard.create(object/array templateDashboards)`

This method allows you to create new template dashboards.

This method is only available to *Admin* and *Super admin*
user types. Permissions to call the method can be revoked in user role
settings. See [User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` Template dashboards to create.

Additionally to the [standard template dashboard
properties](object.md#template-dashboard), the method accepts the following
parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| pages | array | [Template dashboard pages](object.md#template-dashboard-page) to be created for the dashboard. Dashboard pages will be ordered in the same order as specified.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* |

### Return values

`(object)` Returns an object containing the IDs of the created template
dashboards under the `dashboardids` property. The order of the returned
IDs matches the order of the passed template dashboards.

### Examples

#### Creating a template dashboard

Create a template dashboard named âGraphsâ with one Graph widget on a
single dashboard page.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "templatedashboard.create",
    "params": {
        "templateid": "10318",
        "name": "Graphs",
        "pages": [
            {
                "widgets": [
                    {
                        "type": "graph",
                        "x": 0,
                        "y": 0,
                        "width": 12,
                        "height": 5,
                        "view_mode": 0,
                        "fields": [
                            {
                                "type": 6,
                                "name": "graphid",
                                "value": "1123"
                            }
                        ]
                    }
                ]

            }
        ]
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "dashboardids": [
            "32"
        ]
    },
    "id": 1
}
```

### See also

- [Template dashboard page](object.md#template-dashboard-page)
- [Template dashboard widget](object.md#template-dashboard-widget)
- [Template dashboard widget
  field](object.md#template-dashboard-widget-field)

### Source

CTemplateDashboard::create() in
*ui/include/classes/api/services/CTemplateDashboard.php*.
