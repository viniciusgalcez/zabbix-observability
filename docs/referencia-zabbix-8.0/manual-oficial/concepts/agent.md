<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/concepts/agent | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/concepts/agent> · Zabbix 8.0 · capturado em 2026-12-18

# Agent

### Overview

Zabbix agent is deployed on a monitoring target to actively monitor local resources and applications (hard drives, memory, processor statistics, etc.).

The agent gathers operational information locally and reports data to Zabbix server for further processing.
In case of failures (such as a hard disk running full or a crashed service process), Zabbix server can actively alert the administrators of the particular machine that reported the failure.

Zabbix agents are highly efficient because of the use of native system calls for gathering statistical information.

It is possible to run multiple instances of the agent on a host.

See also:

- [Passive and active check protocols](agent/active_passive_protocol.md)
- [Running agent as root](agent/run_agent_as_root.md)
- [Configuration parameters: Zabbix agent](agent/agentd_params.md)
- [Configuration parameters: Zabbix agent (Windows)](agent/agentd_params_win.md)
- [Zabbix agent on Microsoft Windows](agent/windows_agent.md)
- [Zabbix agent on IBM AIX](agent/aix_agent.md)

##### Passive and active checks

Zabbix agents can perform passive and active checks:

- [Passive checks](agent/active_passive_protocol.md#passive-checks) - Zabbix agent responds to a request from Zabbix server (or proxy).
  For example, the server requests data (e.g., CPU load), and the agent returns the result.
- [Active checks](agent/active_passive_protocol.md#active-checks) - Zabbix agent collects and sends data without waiting for a request from Zabbix server (or proxy).
  First, it retrieves a list of monitoring items from server (CPU load, available memory, etc.), then collects the required data and periodically sends new values back to it.

The agent check type is configured by selecting the respective monitoring [item type](../config/items/itemtypes/zabbix_agent.md).
Zabbix agent processes items of type *Zabbix agent* or *Zabbix agent (active)*.

### Supported platforms

For supported platforms, refer to the [Requirements](../installation/requirements.md#supported-platforms) page.

### Agent on Unix-like systems

Zabbix agent on Unix-like systems is run on the host being monitored.

##### Installation

Zabbix agent can be installed on Linux-based systems using one of the following methods:

- [Zabbix packages](https://www.zabbix.com/download?zabbix=8.0) - select the Agent component (after selecting your Zabbix version, OS distribution, and OS version) and follow the provided instructions;
- [Zabbix sources](https://www.zabbix.com/download_sources) - download the source files and compile Zabbix agent by [configuring the sources](../installation/install/sources.md) with the `--enable-agent` option.

In general, 32-bit Zabbix agents will work on 64-bit systems, but may fail in some cases.

Pre-compiled Zabbix agent binaries are available for [download](https://www.zabbix.com/download_agents?version=8.0&os=macOS) for macOS, IBM AIX, FreeBSD, OpenBSD, and Solaris.
Legacy binaries, compatible with current Zabbix server/proxy version, are available for [NetBSD](https://www.zabbix.com/download_agents?os=NetBSD&show_legacy=1) and [HP-UX](https://www.zabbix.com/download_agents?os=HPUX&show_legacy=1).
For installing and running the agent on IBM AIX, see [Zabbix agent on IBM AIX](agent/aix_agent.md).

##### If installed as package

Zabbix agent runs as a daemon process.
The agent can be started by executing:

```
systemctl start zabbix-agent
```

This will work on most of GNU/Linux systems.
On other systems you may need to run:

```default
/etc/init.d/zabbix-agent start
```

To stop, restart, or check the status of Zabbix agent, use the following commands:

```
systemctl stop zabbix-agent
systemctl restart zabbix-agent
systemctl status zabbix-agent
```

##### If installed from binary archive

After extracting the archive, locate the `zabbix_agentd` binary and the `zabbix_agentd.conf` configuration file.
Their location inside the archive depends on the platform (for example, `sbin/` and `conf/`, or `usr/sbin/` and `etc/zabbix/`).
Run the binary directly from the extracted directory and specify the configuration file with the `-c` option.
For example:

```
/opt/zabbix/sbin/zabbix_agentd -c /opt/zabbix/etc/zabbix/zabbix_agentd.conf
```

On UNIX-like systems, Zabbix agent is designed to run as a non-root user.
If started as root, it switches to the `zabbix` user (or the user specified by the [`User`](agent/agentd_params.md#user) parameter) unless [`AllowRoot=1`](agent/agentd_params.md#allowroot) is set in the configuration file.
This user must exist on the system; otherwise, the agent does not start.

On IBM AIX, the agent can also be run with the System Resource Controller (SRC) and started at system boot; see [Zabbix agent on IBM AIX](agent/aix_agent.md).

##### Start up manually

You can start Zabbix agent by running the `zabbix_agentd` binary directly, for example:

```
zabbix_agentd
```

This works when the directory containing `zabbix_agentd` is included in `PATH`.

### Agent on Windows systems

Zabbix agent on Windows runs as a Windows service.

##### Installation

Zabbix agent can be installed on Windows using one of the following methods:

- [Pre-compiled Zabbix agent binaries](https://www.zabbix.com/download_agents?version=8.0) - download the Zabbix agent MSI installer package and follow the instructions on the [Windows agent installation from MSI](../installation/install/win_msi.md) page;
- [Zabbix sources](https://www.zabbix.com/download_sources) - download the source files and follow the instructions on the [Building Zabbix agent on Windows](../installation/install/win_agent.md) page.

See the [Zabbix agent on Microsoft Windows](agent/windows_agent.md#installing-agent-as-windows-service) page for additional details on installing Zabbix agent (from a ZIP archive) as a Windows service.

### Options

The following command-line parameters can be used with Zabbix agent:

| Parameter | Description |
| --- | --- |
| **UNIX and Windows agent** | |
| `-c --config <config-file>` | Path to the [configuration file](agent.md#configuration-file). You may use this option to specify a configuration file that is not the default one. |
| `-f --foreground` | Run Zabbix agent in foreground (default: `true`). |
| `-p --print` | Print known items and exit. Note that to return [user parameter](../config/items/userparameters.md) results as well, you must specify the configuration file (if it is not in the default location). |
| `-t --test <item key>` | Test specified item and exit. Note that to return [user parameter](../config/items/userparameters.md) results as well, you must specify the configuration file (if it is not in the default location). |
| `-T --test-config` | Validate configuration file and exit. |
| `-h --help` | Display help information. |
| `-V --version` | Display version number. |
| **UNIX agent only** | |
| `-R --runtime-control <option>` | Perform administrative functions. See [runtime control](agent.md#runtime-control). |
| **Windows agent only** | |
| `-m --multiple-agents` | Use multiple agent instances (with `-i`, `-d`, `-s`, `-x` options). To distinguish service names of instances, each service name will include the Hostname value from the specified configuration file. |
| `-S --startup-type <value>` | Set the startup type of the Zabbix Windows agent service. Allowed values: `automatic` - *(default)* start the service automatically at Windows startup; `delayed` - delay starting the service after the automatically started services have completed startup (available on Windows Server 2008/Vista and later versions); `manual` - start the service manually (by a user or application); `disabled` - disable the service, so that it cannot be started by a user or application. You may use this option together with the `-i` option, or separately to modify the startup type of an already installed service. |
| `-i --install` | Install Zabbix Windows agent as service. |
| `-d --uninstall` | Uninstall Zabbix Windows agent service. |
| `-s --start` | Start Zabbix Windows agent service. |
| `-x --stop` | Stop Zabbix Windows agent service. |

Specific examples of using command-line parameters:

- Printing all built-in agent items with values.
- Testing a user parameter with `mysql.ping` key defined in the specified configuration file.
- Installing a Zabbix Agent service for Windows using the default path to the [configuration file](agent.md#configuration-file).
- Installing a Zabbix Agent [Hostname] service for Windows using the configuration file located in the same folder as agent executable and making the service name unique by extending it by [`Hostname`](agent/agentd_params.md#hostname) value from the configuration file.
- Modifying the startup type of an installed Zabbix Agent service for Windows using the configuration file located in the same folder as agent executable.

```
zabbix_agentd --print
zabbix_agentd -t "mysql.ping" -c /etc/zabbix/zabbix_agentd.conf
zabbix_agentd.exe -i
zabbix_agentd.exe -i -m -c zabbix_agentd.conf
zabbix_agentd.exe -c zabbix_agentd.conf -S delayed
```

##### Runtime control

With runtime control options you may change the log level of agent processes.

| Option | Description | Target |
| --- | --- | --- |
| `log_level_increase[=<target>]` | Increase log level. If target is not specified, all processes are affected. | Target can be specified as: **process type** - all processes of specified type (e.g., `listener`) See all [agent process types](#agent-process-types). **process type,N** - process type and number (e.g., `listener,3`) **pid** - process identifier (`1` to `65535`). For larger values specify target as 'process type,N'. |
| `log_level_decrease[=<target>]` | Decrease log level. If target is not specified, all processes are affected. |
| `userparameter_reload` | Reload values of the [`UserParameter`](agent/agentd_params.md#userparameter) and [`Include`](agent/agentd_params.md#include) options from the current configuration file. |  |

Examples:

- Increasing log level of all processes
- Increasing log level of the third listener process
- Increasing log level of process with PID 1234
- Decreasing log level of all active check processes

```
zabbix_agentd -R log_level_increase
zabbix_agentd -R log_level_increase=listener,3
zabbix_agentd -R log_level_increase=1234
zabbix_agentd -R log_level_decrease="active checks"
```

Runtime control is not supported on OpenBSD, NetBSD and Windows.

### Agent process types

Agent process types are as follows:

- `active checks` - process for performing active checks;
- `collector` - process for data collection;
- `listener` - process for listening to passive checks.

The agent log file can be used to observe these process types.

The agent log file is created with read-write permissions for the file owner only.
Additionally the file is readable by the owner group.
All other permissions are denied.

### Process user

Zabbix agent on UNIX is designed to run as a non-root user.
It will run as whatever non-root user it is started as.
So you can run agent as any non-root user without any issues.

If you will try to run it as 'root', it will switch to a hardcoded 'zabbix' user, which must be present on your system.
You can only run agent as 'root' if you modify the [`AllowRoot`](agent/agentd_params.md#allowroot) parameter in the agent configuration file accordingly.

### Configuration file

The default path to the configuration file depends on the operating system and Zabbix installation method:

- On UNIX, the default is:
  - For installation from sources: `/usr/local/etc/zabbix_agentd.conf`, or as set by [compile-time](../installation/install/sources.md#4-configure-the-sources) variables `--sysconfdir` or `--prefix`.
  - For installation from packages and appliance: `/etc/zabbix/zabbix_agentd.conf`.
- On Windows, the default is `C:\Program Files\Zabbix Agent\zabbix_agentd.conf`.

If a single instance of the agent is running on a host, it can use the default configuration file or a configuration file specified on the [command line](agent.md#options).
In case of multiple instances, each agent instance must have its own configuration file (one of the instances can use the default configuration file).

For details on configuring Zabbix agent see the configuration file options for [Unix Zabbix agent](agent/agentd_params.md) or [Windows Zabbix agent](agent/agentd_params_win.md).

### Locale

Note that the agent requires a UTF-8 locale so that some textual agent items can return the expected content.
Most modern Unix-like systems have a UTF-8 locale as default, however, there are some systems where that may need to be set specifically.

### Exit code

Zabbix agent returns `0` in case of successful exit and `1` in case of failure.
