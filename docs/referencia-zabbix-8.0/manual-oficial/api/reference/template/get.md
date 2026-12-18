<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/template/get | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/template/get> · Zabbix 8.0 · capturado em 2026-12-18

# template.get

### Description

`integer/array template.get(object parameters)`

The method allows you to retrieve templates according to the given parameters.

This method is available to users of any type.
Permissions to call the method can be revoked in user role settings.
See [User roles](../../../web_interface/frontend_sections/users/user_roles.md) for more information.

### Parameters

`(object)` Parameters defining the desired output.

The method supports the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| templateids | ID/array | Return only templates with the given template IDs. |
| groupids | ID/array | Return only templates that belong to the given template groups. |
| parentTemplateids | ID/array | Return only templates that the given template is linked to. |
| hostids | ID/array | Return only templates that are linked to the given hosts/templates. |
| graphids | ID/array | Return only templates that contain the given graphs. |
| itemids | ID/array | Return only templates that contain the given items. |
| triggerids | ID/array | Return only templates that contain the given triggers. |
| with\_items | flag | Return only templates that have items. |
| with\_triggers | flag | Return only templates that have triggers. |
| with\_graphs | flag | Return only templates that have graphs. |
| with\_httptests | flag | Return only templates that have web scenarios. |
| evaltype | integer | Tag [evaluation method](../../../web_interface/frontend_sections/data_collection/hosts.md#using-filter).  Possible values: 0 - *(default)* And/Or; 2 - Or. |
| tags | object/array | Return only templates with the given tags. Format: `[{"tag": "<tag>", "value": "<value>", "operator": "<operator>"}, ...]`. An empty array returns all templates.  Possible [operator](../../../web_interface/frontend_sections/data_collection/hosts.md#using-filter) values: 0 - *(default)* Contains; 1 - Equals; 2 - Does not contain; 3 - Does not equal; 4 - Exists; 5 - Does not exist. |
| inheritedTags | boolean | Return templates that have given `tags` also in linked templates.  Possible values: `true` - linked templates must also have given tags; `false` - *(default)* tags from linked templates are ignored. |
| selectInheritedTags | query | Return an [`inheritedTags`](object.md#inherited-template-tag) property with tags that are on linked templates. |
| selectTags | query | Return template tags in the [`tags`](object.md#template-tag) property. |
| selectDiscoveryRules | query | Return a [`discoveryRules`](../discoveryrule/object.md) property with template LLD rules.  Supports `count`. |
| selectHosts | query | Return the hosts that are linked to the template in the [`hosts`](../host/object.md) property.  Supports `count`. |
| selectTemplateGroups | query | Return the template groups that the template belongs to in the [`templategroups`](../templategroup/object.md) property. |
| selectTemplates | query | Return templates to which the given template is linked in the [`templates`](object.md) property.  Supports `count`. |
| selectParentTemplates | query | Return templates that are linked to the given template in the `parentTemplates` property.  Supports `count`. |
| selectHttpTests | query | Return the web scenarios from the template in the [`httpTests`](../httptest/object.md) property.  Supports `count`. |
| selectItems | query | Return items from the template in the [`items`](../item/object.md) property.  Supports `count`. |
| selectTriggers | query | Return triggers from the template in the [`triggers`](../trigger/object.md) property.  Supports `count`. |
| selectGraphs | query | Return graphs from the template in the [`graphs`](../graph/object.md) property.  Supports `count`. |
| selectMacros | query | Return the macros from the template in the [`macros`](../usermacro/object.md#host-macro) property. |
| selectDashboards | query | Return dashboards from the template in the [`dashboards`](../templatedashboard/object.md) property.  Supports `count`. |
| selectValueMaps | query | Return a [`valuemaps`](../valuemap/object.md) property with template value maps. |
| limitSelects | integer | Limits the number of records returned by subselects.  Applies to the following subselects: `selectTemplates` - results will be sorted by `name`; `selectHosts` - sorted by `host`; `selectParentTemplates` - sorted by `host`; `selectItems` - sorted by `name`; `selectDiscoveryRules` - sorted by `name`; `selectTriggers` - sorted by `description`; `selectGraphs` - sorted by `name`; `selectDashboards` - sorted by `name`. |
| sortfield | string/array | Sort the result by the given properties.  Possible values: `hostid`, `host`, `name`, `status`. |
| countOutput | boolean | These parameters are described in the [reference commentary](../../reference_commentary.md#common-get-method-parameters). |
| editable | boolean |
| excludeSearch | boolean |
| filter | object |
| limit | integer |
| output | query |
| preservekeys | boolean |
| search | object |
| searchByAny | boolean |
| searchWildcardsEnabled | boolean |
| sortorder | string/array |
| startSearch | boolean |
| selectDiscoveries | query | Return low-level discoveries from the template in the `discoveries` property.  Supports `count`.  This query is **deprecated**, please use `selectDiscoveryRules` instead. |

### Return values

`(integer/array)` Returns either:

- an array of objects;
- the count of retrieved objects, if the `countOutput` parameter has been used.

### Examples

#### Retrieving templates by name

Retrieve all data about two templates named "Linux by Zabbix agent" and "Windows by Zabbix agent".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "template.get",
    "params": {
        "output": "extend",
        "filter": {
            "host": [
                "Linux by Zabbix agent",
                "Windows by Zabbix agent"
            ]
        }
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": [
        {
            "proxyid": "0",
            "host": "Linux by Zabbix agent",
            "status": "3",
            "ipmi_authtype": "-1",
            "ipmi_privilege": "2",
            "ipmi_username": "",
            "ipmi_password": "",
            "maintenanceid": "0",
            "maintenance_status": "0",
            "maintenance_type": "0",
            "maintenance_from": "0",
            "name": "Linux by Zabbix agent",
            "flags": "0",
            "templateid": "10001",
            "description": "This is an official Linux template. It requires Zabbix agent 8.0 or newer.\r\n\r\nNotes on filesystem (FS) discovery:\r\n- The ext4/3/2 filesystem reserves space for privileged usage, typically set at 5% by default.\r\n- BTRFS allocates a default of 10% of the volume for its own needs.\r\n- To mitigate potential disasters, FS usage triggers are based on the maximum available space.\r\n  - Utilization formula: 'pused = 100 - 100 * (available / total - free + available)'\r\n- The FS utilization chart, derived from graph prototypes, reflects FS reserved space as the difference between used and available space from the total volume.\r\n\r\nYou can discuss this template or leave feedback on our forum https://www.zabbix.com/forum/zabbix-suggestions-and-feedback/387225-discussion-thread-for-official-zabbix-template-for-linux\r\n\r\nGenerated by official Zabbix template tool \"Templator\"",
            "tls_connect": "1",
            "tls_accept": "1",
            "tls_issuer": "",
            "tls_subject": "",
            "tls_psk_identity": "",
            "tls_psk": "",
            "custom_interfaces": "0",
            "uuid": "f8f7908280354f2abeed07dc788c3747",
            "vendor_name": "Zabbix",
            "vendor_version": "8.0-2",
            "proxy_groupid": "0",
            "monitored_by": "0",
            "wizard_ready": "1",
            "readme": "## Overview\r\n\r\nThis is an official Linux template. It requires Zabbix agent 8.0 or newer.\r\n\r\n#### Notes on filesystem (FS) discovery:\r\n- The ext4/3/2 FS reserves space for privileged usage, typically set at 5% by default.\r\n- BTRFS allocates a default of 10% of the volume for its own needs.\r\n- To mitigate potential disasters, FS usage triggers are based on the maximum available space.\r\n  - Utilization formula: `pused = 100 - 100 * (available / total - free + available)`\r\n- The FS utilization chart, derived from graph prototypes, reflects FS reserved space as the difference between used and available space from the total volume."
        },
        {
            "proxyid": "0",
            "host": "Windows by Zabbix agent",
            "status": "3",
            "ipmi_authtype": "-1",
            "ipmi_privilege": "2",
            "ipmi_username": "",
            "ipmi_password": "",
            "maintenanceid": "0",
            "maintenance_status": "0",
            "maintenance_type": "0",
            "maintenance_from": "0",
            "name": "Windows by Zabbix agent",
            "flags": "0",
            "templateid": "10081",
            "description": "This is an official Windows template. It requires Zabbix agent 8.0 or newer.\r\n\r\nYou can discuss this template or leave feedback on our forum https://www.zabbix.com/forum/zabbix-suggestions-and-feedback/387224-discussion-thread-for-official-zabbix-template-for-windows\r\n\r\nGenerated by official Zabbix template tool \"Templator\"",
            "tls_connect": "1",
            "tls_accept": "1",
            "tls_issuer": "",
            "tls_subject": "",
            "tls_psk_identity": "",
            "tls_psk": "",
            "custom_interfaces": "0",
            "uuid": "13b06904a6bf41cbb795e3193d896340",
            "vendor_name": "Zabbix",
            "vendor_version": "8.0-2",
            "proxy_groupid": "0",
            "monitored_by": "0",
            "wizard_ready": "1",
            "readme": "## Overview\r\n\r\nThis is an official Windows template. It requires Zabbix agent 8.0 or newer."
        }
    ],
    "id": 1
}
```

#### Retrieving template groups

Retrieve template groups that the template "Linux by Zabbix agent" is a member of.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "template.get",
    "params": {
        "output": ["hostid"],
        "selectTemplateGroups": "extend",
        "filter": {
            "host": [
                "Linux by Zabbix agent"
            ]
        }
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": [
        {
            "templateid": "10001",
            "templategroups": [
                {
                    "groupid": "10",
                    "name": "Templates/Operating systems",
                    "uuid": "846977d1dfed4968bc5f8bdb363285bc"
                }
            ]
        }
    ],
    "id": 1
}
```

#### Retrieving hosts by template

Retrieve hosts that have the "10001" (*Linux by Zabbix agent*) template linked to them.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "template.get",
    "params": {
        "output": "templateid",
        "templateids": "10001",
        "selectHosts": ["hostid", "name"]
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": [
        {
            "templateid": "10001",
            "hosts": [
                {
                    "hostid": "10084",
                    "name": "Zabbix server"
                },
                {
                    "hostid": "10603",
                    "name": "Host 1"
                },
                {
                    "hostid": "10604",
                    "name": "Host 2"
                }
            ]
        }
    ],
    "id": 1
}
```

#### Searching by template tags

Retrieve templates that have tag "host-name" equal to "{HOST.NAME}".

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "template.get",
    "params": {
        "output": ["hostid"],
        "selectTags": "extend",
        "evaltype": 0,
        "tags": [
            {
                "tag": "host-name",
                "value": "{HOST.NAME}",
                "operator": 1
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
    "result": [
        {
            "templateid": "10402",
            "tags": [
                {
                    "tag": "host-name",
                    "value": "{HOST.NAME}"
                }
            ]
        }
    ],
    "id": 1
}
```

### See also

- [Template group](../templategroup/object.md#template-group)
- [Template](object.md#template)
- [User macro](../usermacro/object.md#host-macro)
- [Host interface](../hostinterface/object.md#host-interface)

### Source

CTemplate::get() in *ui/include/classes/api/services/CTemplate.php*.
