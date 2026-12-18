<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/concepts/agent2/agent2_params_plugin/d_plugin | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/concepts/agent2/agent2_params_plugin/d_plugin> · Zabbix 8.0 · capturado em 2026-12-18

# Docker plugin

### Overview

Configuration parameters allow customizing the Docker plugin behavior.

It is recommended to specify them in their own configuration file (e.g., `docker.conf`), rather than in the agent 2 configuration file. Then use the [Include](../agent2_params.md#include) directive to include this file in the Zabbix agent 2 configuration.

All parameters are **optional**, unless explicitly stated that the parameter is mandatory.

This page is structured as:

- Parameter overview (to see full details of a parameter, click its name)
- Parameter details

| Parameter | Description |
| --- | --- |
| [Plugins.Docker.Endpoint](#plugins.docker.endpoint) | Specify the Docker daemon UNIX-socket location.. |
| [Plugins.Docker.Timeout](#plugins.docker.timeout) | Specify the request execution timeout. |

Note that:

- The default values reflect process defaults, not the values in the shipped configuration files;
- Values support [environment variables](../../environment_variables.md);
- Zabbix supports configuration files only in UTF-8 encoding without [BOM](https://en.wikipedia.org/wiki/Byte_order_mark);
- Comments starting with "#" are only supported at the beginning of the line.

### Parameter details

##### Plugins.Docker.Endpoint

Specify the Docker daemon UNIX-socket location.  
Must contain a scheme (only `unix://` is supported).

Default: `unix:///var/run/docker.sock`

##### Plugins.Docker.Timeout

Specify the request execution timeout (the duration, in seconds, to wait for a request to complete before shutting it down).

Default: `global timeout`  
Range: `1-30`

### See also

- Description of general Zabbix agent 2 configuration parameters:
  [Zabbix agent 2 (UNIX)](../agent2_params.md) /
  [Zabbix agent 2
  (Windows)](../agent2_params_win.md)
- Instructions for configuring [plugins](../agent2_params_plugin.md)
