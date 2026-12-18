<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/concepts/agent2/agent2_params_plugin/mssql_plugin | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/concepts/agent2/agent2_params_plugin/mssql_plugin> · Zabbix 8.0 · capturado em 2026-12-18

# MSSQL plugin

### Overview

Configuration parameters allow customizing the MSSQL plugin behavior.

It is recommended to specify them in their own configuration file (e.g., `mssql.conf`), rather than in the agent 2 configuration file. Then use the [Include](../agent2_params.md#include) directive to include this file in the Zabbix agent 2 configuration.

The MSSQL plugin is a loadable plugin and is available and fully described in the [MSSQL plugin repository](https://git.zabbix.com/projects/AP/repos/mssql/browse).

All parameters are **optional**, unless explicitly stated that the parameter is mandatory.

This page is structured as:

- Parameter overview (to see full details of a parameter, click its name)
- Parameter details

| Parameter | Description |
| --- | --- |
| [Plugins.MSSQL.CustomQueriesDir](#plugins.mssql.customqueriesdir) | Specify path to the directory containing user-defined `.sql` files with custom queries that the plugin can execute. |
| [Plugins.MSSQL.CustomQueriesEnabled](#plugins.mssql.customqueriesenabled) | Enable execution of the `mssql.custom.query` item key. |
| [Plugins.MSSQL.Default.CACertPath](#plugins.mssql.default.cacertpath) | Specify the default file path to the public key certificate of the certificate authority (CA) that issued the certificate of the MSSQL server. |
| [Plugins.MSSQL.Default.Database](#plugins.mssql.default.database) | Specify the default database name. |
| [Plugins.MSSQL.Default.Encrypt](#plugins.mssql.default.encrypt) | Specify the level of default encryption. |
| [Plugins.MSSQL.Default.HostNameInCertificate](#plugins.mssql.default.hostnameincert) | Specify the common name (CN) of the MSSQL server certificate by default. |
| [Plugins.MSSQL.Default.Password](#plugins.mssql.default.password) | Specify the default password. |
| [Plugins.MSSQL.Default.TLSMinVersion](#plugins.mssql.default.tlsminversion) | Specify the minimum TLS version by default. |
| [Plugins.MSSQL.Default.TrustServerCertificate](#plugins.mssql.default.trustservercert) | Trust the server certificate without validating it by default. |
| [Plugins.MSSQL.Default.Uri](#plugins.mssql.default.uri) | Specify the default URI. |
| [Plugins.MSSQL.Default.User](#plugins.mssql.default.user) | Specify the default username. |
| [Plugins.MSSQL.KeepAlive](#plugins.mssql.keepalive) | Specify the maximum time of waiting (in seconds) before unused plugin connections are closed. |
| [Plugins.MSSQL.Sessions.<SessionName>.CACertPath](#plugins.mssql.session.cacertpath) | Specify the named session file path to the public key certificate of the certificate authority (CA) that issued the certificate of the MSSQL server. |
| [Plugins.MSSQL.Sessions.<SessionName>.Database](#plugins.mssql.session.database) | Specify the named session database name. |
| [Plugins.MSSQL.Sessions.<SessionName>.Encrypt](#plugins.mssql.session.encrypt) | Specify the level of named session encryption. |
| [Plugins.MSSQL.Sessions.<SessionName>.HostNameInCertificate](#plugins.mssql.session.hostnameincert) | Specify the common name (CN) of the MSSQL server certificate for named session. |
| [Plugins.MSSQL.Sessions.<SessionName>.Password](#plugins.mssql.session.password) | Specify the named session password. |
| [Plugins.MSSQL.Sessions.<SessionName>.TLSMinVersion](#plugins.mssql.session.tlsminversion) | Specify the named session minimum TLS version. |
| [Plugins.MSSQL.Sessions.<SessionName>.TrustServerCertificate](#plugins.mssql.session.trustservercert) | Trust the named session server certificate without validating it. |
| [Plugins.MSSQL.Sessions.<SessionName>.Uri](#plugins.mssql.session.uri) | Specify the named session URI. |
| [Plugins.MSSQL.Sessions.<SessionName>.User](#plugins.mssql.session.user) | Specify the named session username. |
| [Plugins.MSSQL.System.Path](#plugins.mssql.system.path) | Specify path to the MSSQL plugin executable. |
| [Plugins.MSSQL.Timeout](#plugins.mssql.timeout) | Set the duration, in seconds, to wait for a server to respond when first connecting and on follow-up operations in the session. |

Note that:

- The default values reflect process defaults, not the values in the shipped configuration files.
- Values support [environment variables](../../environment_variables.md);
- Zabbix supports configuration files only in UTF-8 encoding without [BOM](https://en.wikipedia.org/wiki/Byte_order_mark).
- Comments starting with "#" are only supported at the beginning of the line.

### Parameter details

##### Plugins.MSSQL.CustomQueriesDir

Specify path to the directory containing user-defined `.sql` files with custom queries that the plugin can execute.  
The plugin loads all available .sql files in the configured directory at startup.
This means that any changes to the custom query files will not be reflected until the plugin is restarted.
The plugin is started and stopped together with Zabbix agent 2.

Defaults:  
`/usr/local/share/zabbix/custom-queries/mssql` - for Unix systems,  
`*:\Program Files\Zabbix Agent 2\Custom Queries\MSSQL` - for Windows systems (where `*` is the drive name from the `ProgramFiles` environment variable)

##### Plugins.MSSQL.CustomQueriesEnabled

Enable execution of the `mssql.custom.query` item key.  
If disabled, no queries will be loaded from the custom query directory path.

Default: `false`  
Range: `true`/`false`

##### Plugins.MSSQL.Default.CACertPath

Specify the default file path to the public key certificate of the certificate authority (CA) that issued the certificate of the MSSQL server.  
The certificate must be in PEM format.

##### Plugins.MSSQL.Default.Database

Specify the default database name.

##### Plugins.MSSQL.Default.Encrypt

Specify the level of default encryption.

Range:  
*true* - data sending between plugin and server is encrypted;  
*false* - data sending between plugin and server is not encrypted beyond the login packet;  
*strict* - data sending between plugin and server is encrypted E2E using [TDS8](https://learn.microsoft.com/en-us/sql/relational-databases/security/networking/tds-8?view=sql-server-ver16);  
*disable* - data sending between plugin and server is not encrypted.

##### Plugins.MSSQL.Default.HostNameInCertificate

Specify the common name (CN) of the MSSQL server certificate by default.

##### Plugins.MSSQL.Default.Password

Specify the default password for a protected MSSQL server.

##### Plugins.MSSQL.Default.TLSMinVersion

Specify the minimum TLS version by default.

Range: `1.0`, `1.1`, `1.2`, `1.3`

##### Plugins.MSSQL.Default.TrustServerCertificate

Trust the server certificate without validating it by default.

Range: `true`, `false`

##### Plugins.MSSQL.Default.Uri

Specify the default URI for connecting to MSSQL server.  
Embedded credentials will be ignored.  
The only supported schema is `sqlserver://`.  
The schema can be omitted.

Default: `sqlserver://localhost:1433`

##### Plugins.MSSQL.Default.User

Specify the default username for a protected MSSQL server.

##### Plugins.MSSQL.KeepAlive

Specify the maximum time of waiting (in seconds) before unused plugin connections are closed.

Default: `300`  
Range: `60-900`

##### Plugins.MSSQL.Sessions.<SessionName>.CACertPath

Specify the named session file path to the public key certificate of the certificate authority (CA) that issued the certificate of the MSSQL server.  
**<SessionName>** - define name of a session for using in item keys.  
The certificate must be in PEM format.

##### Plugins.MSSQL.Sessions.<SessionName>.Database

Specify the named session database name.  
**<SessionName>** - define name of a session for using in item keys.

##### Plugins.MSSQL.Sessions.<SessionName>.Encrypt

Specify the level of named session encryption.  
**<SessionName>** - define name of a session for using in item keys.

Range:  
*true* - data sending between plugin and server is encrypted;  
*false* - data sending between plugin and server is not encrypted beyond the login packet;  
*strict* - data sending between plugin and server is encrypted E2E using [TDS8](https://learn.microsoft.com/en-us/sql/relational-databases/security/networking/tds-8?view=sql-server-ver16);  
*disable* - data sending between plugin and server is not encrypted.

##### Plugins.MSSQL.Sessions.<SessionName>.HostNameInCertificate

Specify the common name (CN) of the MSSQL server certificate for named session.  
**<SessionName>** - define name of a session for using in item keys.

##### Plugins.MSSQL.Sessions.<SessionName>.Password

Specify the named session password for a protected MSSQL server.  
**<SessionName>** - define name of a session for using in item keys.

##### Plugins.MSSQL.Sessions.<SessionName>.TLSMinVersion

Specify the named session minimum TLS version.  
**<SessionName>** - define name of a session for using in item keys.

Range: `1.0`, `1.1`, `1.2`, `1.3`

##### Plugins.MSSQL.Sessions.<SessionName>.TrustServerCertificate

Trust the named session server certificate without validating it.  
**<SessionName>** - define name of a session for using in item keys.

Range: `true`, `false`

##### Plugins.MSSQL.Sessions.<SessionName>.Uri

Specify the named session URI for connecting to MSSQL server.  
**<SessionName>** - define name of a session for using in item keys.  
Embedded credentials will be ignored.  
The only supported schema is `sqlserver://`.  
The schema can be omitted.

Default: `sqlserver://localhost:1433`

##### Plugins.MSSQL.Sessions.<SessionName>.User

Specify the named session username for a protected MSSQL server.  
**<SessionName>** - define name of a session for using in item keys.

##### Plugins.MSSQL.System.Path

Specify path to the MSSQL plugin executable.  
Global setting for the MSSQL plugin. Applied to all connections.

Example: `Plugins.MSSQL.System.Path=/usr/libexec/zabbix/zabbix-agent2-plugin-mssql`

##### Plugins.MSSQL.Timeout

Set the duration, in seconds, to wait for a server to respond when first connecting and on follow-up operations in the session.

Default: `global timeout`  
Range: `1-30`

### Options

| Parameter | Description |
| --- | --- |
| -V --version | Print the plugin version and license information. |
| -h --help | Print help information (shorthand). |
| -t, --test <item key> | Launch plugin for testing (plugin config ignored). |

### See also

- Description of general Zabbix agent 2 configuration parameters: [Zabbix agent 2 (UNIX)](../agent2_params.md) / [Zabbix agent 2 (Windows)](../agent2_params_win.md)
- Instructions for configuring [plugins](../agent2_params_plugin.md)
