<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/concepts/agent2/agent2_params_plugin/ceph_plugin | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/concepts/agent2/agent2_params_plugin/ceph_plugin> · Zabbix 8.0 · capturado em 2026-12-18

# Ceph plugin

### Overview

Configuration parameters allow customizing the Ceph plugin behavior.

It is recommended to specify them in their own configuration file (e.g., `ceph.conf`), rather than in the agent 2 configuration file. Then use the [Include](../agent2_params.md#include) directive to include this file in the Zabbix agent 2 configuration.

All parameters are **optional**, unless explicitly stated that the parameter is mandatory.

This page is structured as:

- Parameter overview (to see full details of a parameter, click its name)
- Parameter details

| Parameter | Description |
| --- | --- |
| [Plugins.Ceph.Default.ApiKey](#plugins.ceph.default.apikey) | Specify the default API key for connecting to Ceph. |
| [Plugins.Ceph.Default.Mode](#plugins.ceph.default.mode) | Specify the default mode for connecting to Ceph. |
| [Plugins.Ceph.Default.URI](#plugins.ceph.default.uri) | Specify the default URI for connecting to Ceph. |
| [Plugins.Ceph.Default.User](#plugins.ceph.default.user) | Specify the default user name for connecting to Ceph. |
| [Plugins.Ceph.InsecureSkipVerify](#plugins.ceph.insecureskipverify) | Specify whether an HTTP client should verify the server's certificate chain and host name. |
| [Plugins.Ceph.KeepAlive](#plugins.ceph.keepalive) | Set the maximum waiting time before unused plugin connections are closed. |
| [Plugins.Ceph.Sessions.<SessionName>.ApiKey](#plugins.ceph.session.apikey) | Specify the named session API key for connecting to Ceph. |
| [Plugins.Ceph.Sessions.<SessionName>.Mode](#plugins.ceph.session.mode) | Specify the named session mode for connecting to Ceph. |
| [Plugins.Ceph.Sessions.<SessionName>.URI](#plugins.ceph.session.uri) | Specify the named session URI for connecting to Ceph. |
| [Plugins.Ceph.Sessions.<SessionName>.User](#plugins.ceph.session.user) | Specify the named session user name for connecting to Ceph. |
| [Plugins.Ceph.Timeout](#plugins.ceph.timeout) | Set the request execution timeout. |

Note that:

- The default values reflect process defaults, not the values in the shipped configuration files;
- Values support [environment variables](../../environment_variables.md);
- Zabbix supports configuration files only in UTF-8 encoding without [BOM](https://en.wikipedia.org/wiki/Byte_order_mark);
- Comments starting with "#" are only supported at the beginning of the line.

### Parameter details

##### Plugins.Ceph.Default.ApiKey

Specify the default API key for connecting to Ceph.  
Used if no value is specified in an item key or named session.

##### Plugins.Ceph.Default.Mode

Specify the default mode for connecting to Ceph.  
The native mode is only supported on Linux and starting with Ceph 16. The restful mode will not work with Ceph version 20 or newer.  
Note that the user credential set differs for each mode and they are not compatible with each other.

Default: `restful` (deprecated)  
Range: native/restful

##### Plugins.Ceph.Default.URI

Specify the default URI for connecting to Ceph.  
Used if no value is specified in an item key or named session.  
  
Should not include embedded credentials (they will be ignored).  
Must match the URI format.  
Only `https` scheme is supported; a scheme can be omitted.  
A port can be omitted (default=8003).

Default: `https://localhost:8003`

Examples:

```default
https://127.0.0.1:8003
localhost
```

##### Plugins.Ceph.Default.User

Specify the default user name for connecting to Ceph.  
Used if no value is specified in an item key or named session.

##### Plugins.Ceph.InsecureSkipVerify

Specify whether an HTTP client should verify the server's certificate chain and host name.  
If *true*, TLS accepts any certificate presented by the server and any host name in that certificate. In this mode, TLS is susceptible to man-in-the-middle attacks (use only for testing).

Default: `false`  
Range: false/true

##### Plugins.Ceph.KeepAlive

Set the maximum waiting time (in seconds) before unused plugin connections are closed.

Default: `300`  
Range: 60-900

##### Plugins.Ceph.Sessions.<SessionName>.ApiKey

Specify the named session API key for connecting to Ceph.  
**<SessionName>** - define name of a session for using in item keys.

##### Plugins.Ceph.Sessions.<SessionName>.Mode

Specify the named session mode for connecting to Ceph.  
**<SessionName>** - define name of a session for using in item keys.  
The native mode is only supported on Linux and starting with Ceph 16. The restful mode will not work with Ceph version 20 or newer.  
Note that the user credential set differs for each mode and they are not compatible with each other.

Default: `restful` (deprecated)  
Range: native/restful

##### Plugins.Ceph.Sessions.<SessionName>.URI

Specify the named session URI for connecting to Ceph.  
**<SessionName>** - define name of a session for using in item keys.
  
Should not include embedded credentials (they will be ignored).  
Must match the URI format.  
Only `https` scheme is supported; a scheme can be omitted.  
A port can be omitted (default=8003).

Default: `https://localhost:8003`

Examples:

```default
https://127.0.0.1:8003
localhost
```

##### Plugins.Ceph.Sessions.<SessionName>.User

Specify the named session user name for connecting to Ceph.  
**<SessionName>** - define name of a session for using in item keys.

##### Plugins.Ceph.Timeout

Set the request execution timeout (duration to wait for a request to complete before shutting it down) in seconds.

Default: `global timeout`  
Range: 1-30

### See also

- Instructions for configuring [plugins](../agent2_params_plugin.md)
- Description of general Zabbix agent 2 configuration parameters:
  [Zabbix agent 2 (UNIX)](../agent2_params.md) /
  [Zabbix agent 2
  (Windows)](../agent2_params_win.md)
