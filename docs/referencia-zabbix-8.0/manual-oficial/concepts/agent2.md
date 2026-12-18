<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/concepts/agent2 | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/concepts/agent2> · Zabbix 8.0 · capturado em 2026-12-18

# Agent 2

### Overview

Zabbix agent 2 is a new generation of [Zabbix agent](agent.md), written in Go (with some C code reused from Zabbix agent).
It is designed to:

- Reduce the number of TCP connections;
- Provide improved [concurrency of checks](#check-concurrency);
- Be easily extendable with plugins that provide simple checks with minimal code and support complex checks consisting of long-running scripts and standalone data gathering with periodic reporting;
- Function as a replacement for Zabbix agent, supporting all previous features.

All metrics in Zabbix agent 2 are collected by plugins.

These features are specific to plugins:

- Scheduled and flexible intervals for both passive and active checks
- Task queue management with respect to schedule and task concurrency
- Plugin-level timeouts
- Compatibility check of Zabbix agent 2 and its plugins at startup

Two types of plugins exist:

- [Built-in plugins](agent2/builtin_plugins.md)
- [Loadable plugins](agent2/loadable_plugins.md)

You can also create your own [plugins](https://www.zabbix.com/documentation/current/en/devel/plugins).

Custom-created plugins need not be built into agent 2.
You can add them as loadable plugins, thus simplifying the creation of plugins for new metrics.

Loadable plugins can be added on runtime without recompiling Zabbix agent 2.

See also:

- [Agent vs agent 2 comparison](agent2/agent_comparison.md)
- [Configuration parameters: Zabbix agent 2](agent2/agent2_params.md)
- [Configuration parameters: Zabbix agent 2 (Windows)](agent2/agent2_params_win.md)
- [Configuration parameters: Plugins](agent2/agent2_params_plugin.md)
- [Zabbix agent 2 plugin protocol](agent2/agent2_plugin_protocol.md)

##### Passive and active checks

Zabbix agent 2 supports [passive and active checks](agent/active_passive_protocol.md), similarly to Zabbix agent.
Additionally, Zabbix agent 2 active checks support [flexible/scheduling intervals](../config/items/item/custom_intervals.md) and [check concurrency](#check-concurrency) within one active server.

By default, after a restart, Zabbix agent 2 will schedule the first data collection for active checks at a conditionally random time within the item's update interval to prevent spikes in resource usage.
To perform active checks that do not have *Scheduling* [update interval](../config/items/item/custom_intervals.md#scheduling-intervals) immediately after the agent restart, set the [`ForceActiveChecksOnStart`](agent2/agent2_params.md#forceactivechecksonstart) parameter (global-level) or the `Plugins.<Plugin name>.System.ForceActiveChecksOnStart` [plugin parameter](agent2/agent2_params_plugin.md#plugin-configuration-principles) (affects only specific plugin checks) in the configuration file.
Plugin-level parameter, if set, will override the global parameter.

##### Check concurrency

Checks from different plugins can be executed concurrently.
The number of concurrent checks within one plugin is limited by the plugin capacity setting.
Each plugin may have a hardcoded capacity setting (`1000` being default) that can be lowered using the `Plugins.<PluginName>.System.Capacity=N` setting in the `Plugins` configuration [parameter](#configuration-file).

### Supported platforms

For supported platforms, refer to the [Requirements](../installation/requirements.md#supported-platforms) page.

### Agent 2 on Unix-like systems

Zabbix agent 2 on Unix-like systems is run on the host being monitored.

##### Installation

Zabbix agent 2 can be installed on Linux-based systems using one of the following methods:

- [Zabbix packages](https://www.zabbix.com/download?zabbix=8.0) - select the Agent 2 component (after selecting your Zabbix version, OS distribution, and OS version) and follow the instructions;
- [Zabbix sources](https://www.zabbix.com/download_sources) - download the source files and compile the agent by [configuring](../installation/install/sources.md#4-configure-the-sources) with the `--enable-agent2` option.

The monitoring capabilities of Zabbix agent 2 can be extended with loadable plugins, which are available separately.
For details, see [Loadable plugins](agent2/loadable_plugins.md).

##### If installed as package

Zabbix agent 2 runs as a foreground process and relies on an external service manager (e.g., systemd) for background execution.
Zabbix agent 2 does not have built-in daemonization support on Linux.

The agent can be started by executing:

```
systemctl start zabbix-agent2
```

To stop, restart, or check the status of Zabbix agent 2, use the following commands:

```
systemctl stop zabbix-agent2
systemctl restart zabbix-agent2
systemctl status zabbix-agent2
```

##### Start up manually

You can start Zabbix agent by locating the `zabbix_agent2` binary and running it directly; for example:

```
zabbix_agent2
```

### Agent 2 on Windows systems

Zabbix agent 2 runs as a standalone process; however, it can also be run as a Windows service.

##### Installation

Zabbix agent 2 can be installed on Windows using one of the following methods:

- [Pre-compiled Zabbix agent binaries](https://www.zabbix.com/download_agents?version=8.0+LTS) - download the agent MSI installer package and follow the instructions on the [Windows agent installation from MSI](../installation/install/win_msi.md) page;
- [Zabbix sources](https://www.zabbix.com/download_sources) - download the source files and follow the instructions on the [Building Zabbix agent 2 on Windows](../installation/install/win_agent2.md) page.

The monitoring capabilities of Zabbix agent 2 can be extended with loadable plugins, which are available separately.
For details, see [Loadable plugins](agent2/loadable_plugins.md).

See the [Zabbix agent on Microsoft Windows](agent/windows_agent.md#installing-agent-as-windows-service) page for additional details on installing Zabbix agent 2 (from a ZIP archive) as a Windows service.

### Options

The following command-line parameters can be used with Zabbix agent 2:

| Parameter | Description |
| --- | --- |
| **UNIX and Windows agent** | |
| `-c --config <config-file>` | Path to the [configuration file](agent2.md#configuration-file). You may use this option to specify a configuration file that is not the default one. |
| `-f --foreground` | Run Zabbix agent in foreground (default: true). |
| `-p --print` | Print known items and exit. Note that to return [user parameter](../config/items/userparameters.md) results as well, you must specify the configuration file (if it is not in the default location). |
| `-t --test <item key>` | Test specified item and exit. Note that to return [user parameter](../config/items/userparameters.md) results as well, you must specify the configuration file (if it is not in the default location). |
| `-T --test-config` | Validate configuration file and exit. |
| `-h --help` | Print help information and exit. |
| `-v --verbose` | Print debugging information. Use this option with `-p` and `-t` options. |
| `-V --version` | Print agent version and license information. |
| `-R --runtime-control <option>` | Perform administrative functions. See [runtime control](agent2.md#runtime-control). |
| **Windows agent only** | |
| `-m --multiple-agents` | Use multiple agent instances (with `-i`, `-d`, `-s`, `-x` options). To distinguish service names of instances, each service name will include the Hostname value from the specified configuration file. |
| `-S --startup-type <value>` | Set the startup type of the Zabbix Windows agent service. Allowed values: `automatic` - *(default)* start the service automatically at Windows startup; `delayed` - delay starting the service after the automatically started services have completed startup; `manual` - start the service manually (by a user or application); `disabled` - disable the service, so that it cannot be started by a user or application. You may use this option together with the -i option, or separately to modify the startup type of an already installed service. |
| `-i --install` | Install Zabbix Windows agent as service. |
| `-d --uninstall` | Uninstall Zabbix Windows agent service. |
| `-s --start` | Start Zabbix Windows agent service. |
| `-x --stop` | Stop Zabbix Windows agent service. |

Specific examples of using command-line parameters:

- Print all built-in agent items with values.
- Test a user parameter with `mysql.ping` key defined in the specified configuration file.
- Installing a Zabbix Agent service for Windows using the default path to the [configuration file](agent2.md#configuration-file).
- Modifying the startup type of an installed Zabbix Agent service for Windows using the configuration file located in the same folder as agent executable.

```
zabbix_agent2 --print
zabbix_agent2 -t "mysql.ping" -c /etc/zabbix/zabbix_agent2.conf
zabbix_agent2.exe -i
zabbix_agent2.exe -c zabbix_agent2.conf -S delayed
```

##### Runtime control

Runtime control provides some options for remote control.

| Option | Description |
| --- | --- |
| `log_level_increase` | Increase log level. |
| `log_level_decrease` | Decrease log level. |
| `metrics` | List available metrics. |
| `periodic_prof_enable` | Enable periodic profiling. All metrics collect data in the moment and dump them, except CPU data. Periodic CPU data is collected over time into a hidden temporary file. When the interval ends, the file is published as a CPU profile and the configured number of completed files is retained. The temporary file does not count toward `ProfilerMaxFilesPerProfile`. |
| `periodic_prof_disable` | Disable periodic profiling. |
| `periodic_prof_execute` | Write profiles after a 5-second sample. When periodic profiling is enabled, this command finishes the current CPU interval, writes a separate 5-second CPU profile, and starts a new periodic CPU file. Explicitly requested profiles are rotated according to `ProfilerMaxFilesPerProfile` when the command completes. While this command is collecting profiles, all profiler runtime commands are rejected with "profiler is busy". |
| `periodic_prof_set_interval` | Set profiling interval. |
| `version` | Display agent version. |
| `userparameter_reload` | Reload values of the [`UserParameter`](agent2/agent2_params.md#userparameter) and [`Include`](agent2/agent2_params.md#include) options from the current configuration file. |
| `help` | Display help information on runtime control. |

Examples:

- Increasing log level for agent 2.
- Print runtime control options.

```
zabbix_agent2 -R log_level_increase
zabbix_agent2 -R help
```

### Configuration file

The default path to the configuration file depends on the operating system and Zabbix installation method:

- On UNIX, the default is:
  - For installation from sources: `/usr/local/etc/zabbix_agent2.conf`, or as set by [compile-time](../installation/install/sources.md#4-configure-the-sources) variables `--sysconfdir` or `--prefix`.
  - For installation from packages: `/etc/zabbix/zabbix_agent2.conf`.
- On Windows, the default is `C:\Program Files\Zabbix Agent 2\zabbix_agent2.conf`.

If a single instance of the agent is running on a host, it can use the default configuration file or a configuration file specified on the [command line](agent2.md#options).
In case of multiple instances, each agent instance must have its own configuration file (one of the instances can use the default configuration file).

The configuration parameters of Zabbix agent 2 mostly match those of Zabbix agent, with some exceptions:

| Parameters | | Description |
| --- | --- | --- |
| Zabbix agent 2-specific configuration parameters | | |
|  | `ControlSocket` | The runtime control socket path. Zabbix agent 2 uses a control socket for [runtime commands](#runtime-control). |
|  | `EnablePersistentBuffer`, `PersistentBufferFile`, `PersistentBufferPeriod` | These parameters are used to configure persistent storage on Zabbix agent 2 for active items. |
|  | `ForceActiveChecksOnStart` | Determines whether the agent should perform active checks immediately after restart or spread evenly over time. |
|  | `Plugins` | Plugins may have their own parameters, in the format `Plugins.<Plugin name>.<Parameter>=<value>`. A common plugin parameter is `System.Capacity`, setting the limit of checks that can be executed at the same time. |
|  | `StatusPort` | The port Zabbix agent 2 will be listening on for HTTP status request and display of a list of configured plugins and some internal parameters. |
| Zabbix agent-specific configuration parameters not supported on Zabbix agent 2 | | |
|  | `AllowRoot`, `User` | Not supported on Zabbix agent 2 because it does not support daemonization. |
|  | `EnableRemoteCommands` | Deprecated; the `AllowKey`, `AllowKeyRegexp`, `DenyKey`, and `DenyKeyRegexp` parameters are used instead in both agents. |
|  | `ListenBacklog` | Used in Zabbix agent to define the maximum number of pending connections in the TCP queue. Not supported on Zabbix agent 2. |
|  | `LoadModule`, `LoadModulePath` | Loadable modules are not supported on Zabbix agent 2. |
|  | `MaxLinesPerSecond`, `LogRemoteCommands` | In Zabbix agent 2, `Plugins.Log.MaxLinesPerSecond` and `Plugins.SystemRun.LogRemoteCommands` are used instead. |
|  | `StartAgents` | This parameter is used in Zabbix agent to increase passive check concurrency or disable them. In Zabbix agent 2, the concurrency is configured at a plugin level and can be limited by a capacity setting. Passive checks are disabled in Zabbix Agent 2 if the `Server` parameter is not specified. |

For more details, see the configuration file options for [Zabbix agent2](agent2/agent2_params.md).
