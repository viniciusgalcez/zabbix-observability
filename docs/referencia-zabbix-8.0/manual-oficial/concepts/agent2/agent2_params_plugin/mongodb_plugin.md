<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/concepts/agent2/agent2_params_plugin/mongodb_plugin | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/concepts/agent2/agent2_params_plugin/mongodb_plugin> · Zabbix 8.0 · capturado em 2026-12-18

# MongoDB plugin

### Overview

Configuration parameters allow customizing the MongoDB plugin behavior.

It is recommended to specify them in their own configuration file (e.g., `mongodb.conf`), rather than in the agent 2 configuration file. Then use the [Include](../agent2_params.md#include) directive to include this file in the Zabbix agent 2 configuration.

The MongoDB plugin is a loadable plugin and is available and fully described in the [MongoDB plugin repository](https://git.zabbix.com/projects/AP/repos/mongodb/browse).

All parameters are **optional**, unless explicitly stated that the parameter is mandatory.

When connecting to MongoDB, the plugin checks its configuration in a specific order, which determines which value to use.
The order, from highest to lowest priority, is as follows:

1. Parameters specified in the connection URI (e.g., query parameters defined after `?` in `Plugins.MongoDB.Sessions.<session_name>.Uri` have the highest priority).
2. Parameters in the Zabbix agent 2 item key (e.g., [mongodb.collection.stats](../../../config/items/itemtypes/zabbix_agent/zabbix_agent2.md#mongodb.collection.stats)).
3. Parameters defined in a named session (e.g., `Plugins.MongoDB.Sessions.<SessionName>.User`, `Plugins.MongoDB.Sessions.<SessionName>.Password`).
4. Default values (e.g., `Plugins.MongoDB.Default.User`, `Plugins.MongoDB.Default.Password`).

For example:

- If you specify the database for authenticating a connection to the MongoDB server in the `*.<SessionName>.Uri` parameter (e.g., `Plugins.MongoDB.Sessions.<session_name>.Uri=mongodb://user:[email protected]:27017/?authSource=admin`), then the plugin will consider the `*.<SessionName>.AuthSource` parameter to be set to `admin`, even if the `*.<SessionName>.AuthSource` parameter is set to a different value.
- If you specify the URI in the `*.<SessionName>.Uri` parameter (e.g., `Plugins.MongoDB.Sessions.<session_name>.Uri=mongodb://127.0.0.1:27017`), but provide the username and the password in the Zabbix agent 2 item key, the plugin will use the username and password from the item key, even if `Plugins.MongoDB.Sessions.<SessionName>.User` and `Plugins.MongoDB.Sessions.<SessionName>.Password` are configured.

If the `mongodb+srv://` scheme is used, the URI may retrieve parameters from a DNS TXT record.
Parameters obtained from this TXT record override all other configurations, including URI parameters, Zabbix Agent 2 item key parameters, and session parameters.  
Only one TXT record may exist for the hostname used in the connection string.

This page is structured as:

- Parameter overview (to see full details of a parameter, click its name)
- Parameter details

| Parameter | Description |
| --- | --- |
| [Plugins.MongoDB.Default.AuthMechanism](#plugins.mongodb.default.authmech) | Specify the default authentication mechanism for connecting to MongoDB server. |
| [Plugins.MongoDB.Default.AuthSource](#plugins.mongodb.default.authsource) | Specify the default database for authenticating connection to MongoDB server. |
| [Plugins.MongoDB.Default.Direct](#plugins.mongodb.default.direct) | Disable automatic discovery of MongoDB replica set nodes. |
| [Plugins.MongoDB.Default.Password](#plugins.mongodb.default.pwd) | Specify the default password. |
| [Plugins.MongoDB.Default.ReplicaSet](#plugins.mongodb.default.replicaset) | Specify the default replica set name, used for automatic discovery of MongoDB replica set nodes. |
| [Plugins.MongoDB.Default.ReadPreference](#plugins.mongodb.default.readpreference) | Specify the default order for connecting to MongoDB replica set nodes or fallback. |
| [Plugins.MongoDB.Default.TLSConnect](#plugins.mongodb.default.tlsconnect) | Specify the level of encryption required for communications between Zabbix agent 2 and monitored databases. |
| [Plugins.MongoDB.Default.TLSCAFile](#plugins.mongodb.default.tlscafile) | Specify full pathname of the file containing the top-level CA(s) certificates for peer certificate verification. |
| [Plugins.MongoDB.Default.TLSCertFile](#plugins.mongodb.default.tlscertfile) | Specify full pathname of the file containing the agent certificate or certificate chain. |
| [Plugins.MongoDB.Default.TLSKeyFile](#plugins.mongodb.default.tlskeyfile) | Specify full pathname of the file containing the database private key. |
| [Plugins.MongoDB.Default.Uri](#plugins.mongodb.default.uri) | Specify the default URI. |
| [Plugins.MongoDB.Default.User](#plugins.mongodb.default.user) | Specify the default username. |
| [Plugins.MongoDB.KeepAlive](#plugins.mongodb.keepalive) | Set the maximum time of waiting before unused plugin connections are closed. |
| [Plugins.MongoDB.Sessions.<SessionName>.AuthMechanism](#plugins.mongodb.session.authmech) | Specify the named session authentication mechanism for connecting to MongoDB server. |
| [Plugins.MongoDB.Sessions.<SessionName>.AuthSource](#plugins.mongodb.session.authsource) | Specify the named session database for authenticating connection to MongoDB server. |
| [Plugins.MongoDB.Sessions.<SessionName>.Direct](#plugins.mongodb.session.direct) | Disable automatic discovery of MongoDB replica set nodes for named session. |
| [Plugins.MongoDB.Sessions.<SessionName>.Password](#plugins.mongodb.session.pwd) | Specify the named session password. |
| [Plugins.MongoDB.Sessions.<SessionName>.ReplicaSet](#plugins.mongodb.session.replicaset) | Specify the named session replica set name, used for automatic discovery of MongoDB replica set nodes. |
| [Plugins.MongoDB.Sessions.<SessionName>.ReadPreference](#plugins.mongodb.session.readpreference) | Specify the named session order for connecting to MongoDB replica set nodes or fallback. |
| [Plugins.MongoDB.Sessions.<SessionName>.TLSConnect](#plugins.mongodb.session.tlsconnect) | Specify the level of encryption required for communications between Zabbix agent 2 and monitored databases for named session. |
| [Plugins.MongoDB.Sessions.<SessionName>.TLSCAFile](#plugins.mongodb.session.tlscafile) | Specify full pathname of the file containing the top-level CA(s) certificates for peer certificate verification for named session. |
| [Plugins.MongoDB.Sessions.<SessionName>.TLSCertFile](#plugins.mongodb.session.tlscertfile) | Specify full pathname of the file containing the agent certificate or certificate chain for named session. |
| [Plugins.MongoDB.Sessions.<SessionName>.TLSKeyFile](#plugins.mongodb.session.tlskeyfile) | Specify full pathname of the file containing the database private key for named session. |
| [Plugins.MongoDB.Sessions.<SessionName>.Uri](#plugins.mongodb.session.uri) | Specify the named session URI. |
| [Plugins.MongoDB.Sessions.<SessionName>.User](#plugins.mongodb.session.user) | Specify the named session username. |
| [Plugins.MongoDB.System.Path](#plugins.mongodb.system.path) | Specify path to the plugin executable. |
| [Plugins.MongoDB.Timeout](#plugins.mongodb.timeout) | Set the request execution timeout. |

Note that:

- The default values reflect process defaults, not the values in the shipped configuration files.
- Values support [environment variables](../../environment_variables.md).
- Zabbix supports configuration files only in UTF-8 encoding without [BOM](https://en.wikipedia.org/wiki/Byte_order_mark).
- Comments starting with "#" are only supported at the beginning of the line.

### Parameter details

##### Plugins.MongoDB.Default.AuthMechanism

Specify the default authentication mechanism for connecting to MongoDB server.  
**<SessionName>** - define name of a session for using in item keys.

Range: `SCRAM-SHA-1`, `SCRAM-SHA-256`, or `MONGODB-X509`

##### Plugins.MongoDB.Default.AuthSource

Specify the default database for authenticating connection to MongoDB server.  
**<SessionName>** - define name of a session for using in item keys.

Default: `admin`

If `MONGODB-X509` authentication mechanism is used, this parameter is automatically set to `$external`; modifying it to any other value will cause an error when launching.

##### Plugins.MongoDB.Default.Direct

Disable automatic discovery of MongoDB replica set nodes.  
**<SessionName>** - define name of a session for using in item keys.

Default: `false`  
Range: `true` - connect only to the specified server, ignoring other members of the replica set, `false` - automatically discover all nodes in the replica set.

If the `tcp://` (deprecated) scheme is used, the parameter is set to `true` by default.

##### Plugins.MongoDB.Default.Password

Specify the default password.  
**<SessionName>** - define name of a session for using in item keys.

##### Plugins.MongoDB.Default.ReplicaSet

Specify the default replica set name, used for automatic discovery of MongoDB replica set nodes.  
**<SessionName>** - define name of a session for using in item keys.  
If this parameter is used with the `mongodb+srv://` scheme, it will behave as if multiple URLs have been provided; a DNS server may have a TXT record that can override this (or any other) parameter.  
Unavailable if the `Plugins.MongoDB.Sessions.<SessionName>.Direct` parameter is set to `true`; the agent will fail to start.

##### Plugins.MongoDB.Default.ReadPreference

Specify the default order for connecting to MongoDB replica set nodes or fallback.  
**<SessionName>** - define name of a session for using in item keys.  
Unavailable if the `Plugins.MongoDB.Sessions.<SessionName>.Direct` parameter is set to `true`; the agent will fail to start.

Range: `primary`, `primaryPreferred`, `secondary`, `secondaryPreferred`, `nearest`, `PrimaryMode`, `PrimaryPreferredMode`, `SecondaryMode`, `SecondaryPreferredMode`, or `NearestMode`

The values `primary`, `primaryPreferred`, `secondary`, `secondaryPreferred`, and `nearest` are preferred. Values ending in `Mode` are supported as legacy compatibility aliases.

##### Plugins.MongoDB.Default.TLSConnect

Specify the level of encryption required for communications between Zabbix agent 2 and monitored databases.  
**<SessionName>** - define name of a session for using in item keys.  
Supported since plugin version 1.2.1.

Range: `required` - require TLS connection, `verify_ca` - verify certificates, `verify_full` - verify certificates and IP address

##### Plugins.MongoDB.Default.TLSCAFile

Specify full pathname of the file containing the top-level CA(s) certificates for peer certificate verification, used for encrypted communications between Zabbix agent 2 and monitored databases.  
**<SessionName>** - define name of a session for using in item keys.

Mandatory: `yes`, if `Plugins.MongoDB.Sessions.<SessionName>.TLSConnect` is set to `verify_ca` or `verify_full`

##### Plugins.MongoDB.Default.TLSCertFile

Specify full pathname of the file containing the agent certificate or certificate chain, used for encrypted communications between Zabbix agent 2 and monitored databases.  
**<SessionName>** - define name of a session for using in item keys.

Mandatory: `yes`, if `Plugins.MongoDB.Sessions.<SessionName>.TLSKeyFile` is specified

##### Plugins.MongoDB.Default.TLSKeyFile

Specify full pathname of the file containing the database private key, used for encrypted communications between Zabbix agent 2 and monitored databases.  
**<SessionName>** - define name of a session for using in item keys.

Mandatory: `yes`, if `Plugins.MongoDB.Sessions.<SessionName>.TLSCertFile` is specified

##### Plugins.MongoDB.Default.Uri

Specify the default URI.  
**<SessionName>** - define name of a session for using in item keys.  
Must match the URI format.  
Supported schemes: `mongodb://` and `mongodb+srv://`; the `tcp://` scheme is deprecated and kept for backward compatibility with existing configurations.  
A port can be omitted (default=27017).  
Examples: ``

Default: `tcp://127.0.0.1:27017`

Examples:

```default
mongodb://127.0.0.1:27017
mongodb+srv://example.com
localhost
```

##### Plugins.MongoDB.Default.User

Specify the default username.  
**<SessionName>** - define name of a session for using in item keys.

##### Plugins.MongoDB.KeepAlive

Set the maximum time of waiting (in seconds) before unused plugin connections are closed.

Default: `300`  
Range: `60-900`

##### Plugins.MongoDB.Sessions.<SessionName>.AuthMechanism

Specify the named session authentication mechanism for connecting to MongoDB server.  
**<SessionName>** - define name of a session for using in item keys.

Range: `SCRAM-SHA-1`, `SCRAM-SHA-256`, or `MONGODB-X509`

##### Plugins.MongoDB.Sessions.<SessionName>.AuthSource

Specify the named session database for authenticating connection to MongoDB server.  
**<SessionName>** - define name of a session for using in item keys.

Default: `admin`

If `MONGODB-X509` authentication mechanism is used, this parameter is automatically set to `$external`; modifying it to any other value will cause an error when launching.

##### Plugins.MongoDB.Sessions.<SessionName>.Direct

Disable automatic discovery of MongoDB replica set nodes for named session.  
**<SessionName>** - define name of a session for using in item keys.

Default: `false`  
Range: `true` - connect only to the specified server, ignoring other members of the replica set, `false` - automatically discover all nodes in the replica set.

If the `tcp://` (deprecated) scheme is used, the parameter is set to `true` by default.

##### Plugins.MongoDB.Sessions.<SessionName>.Password

Specify the named session password.  
**<SessionName>** - define name of a session for using in item keys.

##### Plugins.MongoDB.Sessions.<SessionName>.ReplicaSet

Specify the named session replica set name, used for automatic discovery of MongoDB replica set nodes.  
**<SessionName>** - define name of a session for using in item keys.  
If this parameter is used with the `mongodb+srv://` scheme, it will behave as if multiple URLs have been provided; a DNS server may have a TXT record that can override this (or any other) parameter.  
Unavailable if the `Plugins.MongoDB.Sessions.<SessionName>.Direct` parameter is set to `true`; the agent will fail to start.

##### Plugins.MongoDB.Sessions.<SessionName>.ReadPreference

Specify the named session order for connecting to MongoDB replica set nodes or fallback.  
**<SessionName>** - define name of a session for using in item keys.  
Unavailable if the `Plugins.MongoDB.Sessions.<SessionName>.Direct` parameter is set to `true`; the agent will fail to start.

Range: `primary`, `primaryPreferred`, `secondary`, `secondaryPreferred`, `nearest`, `PrimaryMode`, `PrimaryPreferredMode`, `SecondaryMode`, `SecondaryPreferredMode`, or `NearestMode`

The values `primary`, `primaryPreferred`, `secondary`, `secondaryPreferred`, and `nearest` are preferred. Values ending in `Mode` are supported as legacy compatibility aliases.

##### Plugins.MongoDB.Sessions.<SessionName>.TLSConnect

Specify the level of encryption required for communications between Zabbix agent 2 and monitored databases for named session.  
**<SessionName>** - define name of a session for using in item keys.  
Supported since plugin version 1.2.1.

Range: `required` - require TLS connection, `verify_ca` - verify certificates, `verify_full` - verify certificates and IP address

##### Plugins.MongoDB.Sessions.<SessionName>.TLSCAFile

Specify full pathname of the file containing the top-level CA(s) certificates for peer certificate verification, used for encrypted communications between Zabbix agent 2 and monitored databases for named session.  
**<SessionName>** - define name of a session for using in item keys.

Mandatory: `yes`, if `Plugins.MongoDB.Sessions.<SessionName>.TLSConnect` is set to `verify_ca` or `verify_full`

##### Plugins.MongoDB.Sessions.<SessionName>.TLSCertFile

Specify full pathname of the file containing the agent certificate or certificate chain, used for encrypted communications between Zabbix agent 2 and monitored databases for named session.  
**<SessionName>** - define name of a session for using in item keys.

Mandatory: `yes`, if `Plugins.MongoDB.Sessions.<SessionName>.TLSKeyFile` is specified

##### Plugins.MongoDB.Sessions.<SessionName>.TLSKeyFile

Specify full pathname of the file containing the database private key, used for encrypted communications between Zabbix agent 2 and monitored databases for named session.  
**<SessionName>** - define name of a session for using in item keys.

Mandatory: `yes`, if `Plugins.MongoDB.Sessions.<SessionName>.TLSCertFile` is specified

##### Plugins.MongoDB.Sessions.<SessionName>.Uri

Specify the named session URI.  
**<SessionName>** - define name of a session for using in item keys.  
Must match the URI format.  
Supported schemes: `mongodb://` and `mongodb+srv://`; the `tcp://` scheme is deprecated and kept for backward compatibility with existing configurations.  
A port can be omitted (default=27017).  
Examples: ``

Default: `tcp://127.0.0.1:27017`

Examples:

```default
mongodb://127.0.0.1:27017
mongodb+srv://example.com
localhost
```

##### Plugins.MongoDB.Sessions.<SessionName>.User

Specify the named session username.  
**<SessionName>** - define name of a session for using in item keys.

##### Plugins.MongoDB.System.Path

Specify path to the MongoDB plugin executable.

Example usage: `Plugins.MongoDB.System.Path=/usr/libexec/zabbix/zabbix-agent2-plugin-mongodb`

##### Plugins.MongoDB.Timeout

Set the request execution timeout (the duration, in seconds, to wait for a request to complete before shutting it down).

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
