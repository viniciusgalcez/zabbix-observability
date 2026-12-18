<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/concepts/agent2/loadable_plugins | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/concepts/agent2/loadable_plugins> · Zabbix 8.0 · capturado em 2026-12-18

# Loadable plugins

Loadable plugins are not available out-of-the-box for Zabbix agent 2 and need to be installed separately:

- On Linux, you can use [packages](https://www.zabbix.com/download?zabbix=8.0&components=agent_2) (e.g., install Ember+ on Ubuntu with `apt install zabbix-agent2-plugin-ember-plus`) or [build plugins](../../installation/install/sources.md#installing-zabbix-agent-2-loadable-plugins)
- On Windows, you can [install from MSI](../../installation/install/win_msi.md#zabbix-agent-2-loadable-plugins) or [build plugins](../../installation/install/win_agent2.md#compiling-zabbix-agent-2-loadable-plugins)

Before installing a plugin, please check its README file.
It may contain specific requirements and installation instructions.

Click the plugin name to go to the plugin repository, which contains the plugin README file with additional information.

| Plugin name | Description | Supported item keys | Comments |
| --- | --- | --- | --- |
| [Ceph](https://git.zabbix.com/projects/AP/repos/ceph/browse) | Ceph monitoring. | ceph.df.details, ceph.osd.stats, ceph.osd.discovery, ceph.osd.dump, ceph.ping, ceph.pool.discovery, ceph.status | See also [Ceph plugin configuration parameters](agent2_params_plugin/ceph_plugin.md). |
| [Ember+](https://git.zabbix.com/projects/AP/repos/ember-plus/browse) | Monitoring of Ember+. | ember.get | See also [Ember+ plugin configuration parameters](agent2_params_plugin/ember_plus_plugin.md). |
| [MongoDB](https://git.zabbix.com/projects/AP/repos/mongodb/browse/README.md?at=refs%2Fheads%2Frelease%2F8.0) | Monitoring of MongoDB servers and clusters (document-based, distributed database). | mongodb.cfg.discovery, mongodb.collection.stats, mongodb.collections.discovery, mongodb.collections.usage, mongodb.connpool.stats, mongodb.db.stats, mongodb.db.discovery, mongodb.jumbo\_chunks.count, mongodb.oplog.stats, mongodb.ping, mongodb.rs.config, mongodb.rs.status, mongodb.server.status, mongodb.sh.discovery, mongodb.version | To configure encrypted connections to the database, specify TLS parameters in the agent configuration file as a [named session](agent2_params_plugin.md#named-sessions) parameters. Currently TLS parameters cannot be passed as item key parameters.  See also [MongoDB plugin configuration parameters](agent2_params_plugin/mongodb_plugin.md). |
| [MSSQL](https://git.zabbix.com/projects/AP/repos/mssql/browse) | Monitoring of MSSQL database. | mssql.availability.group.get, mssql.custom.query, mssql.db.get, mssql.job.status.get, mssql.last.backup.get, mssql.local.db.get, mssql.mirroring.get, mssql.nonlocal.db.get, mssql.perfcounter.get, mssql.ping, mssql.quorum.get, mssql.quorum.member.get, mssql.replica.get, mssql.version | To configure an encrypted connection to the database, specify TLS parameters in the agent configuration file as a [named session](agent2_params_plugin.md#named-sessions) or [default](agent2_params_plugin.md#default-values) parameters. Currently TLS parameters cannot be passed as item key parameters.  See also [MSSQL plugin configuration parameters](agent2_params_plugin/mssql_plugin.md). |
| [NVIDIA GPU](https://git.zabbix.com/projects/AP/repos/nvidia-gpu/browse) | Monitoring of NVIDIA GPU. | nvml.device.count, nvml.device.decoder.utilization, nvml.device.ecc.mode, nvml.device.encoder.stats.get, nvml.device.encoder.utilization, nvml.device.energy.consumption, nvml.device.errors.memory, nvml.device.errors.register, nvml.device.fan.speed.avg, nvml.device.get, nvml.device.graphics.frequency, nvml.device.memory.bar1.get, nvml.device.memory.fb.get, nvml.device.memory.frequency, nvml.device.pci.utilization, nvml.device.performance.state, nvml.device.power.limit, nvml.device.power.usage, nvml.device.serial, nvml.device.sm.frequency, nvml.device.temperature, nvml.device.utilization, nvml.device.video.frequency, nvml.system.driver.version, nvml.version | See also [NVIDIA GPU plugin configuration parameters](agent2_params_plugin/nvidia_gpu.md). |
| [PostgreSQL](https://git.zabbix.com/projects/AP/repos/postgresql/browse/README.md?at=refs%2Fheads%2Frelease%2F8.0) | Monitoring of PostgreSQL and its forks. | pgsql.autovacuum.count, pgsql.archive, pgsql.bgwriter, pgsql.cache.hit, pgsql.connections,  pgsql.custom.query, pgsql.dbstat, pgsql.dbstat.sum, pgsql.db.age, pgsql.db.bloating\_tables,   pgsql.db.discovery, pgsql.db.size, pgsql.locks, pgsql.oldest.xid, pgsql.ping, pgsql.queries,   pgsql.replication.count, pgsql.replication.process, pgsql.replication.process.discovery, pgsql.replication.recovery\_role, pgsql.replication.status,   pgsql.replication\_lag.b, pgsql.replication\_lag.sec, pgsql.uptime, pgsql.version, pgsql.wal.stat | To configure encrypted connections to the database, specify TLS parameters in the agent configuration file as a [named session](agent2_params_plugin.md#named-sessions) or [default](agent2_params_plugin.md#default-values) parameters. Currently TLS parameters cannot be passed as item key parameters.  See also [PostgreSQL plugin configuration parameters](agent2_params_plugin/postgresql_plugin.md). |

Loadable plugins, when launched with:

- `-V --version` - print plugin version and license information;
- `-h --help` - print help information.
- `-t, --test <item key>` - launch plugin for testing (plugin config ignored).
