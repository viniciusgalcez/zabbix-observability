<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/concepts/server | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/concepts/server> · Zabbix 8.0 · capturado em 2026-12-18

# Server

### Overview

Zabbix server is the central process of Zabbix software.

The server performs the polling and trapping of data, it calculates triggers, sends notifications to users.
It is the central component to which Zabbix agents and proxies report data on availability and integrity of systems.
The server can itself remotely check networked services (such as web servers and mail servers) using simple service checks.

The server is the central repository in which all configuration, statistical and operational data is stored, and it is the entity in Zabbix that will actively alert administrators when problems arise in any of the monitored systems.

The functioning of a basic Zabbix server is broken into three distinct components; they are: Zabbix server, web frontend and database storage.
All of the configuration information for Zabbix is stored in the database, which both the server and the web frontend interact with.

See also:

- [High availability setup for Zabbix servers](server/ha.md)
- [Configuration parameters: Zabbix server](server/server_params.md)

#### Configuration cache

Zabbix server keeps a copy of the configuration in memory, called the configuration cache, and updates it from the database at regular intervals.
For example, when you create a new item using the web frontend (or API), it is added to the items table in the database.
Zabbix server picks up this change during its next configuration cache update, which happens every 10 seconds by default (see [CacheUpdateFrequency](server/server_params.md#cacheupdatefrequency)).
If the host is monitored by a proxy, the proxy must also receive the updated configuration (see [Synchronization of monitoring configuration](proxy/sync.md)).
After that, the item is checked for the first time (see *Update interval* in [Creating an item](../config/items/item.md#configuration)), and its first value appears in [Latest data](../web_interface/frontend_sections/monitoring/latest_data.md).

To apply configuration changes without waiting for the next cache update, use the `config_cache_reload` [runtime control](#runtime-control) option.
If the host is monitored by a proxy, then also use the `proxy_config_cache_reload` option to reload the proxy configuration cache.

### Running server

##### If installed as package

Zabbix server runs as a daemon process.
The server can be started by executing:

```
systemctl start zabbix-server
```

This will work on most of GNU/Linux systems.
On other systems you may need to run:

```
/etc/init.d/zabbix-server start
```

Similarly, for stopping/restarting/viewing status, use the following commands:

```
systemctl stop zabbix-server
systemctl restart zabbix-server
systemctl status zabbix-server
```

If the Zabbix database is running on the same host as the Zabbix server, in some cases, the Zabbix server shutdown process can get locked because the database has shut down first.

To avoid this, you can manually edit the `zabbix-server.service` unit file and add one of the following lines to the `[Unit]` section:

```
PartOf=<your database service name>
```

Or:

```
Requires=<your database service name>
```

Then run `systemctl daemon-reload` to apply the changes.

##### Start up manually

If the above does not work you have to start it manually.
Find the path to the `zabbix_server` binary and execute:

```
zabbix_server
```

You can use the following command-line parameters with Zabbix server:

| Parameter | Description |
| --- | --- |
| `-c --config <config-file>` | Path to the [configuration file](server.md#configuration-file). |
| `-f --foreground` | Run Zabbix server in foreground. |
| `-R --runtime-control <option>` | Perform administrative functions. |
| `-T --test-config` | Validate configuration file and exit. |
| `-h --help` | Print help information and exit. |
| `-V --version` | Display version number. |

Examples of running Zabbix server with command-line parameters:

```
zabbix_server -c /usr/local/etc/zabbix_server.conf
zabbix_server --help
zabbix_server -V
```

##### Runtime control

Runtime control options:

| Option | Description | Target |
| --- | --- | --- |
| `config_cache_reload` | Reload configuration cache. Ignored if cache is being currently loaded. |  |
| `history_cache_clear=target` | Clear history cache for the item specified by its ID. Affects all values of the item, except the first and last value. | **target** - ID of the item |
| `diaginfo[=<section>]` | Gather diagnostic information in the server log file. | `historycache` - history cache statistics; `valuecache` - value cache statistics; `preprocessing` - preprocessing manager statistics; `alerting` - alert manager statistics; `lld` - LLD manager statistics; `locks` - list of mutexes (is empty on *BSD* systems); `connector` - statistics for connectors with the largest queue. |
| `ha_status` | Log high availability (HA) cluster status. |  |
| `ha_remove_node=target` | Remove the high availability (HA) node specified by its name or ID. Note that active/standby nodes cannot be removed. | **target** - name or ID of the node (can be obtained by running `ha_status`). |
| `ha_set_failover_delay=delay` | Set high availability (HA) failover delay. [Time suffixes](../appendix/suffixes.md) are supported, e.g., 10s, 1m. |  |
| `proxy_config_cache_reload[=<target>]` | Reload proxy configuration cache. | **target** - comma-delimited list of proxy names. If no target is specified, reload configuration for all proxies. |
| `secrets_reload` | Reload secrets from Vault. |  |
| `service_cache_reload` | Reload the service manager cache. |  |
| `snmp_cache_reload` | Reload SNMP cacheâclear SNMP engine properties (engine time, engine boots, engine id, credentials) for all hosts. Use to force a global cache clear when troubleshooting SNMP issues. |  |
| `housekeeper_execute` | Start the [housekeeping procedure](#housekeeping-procedure). Ignored if the housekeeping procedure is currently in progress. |  |
| `trigger_housekeeper_execute` | Start the trigger [housekeeping procedure](#housekeeping-procedure). Ignored if the trigger housekeeping procedure is currently in progress. |  |
| `log_level_increase[=<target>]` | Increase log level, affects all processes if target is not specified. Not supported on *BSD* systems. | **process type** - all processes of specified type (e.g., `poller`). See all [server process types](#server-process-types-and-threads). **process type,N** - process type and number (e.g., `poller,3`). **pid** - process identifier (`1` to `65535`). For larger values specify target as 'process type,N'. |
| `log_level_decrease[=<target>]` | Decrease log level, affects all processes if target is not specified. Not supported on *BSD* systems. |
| `permissions_rebuild` | Rebuild the cache of user group and host group permissions. Run this runtime control option if the granted permissions do not match what users actually see. Use this runtime control option only when necessary, as the rebuild can take a long time and may cause failed operations if permissions are modified at the same time. To see more detailed output in the server log, increase the log level of the task manager process before running this option: `zabbix_server -R log_level_increase="task manager"`. |  |
| `prof_enable[=<target>]` | Enable profiling. Affects all processes if target is not specified. Enabled profiling provides details of all rwlocks/mutexes by function name. | **process type** - all processes of specified type (e.g., `history syncer`) Supported process types as profiling targets: `alerter`, `alert manager`, `availability manager`, `configuration syncer`, `discovery manager`, `escalator`, `history poller`, `history syncer`, `housekeeper`, `http poller`, `icmp pinger`, `ipmi manager`, `ipmi poller`, `java poller`, `lld manager`, `lld worker`, `odbc poller`, `poller`, `preprocessing manager`, `proxy poller`, `self-monitoring`, `service manager`, `snmp trapper`, `task manager`, `timer`, `trapper`, `unreachable poller`, `vmware collector`. **process type,N** - Process type and number (e.g., `history syncer,1`). **pid** - Process identifier (`1` to `65535`). For larger values specify target as 'process type,N'. **scope** - `rwlock`, `mutex`, `processing` can be used with the process type and number (e.g., `history syncer,1,processing`) or all processes of type (e.g., `history syncer,rwlock`). |
| `prof_disable[=<target>]` | Disable profiling. Affects all processes if target is not specified. | **process type** - all processes of specified type (e.g., `history syncer`). Supported process types as profiling targets: see `prof_enable`. **process type,N** - Process type and number (e.g., `history syncer,1`). **pid** - Process identifier (`1` to `65535`). For larger values specify target as 'process type,N'. |

When a process type is specified as a target for runtime control, the command applies only to running processes of that type.
If no process of the specified type is currently running, the command returns an error:

```
zabbix_server -R log_level_increase='discovery manager'
Cannot redirect signal: "discovery manager" process does not exist
```

Example of using runtime control to reload the server configuration cache:

```
zabbix_server -c /usr/local/etc/zabbix_server.conf -R config_cache_reload
```

Examples of using runtime control to reload the proxy configuration:

```
# Reload configuration of all proxies:
zabbix_server -R proxy_config_cache_reload

# Reload configuration of Proxy1 and Proxy2:
zabbix_server -R proxy_config_cache_reload=Proxy1,Proxy2
```

Example of using runtime control to clear the history cache for an item:

```
zabbix_server -c /usr/local/etc/zabbix_server.conf -R history_cache_clear=42243
```

Examples of using runtime control to gather diagnostic information:

```
# Gather all available diagnostic information in the server log file:
zabbix_server -R diaginfo

# Gather history cache statistics in the server log file:
zabbix_server -R diaginfo=historycache
```

Example of using runtime control to reload the SNMP cache:

```
zabbix_server -R snmp_cache_reload
```

When an SNMPv3 interface is updated via the Zabbix UI, Zabbix will automatically reload the new SNMPv3 credentials for that interface in most cases; use `-R snmp_cache_reload` only if polling still fails after credential changes (for example, due to engineBoots/engineID inconsistencies or non-RFC devices), or when you need to force a global SNMP cache clear for troubleshooting.

Example of using runtime control to trigger execution of housekeeper:

```
zabbix_server -c /usr/local/etc/zabbix_server.conf -R housekeeper_execute
```

Examples of using runtime control to change log level:

```
# Increase log level of all processes:
zabbix_server -c /usr/local/etc/zabbix_server.conf -R log_level_increase

# Increase log level of second poller process:
zabbix_server -c /usr/local/etc/zabbix_server.conf -R log_level_increase=poller,2

# Increase log level of process with PID 1234:
zabbix_server -c /usr/local/etc/zabbix_server.conf -R log_level_increase=1234

# Decrease log level of all http poller processes:
zabbix_server -c /usr/local/etc/zabbix_server.conf -R log_level_decrease="http poller"
```

Example of setting the HA failover delay to the minimum of 10 seconds:

```
zabbix_server -R ha_set_failover_delay=10s
```

Example of using runtime control to rebuild the permissions cache:

```
zabbix_server -R permissions_rebuild
```

##### Process user

Zabbix server is designed to run as a non-root user.
It will run as whatever non-root user it is started as.
So you can run server as any non-root user without any issues.

If you will try to run it as 'root', it will switch to a hardcoded 'zabbix' user, which must be [present](../installation/install/sources.md#2-create-user-account) on your system.
You can only run server as 'root' if you modify the 'AllowRoot' parameter in the server configuration file accordingly.

If Zabbix server and [agent](agent.md) are run on the same machine it is recommended to use a different user for running the server than for running the agent.
Otherwise, if both are run as the same user, the agent can access the server configuration file and any Admin level user in Zabbix can quite easily retrieve, for example, the database password.

##### Configuration file

The default path to the server configuration file depends on the operating system and Zabbix installation method:

- For installation from sources: `/usr/local/etc/zabbix_server.conf`, or as set by [compile-time](../installation/install/sources.md#4-configure-the-sources) variables `--sysconfdir` or `--prefix`.
- For installation from packages and appliance: `/etc/zabbix/zabbix_server.conf`.

See the [configuration file](server/server_params.md) options for details on configuring `zabbix_server`.

##### Start-up scripts

The scripts are used to automatically start/stop Zabbix processes during system's start-up/shutdown.
The scripts are located under directory misc/init.d.

### Server process types and threads

- `agent poller` - asynchronous poller process for passive checks with a worker thread;
- `alert manager` - alert queue manager;
- `alert syncer` - alert DB writer;
- `alerter` - process for sending notifications;
- `availability manager` - process for host availability updates;
- `browser poller` - poller for browser item checks;
- `CEP manager` - manager process for complex event processing;
- `CEP worker` - process for handling requests from the CEP manager;
- `configuration syncer` - process for managing in-memory cache of configuration data;
- `configuration syncer worker` - process for resolving and synchronizing user macro values in item names;
- `connector manager` - manager process for connectors;
- `connector worker` - process for handling requests from the connector manager;
- `discovery manager` - manager process for discovery of devices;
- `discovery worker` - process for handling discovery tasks from the discovery manager;
- `escalator` - process for escalation of actions;
- `ha manager` - process for managing high availability;
- `history poller` - process for handling calculated checks requiring a database connection;
- `history syncer` - history DB writer;
- `housekeeper` - process for removing outdated data (item history and trends, user sessions, events, etc.), as well as data left behind by deleted objects;
- `http agent poller` - asynchronous poller process for HTTP checks with a worker thread;
- `http poller` - web monitoring poller;
- `icmp pinger` - poller for icmpping checks;
- `internal poller` - poller for internal checks;
- `ipmi manager` - IPMI poller manager;
- `ipmi poller` - poller for IPMI checks;
- `java poller` - poller for Java checks;
- `lld manager` - manager process of low-level discovery tasks;
- `lld worker` - worker process of low-level discovery tasks;
- `odbc poller` - poller for ODBC checks;
- `poller` - normal poller for passive checks;
- `preprocessing manager` - manager of preprocessing tasks with preprocessing worker threads;
- `preprocessing worker` - thread for data preprocessing;
- `proxy poller` - poller for passive proxies;
- `proxy group manager` - manager of proxy load balancing and high availability;
- `report manager`- manager of scheduled report generation tasks;
- `report writer` - process for generating scheduled reports;
- `self-monitoring` - process for collecting internal server statistics;
- `service manager` - process for managing services by receiving information about problems, problem tags, and problem recovery from history syncer, task manager, and alert manager;
- `snmp poller` - asynchronous poller process for SNMP checks with a worker thread (`walk[OID]` and `get[OID]` items only);
- `snmp trapper` - trapper for SNMP traps;
- `supervisor` - coordinates the startup and shutdown of server processes and threads, and monitors their readiness;
- `task manager` - process for remote execution of tasks requested by other components (e.g., close problem, acknowledge problem, check item value now, remote command functionality);
- `telemetry query poller` - poller for telemetry query item checks;
- `timer` - timer for processing maintenances;
- `trapper` - trapper for active checks, traps, proxy communication;
- `trigger housekeeper` - process for removing problems and events generated by triggers that have since been deleted;
- `unreachable poller` - poller for unreachable devices;
- `vmware collector` - VMware data collector responsible for data gathering from VMware services.

The server log file can be used to observe these process types.

The server log file is created with read-write permissions for the file owner only.
Additionally the file is readable by the owner group.
All other permissions are denied.

Various types of Zabbix server processes can be monitored using the `zabbix[process,<type>,<mode>,<state>]` internal [item](../config/items/itemtypes/internal.md).

##### History syncer transaction statistics

The history syncer process title displays detailed statistics about history syncer transactions:

```
205182 ?        S      0:00  zabbix_server: history syncer #2 [processed 0 values, 0+0 triggers in 0.000021 (0.000000,0.000000,0.000000,0.000000,0.000000) sec, idle 1 sec]
205183 ?        S      0:00  zabbix_server: history syncer #3 [processed 18 values, 7+0 triggers in 0.002612 (0.001108,0.000000,0.000000,0.001208,0.000014) sec, idle 1 sec]
205184 ?        S      0:00  zabbix_server: history syncer #4 [processed 0 values, 0+0 triggers in 0.000027 (0.000000,0.000000,0.000000,0.000000,0.000000) sec, idle 1 sec]
```

In "A+B triggers":

- A - triggers processed because of history values;
- B - triggers processed because of timers.

The timings, in `processed...in N (<timings>) sec`, are:

- Time spent writing item values into database;
- Time spent updating item data (state, errors, host inventory, etc);
- Time spent flushing trends to database;
- Time spent calculating triggers;
- Time spent processing events and actions.

##### Housekeeping procedure

The `housekeeper` process periodically removes outdated data (item history and trends, user sessions, events, etc.), as well as data left behind by deleted objects.
It runs in cycles, with frequency and per-cycle deletion limit determined by [`HousekeepingFrequency`](server/server_params.md#housekeepingfrequency) and [`MaxHousekeeperDelete`](server/server_params.md#maxhousekeeperdelete).
Any data not removed in one cycle is carried over to the next.
Automatic housekeeping can be enabled and configured in *Administration > [Housekeeping](../web_interface/frontend_sections/administration/housekeeping.md)*.

When the `housekeeper` process removes data left behind by deleted objects, it relies on tasks from the `housekeeper` table, which is populated whenever an object is deleted.
For example, when you delete a host, Zabbix deletes its items, but not their history, trends, or problems.
Instead, database triggers populate the `housekeeper` table with tasks consisting of these fields:

- `housekeeperid` - task ID
- `object` - object type (`0` - item; `1` - trigger; `2` - service; `3` - discovered host; `4` - discovered service)
- `objectid` - object ID (helps the housekeeper find object-related data)

For example, deleting a host with two items and one trigger populates the `housekeeper` table as follows:

```default
+---------------+--------+----------+
| housekeeperid | object | objectid |
+---------------+--------+----------+
|             1 |      1 |    28724 |
|             2 |      0 |    59396 |
|             3 |      0 |    59397 |
+---------------+--------+----------+
```

Database triggers populate the `housekeeper` table with tasks, without checking for object-related data; that check is done by the `housekeeper` process when it removes data:

- For deleted items (including LLD rules) - removes their data from all history and trends tables (`history`, `history_str`, `history_log`, `history_uint`, `history_text`, `history_bin`, `history_json`, `trends`, `trends_uint`).
  Also removes their internal events from the `problem` table.
- For deleted triggers - removes their events from event-related tables (`problem`, `event_symptom`, `events`; the database itself also removes events from the `event_recovery` table).
  Also notifies the `service manager` process about the removed events.

A separate `trigger housekeeper` process handles a narrower taskâremoving problems and events that have no known source trigger.
Its run frequency is controlled by [`ProblemHousekeepingFrequency`](server/server_params.md#problemhousekeepingfrequency).

Until the trigger housekeeping procedure is started, problems created by triggers that have since been deleted might still generate service problems and assign them to services.
If your setup involves many service [status calculation rules](../it_services/service_tree.md#service-configuration) based on frequently discovered/undiscovered triggers, consider increasing the frequency of the housekeeping procedure by adjusting the [`ProblemHousekeepingFrequency`](server/server_params.md#problemhousekeepingfrequency) server configuration parameter.

- For deleted services - removes their problems from the `problem` table; their events from the `events` table are removed only after the configured [data storage period](../web_interface/frontend_sections/administration/housekeeping.md).
- For deleted discovered hosts/services ([network discovery](../discovery/network_discovery.md)) - removes their events from the `events` table.

The `housekeeper` process removes only those events that are not associated with problems.
For example, an outdated problem/recovery event will not be removed if it's associated to an open problem.
When `housekeeper` removes outdated entities, it first removes problems, then events.

Tables using `partition` mode (TimescaleDB partitioned tables), are skipped; only tables using `regular` mode are processed.

### Supported platforms

Due to the security requirements and mission-critical nature of server operation, UNIX is the only operating system that can consistently deliver the necessary performance, fault tolerance and resilience.
Zabbix operates on market leading versions.

Zabbix server is tested on the following platforms:

- Linux
- Solaris
- AIX
- HP-UX
- Mac OS X
- FreeBSD
- OpenBSD
- NetBSD
- SCO Open Server

Zabbix may work on other Unix-like operating systems as well.

### Locale

Note that the server requires a UTF-8 locale so that some textual items can be interpreted correctly.
Most modern Unix-like systems have a UTF-8 locale as default, however, there are some systems where that may need to be set specifically.
