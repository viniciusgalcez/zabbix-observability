<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/concepts/agent/active_passive_protocol | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/concepts/agent/active_passive_protocol> · Zabbix 8.0 · capturado em 2026-12-18

# Passive and active check protocols

This section provides protocol details on passive and active checks performed by [Zabbix agent](../agent.md) and [Zabbix agent 2](../agent2.md).

Zabbix uses a JSON-based communication protocol for communicating with the agents.

Zabbix agent and Zabbix agent 2 protocols have been unified since Zabbix 7.0.
The difference between Zabbix agent and Zabbix agent 2 requests/responses is expressed by the `variant` tag value.

Each message is preceded by a header (see [header format and packet size limits](../../concepts.md#header)).
Item values received from agents are subject to [item data limits](../../config/items/item.md#item-data-limits), which depend on the item data type.

### Passive checks

A passive check is a simple data request.
Zabbix server or proxy asks for some data (for example, CPU load) and Zabbix agent sends back the result to the server.

Passive checks are executed asynchronously - it is not required to receive the response to one request before other checks are started.
DNS resolving is asynchronous as well.

The agent poller will attempt to connect to all addresses returned by the DNS lookup.
This ensures that if one IP address is unreachable, the poller will try the next available address, increasing the likelihood of a successful connection.
This enhancement applies to both Zabbix server and proxy.

The maximum concurrency of asynchronous checks is 1000 (defined by [`MaxConcurrentChecksPerPoller`](../server/server_params.md#maxconcurrentchecksperpoller)).

The number of asynchronous agent pollers is defined by the [`StartAgentPollers`](../server/server_params.md#startagentpollers) parameter.

**Server request**

```
{
    "request": "passive checks",
    "data": [
        {
            "key": "agent.version",
            "timeout": 3
        }
    ]
}
```

| Field | | Type | Mandatory | Value |
| --- | --- | --- | --- | --- |
| request | | *string* | yes | `"passive checks"` |
| data | | *array of object* | yes | Passive check item. |
|  | key | *string* | yes | Item key with expanded macros. |
| timeout | *number* | yes | Communication timeout. |

**Agent response**

```
{
    "version": "8.0.0",
    "variant": 2,
    "data": [
        {
            "value": "8.0.0"
        }
    ]
}
```

| Field | | Type | Mandatory | Value |
| --- | --- | --- | --- | --- |
| version | | *string* | yes | The agent version number. |
| variant | | *number* | yes | The agent variant (`1` - Zabbix agent, `2` - Zabbix agent 2). |
| data | | *array of object* | yes | Contains the result of the check. |
|  | value | *string* | no | The item value if the check was successful. |
|  | error | *string* | no | The error message if the check was not successful. |

For example, for supported items:

1. Server opens a TCP connection.
2. Server sends `<HEADER><DATALEN>{"request":"passive checks","data":[{"key":"agent.ping","timeout":3}]}`.
3. Agent reads the request and responds with `<HEADER><DATALEN>{"version":"8.0.0","variant":2,"data":[{"value":1}]}`.
4. Server processes data to get the value, `1` in our case.
5. TCP connection is closed.

For not supported items:

1. Server opens a TCP connection.
2. Server sends `<HEADER><DATALEN>{"request":"passive checks","data":[{"key":"vfs.fs.size[/nono]","timeout":3}]}`.
3. Agent reads the request and responds with `<HEADER><DATALEN>{"version":"8.0.0","variant":2,"data":[{"error":"Unsupported item key."}]}`.
4. Server processes data, changes item state to not supported with the specified error message.
5. TCP connection is closed.

##### Failover to old protocol

To make sure that Zabbix server or proxy can work with agents from pre-7.0 versions, which have plaintext protocol, a failover to the old protocol is implemented.

Passive checks are performed using the JSON protocol (7.0 and later) after restart or when the interface configuration is changed.
If no valid JSON is received in response (agent sent `ZBX_NOTSUPPORTED`), Zabbix will cache the interface as old protocol and **retry** the check by sending only the item key.

Note that every hour Zabbix server/proxy will again try working with the new protocol with all interfaces, falling back to the old protocol if required.

### Active checks

Active checks require more complex processing.
The agent must first retrieve from the server/proxy a list of items and/or [remote commands](../../config/notifications/action/operation/remote_command.md) for independent processing.

The servers/proxies to get the active checks from are listed in the [`ServerActive`](../agent2/agent2_params.md#serveractive) parameter of the agent configuration file.
The frequency of asking for these checks is set by the [`RefreshActiveChecks`](../agent2/agent2_params.md#refreshactivechecks) parameter in the same configuration file.
However, if refreshing active checks fails, it is retried after hardcoded 60 seconds.

Since Zabbix 6.4 the agent (in active mode) no longer receives from the server/proxy a full copy of the configuration once every two minutes (default).
Instead, in order to decrease network traffic and resources usage, an incremental configuration sync is performed every 5 seconds (default) upon which the server/proxy provides a full copy of the configuration **only** if the agent has not yet received it, or something has changed in host configuration, global macros or global regular expressions.

The agent then periodically sends the new values to the server(s).
If the agent received any [remote commands](../../config/notifications/action/operation/remote_command.md) to execute, the execution result will also be sent.
Note that remote command execution on an active agent is supported since Zabbix agent 7.0.

If an agent is behind the firewall you might consider using only Active checks because in this case you wouldn't need to modify the firewall to allow initial incoming connections.

##### Getting the list of items

**Agent request**

The active checks request is used to obtain the active checks to be processed by agent.
This request is sent by the agent upon start and then with [`RefreshActiveChecks`](../agent2/agent2_params.md) intervals.

```
{
    "request": "active checks",
    "host": "Zabbix server",
    "host_metadata": "mysql,nginx",
    "interface": "zabbix.server.lan",
    "ip": "159.168.1.1",
    "port": 12050,
    "version": "8.0.0",
    "variant": 2,
    "config_revision": 1,
    "session": "e3dcbd9ace2c9694e1d7bbd030eeef6e"
}
```

| Field | Type | Mandatory | Value |
| --- | --- | --- | --- |
| request | *string* | yes | `active checks` |
| host | *string* | yes | Host name. |
| host\_metadata | *string* | no | The configuration parameter HostMetadata or `HostMetadataItem` metric value. |
| interface | *string* | no | The configuration parameter `HostInterface` or `HostInterfaceItem` metric value. |
| ip | *string* | no | The configuration parameter `ListenIP` first IP if set. |
| port | *number* | no | The configuration parameter `ListenPort` value if set and not default agent listening port. |
| version | *string* | yes | The agent version number. |
| variant | *number* | yes | The agent variant (`1` - Zabbix agent, `2` - Zabbix agent 2). |
| config\_revision | *number* | no | Configuration identifier for [incremental configuration sync](#active-checks). |
| session | *string* | no | Session identifier for [incremental configuration sync](#active-checks). |

**Server response**

The active checks response is sent by the server back to agent after processing the active checks request.

```
{
    "response": "success",
    "config_revision": 2,
    "data": [
        {
            "key": "system.uptime",
            "itemid": 1234,
            "delay": "10s",
            "lastlogsize": 0,
            "mtime": 0
        },
        {
            "key": "agent.version",
            "itemid": 5678,
            "delay": "10m",
            "lastlogsize": 0,
            "mtime": 0,
            "timeout": "30s"
        }
    ],
    "commands": [
        {
            "command": "df -h --output=source,size / | awk 'NR>1 {print $2}'",
            "id": 1324,
            "wait": 1
        }
    ]
}
```

| Field | | Type | Mandatory | Value |
| --- | --- | --- | --- | --- |
| response | | *string* | yes | `success` | `failed` |
| info | | *string* | no | Error information in case of failure. |
| data | | *array of objects* | no | Active check items. Omitted if host configuration is unchanged. |
|  | key | *string* | no | Item key with expanded macros. |
| itemid | *number* | no | Item identifier. |
| delay | *string* | no | Item update interval. Flexible/scheduling intervals are supported by both Zabbix agent and Zabbix agent 2 since Zabbix 7.0. |
| lastlogsize | *number* | no | Item lastlogsize. |
| mtime | *number* | no | Item mtime. |
| timeout | *string* | no | Item timeout. |
| refresh\_unsupported | | *number* | no | Unsupported item refresh interval. |
| regexp | | *array of objects* | no | Global regular expressions. |
|  | name | *string* | no | Global regular expression name. |
| expression | *string* | no | Global regular expression. |
| expression\_type | *number* | no | Global regular expression type. |
| exp\_delimiter | *string* | no | Global regular expression delimiter. |
| case\_sensitive | *number* | no | Global regular expression case sensitivity setting. |
| commands | | *array of objects* | no | Remote commands to execute. Included if remote command execution has been triggered by an action [operation](../../config/notifications/action/operation.md#operations) or manual [script](../../web_interface/frontend_sections/alerts/scripts.md) execution. Note that remote command execution on an active agent is supported since Zabbix agent 7.0. Older active agents will ignore any remote commands included in the active checks server response. |
|  | command | *string* | no | Remote command. |
| id | *number* | no | Remote command identifier. |
| wait | *number* | no | Remote command mode of execution (`0` - (nowait) for commands from action [operations](../../config/notifications/action/operation.md#operations); `1` - (wait) for commands from manual [script](../../web_interface/frontend_sections/alerts/scripts.md) execution). |
| timeout | *number* | no | Remote command execution timeout in [server](../server/server_params.md#timeout)/[proxy](../proxy/proxy_params.md#timeout) configuration. |
| config\_revision | | *number* | no | Configuration identifier for [incremental configuration sync](#active-checks). Omitted if host configuration is unchanged. Incremented if host configuration is changed. |

The server must respond with success.

For example:

1. Agent opens a TCP connection.
2. Agent asks for the list of checks.
3. Server responds with a list of items and remote commands to execute.
4. Agent parses the response.
5. TCP connection is closed.
6. Agent starts periodical collection of data and executes remote commands (supported since Zabbix agent 7.0).

Note that (sensitive) configuration data may become available to parties having access to the Zabbix server trapper port when using an active check.
This is possible because anyone may pretend to be an active agent and request item configuration data; authentication does not take place unless you use [encryption](../../security.md) options.

##### Sending in collected data

**Agent sends**

The agent data request contains the gathered item values and the values for executed remote commands (if any).

```
{
    "request": "agent data",
    "data": [
        {
            "id": 1,
            "itemid": 5678,
            "value": "8.0.0",
            "clock": 1712830783,
            "ns": 76808644
        },
        {
            "id": 2,
            "itemid": 1234,
            "value": "69672",
            "clock": 1712830783,
            "ns": 77053975
        }
    ],
    "commands": [
        {
            "id": 1324,
            "value": "16G"
        }
    ],
    "session": "8495cd52070e6ca52b371f29c8574165",
    "host": "Zabbix server",
    "version": "8.0.0",
    "variant": 2
}
```

| Field | | Type | Mandatory | Value |
| --- | --- | --- | --- | --- |
| request | | *string* | yes | `agent data` |
| data | | *array of objects* | yes | Item values. |
|  | id | *number* | yes | The value identifier (incremental counter used for checking duplicated values in the case of network problems). |
| itemid | *number* | yes | The item identifier. |
| value | *string* | no | The item value. |
| lastlogsize | *number* | no | The item lastlogsize. |
| mtime | *number* | no | The item mtime. |
| state | *number* | no | The item state. |
| source | *string* | no | The value event log source. |
| eventid | *number* | no | The value event log eventid. |
| severity | *number* | no | The value event log severity. |
| timestamp | *number* | no | The value event log timestamp. |
| clock | *number* | yes | The value timestamp (seconds since Epoch). |
| ns | *number* | yes | The value timestamp nanoseconds. |
| commands | | *array of objects* | no | Remote commands execution result. Note that remote command execution on an active agent is supported since Zabbix agent 7.0. Older active agents will ignore any remote commands included in the active checks server response. |
|  | id | *number* | no | Remote command identifier. |
| value | *string* | no | Remote command execution result if the execution was successful. |
| error | *string* | no | Remote command execution error message if the execution failed. |
| session | | *string* | yes | Unique session identifier generated each time when agent is started (32 hexadecimal digits long). |
| host | | *string* | yes | Host name. |
| version | | *string* | yes | The agent version number. |
| variant | | *number* | yes | The agent variant (`1` - Zabbix agent, `2` - Zabbix agent 2). |

A virtual ID is assigned to each value. Value ID is a simple ascending counter, unique within one data session (identified by the session token).
This ID is used to discard duplicate values that might be sent in poor connectivity environments.

**Server response**

The agent data response is sent by the server back to the agent after processing the agent data request.

```
{
    "response": "success",
    "info": "processed: 2; failed: 0; total: 2; seconds spent: 0.003534"
}
```

| Field | Type | Mandatory | Value |
| --- | --- | --- | --- |
| response | *string* | yes | `success` | `failed` |
| info | *string* | yes | Item processing results. |

If sending of some values fails on the server (for example, because host or item has been disabled or deleted), agent will not retry sending of those values.

For example:

1. Agent opens a TCP connection.
2. Agent sends a list of values.
3. Server processes the data and sends the status back.
4. TCP connection is closed.

Error message will be trimmed to 2048 symbols on server side.

##### Heartbeat message

**Agent sends**

The heartbeat message is sent by an active agent to Zabbix server/proxy every `HeartbeatFrequency` seconds (configured in the [Zabbix agent](agentd_params.md) or [Zabbix agent 2](../agent2/agent2_params.md) configuration file).

It is used to monitor the availability of active checks.

```
{
    "request": "active check heartbeat",
    "host": "Zabbix server",
    "heartbeat_freq": 60,
    "version": "8.0.0",
    "variant": 2
}
```

| Field | Type | Mandatory | Value |
| --- | --- | --- | --- |
| request | *string* | yes | `active check heartbeat` |
| host | *string* | yes | The host name. |
| heartbeat\_freq | *number* | yes | The agent heartbeat frequency (HeartbeatFrequency configuration parameter). |
| version | *string* | yes | The agent version number. |
| variant | *number* | yes | The agent variant (`1` - Zabbix agent, `2` - Zabbix agent 2). |

**Redirect response**

When a host has been reassigned, the server may instruct the agent to redirect its heartbeat (and subsequent active checks) to another proxy or server instance.

```
{
    "response": "failed",
    "redirect": {
        "revision": 2,
        "address": "192.0.2.1:10055"
    }
}
```

| Field | | Type | Mandatory | Value |
| --- | --- | --- | --- | --- |
| response | | *string* | yes | `success` | `failed` |
| redirect | | *object* | yes | Redirect instructions. |
|  | revision | *number* | yes | Configuration revision identifier. |
| address | *string* | yes | Target server/proxy address. |

### Older XML protocol

Zabbix will take up to 16 MB of XML Base64-encoded data, but a single decoded value should be no longer than 64 KB; otherwise, it will be truncated to 64 KB while decoding.
