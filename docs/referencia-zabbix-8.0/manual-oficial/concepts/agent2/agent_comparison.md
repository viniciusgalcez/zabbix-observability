<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/concepts/agent2/agent_comparison | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/concepts/agent2/agent_comparison> · Zabbix 8.0 · capturado em 2026-12-18

# Agent vs agent 2 comparison

This section describes the differences between the Zabbix agent and the Zabbix agent 2.

| Parameter | Zabbix agent | Zabbix agent 2 |
| --- | --- | --- |
| Programming language | C | Go with some parts in C |
| Daemonization | yes | by systemd only (yes on Windows) |
| Supported extensions | Custom [loadable modules](../../extensions/loadablemodules.md) in C. | Custom [plugins](agent2_params_plugin.md) in Go. |
| *Requirements* | | |
| Supported platforms | Linux, IBM AIX, FreeBSD, NetBSD, OpenBSD, HP-UX, Mac OS X, Solaris: 9, 10, 11, Windows: all desktop and server versions since XP | Linux, Windows: all desktop and server versions, on which a [supported Go version](../../installation/requirements.md#agent-2) can be installed. |
| Supported crypto libraries | GnuTLS 3.1.18 and newer. OpenSSL 3.5.x. LibreSSL - tested with versions 2.7.4, 2.8.2 (certain limitations apply, see the [Encryption](../../security.md#compiling-zabbix-with-encryption-support) page for details). | OpenSSL 3.5.x. The OpenSSL library must have PSK support enabled. LibreSSL is not supported. |
| *Monitoring processes* | | |
| Processes | A separate active check process for each server/proxy record. | Single process with automatically created threads. The maximum number of threads is determined by the `GOMAXPROCS` environment variable. |
| Metrics | **UNIX**: see a list of supported [items](../../config/items/itemtypes/zabbix_agent.md).  **Windows**: see a list of additional Windows-specific [items](../../config/items/itemtypes/zabbix_agent/win_keys.md). | **UNIX**: All metrics supported by Zabbix agent. Additionally, the agent 2 provides Zabbix-native monitoring solution for: Docker, Memcached, MySQL, PostgreSQL, Redis, systemd, and other monitoring targets - see a full list of agent 2 specific [items](../../config/items/itemtypes/zabbix_agent/zabbix_agent2.md).  **Windows**: All metrics supported by Zabbix agent, and also `net.tcp.service*` checks of HTTPS, LDAP. Additionally, the agent 2 provides Zabbix-native monitoring solution for: PostgreSQL, Redis. |
| Concurrency | Active checks for single server are executed sequentially. | Checks from different plugins or multiple checks within one plugin can be executed concurrently. |
| Third-party traps | no | yes |
| *Additional features* | | |
| Persistent storage | no | yes |
| Persistent files for `log*[]` metrics | yes (only on Unix) | no |
| Log data upload | Can be performed during log gathering to free the buffer. | Log gathering is stopped when the buffer is full, therefore the [`BufferSize`](agent2_params.md) parameter must be at least `MaxLinesPerSecond` x 2. |
| Changes user at runtime | yes (Unix-like systems only) | no (controlled by systemd) |
| User-configurable ciphersuites | yes | no |

**See also:**

- *Zabbix processes description*: [Zabbix agent](../agent.md), [Zabbix agent 2](../agent2.md)
- *Configuration parameters*: Zabbix agent [UNIX](../agent/agentd_params.md) / [Windows](../agent/agentd_params_win.md), Zabbix agent 2 [UNIX](agent2_params.md) / [Windows](agent2_params_win.md)
