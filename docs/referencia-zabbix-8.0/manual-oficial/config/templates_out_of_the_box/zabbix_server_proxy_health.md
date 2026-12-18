<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/templates_out_of_the_box/zabbix_server_proxy_health | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/templates_out_of_the_box/zabbix_server_proxy_health> · Zabbix 8.0 · capturado em 2026-12-18

# Zabbix server and proxy health template operation

The following templates monitor the health of Zabbix server and Zabbix proxy.

Steps to ensure correct operation of these templates:

1. Create a host in Zabbix for the monitored Zabbix server or proxy (or use an existing one, such as the default *Zabbix server* host).
2. [Link the template](../templates/linking.md#linking-a-template) to the host (if the template is not available in your Zabbix installation, you may need to [import](../templates_out_of_the_box.md#template-upgrade) the template first).
3. For the remote and agent-based templates, set the macros for the address and port of the monitored server or proxy, and allow statistics collection by adding the address of the collecting Zabbix server, proxy or agent host to the [`StatsAllowedIP`](../../concepts/server/server_params.md#statsallowedip) parameter in the configuration file of the monitored server or proxy.
   For details, see [Remote monitoring of Zabbix stats](../../appendix/items/remote_stats.md).

A detailed description of a template, including the full list of macros, items and triggers, is available in the template's `README` file (accessible by clicking a template name).

The following templates are available:

- [Remote Zabbix proxy health](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/zabbix_proxy/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Remote Zabbix server health](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/zabbix_server/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Zabbix proxy health](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/zabbix_proxy/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Zabbix proxy health by Zabbix agent](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/zabbix_proxy/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Zabbix proxy health by Zabbix agent active](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/zabbix_proxy/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Zabbix server health](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/zabbix_server/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Zabbix server health by Zabbix agent](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/zabbix_server/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Zabbix server health by Zabbix agent active](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/zabbix_server/README.md?at=refs%2Fheads%2Frelease%2F8.0)
