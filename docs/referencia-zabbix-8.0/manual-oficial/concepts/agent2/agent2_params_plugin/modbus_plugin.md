<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/concepts/agent2/agent2_params_plugin/modbus_plugin | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/concepts/agent2/agent2_params_plugin/modbus_plugin> · Zabbix 8.0 · capturado em 2026-12-18

# Modbus plugin

### Overview

Configuration parameters allow customizing the Modbus plugin behavior.

It is recommended to specify them in their own configuration file (e.g., `modbus.conf`), rather than in the agent 2 configuration file. Then use the [Include](../agent2_params.md#include) directive to include this file in the Zabbix agent 2 configuration.

All parameters are **optional**, unless explicitly stated that the parameter is mandatory.

This page is structured as:

- Parameter overview (to see full details of a parameter, click its name)
- Parameter details

| Parameter | Description |
| --- | --- |
| [Plugins.Modbus.Sessions.<SessionName>.Endpoint](#plugins.modbus.session.endpoint) | Specify the named session endpoint for connecting to Modbus. |
| [Plugins.Modbus.Sessions.<SessionName>.SlaveID](#plugins.modbus.session.slaveid) | Specify the named session slave ID for connecting to Modbus. |
| [Plugins.Modbus.Sessions.<SessionName>.Timeout](#plugins.modbus.session.timeout) | Set the named session timeout in seconds. |

Note that:

- The default values reflect process defaults, not the values in the shipped configuration files;
- Values support [environment variables](../../environment_variables.md);
- Zabbix supports configuration files only in UTF-8 encoding without [BOM](https://en.wikipedia.org/wiki/Byte_order_mark);
- Comments starting with "#" are only supported at the beginning of the line.

### Parameter details

##### Plugins.Modbus.Sessions.<SessionName>.Endpoint

Specify the named session endpoint for connecting to Modbus.  
The connection string consists of a protocol scheme, a host address and a port or serial port name and attributes.  
**<SessionName>** - define name of a session for using in item keys.

##### Plugins.Modbus.Sessions.<SessionName>.SlaveID

Specify the named session slave ID for connecting to Modbus.  
**<SessionName>** - define name of a session for using in item keys.

Example: `Plugins.Modbus.Sessions.MB1.SlaveID=20`

*Note* that this named session parameter is checked only if the value provided in the [item key](../../../config/items/itemtypes/zabbix_agent.md#modbus) slave ID parameter is empty.

##### Plugins.Modbus.Sessions.<SessionName>.Timeout

Set the named session timeout in seconds.  
**<SessionName>** - define name of a session for using in item keys.

Example: `Plugins.Modbus.Sessions.MB1.Timeout=2`

If you need to set the request execution timeout (how long to wait for a request to complete before shutting it down),
use the [item configuration](../../../config/items/item.md#configuration) form.

### See also

- Description of general Zabbix agent 2 configuration parameters:
  [Zabbix agent 2 (UNIX)](../agent2_params.md) /
  [Zabbix agent 2
  (Windows)](../agent2_params_win.md)
- Instructions for configuring [plugins](../agent2_params_plugin.md)
