<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/concepts/agent/agentd_params | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/concepts/agent/agentd_params> · Zabbix 8.0 · capturado em 2026-12-18

# Configuration parameters: Zabbix agent

### Overview

Configuration parameters allow customizing Zabbix agent behavior.

Specify parameter values in the Zabbix [agent configuration file](../agent.md#configuration-file) (`zabbix_agentd.conf`).
All parameters are **optional**, unless explicitly stated that the parameter is mandatory.

This page is structured as:

- Parameter overview (to see full details of a parameter, click its name)
- Parameter details

| Parameter | Description |
| --- | --- |
| [Alias](#alias) | Set an alias for an item key. |
| [AllowKey](#allowkey) | Allow the execution of those item keys that match a pattern. |
| [AllowKeyRegexp](#allowkeyregexp) | Allow the execution of item keys that match a regular expression-based pattern. |
| [AllowRoot](#allowroot) | Allow the agent to run as `root`. |
| [BufferSend](#buffersend) | Set the frequency of sending values from the buffer to Zabbix server/proxy. |
| [BufferSize](#buffersize) | Set the maximum number of values in the memory buffer. |
| [DebugLevel](#debuglevel) | Set the debug level. |
| [DenyKey](#denykey) | Deny the execution of those item keys that match a pattern. |
| [DenyKeyRegexp](#denykeyregexp) | Deny the execution of item keys that match a regular expression-based pattern. |
| [EnableRemoteCommands](#enableremotecommands) | Allow remote commands from Zabbix server. This parameter is deprecated; use `AllowKey`, `AllowKeyRegexp`, `DenyKey`, or `DenyKeyRegexp` instead. |
| [HeartbeatFrequency](#heartbeatfrequency) | Set the frequency of heartbeat messages in seconds. |
| [HostInterface](#hostinterface) | Specify the host interface. |
| [HostInterfaceItem](#hostinterfaceitem) | Specify an item for getting the host interface. |
| [HostMetadata](#hostmetadata) | Specify the host metadata. |
| [HostMetadataItem](#hostmetadataitem) | Specify a Zabbix agent item for getting the host metadata. |
| [Hostname](#hostname) | Specify the hostname. |
| [HostnameItem](#hostnameitem) | Specify a Zabbix agent item for getting the hostname. |
| [Include](#include) | Specify a directory or individual files to be included in the configuration file. |
| [ListenBacklog](#listenbacklog) | Set the maximum number of pending connections in the TCP queue. |
| [ListenIP](#listenip) | Specify the agent listen IP address for connections from the server/proxy. |
| [ListenPort](#listenport) | Specify the agent listen port. |
| [LoadModule](#loadmodule) | Specify the module to load at agent startup. |
| [LoadModulePath](#loadmodulepath) | Specify full path to the location of agent modules. |
| [LogFile](#logfile) | Specify the agent log file. |
| [LogFileSize](#logfilesize) | Set the maximum log file size. |
| [LogRemoteCommands](#logremotecommands) | Enable logging of executed shell commands as warnings. |
| [LogType](#logtype) | Specify the log output type. |
| [MaxLinesPerSecond](#maxlinespersecond) | Set the maximum number of new lines per second for sending to Zabbix server/proxy when processing `log` or `logrt` active checks. |
| [PidFile](#pidfile) | Specify the PID file. |
| [RefreshActiveChecks](#refreshactivechecks) | Specify the frequency of refreshing the list of active checks. |
| [Server](#server) | Specify the IP addresses or DNS names of Zabbix servers/proxies. |
| [ServerActive](#serveractive) | Specify the Zabbix server/proxy address or cluster configuration to get active checks from. |
| [SourceIP](#sourceip) | Specify the source IP address. |
| [StartAgents](#startagents) | Set the number of pre-forked instances of `zabbix_agentd` for processing passive checks. |
| [Timeout](#timeout) | Specify how long to wait (in seconds) for establishing connection and exchanging data with Zabbix proxy or server. |
| [TLSAccept](#tlsaccept) | Specify the level of encryption required for incoming connections. |
| [TLSCAFile](#tlscafile) | Specify full pathname of the file containing the top-level CA(s) certificates for peer certificate verification, used for encrypted communications between Zabbix components. |
| [TLSCertFile](#tlscertfile) | Specify full pathname of the file containing the agent certificate or certificate chain, used for encrypted communications between Zabbix components. |
| [TLSCipherAll](#tlscipherall) | Specify the GnuTLS priority string or OpenSSL (TLS 1.2) cipher string. Override the default ciphersuite selection criteria for certificate- and PSK-based encryption. |
| [TLSCipherAll13](#tlscipherall13) | Specify the cipher string for OpenSSL 1.1.1 or newer in TLS 1.3. Override the default ciphersuite selection criteria for certificate- and PSK-based encryption. |
| [TLSCipherCert](#tlsciphercert) | Specify the GnuTLS priority string or OpenSSL (TLS 1.2) cipher string. Override the default ciphersuite selection criteria for certificate-based encryption. |
| [TLSCipherCert13](#tlsciphercert13) | Specify the cipher string for OpenSSL 1.1.1 or newer in TLS 1.3. Override the default ciphersuite selection criteria for certificate-based encryption. |
| [TLSCipherPSK](#tlscipherpsk) | Specify the GnuTLS priority string or OpenSSL (TLS 1.2) cipher string. Override the default ciphersuite selection criteria for PSK-based encryption. |
| [TLSCipherPSK13](#tlscipherpsk13) | Specify the cipher string for OpenSSL 1.1.1 or newer in TLS 1.3. Override the default ciphersuite selection criteria for PSK-based encryption. |
| [TLSConnect](#tlsconnect) | Specify the level of encryption required for connections to Zabbix server or proxy. |
| [TLSCRLFile](#tlscrlfile) | Specify full pathname of the file containing revoked certificates. This parameter is used for encrypted communications between Zabbix components. |
| [TLSKeyFile](#tlskeyfile) | Specify full pathname of the file containing the agent private key, used for encrypted communications between Zabbix components. |
| [TLSPSKFile](#tlspskfile) | Specify full pathname of the file containing the agent pre-shared key, used for encrypted communications with Zabbix server or proxy. |
| [TLSPSKIdentity](#tlspskidentity) | Specify the pre-shared key identity string, used for encrypted communications with Zabbix server or proxy. |
| [TLSServerCertIssuer](#tlsservercertissuer) | Specify the allowed server (proxy) certificate issuer. |
| [TLSServerCertSubject](#tlsservercertsubject) | Specify the allowed server (proxy) certificate subject. |
| [UnsafeUserParameters](#unsafeuserparameters) | Allow all characters to be passed in arguments to user-defined parameters. |
| [User](#user) | Drop privileges to a specific, existing user on the system. |
| [UserParameter](#userparameter) | Specify a user-defined parameter to monitor. |
| [UserParameterDir](#userparameterdir) | Specify the default search path for UserParameter commands. |

Note that:

- The default values reflect daemon defaults, not the values in the shipped configuration files.
- Values support [environment variables](../environment_variables.md).
- Zabbix supports configuration files only in UTF-8 encoding without [BOM](https://en.wikipedia.org/wiki/Byte_order_mark).
- Comments starting with `#` are only supported in the beginning of the line.

### Parameter details

##### Alias

Set an alias for an item key.
It can be used to substitute a long and complex item key with a shorter and simpler one.  
Multiple `Alias` parameters may be present.
Multiple parameters with the same `Alias` key are not allowed.  
Different `Alias` keys may reference the same item key.  
Aliases can be used in `HostMetadataItem` but not in `HostnameItem` parameter.

Example 1: Retrieving the ID of user `zabbix`.

```default
Alias=zabbix.userid:vfs.file.regexp[/etc/passwd,"^zabbix:.:([0-9]+)",,,,\1]
```

Now the `zabbix.userid` shorthand key may be used to retrieve data.

Example 2: Getting CPU utilization with default and custom parameters.

```default
Alias=cpu.util:system.cpu.util
Alias=cpu.util[*]:system.cpu.util[*]
```

This allows you to use the `cpu.util` key to get CPU utilization percentage with default parameters as well as use `cpu.util[all, idle, avg15]` to get specific data about CPU utilization.

Example 3: Running multiple [low-level discovery](../../discovery/low_level_discovery.md) rules processing the same discovery items.

```default
Alias=vfs.fs.discovery[*]:vfs.fs.discovery
```

Now it is possible to set up several discovery rules using `vfs.fs.discovery` with different parameters for each rule, e.g., `vfs.fs.discovery[foo]`, `vfs.fs.discovery[bar]`, etc.

##### AllowKey

Allow the execution of those item keys that match a pattern.
The key pattern is a wildcard expression that supports the `*` character to match any number of any characters.  
Multiple key matching rules may be defined in combination with `DenyKey`, `AllowKeyRegexp`, and `DenyKeyRegexp`.
The parameters are processed one by one according to their appearance order.
The order determines which one matching rule will have priority.

See also: [Restricting agent checks](../../config/items/restrict_checks.md).

##### AllowKeyRegexp

Allow the execution of those item keys that match a pattern.
The key pattern is a [regular expression](../../config/regular_expressions.md).  
Multiple key matching rules may be defined in combination with `DenyKeyRegexp`, `AllowKey`, and `DenyKey`.
The parameters are processed one by one according to their appearance order.
The order determines which one matching rule will have priority.

See also: [Restricting agent checks](../../config/items/restrict_checks.md).

Example:

```default
AllowKeyRegexp=^system\.run\[(?:/usr)?/bin/hostname(?: -[fsd])?\]$
```

##### AllowRoot

Allow the agent to run as `root`.
If disabled and the agent is started by `root`, the agent will try to switch to user `zabbix` instead.
Has no effect if started under a regular user.

Default: `0`  
Values: 0 - do not allow; 1 - allow

##### BufferSend

Set the frequency of sending values from the buffer to Zabbix server/proxy (in seconds).

Default: `5`  
Range: 1-3600

##### BufferSize

Set the maximum number of values in the memory buffer.  
The agent will send all collected data to the Zabbix server or proxy if the buffer is full.

Default: `100`  
Range: 2-65535

##### DebugLevel

Set the debug level:

- *0* - basic information about starting and stopping of Zabbix processes;
- *1* - critical information;
- *2* - error information;
- *3* - warnings;
- *4* - for debugging (produces lots of information);
- *5* - extended debugging (produces even more information).

Default: `3`  
Range: 0-5

##### DenyKey

Deny the execution of those item keys that match a pattern.
The key pattern is a wildcard expression that supports the `*` character to match any number of any characters.  
Multiple key matching rules may be defined in combination with `AllowKey`, `AllowKeyRegexp`, and `DenyKeyRegexp`.
The parameters are processed one by one according to their appearance order.
The order determines which one matching rule will have priority.  
All `system.run[]` items are denied by default, unless another `system.run[*]` rule is specified.

See also: [Restricting agent checks](../../config/items/restrict_checks.md).

Default: `DenyKey=system.run[*]`

##### DenyKeyRegexp

Deny the execution of those item keys that match a pattern.
The key pattern is a [regular expression](../../config/regular_expressions.md).  
Multiple key matching rules may be defined in combination with `AllowKeyRegexp`, `AllowKey`, and `DenyKey`.
The parameters are processed one by one according to their appearance order.
The order determines which one matching rule will have priority.  
All `system.run[]` items are denied by default (`DenyKey=system.run[*]`), unless another `system.run[*]` rule is specified.

See also: [Restricting agent checks](../../config/items/restrict_checks.md).

##### EnableRemoteCommands

Allow remote commands from Zabbix server.  
This parameter is **deprecated**, use the `AllowKey`, `AllowKeyRegexp`, `DenyKey`, or `DenyKeyRegexp` parameters instead.  
It is an internal alias for the corresponding parameters depending on the value:

- 0 - `DenyKey=system.run[*]`
- 1 - `AllowKey=system.run[*]`

Default: `0`  
Values: 0 - do not allow, 1 - allow

##### HeartbeatFrequency

Set the frequency of heartbeat messages in seconds.
Used for monitoring the availability of active checks.  
0 - heartbeat messages disabled.

Default: `60`  
Range: 0-3600

##### HostInterface

Specify the host interface (IP address or DNS name) used during host [autoregistration](../../discovery/auto_registration.md).
This value will be used to populate the interface in the newly created host, and allows configuring either IP or DNS address explicitly.
For more details, see [Using DNS as default interface](../../discovery/auto_registration.md#using-dns-as-default-interface).

If not defined, the value will be acquired from `HostInterfaceItem`.

The agent will issue an error and not start if the value is over the limit of 255 characters.

Range: 0-255 characters

##### HostInterfaceItem

Specify an item to determine the host interface (IP address or DNS name) during host [autoregistration](../../discovery/auto_registration.md).
This value is used only if `HostInterface` is not defined.
For more details, see [Using DNS as default interface](../../discovery/auto_registration.md#using-dns-as-default-interface).

During an autoregistration request the agent will log a warning message if the value returned by the specified item is over the limit of 255 characters.

The [`system.run[]`](../../config/items/itemtypes/zabbix_agent.md#system.run) item is supported regardless of `AllowKey`, `AllowKeyRegexp`, `DenyKey`, or `DenyKeyRegexp` settings.

##### HostMetadata

Specify the [metadata](../../discovery/auto_registration.md#using-host-metadata) to identify or distinguish the host during host [autoregistration](../../discovery/auto_registration.md) (active agent).
`HostMetadata` allows distinguishing between hosts beyond the hostname.

If not defined, the value will be acquired from `HostMetadataItem`.

The agent will issue an error and not start if the specified value is over the limit of 2034 bytes or a non-UTF-8 string.
When a parameter expects an IP address or DNS name, values that are valid UTF-8 but are not valid IPs or DNS names will also be rejected and reported as invalid.

Multi-line metadata is not supportedâthe output will be truncated at the first line break.

Range: 0-2034 bytes

##### HostMetadataItem

Specify a Zabbix agent item to obtain [host metadata](../../discovery/auto_registration.md#using-host-metadata).
This option is only used when `HostMetadata` is not defined.

The `HostMetadataItem` value is retrieved on each [autoregistration](../../discovery/auto_registration.md) attempt and is used only at host autoregistration process (active agent).
`HostMetadataItem` allows distinguishing between hosts beyond the hostname.

User parameters and aliases are supported.
The [`system.run[]`](../../config/items/itemtypes/zabbix_agent.md#system.run) item is supported regardless of `AllowKey`, `AllowKeyRegexp`, `DenyKey`, or `DenyKeyRegexp` settings.

During an autoregistration request the agent will log a warning message if the value returned by the specified item is over the limit of 65535 UTF-8 code points.
The value returned by the item must be a UTF-8 string; otherwise, it will be ignored.
When a parameter expects an IP address or DNS name, values that are valid UTF-8 but are not valid IPs or DNS names will also be rejected and reported as invalid.

Multi-line metadata is not supportedâthe output will be truncated at the first line break.

##### Hostname

Specify unique, case-sensitive hostnames. A comma-delimited list.  
Required for active checks and must match hostnames as configured on the server.  
The value is acquired from `HostnameItem` if undefined.  
Allowed characters: alphanumeric, '.', ' ', '\_' and '-'.
Maximum length: 128 characters per hostname, 2048 characters for the entire line.

Default: Set by `HostnameItem`

##### HostnameItem

Specify a Zabbix agent item for getting the hostname.  
This option is only used when Hostname is not defined.  
User parameters or aliases are not supported, but the [`system.run[]`](../../config/items/itemtypes/zabbix_agent.md#system.run) item is supported regardless of `AllowKey`, `AllowKeyRegexp`, `DenyKey`, or `DenyKeyRegexp` values.

Default: `system.hostname`

##### Include

Specify a directory or individual files to be included in the configuration file.  
During Zabbix installation, this parameter is set to `/usr/local/etc`, unless you change this during compile time.

General rules for the `Include` parameter:

- The path can be relative to the `zabbix_agentd.conf` file location.
- You can specify multiple `Include` parameters in one configuration file.
- Zabbix processes the `Include` parameter as soon as it reads it, so consider placing it at the end of the configuration file.

Rules for included files:

- Each file must be readable.
- Each file must have correct syntax. Otherwise, the component will not start.

Rules for including directories or file patterns:

- Do not assume any order of inclusion (e.g., files are not included in alphabetical order).
- Do not define the same parameter in more than one included file (e.g., to override a general setting with a specific one), since you cannot predict which value will be used.
- Watch out for backup copies that some text editors create automatically (e.g., editing `include/my_specific.conf` may create `include/my_specific.conf.BAK`), since both files will be included.

To include only relevant files from a directory, use the wildcard (`*`) for pattern matching.

Example:

```default
Include=/absolute/path/to/config/files/*.conf
```

##### ListenBacklog

Set the maximum number of pending connections in the TCP queue.  
The default value is a hard-coded constant, which depends on the system.  
The maximum supported value depends on the system, too high values may be silently truncated to the 'implementation-specified maximum'.

Default: `SOMAXCONN`  
Range: 0 - INT\_MAX

##### ListenIP

Specify the agent listen IP address for connections from the server/proxy. A comma-delimited list.

Default: `0.0.0.0`

##### ListenPort

Specify the agent listen port for connections from the server/proxy.

Default: `10050`  
Range: 1024-32767

##### LoadModule

Specify the module to load at agent startup.  
Modules are used to extend the functionality of the agent.  
The module must be located in the directory specified by `LoadModulePath` or the path must precede the module name.
If the preceding path is absolute (starts with `/`) then `LoadModulePath` is ignored.  
Formats:

- `LoadModule=<module.so>`
- `LoadModule=<path/module.so>`
- `LoadModule=</abs_path/module.so>`

It is allowed to include multiple `LoadModule` parameters.

##### LoadModulePath

Specify full path to the location of agent modules.  
The default depends on compilation options.

##### LogFile

Specify the agent log file.

Mandatory: Yes, if `LogType` is set to `file`; otherwise, no

##### LogFileSize

Set the maximum log file size (in MB).  
0 - disable automatic log rotation.  
*Note*: If the log file size limit is reached and file rotation fails, for whatever reason, the existing log file is truncated and started anew.

Default: `1`  
Range: 0-1024

##### LogRemoteCommands

Enable logging of the executed shell commands as warnings.  
Commands will be logged only if executed remotely.  
Log entries will not be created if `system.run[]` is launched locally by `HostMetadataItem`, `HostInterfaceItem` or `HostnameItem` parameters.

Default: `0`  
Values: 0 - disabled, 1 - enabled

##### LogType

Specify the log output type:

- *file* - write log to the file specified by `LogFile` parameter;
- *system* - write log to syslog;
- *console* - write log to standard output.

Default: `file`

##### MaxLinesPerSecond

Set the maximum number of new lines per second for sending to Zabbix server/proxy when processing `log` or `logrt` active checks.  
The provided value will be overridden by the `maxlines` parameter, provided in the `log` or `logrt` item key.  
*Note*: Zabbix will process 10 times more new lines than set in `MaxLinesPerSecond` to seek the required string in log items.

Default: `20`  
Range: 1-1000

##### PidFile

Specify the PID file.

Default: `/tmp/zabbix_agentd.pid`

##### RefreshActiveChecks

Specify the frequency of refreshing the list of active checks, in seconds.  
Note that after failing to refresh active checks the next refresh will be attempted in 60 seconds.

Default: `5`  
Range: 1-86400

##### Server

Specify the IP addresses, optionally in CIDR notation, or DNS names of Zabbix servers/proxies. A comma-delimited list.  
Incoming connections will be accepted only from the hosts listed here.
If IPv6 support is enabled then `127.0.0.1`, `::127.0.0.1`, `::ffff:127.0.0.1` are treated equally and `::/0` will allow any IPv4 or IPv6 address.
`0.0.0.0/0` can be used to allow any IPv4 address.
Note that "IPv4-compatible IPv6 addresses" (`0000::/96 prefix`) are supported but deprecated by [RFC4291](https://tools.ietf.org/html/rfc4291#section-2.5.5).
Spaces are allowed.

Example:

```default
Server=127.0.0.1,192.168.1.0/24,::1,2001:db8::/32,zabbix.example.com
```

Mandatory: yes, if StartAgents is not explicitly set to 0

##### ServerActive

Specify the Zabbix server/proxy address or cluster configuration to get active checks from.  
The server/proxy address is an IP address or DNS name and optional port separated by colon.  
Cluster configuration is one or more server or proxy group member addresses separated by semicolon.
Multiple Zabbix servers/clusters and Zabbix proxies can be specified, separated by comma.
Unless using proxy groups, more than one Zabbix proxy should not be specified from each Zabbix server/cluster.
If Zabbix proxy is specified then Zabbix server/cluster for that proxy should not be specified.  
Multiple comma-delimited addresses can be provided to use several independent Zabbix servers in parallel.
Spaces are allowed.  
If the port is not specified, default port is used.  
IPv6 addresses must be enclosed in square brackets if port for that host is specified.
If port is not specified, square brackets for IPv6 addresses are optional.  
If this parameter is not specified, active checks are disabled.

Example for Zabbix proxy:

```default
ServerActive=127.0.0.1:10051
```

Example for Zabbix proxy group:

```
ServerActive=proxy1.example.com;proxy2.example.com;proxy3.example.com;proxy4.example.com;proxy5.example.com
```

Example for multiple servers:

```default
ServerActive=127.0.0.1:20051,zabbix.domain,[::1]:30051,::1,[12fc::1]
```

Example for high availability:

```default
ServerActive=zabbix.cluster.node1;zabbix.cluster.node2:20051;zabbix.cluster.node3
```

Example for high availability with two clusters and one server:

```default
ServerActive=zabbix.cluster.node1;zabbix.cluster.node2:20051,zabbix.cluster2.node1;zabbix.cluster2.node2,zabbix.domain
```

##### SourceIP

Specify the source IP address for:

- outgoing connections to Zabbix server or Zabbix proxy;
- making connections while executing some items (`web.page.get`, `net.tcp.port`, etc.).

##### StartAgents

Set the number of pre-forked instances of `zabbix_agentd` for processing passive checks.  
If set to `0`, passive checks are disabled and the agent will not listen on any TCP port.

Default: `10`  
Range: 0-100

##### Timeout

Specify how long to wait (in seconds) for establishing connection and exchanging data with Zabbix proxy or server.

This timeout applies to the following communication with Zabbix proxy or server:

- receiving passive check requests and sending back the results;
- requesting the list of active checks;
- sending item values collected by active checks;
- sending heartbeat messages.

When sending item values, the time allowed for the data exchange is this timeout multiplied by the number of values sent at once, but no more than 60 seconds.

This timeout is also used as:

- the timeout for the items set in [HostnameItem](#hostnameitem), [HostMetadataItem](#hostmetadataitem), and [HostInterfaceItem](#hostinterfaceitem);
- the timeout for items tested with the `-t` (`--test`) or `-p` (`--print`) command-line option;
- the maximum duration of `vfs.file.cksum`, `vfs.file.contents`, `vfs.file.md5sum`, `vfs.file.regexp`, `vfs.file.regmatch`, and `vfs.file.size` (in `lines` mode) checks, even if the item timeout is longer;
- the maximum time a `proc.cpu.util` check waits for data from the collector (on Linux and Solaris);
- the timeout passed to loadable modules for processing their items;
- the timeout for checks that Zabbix proxy or server older than 7.0 sends without a timeout.

This timeout is **not** used for other agent checks.
Checks requested by Zabbix proxy or server use the [item timeout](../../config/items/item.md#item-timeout) set in the frontend (on global, proxy, or per-item level).

Default: `3`  
Range: 1-30

##### TLSAccept

Specify the level of encryption required for incoming connections.  
Used for passive checks.  
Multiple values can be specified, separated by comma:

- *unencrypted* - accept connections without encryption (default);
- *psk* - accept connections with TLS and a pre-shared key (PSK);
- *cert* - accept connections with TLS and a certificate.

Mandatory: yes, if TLS certificate or PSK parameters are defined (even for *unencrypted* connection); otherwise, no

##### TLSCAFile

Specify full pathname of the file containing the top-level CA(s) certificates for peer certificate verification, used for encrypted communications between Zabbix components.

##### TLSCertFile

Specify full pathname of the file containing the agent certificate or certificate chain, used for encrypted communications with Zabbix components.

##### TLSCipherAll

Specify the GnuTLS priority string or OpenSSL (TLS 1.2) cipher string.
Override the default ciphersuite selection criteria for certificate- and PSK-based encryption.

Example:

```default
TLS_AES_256_GCM_SHA384:TLS_CHACHA20_POLY1305_SHA256:TLS_AES_128_GCM_SHA256
```

##### TLSCipherAll13

Specify the cipher string for OpenSSL 1.1.1 or newer in TLS 1.3.
Override the default ciphersuite selection criteria for certificate- and PSK-based encryption.

Example for GnuTLS:

```default
NONE:+VERS-TLS1.2:+ECDHE-RSA:+RSA:+ECDHE-PSK:+PSK:+AES-128-GCM:+AES-128-CBC:+AEAD:+SHA256:+SHA1:+CURVE-ALL:+COMP-NULL::+SIGN-ALL:+CTYPE-X.509
```

Example for OpenSSL:

```
EECDH+aRSA+AES128:RSA+aRSA+AES128:kECDHEPSK+AES128:kPSK+AES128
```

##### TLSCipherCert

Specify the GnuTLS priority string or OpenSSL (TLS 1.2) cipher string.
Override the default ciphersuite selection criteria for certificate-based encryption.

Example for GnuTLS:

```default
NONE:+VERS-TLS1.2:+ECDHE-RSA:+RSA:+AES-128-GCM:+AES-128-CBC:+AEAD:+SHA256:+SHA1:+CURVE-ALL:+COMP-NULL:+SIGN-ALL:+CTYPE-X.509
```

Example for OpenSSL:

```default
EECDH+aRSA+AES128:RSA+aRSA+AES128
```

##### TLSCipherCert13

Specify the cipher string for OpenSSL 1.1.1 or newer in TLS 1.3.
Override the default ciphersuite selection criteria for certificate-based encryption.

##### TLSCipherPSK

Specify the GnuTLS priority string or OpenSSL (TLS 1.2) cipher string.
Override the default ciphersuite selection criteria for PSK-based encryption.

Example for GnuTLS:

```default
NONE:+VERS-TLS1.2:+ECDHE-PSK:+PSK:+AES-128-GCM:+AES-128-CBC:+AEAD:+SHA256:+SHA1:+CURVE-ALL:+COMP-NULL:+SIGN-ALL
```

Example for OpenSSL:

```default
kECDHEPSK+AES128:kPSK+AES128
```

##### TLSCipherPSK13

Specify the cipher string for OpenSSL 1.1.1 or newer in TLS 1.3.
Override the default ciphersuite selection criteria for PSK-based encryption.

Example:

```default
TLS_CHACHA20_POLY1305_SHA256:TLS_AES_128_GCM_SHA256
```

##### TLSConnect

Specify the level of encryption required for agent connections to Zabbix server or proxy.  
Used for active checks.  
Only one value can be specified:

- *unencrypted* - connect without encryption (default);
- *psk* - connect using TLS and a pre-shared key (PSK);
- *cert* - connect using TLS and a certificate.

Mandatory: yes, if TLS certificate or PSK parameters are defined (even for *unencrypted* connection); otherwise, no

##### TLSCRLFile

Specify full pathname of the file containing revoked certificates.
This parameter is used for encrypted communications between Zabbix components.

##### TLSKeyFile

Specify full pathname of the file containing the agent private key, used for encrypted communications between Zabbix components.

##### TLSPSKFile

Specify full pathname of the file containing the agent pre-shared key, used for encrypted communications with Zabbix server or proxy.

##### TLSPSKIdentity

Specify the pre-shared key identity string, used for encrypted communications with Zabbix server or proxy.

##### TLSServerCertIssuer

Specify the allowed server (proxy) certificate issuer.

##### TLSServerCertSubject

Specify the allowed server (proxy) certificate subject.

##### UnsafeUserParameters

Allow all characters to be passed in arguments to user-defined parameters.
The following characters are not allowed: \ ' " ` \* ? [ ] { } ~ $ ! & ; ( ) < > | # @ %  
Additionally, newline characters are not allowed.

Default: `0`  
Values: 0 - do not allow, 1 - allow

##### User

Drop privileges to a specific, existing user on the system.  
Only has effect if run as `root` and `AllowRoot` is disabled.

Default: `zabbix`

##### UserParameter

Specify a user-defined parameter to monitor.
There can be several user-defined parameters.  
Format: `UserParameter=<key>,<shell command>`  
Note that the shell command must not return empty string or EOL only.
Shell commands may have relative paths, if the `UserParameterDir` parameter is specified.

Example:

```default
UserParameter=system.test,who|wc -l
UserParameter=check_cpu,./custom_script.sh
```

##### UserParameterDir

Specify the default search path for `UserParameter` commands.
If used, the agent will change its working directory to the one specified here before executing a command.
Thereby, `UserParameter` commands can have a relative `./` prefix instead of a full path.  
Only one entry is allowed.

Example:

```default
UserParameterDir=/opt/myscripts
```

#### See also

1. [Differences in the Zabbix agent configuration for active and passive checks starting from version 2.0.0](http://blog.zabbix.com/multiple-servers-for-active-agent-sure/858)
