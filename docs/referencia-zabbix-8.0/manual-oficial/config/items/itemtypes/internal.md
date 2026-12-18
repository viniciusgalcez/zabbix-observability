<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/items/itemtypes/internal | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/items/itemtypes/internal> · Zabbix 8.0 · capturado em 2026-12-18

# Zabbix internal

#### Overview

Internal checks allow you to monitor the internal processes of Zabbix.
In other words, you can monitor what goes on with Zabbix server or Zabbix proxy.

Internal checks are calculated:

- on Zabbix server - if the host is monitored by server
- on Zabbix proxy - if the host is monitored by proxy

Internal checks are processed by server or proxy regardless of the host maintenance status.

To use this item, choose the **Zabbix internal** item type.

Internal checks are processed by Zabbix pollers.

#### Performance

Using some internal items may negatively affect performance.
These items are:

- `zabbix[host,,items]`
- `zabbix[host,,items_unsupported]`
- `zabbix[hosts]`
- `zabbix[items]`
- `zabbix[items_unsupported]`
- `zabbix[queue,,]`
- `zabbix[requiredperformance]`
- `zabbix[stats,,,queue,,]`
- `zabbix[triggers]`

The [System information](../../../web_interface/frontend_sections/reports/status_of_zabbix.md) and [Queue](../../../web_interface/frontend_sections/administration/queue.md)
frontend sections are also affected.

#### Supported checks

The item keys are listed without customizable parameters and additional information.
Click the item key to see the full details.

