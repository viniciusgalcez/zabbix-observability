<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/appendix/items/large_json_values | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/appendix/items/large_json_values> · Zabbix 8.0 · capturado em 2026-12-18

# Large JSON value support

To ensure reliable handling of large values with the JSON [data type](../../config/items/item.md#configuration) (1MiB or more), review and apply the following configuration changes as needed:

1. If you're using MySQL or MariaDB, increase the maximum allowed packet size in `/etc/mysql/my.cnf` (it may default to 1MB on some systems):

```
[mysqld]
max_allowed_packet=128M

[mysqldump]
max_allowed_packet=1G
```

2. Adjust additional MySQL/MariaDB [server system variables](https://dev.mysql.com/doc/refman/8.4/en/server-system-variables.html) and [InnoDB system variables](https://dev.mysql.com/doc/refman/8.4/en/innodb-parameters.html) as needed. For example:

```
innodb_io_capacity=1900
connect_timeout=600
wait_timeout=57600
interactive_timeout=57600
net_read_timeout=7200
net_write_timeout=7200
net-buffer-length=32704
```

3. Increase [`HistoryCacheSize`](../../concepts/server/server_params.md#historycachesize) to `2G` in the Zabbix server configuration file.

4. If you're using Zabbix proxy, increase [`HistoryCacheSize`](../../concepts/proxy/proxy_params.md#historycachesize) to `2G` and [`ProxyMemoryBufferSize`](../../concepts/proxy/proxy_params.md#proxymemorybuffersize) to `2G` in the proxy configuration file.

5. If you're using Zabbix agent, increase communication timeouts between Zabbix server/proxy and agent (e.g., [item timeouts](../../config/items/item.md#item-timeout) or the `Timeout` parameter value in the Zabbix [server](../../concepts/server/server_params.md#timeout)/[proxy](../../concepts/proxy/proxy_params.md#timeout) and [agent](../../concepts/agent/agentd_params.md#timeout) configuration files).
Otherwise, messages between them may not complete, and you may see errors such as *"message length does not match expected length"*.
Also, review other timeouts as needed, such as the [script timeout](../../web_interface/frontend_sections/alerts/scripts.md#script-timeout-on-zabbix-agent) or [item test](../../web_interface/frontend_sections/administration/general.md#timeouts) timeout.
