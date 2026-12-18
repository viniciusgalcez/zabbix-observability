<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/concepts/agent2/agent2_params_plugin | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/concepts/agent2/agent2_params_plugin> · Zabbix 8.0 · capturado em 2026-12-18

# Configuration parameters: Plugins

See configuration parameters for Zabbix agent 2 plugins:

- [Ceph plugin](agent2_params_plugin/ceph_plugin.md)
- [Docker plugin](agent2_params_plugin/d_plugin.md)
- [Ember+ plugin](agent2_params_plugin/ember_plus_plugin.md)
- [Memcached plugin](agent2_params_plugin/memcached_plugin.md)
- [Modbus plugin](agent2_params_plugin/modbus_plugin.md)
- [MongoDB plugin](agent2_params_plugin/mongodb_plugin.md)
- [MQTT plugin](agent2_params_plugin/mqtt_plugin.md)
- [MSSQL plugin](agent2_params_plugin/mssql_plugin.md)
- [MySQL plugin](agent2_params_plugin/mysql_plugin.md)
- [NVIDIA GPU plugin](agent2_params_plugin/nvidia_gpu.md)
- [Oracle plugin](agent2_params_plugin/oracle_plugin.md)
- [PostgreSQL plugin](agent2_params_plugin/postgresql_plugin.md)
- [Redis plugin](agent2_params_plugin/redis_plugin.md)
- [S.M.A.R.T. plugin](agent2_params_plugin/smart_plugin.md)

#### Plugin configuration principles

This page describes plugin configuration principles and best practices.