| Item key | Description |
| --- | --- |
| [zabbix[apm,export]](#apm.export) | The statistics of the telemetry data received and exported by the APM collector. |
| [zabbix[boottime]](#boottime) | The startup time of Zabbix server or Zabbix proxy process in seconds. |
| [zabbix[cep]](#cep) | Complex event processing statistics. |
| [zabbix[cluster,discovery,nodes]](#cluster.discovery) | Discovers the [high availability cluster](../../../concepts/server/ha.md) nodes. |
| [zabbix[connector\_queue]](#connector.queue) | The count of values enqueued in the connector queue. |
| [zabbix[discovery\_queue]](#discovery.queue) | The count of network checks enqueued in the discovery queue. |
| [zabbix[host,,items]](#host.items) | The number of enabled items (supported and not supported) on the host. |
| [zabbix[host,,items\_unsupported]](#host.items.unsupported) | The number of enabled unsupported items on the host. |
| [zabbix[host,,maintenance]](#maintenance) | The current maintenance status of the host. |
| [zabbix[host,active\_agent,available]](#active.available) | The availability of active agent checks on the host. |
| [zabbix[host,discovery,interfaces]](#discovery.interfaces) | The details of all configured interfaces of the host in Zabbix frontend. |
| [zabbix[host,,available]](#host.available) | The availability of the main interface of a particular type of checks on the host. |
| [zabbix[hosts]](#hosts) | The number of monitored hosts. |
| [zabbix[items]](#items) | The number of enabled items (supported and not supported). |
| [zabbix[items\_unsupported]](#items.unsupported) | The number of unsupported items. |
| [zabbix[java,,]](#java) | The information about Zabbix Java gateway. |
| [zabbix[lld\_queue]](#lld.queue) | The count of values enqueued in the low-level discovery processing queue. |
| [zabbix[preprocessing]](#preprocessing) | Statistics of the values received by the preprocessing manager. |
| [zabbix[preprocessing\_queue]](#preprocessing.queue) | The count of values enqueued in the preprocessing queue. |
| [zabbix[process,,,]](#process) | The percentage of time a particular Zabbix process or a group of processes (identified by <type> and <mode>) spent in <state>. |
| [zabbix[proxy,,]](#proxy) | The information about Zabbix proxy. |
| [zabbix[proxy,discovery]](#proxy.discovery) | The list of Zabbix proxies. |
| [zabbix[proxy group,,available]](#proxy.group.a) | The number of online proxies in a proxy group. |
| [zabbix[proxy group,,pavailable]](#proxy.group.b) | The percentage of online proxies in a proxy group. |
| [zabbix[proxy group,,proxies]](#proxy.group.c) | The list of Zabbix proxies in a proxy group. |
| [zabbix[proxy group,,state]](#proxy.group.d) | The state of a proxy group. |
| [zabbix[proxy group,discovery]](#proxy.group.e) | Returns a list of proxy groups with configuration data and real-time data. |
| [zabbix[proxy\_buffer,buffer,]](#proxy.buffer.mode) | Returns the proxy memory buffer usage statistics. |
| [zabbix[proxy\_buffer,state,changes]](#proxy.state.changes) | Returns the number of state changes between disk/memory buffer modes since start. |
| [zabbix[proxy\_buffer,state,current]](#proxy.state.current) | Returns the current working state where the new data is being stored. |
| [zabbix[proxy\_history]](#proxy.history) | The number of values in the proxy history table waiting to be sent to the server. |
| [zabbix[queue,,]](#queue) | The number of monitored items in the queue which are delayed at least by <from> seconds, but less than <to> seconds. |
| [zabbix[rcache,,]](#rcache) | The availability statistics of the Zabbix configuration cache. |
| [zabbix[requiredperformance]](#required.performance) | The required performance of Zabbix server or Zabbix proxy, in new values per second expected. |
| [zabbix[stats,,]](#stats) | Returns the internal metrics of a Zabbix server or proxy. If <ip> and <port> are specified, metrics are retrieved from the remote instance; otherwise, from the local instance. |
| [zabbix[stats,,,queue,,]](#stats.queue) | Returns the internal queue metrics of a Zabbix server or proxy. If <ip> and <port> are specified, metrics are retrieved from the remote instance; otherwise, from the local instance. |
| [zabbix[tcache,,]](#tcache) | The effectiveness statistics of the Zabbix trend function cache. |
| [zabbix[triggers]](#triggers) | The number of enabled triggers in Zabbix database, with all items enabled on enabled hosts. |
| [zabbix[uptime]](#uptime) | The uptime of the Zabbix server or proxy process in seconds. |
| [zabbix[vcache,buffer,]](#vcache) | The availability statistics of the Zabbix value cache. |
| [zabbix[vcache,cache,]](#vcache.parameter) | The effectiveness statistics of the Zabbix value cache. |
| [zabbix[version]](#version) | The version of Zabbix server or proxy. |
| [zabbix[vmware,buffer,]](#vmware) | The availability statistics of the Zabbix vmware cache. |
| [zabbix[vps,written]](#vps) | The total number of history values written to database. |
| [zabbix[wcache,,]](#wcache) | The statistics and availability of the Zabbix write cache. |

#### Item key details

- Parameters without angle brackets are mandatory and must be used *as is* (for example, "host" and "available" in `zabbix[host,<type>,available]`).
- Parameters with angle brackets **<** **>** must be replaced with a valid value.
  If a parameter has a default value, it can be omitted.
- Values for items and item parameters labeled "not supported on proxy" can only be retrieved if the host is monitored by server.
  Conversely, values "not supported on server" can only be retrieved if the host is monitored by proxy.

##### zabbix[apm,export]

The statistics of the telemetry data received and exported by the [APM collector](../../../concepts/proxy/proxy_params.md#startapmcollector):

- *rows* - the number of telemetry data rows written to the [telemetry data source](../../../web_interface/frontend_sections/administration/general.md#apm), per data type.
- *requests* - the number of OTLP requests (messages) received by the APM collector:
  - *accepted* - the number of requests accepted for processing.
  - *dropped* - the number of requests that were not accepted (e.g., because the [*Max messages per second*](../../../concepts/proxy/distributed_monitoring.md#adding-proxies) limit was exceeded).

All numbers are totals since Zabbix proxy was started.

Return value: *JSON object*.

Comments:

- This item is not supported on Zabbix server.
- For an example of using this item, see [Monitor application performance using OpenTelemetry](../../../installation/guides/more/monitor_opentelemetry.md#step-8-monitor-the-apm-collector).

Example of return values:

```
{
  "rows": {
    "logs": 22870,
    "traces": 48710,
    "metrics_gauge": 31250,
    "metrics_sum": 18400,
    "metrics_histogram": 5120,
    "metrics_exponential_histogram": 640,
    "metrics_summary": 210
  },
  "requests": {
    "accepted": 15230,
    "dropped": 12
  }
}
```

##### zabbix[boottime]

The startup time of Zabbix server or Zabbix proxy process in seconds.  
Return value: *Integer*.

##### zabbix[cep]

Complex event processing statistics.  
Return value: *JSON*.

##### zabbix[cluster,discovery,nodes]

Discovers the [high availability cluster](../../../concepts/server/ha.md) nodes.  
Return value: *JSON object*.

Comments:

- This item can be used in low-level discovery.
- Returned fields mostly match properties of the [High availability node object](../../../api/reference/hanode/object.md).
- Additional fields:
  - `db_timestamp` - current server time (Unix timestamp) included in the response
  - `lastaccess_age` - seconds since the last node heartbeat (db\_timestamp - lastaccess)
  - `status` - node state:
    - 0 - standby
    - 1 - stopped manually
    - 2 - unavailable
    - 3 - active

Example of return values:

```
[
  {
    "id": "ckvupihk70001z8mkpw5cg0u3",
    "name": "zabbix-prod-01",
    "status": 3,
    "address": "10.0.4.12:10051",
    "port": 10051,
    "lastaccess": 1756115995,
    "db_timestamp": 1756116000,
    "lastaccess_age": 5
  },
  {
    "id": "ckvx2a9k70004b1nq2hz9d7f",
    "name": "zabbix-standby-02",
    "status": 0,
    "address": "10.0.4.13:10051",
    "port": 10051,
    "lastaccess": 1756115550,
    "db_timestamp": 1756116000,
    "lastaccess_age": 450
  },
  {
    "id": "ckw0bq3l70007y4r1a0m5kz8",
    "name": "zabbix-backup-eu1",
    "status": 1,
    "address": "backup.example.com:10051",
    "port": 10051,
    "lastaccess": 1756105080,
    "db_timestamp": 1756116000,
    "lastaccess_age": 10920
  }
]
```

##### zabbix[connector\_queue]

The count of values enqueued in the connector queue.  
Return value: *Integer*.

##### zabbix[discovery\_queue]

The count of network checks enqueued in the discovery queue.  
Return value: *Integer*.

##### zabbix[host,,items]

The number of enabled items (supported and not supported) on the host.  
Return value: *Integer*.

##### zabbix[host,,items\_unsupported]

The number of enabled unsupported items on the host.  
Return value: *Integer*.

##### zabbix[host,,maintenance]

The current maintenance status of the host.  
Return values: *0* - normal state; *1* - maintenance with data collection; *2* - maintenance without data collection.

Comments:

- This item is always processed by Zabbix server regardless of the host location (on server or proxy).
  The proxy will not receive this item with configuration data.
- The second parameter must be empty and is reserved for future use.

##### zabbix[host,active\_agent,available]

The availability of active agent checks on the host.  
Return values: *0* - unknown; *1* - available; *2* - not available.

##### zabbix[host,discovery,interfaces]

The details of all configured interfaces of the host in Zabbix frontend.  
Return value: *JSON object*.

Comments:

- This item can be used in [low-level discovery](../../../discovery/low_level_discovery/examples/host_interfaces.md).
- This item is not supported on Zabbix proxy.

##### zabbix[host,<type>,available]

The availability of the main interface of a particular type of checks on the host.  
Return values: *0* - not available; *1* - available; *2* - unknown.

Parameters:

- **type** - *agent*, *snmp*, *ipmi*, or *jmx*.

Comments:

- The item value is calculated according to the configuration parameters regarding host [unreachability/unavailability](../../../appendix/items/unreachability.md).

##### zabbix[hosts]

The number of monitored hosts.  
Return value: *Integer*.

##### zabbix[items]

The number of enabled items (supported and not supported).  
Return value: *Integer*.

##### zabbix[items\_unsupported]

The number of unsupported items.  
Return value: *Integer*.

##### zabbix[java,,<param>]

The information about Zabbix Java gateway.  
Return values: *1* - if `<param>` is *ping*; *Java gateway version* - if `<param>` is *version* (for example: "8.0.0").

Parameters:

- **param** - *ping* or *version*.

Comments:

- This item can be used to check Java gateway availability using the `nodata()` trigger function.
- The second parameter must be empty and is reserved for future use.

##### zabbix[lld\_queue]

The count of values enqueued in the low-level discovery processing queue.  
Return value: *Integer*.

Comments:

- This item can be used to monitor the low-level discovery processing queue length.

##### zabbix[preprocessing]

Statistics of the values received by the preprocessing manager:

- *queued* - the number and size of received values that require preprocessing (cumulative counter)
- *direct* - the number and size of received values that do not require preprocessing (cumulative counter)
- *queue* - the current count of values enqueued in the preprocessing queue (same as `zabbix[preprocessing_queue]`)

Return value: *JSON*.

Comments:

- The *queued* and *direct* counters start from zero when the preprocessing manager starts (for example, when Zabbix server or proxy is restarted). They increase with every received value and do not decrease when values are processed.
- The *queued* counter is not the current queue length or size, so a large *queued* count does not mean that there is a preprocessing backlog. To check the current backlog, use *queue* or the `zabbix[preprocessing_queue]` item.
- In the output of the `diaginfo=preprocessing` [runtime control](../../../concepts/server.md#runtime-control) option, these counters are shown as *queued count*, *queued size*, *direct count* and *direct size*, and the current backlog is shown as *pending tasks*.

Example of return values:

```
{"data":
    {
    "queued": {
        "count": 106,
        "size": 58620
    },
    "direct": {
        "count": 395,
        "size": 33843
    },
    "queue": 0
    }
}
```

##### zabbix[preprocessing\_queue]

The count of values enqueued in the preprocessing queue.  
Return value: *Integer*.

Comments:

- This item can be used to monitor the preprocessing queue length.

##### zabbix[process,<type>,<mode>,<state>]

The percentage of time a particular Zabbix process or a group of processes (identified by `<type>` and `<mode>`) spent in `<state>`.
It is calculated for the last minute only.  
Return value: *Float*.

Parameters:

- **type**:
  - for [server processes](../../../concepts/server.md#server-process-types-and-threads): *agent poller*, *alert manager*, *alert syncer*, *alerter*, *availability manager*, *browser poller*, *configuration syncer*, *configuration syncer worker*, *connector manager*, *connector worker*, *discovery manager*, *discovery worker*, *escalator*, *ha manager*, *history poller*, *history syncer*, *housekeeper*, *http agent poller*, *http poller*, *icmp pinger*, *internal poller*, *ipmi manager*, *ipmi poller*, *java poller*, *lld manager*, *lld worker*, *odbc poller*, *poller*, *preprocessing manager*, *preprocessing worker*, *proxy group manager*, *proxy poller*, *self-monitoring*, *service manager*, *snmp poller*, *snmp trapper*, *task manager*, *timer*, *trapper*, *trigger housekeeper*, *unreachable poller*, *vmware collector*;
  - for [proxy processes](../../../concepts/proxy.md#proxy-process-types-and-threads): *agent poller*, *apm manager*, *apm worker*, *availability manager*, *browser poller*, *configuration syncer*, *data sender*, *discovery manager*, *discovery worker*, *history syncer*, *housekeeper*, *http agent poller*, *http poller*, *icmp pinger*, *internal poller*, *ipmi manager*, *ipmi poller*, *java poller*, *odbc poller*, *poller*, *preprocessing manager*, *preprocessing worker*, *self-monitoring*, *snmp poller*, *snmp trapper*, *task manager*, *trapper*, *unreachable poller*, *vmware collector*;
- **mode**:
  - *avg* - average value for all processes of a given type (default);
  - *count* - returns number of forks for a given process type, `<state>` should not be specified;
  - *max* - maximum value;
  - *min* - minimum value;
  - *<process number>* - process number (between 1 and the number of pre-forked instances; for example, if 4 trappers are running, the value is between 1 and 4);
- **state**:
  - *busy* - process is in busy state, for example, the processing request (default);
  - *idle* - process is in idle state doing nothing.

Comments:

- If `<mode>` is a Zabbix process number that is not running (for example, with 5 pollers running the `<mode>` is specified to be `6`), such an item will turn unsupported.
- Minimum and maximum refers to the usage percentage for a single process.
  So if in a group of 3 pollers usage percentages per process were 2, 18 and 66, min would return 2 and max would return 66.
- Processes report what they are doing in shared memory and the self-monitoring process summarizes that data each second.
  State changes (busy/idle) are registered upon change - thus a process that becomes busy registers as such and doesn't change or update the state until it becomes idle.
  This ensures that even fully hung processes will be correctly registered as 100% busy.
- Currently, "busy" means "not sleeping", but in the future additional states might be introduced - waiting for locks, performing database queries, etc.
  Note that asynchronous pollers are considered busy if they have reached the limit set by the MaxConcurrentChecksPerPoller [server](../../../concepts/server/server_params.md#maxconcurrentchecksperpoller)/[proxy](../../../concepts/proxy/proxy_params.md#maxconcurrentchecksperpoller) configuration parameter.
- On Linux and most other systems, resolution is 1/100 of a second.

Examples:

```default
zabbix[process,poller,avg,busy] #the average time of poller processes spent doing something during the last minute
zabbix[process,"icmp pinger",max,busy] #the maximum time spent doing something by any ICMP pinger process during the last minute
zabbix[process,"history syncer",2,busy] #the time spent doing something by history syncer number 2 during the last minute
zabbix[process,trapper,count] #the amount of currently running trapper processes
```

##### zabbix[proxy,<name>,<param>]

The information about Zabbix proxy.  
Return value: *Integer*.

Parameters:

- **name** - the proxy name;
- **param**:
  - *lastaccess* - the timestamp of the last heartbeat message received from proxy;
  - *delay* - how long the collected values are unsent; calculated as "proxy delay" + ("current server time" - "proxy lastaccess"), where "proxy delay" is the difference between the current proxy time and the timestamp of the oldest unsent value on proxy.

Comments:

- This item is not supported on hosts monitored by a proxy or proxy group.
- The [`fuzzytime()`](../../triggers/expression/history.md#fuzzytime) function can be used to check the availability of proxy.

Example:

```default
zabbix[proxy,"Germany",lastaccess] #the timestamp of the last heartbeat message received from "Germany" proxy
```

##### zabbix[proxy,discovery]

The list of Zabbix proxies with name, mode, encryption, compression, version, last seen, host count, item count, required values per second (vps), version status (current/outdated/unsupported), timeouts by item type, proxy group name (if proxy belongs to group), state (unknown/offline/online).  
Return value: *JSON object*.

Comment:

- This item is not supported on hosts monitored by a proxy or proxy group.

Example of return values:

```
[
  {
    "name":"Zabbix proxy",
    "passive":false,
    "unencrypted":true,
    "psk":false,
    "cert":false,
    "items":22,
    "compression":true,
    "version":"8.0.0beta2",
    "compatibility":1,
    "last_seen":1,
    "hosts":1,
    "requiredperformance":0.333333,
    "timeouts": {
        "zabbix_agent":3,
        "simple_check":3,
        "snmp_check":3,
        "external_check":3,
        "db_monitor":3,
        "http_agent":3,
        "ssh_agent":3,
        "telnet_agent":3,
        "script":3,
        "browser":60
    },
    "state":"online"
  }
]
```

##### zabbix[proxy group,<name>,available]

The number of online proxies in a proxy group.  
Return value: *Integer*.

Parameters:

- **name** - the proxy group name.

Comment:

- This item is not supported on hosts monitored by a proxy or proxy group.

##### zabbix[proxy group,<name>,pavailable]

The percentage of online proxies in a proxy group.  
Return value: *Float*.

Parameters:

- **name** - the proxy group name.

Comment:

- This item is not supported on hosts monitored by a proxy or proxy group.

##### zabbix[proxy group,<name>,proxies]

The list of Zabbix proxies in a proxy group with name, mode, encryption, compression, version, last seen, host count, item count, required values per second (vps), version status (current/outdated/unsupported), timeouts, proxy group name, state (unknown/offline/online).  
Return value: *JSON*.

Parameters:

- **name** - the proxy group name.

Comment:

- This item is not supported on hosts monitored by a proxy or proxy group.

##### zabbix[proxy group,<name>,state]

The state of a proxy group.  
Return value: *0* - unknown; *1* - offline; *2* - recovering; *3* - online; *4* - degrading.

Parameters:

- **name** - the proxy group name.

Comment:

- This item is not supported on hosts monitored by a proxy or proxy group.

##### zabbix[proxy group,discovery]

Returns a list of proxy groups with configuration data and real-time data.
Configuration data include the proxy group name, failover delay, and the minimum number of online proxies required.
Real-time data include the proxy group state (see comments for details), the number of online proxies, and the percentage of online proxies.  
Return value: *JSON*.

Comments:

- This item is not supported on hosts monitored by a proxy or proxy group.
- This item does not return groupless proxies.
- If there is an invalid value for `failover_delay` or `min_online`, then a special value `-1` is reported to indicate that.
  Invalid values might occur if macros are used for configuration and the macros cannot be expanded to a valid value.
- The proxy group state is reported as an integer: *0* - unknown; *1* - offline; *2* - recovering; *3* - online; *4* - degrading.

Example of return values:

```
{
    "groups": [
       { "name": "Riga", "failover_delay": 60, "min_online": 1 },
       { "name": "Tokyo", "failover_delay": 60, "min_online": 2 },
       { "name": "Porto Alegre", "failover_delay": 60, "min_online": 3 }
    ],
    "details": {
        "Riga": { "state": 3, "available": 10, "pavailable": 20 },
        "Tokyo": { "state": 3, "available": 10, "pavailable": 20 },
        "Porto Alegre": { "state": 1, "available": 0, "pavailable": 0 }
    }
}
```

##### zabbix[proxy\_buffer,buffer,<mode>]

The proxy memory buffer usage statistics.  
Return values: *Integer* (for size); *Float* (for percentage).

Parameters:

- **mode**:
  - *total* - the total size of buffer (can be used to check if memory buffer is enabled);
  - *free* - the size of free buffer;
  - *pfree* - the percentage of free buffer;
  - *used* - the size of used buffer;
  - *pused* - the percentage of used buffer.

Comments:

- Returns a 'Proxy memory buffer is disabled' error when the memory buffer is disabled;
- This item is not supported on the Zabbix server.

##### zabbix[proxy\_buffer,state,changes]

Returns the number of state changes between disk/memory buffer modes since start.  
Return values: *Integer*; *0* - the memory buffer is disabled.

Comments:

- Frequent state changes indicate that either the memory buffer size or age must be increased.
- If the memory buffer state is monitored infrequently (for example, once a minute) then the buffer might flip its state without it being registered.

##### zabbix[proxy\_buffer,state,current]

Returns the current working state where the new data is being stored.  
Return values: *0* - disk; *1* - memory.

Comment:

- `0` is also returned when the memory buffer is disabled.

##### zabbix[proxy\_history]

The number of values in the proxy history table waiting to be sent to the server.  
Return values: *Integer*.

Comment:

- This item is not supported on the Zabbix server.

##### zabbix[queue,<from>,<to>]

The number of monitored items in the queue which are delayed at least by `<from>` seconds, but less than `<to>` seconds.  
Return value: *Integer*.

Parameters:

- **from** - delayed by at least (default is 6 seconds);
- **to** - delayed by at most (default is infinity).

Comments:

- [Time suffixes](../../../appendix/suffixes.md) (`s,m,h,d,w`) are supported in the parameters.

The Zabbix proxy is not aware of maintenance periods; see [Calculation of queues during maintenance](../../../events/maintenance.md#calculation-of-queues-during-maintenance) for details.

##### zabbix[rcache,<cache>,<mode>]

The availability statistics of the Zabbix configuration cache.  
Return values: *Integer* (for size); *Float* (for percentage).

Parameters:

- **cache** - *buffer*;
- **mode**:
  - *total* - the total size of buffer;
  - *free* - the size of free buffer;
  - *pfree* - the percentage of free buffer;
  - *used* - the size of used buffer;
  - *pused* - the percentage of used buffer.

##### zabbix[requiredperformance]

The required performance of Zabbix server or Zabbix proxy, in new values per second expected.  
Return value: *Float*.

Comments:

- Approximately correlates with "Required server performance, new values per second" in *Reports* > [*System information*](../../../web_interface/frontend_sections/reports/status_of_zabbix.md).

##### zabbix[stats,<ip>,<port>]

Returns the internal metrics of a Zabbix server or proxy.
If `<ip>` and `<port>` are specified, metrics are retrieved from the remote instance; otherwise, from the local instance.  
Return values: *JSON object*.

Parameters:

- **ip** - the IP/DNS/network mask list of servers/proxies to be remotely queried (default is 127.0.0.1);
- **port** - the port of server/proxy to be remotely queried (default is 10051).

Comments:

- The stats request will only be accepted from the addresses listed in the `StatsAllowedIP` [server](../../../concepts/server/server_params.md)/[proxy](../../../concepts/proxy/proxy_params.md) parameter on the target instance.
- A selected set of internal metrics is returned by this item.
  For details, see [Remote monitoring of Zabbix stats](../../../appendix/items/remote_stats.md#exposed-metrics).

##### zabbix[stats,<ip>,<port>,queue,<from>,<to>]

Returns the internal queue metrics (see `zabbix[queue,<from>,<to>]`) of a Zabbix server or proxy.
If `<ip>` and `<port>` are specified, metrics are retrieved from the remote instance; otherwise, from the local instance.  
Return values: *JSON object*.

Parameters:

- **ip** - the IP/DNS/network mask list of servers/proxies to be remotely queried (default is `127.0.0.1`);
- **port** - the port of server/proxy to be remotely queried (default is `10051`);
- **from** - delayed by at least (default is `6` seconds);
- **to** - delayed by at most (default is infinity).

Comments:

- The stats request will only be accepted from the addresses listed in the `StatsAllowedIP` [server](../../../concepts/server/server_params.md)/[proxy](../../../concepts/proxy/proxy_params.md) parameter on the target instance.
- A selected set of internal metrics is returned by this item.
  For details, see [Remote monitoring of Zabbix stats](../../../appendix/items/remote_stats.md#exposed-metrics).

The Zabbix proxy is not aware of maintenance periods; see [Calculation of queues during maintenance](../../../events/maintenance.md#calculation-of-queues-during-maintenance) for details.

##### zabbix[tcache,cache,<parameter>]

The effectiveness statistics of the Zabbix trend function cache.  
Return values: *Integer* (for size); *Float* (for percentage).

Parameters:

- **parameter**:
  - *all* - total cache requests (default);
  - *hits* - cache hits;
  - *phits* - percentage of cache hits;
  - *misses* - cache misses;
  - *pmisses* - percentage of cache misses;
  - *items* - the number of cached items;
  - *requests* - the number of cached requests;
  - *pitems* - percentage of cached items from cached items + requests.
    Low percentage most likely means that the cache size can be reduced.
  - *paccessed* - percentage of accessed entries in last 24 hours.

Comments:

- This item is not supported on Zabbix proxy.

##### zabbix[triggers]

The number of enabled triggers in Zabbix database, with all items enabled on enabled hosts.  
Return value: *Integer*.

Comments:

- This item is not supported on Zabbix proxy.

##### zabbix[uptime]

The uptime of the Zabbix server or proxy process in seconds.  
Return value: *Integer*.

##### zabbix[vcache,buffer,<mode>]

The availability statistics of the Zabbix value cache.  
Return values: *Integer* (for size); *Float* (for percentage).

Parameters:

- **mode**:
  - *total* - the total size of buffer;
  - *free* - the size of free buffer;
  - *pfree* - the percentage of free buffer;
  - *used* - the size of used buffer;
  - *pused* - the percentage of used buffer.

Comments:

- This item is not supported on Zabbix proxy.

##### zabbix[vcache,cache,<parameter>]

The effectiveness statistics of the Zabbix value cache.  
Return value: *Integer*.
If <parameter> is set to *mode*, the return value is: *0* - normal mode; *1* - low memory mode.

Parameters:

- **parameter**:
  - *requests* - the total number of requests;
  - *hits* - the number of cache hits (history values taken from the cache);
  - *misses* - the number of cache misses (history values taken from the database);
  - *mode* - the value cache operating mode.

Comments:

- Once the low-memory mode has been switched on, the value cache will remain in this state for 24 hours, even if the problem that triggered this mode is resolved sooner.
- You may use this key with the *Change per second* preprocessing step in order to get values-per-second statistics.
- This item is not supported on Zabbix proxy.

##### zabbix[version]

The version of Zabbix server or proxy.  
Return value: *String*.
For example: `8.0.0`.

##### zabbix[vmware,buffer,<mode>]

The availability statistics of the Zabbix vmware cache.  
Return values: *Integer* (for size); *Float* (for percentage).

Parameters:

- **mode**:
  - *total* - the total size of buffer;
  - *free* - the size of free buffer;
  - *pfree* - the percentage of free buffer;
  - *used* - the size of used buffer;
  - *pused* - the percentage of used buffer.

##### zabbix[vps,written]

The total number of history values written to database.  
Return value: *Integer*.

##### zabbix[wcache,<cache>,<mode>]

The statistics and availability of the Zabbix write cache.  
Return values: *Integer* (for number/size); *Float* (for percentage).

Parameters:

- **cache** - *values*, *history*, *index*, or *trend*;
- **mode**:
  - with *values* cache parameter:
    - *all* - the total number of values processed by Zabbix server/proxy, except unsupported items (counter) (default);
    - *float* - the number of processed float values (counter);
    - *uint* - the number of processed unsigned integer values (counter);
    - *str* - the number of processed character/string values (counter);
    - *log* - the number of processed log values (counter);
    - *text* - the number of processed text values (counter);
    - *bin* - the number of processed binary values (counter);
    - *json* - the number of processed JSON values (counter);
    - *not supported* - the number of times item processing resulted in item becoming unsupported or keeping that state (counter);
  - with *history*, *index*, *trend* cache parameters:
    - *pfree* - the percentage of free buffer (default);
    - *total* - the total size of buffer;
    - *free* - the size of free buffer;
    - *used* - the size of used buffer;
    - *pused* - the percentage of used buffer.

Comments:

- The `trend` cache parameter is not supported with Zabbix proxy.
- The history cache is used to store item values.
  A low number indicates performance problems on the database side.
- The history index cache is used to index the values stored in the history cache.
- After the history cache is filled and then cleared, the history index cache will still keep some data.
  This behavior is expected and helps the system run more efficiently by avoiding the extra processing required to constantly resize the memory.
- The trend cache stores the aggregate for the current hour for all items that receive data.
- You may use the `zabbix[wcache,values]` key with the *Change per second* preprocessing step in order to get values-per-second statistics.
