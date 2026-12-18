<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/concepts/agent2/agent2_params_plugin/nvidia_gpu | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/concepts/agent2/agent2_params_plugin/nvidia_gpu> · Zabbix 8.0 · capturado em 2026-12-18

# NVIDIA GPU plugin

### Overview

Configuration parameters allow customizing the NVIDIA GPU plugin behavior.

It is recommended to specify them in their own configuration file (e.g., `nvidiagpu.conf`), rather than in the agent 2 configuration file. Then use the [Include](../agent2_params.md#include) directive to include this file in the Zabbix agent 2 configuration.

The NVIDIA GPU plugin is a loadable plugin and is available and fully described in the [NVIDIA GPU plugin repository](https://git.zabbix.com/projects/AP/repos/nvidia-gpu/browse).

All parameters are **optional**, unless explicitly stated that the parameter is mandatory.

This page is structured as:

- Parameter overview (to see full details of a parameter, click its name)
- Parameter details

| Parameter | Description |
| --- | --- |
| [Plugins.NVIDIA.System.Path](#plugins.nvidia.systempath) | Specify path to the NVIDIA GPU plugin executable. |
| [Plugins.NVIDIA.Timeout](#plugins.nvidia.timeout) | Specify the maximum time (in seconds) to wait for a server response during connection attempts and subsequent operations in the session. |

Note that:

- The default values reflect process defaults, not the values in the shipped configuration files;
- Values support [environment variables](../../environment_variables.md);
- Zabbix supports configuration files only in UTF-8 encoding without [BOM](https://en.wikipedia.org/wiki/Byte_order_mark);
- Comments starting with "#" are only supported at the beginning of the line.

### Parameter details

##### Plugins.NVIDIA.System.Path

Specify path to the NVIDIA GPU plugin executable.

Example:

```default
Plugins.NVIDIA.System.Path=/path/to/executable/nvidia
```

##### Plugins.NVIDIA.Timeout

Specify the maximum time (in seconds) to wait for a server response during connection attempts and subsequent operations in the session.  
The global item-type timeout or individual item timeout will override this value if greater.

Default: `global timeout`  
Range: `1-30`

### See also

- Description of general Zabbix agent 2 configuration parameters:
  [Zabbix agent 2 (UNIX)](../agent2_params.md) /
  [Zabbix agent 2
  (Windows)](../agent2_params_win.md)
- Instructions for configuring [plugins](../agent2_params_plugin.md)