All plugins are configured using `Plugins.*` parameter, which can either be part of the Zabbix [agent 2 configuration file](agent2_params.md) or a [plugin's configuration file](agent2_params_plugin.md).
If a plugin uses a separate configuration file, path to this file should be specified in the [`Include`](agent2_params.md#include) parameter of Zabbix agent 2 configuration file.

A typical plugin parameter has the following structure:

`Plugins.<PluginName>.<Parameter>=<Value>`

Additionally, there are two specific groups of parameters:

- `Plugins.<PluginName>.Default.<Parameter>=<Value>` used for defining [default parameter values](#default-values).
- `Plugins.<PluginName>.<SessionName>.<Parameter>=<Value>` used for defining separate sets of parameters for different monitoring targets via [named sessions](#named-sessions).

All parameter names should adhere to the following requirements:

- It is recommended to capitalize the names of your plugins.
- The parameter should be capitalized.
- Special characters are not allowed.
- Nesting isn't limited by a maximum level.
- The number of parameters is not limited.

For example, to perform [active checks](../agent2.md#passive-and-active-checks) that do not have *Scheduling* [update interval](../../config/items/item/custom_intervals.md#scheduling-intervals) immediately after the agent restart only for the Uptime plugin, set `Plugins.Uptime.System.ForceActiveChecksOnStart=1` in the [configuration file](agent2_params.md).
Similarly, to set custom limit for [concurrent checks](../agent2.md#check-concurrency) for the CPU plugin, set the `Plugins.CPU.System.Capacity=N` in the configuration file.

#### Default values

You can set default values for the connection-related parameters (URI, username, password, etc.) in the [configuration file](agent2_params.md) in the format:

```default
Plugins.<PluginName>.Default.<Parameter>=<Value>
```

For example, `Plugins.Mysql.Default.Username=zabbix`, `Plugins.MongoDB.Default.Uri=tcp://127.0.0.1:27017`, etc.

If a value for such parameter is not provided in an item key or in the [named session](#named-sessions) parameters, the plugin will use the default value.
If a default parameter is also undefined, hardcoded defaults will be used.

If an item key does not have any parameters, Zabbix agent 2 will attempt to collect the metric using values defined in the default parameters section.

#### Named sessions

Named sessions represent an additional level of plugin parameters and can be used to specify separate sets of authentication parameters for each of the instances being monitored.
Each named session parameter should have the following structure:

```default
Plugins.<PluginName>.Sessions.<SessionName>.<Parameter>=<Value>
```

A session name can be used as a connString item key parameter instead of specifying a URI, username, and/or password separately.

In item keys, the first parameter can be either a connString or a URI.
If the first key parameter doesn't match any session name, it will be treated as a URI.
Note that passing embedded URI credentials in the item key is not supported, use named session parameters instead.

The list of available [named session parameters](agent2_params_plugin.md) depends on the plugin.

It is possible to override session parameters by specifying new values in the item key parameters (see [example](#example-2)).

If a parameter is not defined for the named session, Zabbix agent 2 will use the value defined in the [default plugin parameter](#default-values).

#### Parameter priority

Zabbix agent 2 plugins search for connection-related parameter values in the following order:

![](https://www.zabbix.com/documentation/current/assets/en/diagrams/agent2_parameters.png)

1. The first item key parameter is compared to session names.
   If no match is found, it is treated as an actual value; in this case, step 3 will be skipped.
   If a match is found, the parameter value (usually, a URI) must be defined in the named session.
2. Other parameters will be taken from the item key if defined.
3. If an item key parameter (for example, password) is empty, plugin will look for the corresponding named session parameter.
4. If the session parameter is also not specified, the value defined in the corresponding [default parameter](#default-values) will be used.
5. If all else fails, the plugin will use the hardcoded default value.

#### Example 1

Monitoring of two instances "MySQL1" and "MySQL2".

Configuration parameters:

```
Plugins.Mysql.Sessions.MySQL1.Uri=tcp://127.0.0.1:3306
Plugins.Mysql.Sessions.MySQL1.User=mysql1_user
Plugins.Mysql.Sessions.MySQL1.Password=unique_password
Plugins.Mysql.Sessions.MySQL2.Uri=tcp://192.0.2.1:3306
Plugins.Mysql.Sessions.MySQL2.User=mysql2_user
Plugins.Mysql.Sessions.MySQL2.Password=different_password
```

As a result of this configuration, each session name may be used as a connString in an [item key](../../config/items/itemtypes/zabbix_agent/zabbix_agent2.md), e.g., `mysql.ping[MySQL1]` or `mysql.ping[MySQL2]`.

#### Example 2

Providing some of the parameters in the item key.

Configuration parameters:

```
Plugins.PostgreSQL.Sessions.Session1.Uri=tcp://192.0.2.234:5432
Plugins.PostgreSQL.Sessions.Session1.User=old_username
Plugins.PostgreSQL.Sessions.Session1.Password=session_password
```

[Item key](../../config/items/itemtypes/zabbix_agent/zabbix_agent2.md): `pgsql.ping[session1,new_username,,postgres]`

As a result of this configuration, the agent will connect to PostgreSQL using the following parameters:

- URI from session parameter: `192.0.2.234:5432`
- Username from the item key: `new_username`
- Password from session parameter (since it is omitted in the item key): `session_password`
- Database name from the item key: `postgres`

#### Example 3

Collecting a metric using default configuration parameters.

Configuration parameters:

```
Plugins.PostgreSQL.Default.Uri=tcp://192.0.2.234:5432
Plugins.PostgreSQL.Default.User=zabbix
Plugins.PostgreSQL.Default.Password=password
```

[Item key](../../config/items/itemtypes/zabbix_agent/zabbix_agent2.md): `pgsql.ping[,,,postgres]`

As a result of this configuration, the agent will connect to PostgreSQL using the parameters:

- Default URI: `192.0.2.234:5432`
- Default username: `zabbix`
- Default password: `password`
- Database name from the item key: `postgres`

#### Connections

Some plugins support gathering metrics from multiple instances simultaneously.
Both local and remote instances can be monitored.
TCP and Unix-socket connections are supported.

It is recommended to configure plugins to keep connections to instances in an open state.
The benefits are reduced network congestion, latency, and CPU and memory usage due to the lower number of connections.
The client library takes care of this.

Time period for which unused connections should remain open can be determined by `Plugins.<PluginName>.KeepAlive` parameter.
Example: `Plugins.Memcached.KeepAlive`
