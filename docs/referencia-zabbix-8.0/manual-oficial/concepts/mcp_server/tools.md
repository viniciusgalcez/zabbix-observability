<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/concepts/mcp_server/tools | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/concepts/mcp_server/tools> · Zabbix 8.0 · capturado em 2026-12-18

# Tools and resources

### Overview

Zabbix MCP server exposes Zabbix functionality to MCP clients as *tools* and *resources*.

Tool names describe the activity.
If the [ToolPrefix](mcp_server_params.md#toolprefix) parameter is set, the prefix is added to every tool name; the [tool access rules](mcp_server_params.md#allowtool) match the plain names listed below.

### Read tools

| Tool | Zabbix API method | Arguments | Sorted by | Resource |
| --- | --- | --- | --- | --- |
| `hostgroup_get` | [hostgroup.get](../../api/reference/hostgroup/get.md) | `groupids`, `names`, `search`, `limit` | name | `zabbix://hostgroup/<id>` |
| `templategroup_get` | [templategroup.get](../../api/reference/templategroup/get.md) | `groupids`, `names`, `search`, `limit` | name | `zabbix://templategroup/<id>` |
| `host_get` | [host.get](../../api/reference/host/get.md) | `hostids`, `groupids`, `search`, `limit` | name | `zabbix://host/<id>` |
| `template_get` | [template.get](../../api/reference/template/get.md) | `templateids`, `groupids`, `search`, `limit` | name | `zabbix://template/<id>` |
| `item_get` | [item.get](../../api/reference/item/get.md) | `hostids`, `itemids`, `search`, `limit` | name | `zabbix://item/<id>` |
| `lld_get` | [discoveryrule.get](../../api/reference/discoveryrule/get.md) | `hostids`, `ruleids`, `limit` | name | - |
| `interface_get` | [hostinterface.get](../../api/reference/hostinterface/get.md) | `hostids`, `interfaceids`, `limit` | interface ID | - |
| `macro_get` | [usermacro.get](../../api/reference/usermacro/get.md) | `hostids` or `global`, `macro_names`, `limit` | macro | - |
| `problem_get` | [problem.get](../../api/reference/problem/get.md) | `eventids`, `groupids`, `hostids`, `severities`, `acknowledged`, `suppressed`, `recent`, `limit` | event ID, descending | - |
| `maintenance_get` | [maintenance.get](../../api/reference/maintenance/get.md) | `maintenanceids`, `groupids`, `hostids`, `limit` | name | - |
| `history_get` | [history.get](../../api/reference/history/get.md) | `itemids`, `time_from`, `time_till`, `type`, `limit` | clock, descending | - |
| `trigger_get` | [trigger.get](../../api/reference/trigger/get.md) | `triggerids`, `hostids`, `search`, `limit` | description | `zabbix://trigger/<id>` |

Note that:

- `host_get` and `template_get` also return the triggers of each object (a limited set of fields), tags and linked templates. Items, discovery rules, interfaces and macros are returned by the corresponding tools.
- `history_get` requires a time range that is not wider than 7 days and starts no earlier than 7 days ago. The `type` argument must be one of `float`, `unsigned`, `character`, `text`, `log` or `json`, and must match the value type of the items; if the type is wrong, an empty result is returned, which cannot be distinguished from an item without data. The history of binary items (value type 5) cannot be retrieved through the MCP server.
- Read tools request a fixed list of fields; all fields (`output: extend`) are never requested.
- The results of tools that have a resource contain the `uri` field, so that an agent can proceed from a list to a single entity.

#### Response format

All read tools return the response in the same format:

```
{
  "results": [ ... ],
  "count": 2,
  "truncated": true,
  "truncated_by": "count",
  "limit": 2,
  "note": "The result count limit was reached ..."
}
```

A response is limited by the `limit` argument (default: 100, maximum: 1000) and by the serialized size of the response ([MaxResponseSize](mcp_server_params.md#maxresponsesize), default: 64K).
The response is stopped when either of the limits is reached.
The response is truncated only between results, never inside a result, and a truncated response indicates which limit was reached.
Every tool has a fixed sort order, so a truncated response is always the beginning of the full result set.
Paging is not supported; to get other results, narrow the query.

### Problem tools

All problem tools call [event.acknowledge](../../api/reference/event/acknowledge.md) with the corresponding action flags.
The `eventids` argument is required; event IDs can be retrieved with `problem_get`.
A message (comment) can be added with any problem tool.
The `message` argument is optional, except for `problem_annotate`, where it is required; if specified, the message is recorded in the same Zabbix API call.

| Tool | Effect | Additional arguments |
| --- | --- | --- |
| `problem_acknowledge` | Acknowledge the problem. | - |
| `problem_unacknowledge` | Remove the acknowledgement. | - |
| `problem_close` | Close the problem manually (only for triggers that allow manual closing). | - |
| `problem_annotate` | Record a message. | `message` (required) |
| `problem_change_severity` | Change the severity of the problem. | `severity` (0-5) |
| `problem_suppress` | Suppress the problem until a specified time or indefinitely. | `suppress_until` |
| `problem_unsuppress` | Remove the suppression. | - |

Problems cannot be created or deleted; all problem tools update existing problems.

### Maintenance tools

| Tool | Zabbix API method | Arguments |
| --- | --- | --- |
| `maintenance_create` | [maintenance.create](../../api/reference/maintenance/create.md) | `name`, `groupids` and/or `hostids`, `active_since`, `active_till`, `timeperiods`, `description`, `tags`, `tags_evaltype` |
| `maintenance_update` | [maintenance.update](../../api/reference/maintenance/update.md) | `maintenanceid` and any of the arguments above. List arguments replace the whole set of values; an empty list clears the set. |
| `maintenance_delete` | [maintenance.delete](../../api/reference/maintenance/delete.md) | `maintenanceids` |

When a maintenance period is updated, list arguments (such as `hostids`, `groupids` and `timeperiods`) replace the existing values instead of adding to them.
For example, if a maintenance period covers hosts A and B, and `maintenance_update` is called with `hostids` containing only host C, the maintenance period will cover only host C.

`maintenance_create` is the only operation that is not idempotent, and `maintenance_delete` is the only operation that cannot be reversed.
To prevent them from being used, deny these tools with the [DenyTool](mcp_server_params.md#denytool) parameter.

### Behavior of write tools

Problem and maintenance tools are *write tools*.
They work as follows:

- The arguments are validated before any Zabbix API call; if the validation fails, the error names the constraint that was not met.
- If the client supports it, the change is applied only after it is [approved](../mcp_server.md#approval-and-tool-access) by the user.
- The change is performed by Zabbix using the token of the caller. Zabbix checks the permissions and records the change in the audit log against the token owner.
- Zabbix errors, including permission errors, are returned unchanged as an error object with the `code`, `message` and `data` fields.
- Write tools return the Zabbix result directly; the response limits of read tools do not apply.
- Write calls are never retried by the MCP server.

### Resources

Resources use the `zabbix://<kind>/<id>` URI scheme.
Only `zabbix://about` is included in the `resources/list` response; entity IDs cannot be enumerated and are obtained from the results of tools.
The `resources/templates/list` response lists the kinds of entities.

| URI | Content |
| --- | --- |
| `zabbix://about` | The API URL, the frontend URL, the Zabbix version, the identity to which the token of the caller resolves, and the list of exposed tools. |
| `zabbix://host/<hostid>` | The host record without items, triggers, interfaces and macros. |
| `zabbix://hostgroup/<groupid>` | The host group record without the list of members. |
| `zabbix://template/<templateid>` | The template record without items, triggers and discovery rules. |
| `zabbix://templategroup/<groupid>` | The template group record without the list of members. |
| `zabbix://item/<itemid>` | The item definition without the current value. |
| `zabbix://trigger/<triggerid>` | The trigger definition without hosts, dependencies, functions and tags. |

A resource whose corresponding tool is denied does not exist.
A nonexistent entity and an entity that the token owner has no access to are both reported as *resource not found*; these cases are deliberately indistinguishable.
The `zabbix://about` resource is not affected by the tool access rules.
