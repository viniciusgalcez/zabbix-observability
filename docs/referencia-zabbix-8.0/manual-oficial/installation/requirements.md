<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/installation/requirements | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/installation/requirements> · Zabbix 8.0 · capturado em 2026-12-18

# Requirements

#### Hardware

**Memory**

Zabbix requires both physical and disk memory.
The amount of required disk memory obviously depends on the number of hosts and parameters that are being monitored.
If you're planning to keep a long history of monitored parameters, you should be thinking of at least a couple of gigabytes to have enough space to store the history in the database.
Each Zabbix daemon process requires several connections to a database server.
The amount of memory allocated for the connection depends on the configuration of the database engine.

The more physical memory you have, the faster the database (and therefore Zabbix) works.

**CPU**

Zabbix and especially Zabbix database may require significant CPU resources depending on number of monitored parameters and chosen database engine.

**Other hardware**

A serial communication port and a serial GSM modem are required for using SMS notification support in Zabbix.
USB-to-serial converter will also work.

#### Examples of hardware configuration

The table provides examples of hardware configuration, assuming a **Linux/BSD/Unix** platform.

These are size and hardware configuration examples to start with.
Each Zabbix installation is unique.
Make sure to benchmark the performance of your Zabbix system in a staging or development environment, so that you can fully understand your requirements before deploying the Zabbix installation to its production environment.

| Installation size | Monitored metrics**1** | CPU/vCPU cores | Memory (GiB) | Database | Amazon EC2**2** |
| --- | --- | --- | --- | --- | --- |
| Small | 1 000 | 2 | 8 | MySQL Server, Percona Server, MariaDB Server, PostgreSQL | m6i.large/m6g.large |
| Medium | 10 000 | 4 | 16 | MySQL Server, Percona Server, MariaDB Server, PostgreSQL | m6i.xlarge/m6g.xlarge |
| Large | 100 000 | 16 | 64 | MySQL Server, Percona Server, MariaDB Server, PostgreSQL | m6i.4xlarge/m6g.4xlarge |
| Very large | 1 000 000 | 32 | 96 | MySQL Server, Percona Server, MariaDB Server, PostgreSQL | m6i.8xlarge/m6g.8xlarge |

**1** For sizing purposes, 1 monitored metric is roughly represented by the formula 1 metric = 1 item + 1 trigger + 1 graph. This is only an estimation rule, not a formula for calculating monitored metrics.  
**2** Example with Amazon general purpose EC2 instances, using ARM64 or x86\_64 architecture, a proper instance type like Compute/Memory/Storage optimised should be selected during Zabbix installation evaluation and testing before installing in its production environment.

Actual configuration depends on the number of active items and refresh rates very much (see [database size](#database-size) section of this page for details).
It is highly recommended to run the database on a separate server for large installations.

#### Supported platforms

Due to security requirements and the mission-critical nature of the monitoring server, UNIX is the only operating system that can consistently deliver the necessary performance, fault tolerance, and resilience.
Zabbix operates on market-leading versions.

Zabbix components are available and tested for the following platforms:

| Platform | Server | Agent | Agent 2 | Comments |
| --- | --- | --- | --- | --- |
| Linux | x | x | x |  |
| Windows | - | x | x | Zabbix agent is supported on all desktop and server versions since Windows XP (64-bit)/Server 2003.  Zabbix agent 2 is supported on all desktop and server versions since Windows 10 (32-bit)/Server 2016, as it is compiled only with a [supported Go version](requirements.md#agent-2) to prevent critical security vulnerabilities. Since Go 1.21, the [minimum required Windows versions](https://go.dev/wiki/MinimumRequirements#windowswindows) are raised, making Windows 10/Server 2016 the minimum version for Zabbix agent 2. |
| macOS | x | x | - |  |
| IBM AIX | x | x | - | Zabbix agent does not work on AIX platforms below versions 6.1 TL07 / 7.1 TL01. |
| FreeBSD | x | x | - |  |
| OpenBSD | x | x | - |  |
| Solaris | x | x | - |  |
| NetBSD | x | x | - |  |
| HP-UX | x | x | - |  |

Zabbix server/agent may work on other Unix-like operating systems.

Zabbix disables core dumps if compiled with encryption and does not start if the system does not allow disabling of core dumps.

#### Required software

Zabbix is built around modern web servers, leading database engines, and PHP scripting language.

##### Third-party external surrounding software

If stated as mandatory, the required software/library is strictly necessary.
Optional ones are needed for supporting some specific function.

| Software | Mandatory status | Supported versions | Comments |
| --- | --- | --- | --- |
| *MySQL/Percona* | One of | 8.4.0-9.7.X | Required if MySQL (or Percona) is used as Zabbix backend database. InnoDB engine is required.  We recommend using the [C API (libmysqlclient)](https://dev.mysql.com/downloads/c-api/) library for building server/proxy.  We strongly recommend using only LTS releases in production environments. Releases labeled as "rolling release", "early access", or similar are not recommended. |
| *MariaDB* | 10.11.00-13.0.X | InnoDB engine is required.  We recommend using the [MariaDB Connector/C](https://downloads.mariadb.org/connector-c/) library for building server/proxy.  Added support for MariaDB versions: - 13.0.X since Zabbix 8.0.1.  See also: [Possible deadlocks with MariaDB](known_issues.md#possible-deadlocks-with-mysqlmariadb).  We strongly recommend using only LTS releases in production environments. Releases labeled as "rolling release", "early access", or similar are not recommended. |
| *PostgreSQL* | 15.0-19.X | Required if PostgreSQL is used as Zabbix backend database. Depending on the installation size, it might be required to increase PostgreSQL *work\_mem* configuration property (4MB being the default value), so that the amount of memory used by the database for particular operation is sufficient and query execution does not take too much time.  Added support for PostgreSQL versions: - 19.X since Zabbix 8.0.1. |
| *TimescaleDB* for PostgreSQL | 2.20.X-2.32.X | Required if TimescaleDB is used as a PostgreSQL database extension. Make sure to install [TimescaleDB Community Edition](https://tigerdata.com/docs/get-started/choose-your-path/timescaledb-editions#timescaledb-community-edition), which supports compression.  See [TimescaleDB documentation](https://tigerdata.com/docs/deploy/self-hosted/upgrades/upgrade-pg#plan-your-upgrade-path) for details regarding PostgreSQL and TimescaleDB version compatibility.  We recommend using the latest supported version of TimescaleDB.  Added support for TimescaleDB versions: - 2.30.X, 2.31.X, 2.32.X since Zabbix 8.0.1. |
| *Elasticsearch* | 8.0.0-9.5.X | Required if Elasticsearch is used as Zabbix backend database. Elasticsearch can be used only for storing history data and is only supported with Zabbix servers. See also required software for [server/proxy](#serverproxy). |
| *ClickHouse* | 26.3.0.0-26.9.X.X | Required if ClickHouse is used as Zabbix backend database for [storing history data](../appendix/install/clickhouse_setup.md) (supported only with Zabbix servers) or as a [telemetry data source](../web_interface/frontend_sections/administration/general.md#apm).  To use ClickHouse as a telemetry data source, ClickHouse 26.8.17.4 or later is required. The system time on Zabbix server and the ClickHouse server must also be synchronized; otherwise, telemetry queries may miss data or return the same data twice. |
| *SQLite* | Optional | 3.3.5-3.53.X | SQLite is only supported with Zabbix proxies. Required if SQLite is used as Zabbix proxy database. |
| *smartmontools* | 7.1 or later | Required for Zabbix agent 2. |
| *who* |  | Required for the user count plugin. |
| *dpkg* |  | Required for the system.sw.packages plugin. |
| *pkgtool* |  | Required for the system.sw.packages plugin. |
| *rpm* |  | Required for the system.sw.packages plugin. |
| *pacman* |  | Required for the system.sw.packages plugin. |
| *q applets* |  | `qlist` and `qsize`, as part of [q applets](https://wiki.gentoo.org/wiki/Q_applets), are required for the system.sw.packages plugin on Gentoo Linux. |

Although Zabbix can work with databases available in the operating systems, for the best experience, we recommend using databases installed from the official database developer repositories.

##### Frontend

The minimum supported screen width for Zabbix frontend is 1200px.

If stated as mandatory, the required software/library is strictly necessary.
Optional ones are needed for supporting some specific function.

| Software | Mandatory status | Supported versions | Comments |
| --- | --- | --- | --- |
| *PHP* | Yes | 8.2.0 - 8.5.X | We do not recommend using PHP versions without the fixes for [CVE-2026-109618](https://github.com/php/php-src/security/advisories/GHSA-w8hw-w9fx-j79w) and [CVE-2026-109619](https://github.com/php/php-src/security/advisories/GHSA-6wmf-4rv5-p3rp); see the warning below the table. |
| *Apache* | One of | 2.4 or later |  |
| *Nginx* | 1.20 or later |  |
| *MySQL* | One of | See [Third-party external surrounding software](requirements.md#thirdparty-external-surrounding-software) |  |
| *PostgreSQL* |  |
| ***PHP extensions*** | | | |
| *mysqli* | Yes |  | Required if MySQL is used as Zabbix backend database. |
| *pgsql* |  | Required if PostgreSQL is used as Zabbix backend database. |
| *bcmath* |  | php-bcmath (*--enable-bcmath*) |
| *mbstring* |  | php-mbstring (*--enable-mbstring*) |
| *sockets* |  | php-net-socket (*--enable-sockets*); required for user script support. |
| *gd* | 2.0.28 or later | php-gd (if provided as a separate package by the distributor); PHP GD extension must support PNG images (*--with-png-dir*), JPEG images (*--with-jpeg-dir*), and FreeType 2 (*--with-freetype-dir*). Version 2.3.0 or later may be required to avoid possible [text overlapping in graphs](known_issues.md#text-overlapping) for some frontend languages. |
| *libxml* | 2.6.15 or later | php-xml (if provided as a separate package by the distributor) |
| *xmlwriter* |  | php-xmlwriter (if provided as a separate package by the distributor) |
| *xmlreader* |  | php-xmlreader (if provided as a separate package by the distributor) |
| *ctype* |  | php-ctype (*--enable-ctype*) |
| *session* |  | php-session (if provided as a separate package by the distributor) |
| *ldap* | No |  | php-ldap; required for LDAP authentication. |
| *openssl* |  | php-openssl; required for SAML authentication. |
| *gettext* |  | php-gettext (*--with-gettext*); required for translations. |
| *cURL* | 7.19.4 or later | php-curl; required for Duo Universal Prompt [MFA](../web_interface/frontend_sections/users/authentication/mfa.md), [SMTP authentication](../config/notifications/media/email.md#configuration), and [APM](../web_interface/frontend_sections/apm.md). |

All PHP versions earlier than 8.2.35, 8.3.36, 8.4.27, and 8.5.12 are affected by the following critical vulnerabilities:

- [CVE-2026-109618](https://github.com/php/php-src/security/advisories/GHSA-w8hw-w9fx-j79w) - remote code execution caused by memory corruption when PHP runs out of memory;
- [CVE-2026-109619](https://github.com/php/php-src/security/advisories/GHSA-6wmf-4rv5-p3rp) - remote code execution caused by internal state left over from a previous request.

These vulnerabilities can allow an unauthenticated attacker to execute arbitrary code on the web server and affect all common PHP setups, including Apache with mod\_php and PHP-FPM.

We do not recommend using an affected PHP version without the relevant security patches; we recommend using PHP 8.3 or newer (see [PHP supported versions](https://www.php.net/supported-versions.php)).

Packages with backported fixes often keep the original version number (for example, PHP 8.3.6 on Ubuntu 24.04).
To check whether the fixes are applied, look for the CVE identifiers in the package changelog or in your distribution's security tracker.

Third-party frontend libraries that are supplied with Zabbix:

| Library | Mandatory status | Supplied version | Comments |
| --- | --- | --- | --- |
| [jQuery JavaScript Library](https://jquery.com/) | Yes | 3.6.0 | JavaScript library that simplifies the process of cross-browser development. |
| [jQuery UI](https://jqueryui.com/) | 1.12.1 | A set of user interface interactions, effects, widgets, and themes built on top of jQuery. |
| [SAML PHP Toolkit](https://github.com/onelogin/php-saml) | 4.3.1 | A PHP toolkit that adds SAML 2.0 authentication support to be able to sign in to Zabbix. |
| [Duo Universal PHP library](https://github.com/duosecurity/duo_universal_php) | 1.1.2 | A PHP library that adds Duo Universal Prompt multi-factor authentication support for Zabbix. |
| [Symfony Yaml Component](https://symfony.com/doc/current/components/yaml.html) | 5.1.0 | Adds support to export and import Zabbix configuration elements in the YAML format. |

Zabbix may work on previous versions of Apache, MySQL, and PostgreSQL as well.

For other fonts than the default DejaVu, PHP function [imagerotate](http://php.net/manual/en/function.imagerotate.php) might be required.
If it is missing, these fonts might be rendered incorrectly when a graph is displayed.
This function is only available if PHP is compiled with bundled GD, which is not the case in Debian and other distributions.

Third-party libraries used for writing and debugging Zabbix frontend code:

| Library | Mandatory status | Minimum version | Description |
| --- | --- | --- | --- |
| [Composer](https://getcomposer.org/) | No | 2.4.1 | An application-level package manager for PHP that provides a standard format for managing dependencies of PHP software and required libraries. |
| [PHPUnit](https://phpunit.de/) | 8.5.29 | A PHP unit testing framework for testing Zabbix frontend. |
| [SASS](https://sass-lang.com/) | 3.4.22 | A preprocessor scripting language that is interpreted and compiled into Cascading Style Sheets (CSS). |

##### Web browser on client side

Cookies and JavaScript must be enabled.

The latest stable versions of Google Chrome, Mozilla Firefox, Microsoft Edge, Apple Safari, and Opera are supported.

The same-origin policy for IFrames is implemented, which means that Zabbix cannot be placed in frames on a different domain.  
  
Still, pages placed into a Zabbix frame will have access to Zabbix frontend (through JavaScript) if the page that is placed in the frame and Zabbix frontend are on the same domain.
A page like `http://secure-zabbix.com/cms/page.html`, if placed into dashboards on `http://secure-zabbix.com/zabbix/`, will have full JS access to Zabbix.

##### Server/proxy

If stated as mandatory, the required software/library is strictly necessary.
Optional ones are needed for supporting some specific function.

| Requirement | Mandatory status | Description |
| --- | --- | --- |
| *libpcre2* | Yes | PCRE2 library is required for [Perl Compatible Regular Expression](https://en.wikipedia.org/wiki/Perl_Compatible_Regular_Expressions) (PCRE) support. PCRE2 v10.x is supported. |
| *libevent* | Required for inter-process communication. Version 2.0.10 or higher. |
| *libevent-pthreads* | Required for inter-process communication. |
| *libpthread* | Required for mutex and read-write lock support (could be part of libc). |
| *libresolv* | Required for DNS resolution (could be part of libc). |
| *libiconv* | Required for text encoding/format conversion (could be part of libc). Mandatory for Zabbix server on Linux. |
| *libz* | Required for compression support. |
| *libm* | Math library. Required by Zabbix server only. |
| *libmysqlclient* | One of | Required if MySQL is used. |
| *libmariadb* | Required if MariaDB is used. |
| *libpq5* | Required if PostgreSQL is used; *libpq5* version must match or be higher than the version of the PostgreSQL database used. |
| *libsqlite3* | Required if SQLite is used. Required for Zabbix proxy only. |
| *libOpenIPMI* | No | Required for IPMI support. Required for Zabbix server only. |
| *libssh2* or *libssh* | Required for [SSH checks](../config/items/itemtypes/ssh_checks.md#overview). Version 1.8.0 or higher (libssh2); 0.9.0 or higher (libssh). |
| *libcurl* | Required for the following features: - [Web monitoring](../web_monitoring.md), [VMware monitoring](../vm_monitoring.md), and [HTTP agent](../config/items/itemtypes/http.md) items (for all: version 7.19.1 or higher); - Zabbix agent [web.page.\*](../config/items/itemtypes/zabbix_agent.md#web.page.get) items (version 7.19.1 or higher; see also [agent](#agent) requirements); - [SMTP authentication](../config/notifications/media/email.md#configuration) (Basic: version 7.20.0 or higher; OAuth: version 7.33 or higher; see also [frontend](#frontend) requirements); - [Elasticsearch](../appendix/install/elastic_search_setup.md) (version 7.28.0 or higher); - [Telemetry query](../config/items/itemtypes/telemetry_query.md) items (version 7.28.0 or higher).  Version 7.28.0 or higher for all features is recommended. To use upgraded cURL features for `web.page.*` items, restart Zabbix server/proxy. For SMTP authentication, use the `libcurl-full` package at runtime. |
| *libxml2* | Required for [VMware monitoring](../vm_monitoring.md) and XML XPath preprocessing. |
| *net-snmp* | Required for SNMP support. Version 5.3.0 or higher.  Support of strong encryption protocols (AES192/AES192C, AES256/AES256C) is available starting with net-snmp library 5.8; on RHEL 8+ based systems it is recommended to use net-snmp 5.8.15 or later. |
| *libunixodbc* | Required for [database monitoring](../config/items/itemtypes/odbc_checks.md). |
| *libgnutls* or *libopenssl* | Required when using [encryption](../security.md#compiling-zabbix-with-encryption-support). Minimum versions: *libgnutls* - 3.1.18, *libopenssl* - 3.5.0. |
| *libldap* | Required for LDAP support. |
| *fping* | Required for [ICMP ping items](../config/items/itemtypes/simple_checks.md#icmp-pings). |
| *c-ares* | Required for asynchronous DNS resolution if Zabbix is configured with `--with-ares` option. Otherwise, *libevent* will be used. Minimum version: 1.16.0. Full functionality, including DNS query caching and failover (query cache enabled by default), requires c-ares 1.27.0 or later. On systems where c-ares is provided by the OS package, make sure the installed runtime library exposes the resolver features required for DNS caching and failover. |
| *g++* | C++ compiler. Required to compile Zabbix proxy with the `--with-apm` option. |
| *gRPC* | Required for [APM](../concepts/proxy/distributed_monitoring.md#adding-proxies) support on Zabbix proxy. Required libraries: *grpc++*, *grpc*, *gpr*. The `grpc_cpp_plugin` utility is also required to compile Zabbix proxy.  The required version is available in the standard package repositories of these operating systems: - Ubuntu 23.04 or later; - Debian 12 (Bookworm) or later; - Alpine Linux 3.15 or later; - RHEL, Rocky Linux, CentOS Stream 9 or later (only from the [EPEL](https://docs.fedoraproject.org/en-US/epel/) repository); - Fedora X or later. On older operating system versions, *gRPC* must be built from source. |
| *protobuf* | Required for [APM](../concepts/proxy/distributed_monitoring.md#adding-proxies) support on Zabbix proxy. The `protoc` compiler is also required to compile Zabbix proxy. |
| *Abseil* | Required for [APM](../concepts/proxy/distributed_monitoring.md#adding-proxies) support on Zabbix proxy. Required libraries: *absl\_synchronization*, *absl\_base*. Usually installed together with *gRPC*. |

We do not recommend using *libgnutls* or *libopenssl* versions that no longer receive security updates. Operating system vendors may provide security updates for the library versions in their packages longer than the library developers do (for OpenSSL, see the [OpenSSL release strategy](https://openssl-library.org/policies/releasestrat/)).

##### Agent

| Requirement | Mandatory status | Description |
| --- | --- | --- |
| *libpcre2* | Yes | PCRE2 library is required for [Perl Compatible Regular Expression](https://en.wikipedia.org/wiki/Perl_Compatible_Regular_Expressions) (PCRE) support. PCRE2 v10.x is supported. Required for log monitoring. Also required on Windows. |
| *libpthread* | Required for mutex and read-write lock support (could be part of libc). Not required on Windows. |
| *libresolv* | Required for DNS resolution (could be part of libc). Not required on Windows. |
| *libiconv* | Required for text encoding/format conversion to UTF-8 in log items, file content, file regex and regmatch items (could be part of libc). Not required on Windows. |
| *libgnutls* or *libopenssl* | No | Required if using [encryption](../security.md#compiling-zabbix-with-encryption-support). Minimum versions: *libgnutls* - 3.1.18, *libopenssl* - 3.5.0. |
| *libldap* | Required if LDAP is used. Not supported on Windows. |
| *libcurl* | Required for extended support of Zabbix agent [web.page.\*](../config/items/itemtypes/zabbix_agent.md#web.page.get) items. Without libcurl, basic functionality is available (e.g., web.page.get[<http://example.com>]). With libcurl, the agent supports additional features, such as HTTP URLs with credentials (e.g., [http://user:[email protected]](http://user:password@example.com)) and HTTPS URLs. Version 7.19.1 or higher is required (7.28.0 or higher is recommended). To use upgraded cURL features, restart Zabbix agent. |
| *libmodbus* | Only required if Modbus monitoring is used. Version 3.0 or higher. |

##### Agent 2

| Requirement | Mandatory status | Description |
| --- | --- | --- |
| *Go* | Yes | Required to build Zabbix agent 2 and its plugins from source. Go 1.25 or later is supported. See [go.dev](https://go.dev/doc/install) for installation instructions. Go libraries used by Zabbix agent 2 and its plugins are listed in the Zabbix Git repository (libraries marked as `indirect` in the repository are dependencies of other required libraries): - [Zabbix agent 2](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/src/go/go.mod) - [Plugin support](https://git.zabbix.com/projects/AP/repos/plugin-support/browse/go.mod) - [PostgreSQL](https://git.zabbix.com/projects/AP/repos/postgresql/browse/go.mod) - [MongoDB](https://git.zabbix.com/projects/AP/repos/mongodb/browse/go.mod) - [MSSQL](https://git.zabbix.com/projects/AP/repos/mssql/browse/go.mod) - [Ember+](https://git.zabbix.com/projects/AP/repos/ember-plus/browse/go.mod) - [NVIDIA GPU](https://git.zabbix.com/projects/AP/repos/nvidia-gpu/browse/go.mod) - [Example plugin](https://git.zabbix.com/projects/AP/repos/example/browse/go.mod) |
| *libpcre2* | Yes | PCRE2 library is required for [Perl Compatible Regular Expression](https://en.wikipedia.org/wiki/Perl_Compatible_Regular_Expressions) (PCRE) support. PCRE2 v10.x is supported. Required for log monitoring. Also required on Windows. |
| *libopenssl* | No | Required when using encryption. OpenSSL 3.5.0 or later is required on UNIX platforms. The OpenSSL library must have PSK support enabled. LibreSSL is not supported. |

##### Web service

The latest stable version of Google Chrome is supported for generating scheduled reports using the Zabbix web service.

The required Go version for building the web service matches the one used for [Zabbix agent 2](#agent-2).

##### MCP server

The required Go version for building the MCP server is Go 1.25 or later.
See [go.dev](https://go.dev/doc/install) for installation instructions.

The MCP server is officially supported on Linux only.
Connecting MCP clients must support the Streamable HTTP transport; see [Zabbix MCP server](../concepts/mcp_server.md) for details.

##### Java gateway

If you obtained Zabbix from the source repository or an archive, then the necessary dependencies are already included in the source tree.

If you obtained Zabbix from your distribution's package, then the necessary dependencies are already provided by the packaging system.

In both cases above, the software is ready to be used and no additional downloads are necessary.

If, however, you wish to provide your versions of these dependencies (for instance, if you are preparing a package for some Linux distribution), below is the list of library versions that Java gateway is known to work with.
Zabbix may work with other versions of these libraries, too.

The following table lists JAR files that are currently bundled with Java gateway in the original code:

| Library | Mandatory status | Bundled version | Comments |
| --- | --- | --- | --- |
| [android-json](https://mvnrepository.com/artifact/com.vaadin.external.google/android-json) | Yes | 4.3r1 | JSON (JavaScript Object Notation) is a lightweight data-interchange format. This is the `org.json` compatible Android implementation extracted from the Android SDK. |
| [logback-classic](https://mvnrepository.com/artifact/ch.qos.logback/logback-classic) | 1.5.25 |  |
| [logback-core](https://mvnrepository.com/artifact/ch.qos.logback/logback-core) | 1.5.25 |  |
| [slf4j-api](https://mvnrepository.com/artifact/org.slf4j/slf4j-api) | 2.0.16 |  |

The Java gateway can be built using either Oracle Java or open source OpenJDK (version 8 or newer).
Packages provided by Zabbix are compiled using OpenJDK.
The following table lists OpenJDK packages used for building Zabbix packages by distribution:

| Distribution | OpenJDK package |
| --- | --- |
| AlmaLinux 10 | `java-21-openjdk-devel` (amd64, arm64: 21.0.12.0.8-1.2) |
| AlmaLinux 9 | `java-17-openjdk-devel` (amd64, arm64: 17.0.15.0.6-2) |
| AlmaLinux 8 | `java-1.8.0-openjdk-devel` (amd64: 1.8.0.332.b09-2; arm64: 1.8.0.382.b05-2) |
| Amazon Linux 2023 | `java-22-amazon-corretto-devel` (amd64, arm64: 22.0.2+9-1) |
| CentOS Stream 10 | `java-21-openjdk-devel` (amd64, arm64: 21.0.11.0.10-2) |
| CentOS Stream 9 | `java-17-openjdk-devel` (amd64, arm64: 17.0.15.0.6-2) |
| CentOS Stream 8 | `java-1.8.0-openjdk-devel` (amd64, arm64: 1.8.0.362.b08-3) |
| CentOS 7 | `java-1.8.0-openjdk-devel` (amd64: 1.8.0.282.b08-1) |
| Debian 13 | `default-jdk-headless` (amd64, arm64: 2:1.21-76) |
| Debian 12 | `default-jdk-headless` (amd64, arm64: 2:1.17-74) |
| Debian 11 | `default-jdk-headless` (amd64: 2:1.11-72) |
| OpenSUSE Leap 16 | `java-21-openjdk-devel` (amd64, arm64: 21.0.11.0-160000.2.1) |
| OpenSUSE Leap 15 | `java-17-openjdk-devel` (amd64: 17.0.5.0-150400.3.9.3; arm64: 17.0.8.0-150400.3.27.1) |
| Oracle Linux 10 | `java-21-openjdk-devel` (amd64, arm64: 21.0.11.0.10-2.0.1) |
| Oracle Linux 9 | `java-17-openjdk-devel` (amd64, arm64: 17.0.15.0.6-2.0.1) |
| Oracle Linux 8 | `java-1.8.0-openjdk-devel` (amd64: 1.8.0.372.b07-4.0.1); `java-11-openjdk-devel` (arm64: 11.0.20.0.8-3.0.1) |
| Oracle Linux 7 | `java-1.8.0-openjdk-devel` (amd64: 1.8.0.282.b08-1) |
| Raspberry Pi OS 13 | `default-jdk-headless` (arm64, armhf: 2:1.21-76) |
| Raspberry Pi OS 12 | `default-jdk-headless` (arm64, armhf: 2:1.17-74) |
| Raspberry Pi OS 11 | `default-jdk-headless` (arm64: 2:1.11-72; armhf: 2:1.11-72+b4) |
| RHEL 10 | `java-21-openjdk-devel` (amd64, arm64: 21.0.12.0.8-1.2) |
| RHEL 9 | `java-17-openjdk-devel` (amd64, arm64: 17.0.15.0.6-2) |
| RHEL 8 | `java-1.8.0-openjdk-devel` (amd64: 1.8.0.372.b07-4; arm64: 1.8.0.382.b05-2) |
| RHEL 7 | `java-1.8.0-openjdk-devel` (amd64: 1.8.0.282.b08-1) |
| Rocky Linux 10 | `java-21-openjdk-devel` (amd64, arm64: 21.0.12.0.8-1.2) |
| Rocky Linux 9 | `java-17-openjdk-devel` (amd64, arm64: 17.0.15.0.6-2) |
| Rocky Linux 8 | `java-1.8.0-openjdk-devel` (amd64: 1.8.0.372.b07-4; arm64: 1.8.0.382.b05-2) |
| SLES 16 | `java-21-openjdk-devel` (amd64, arm64: 21.0.11.0-160000.1.1) |
| SLES 15 | `java-17-openjdk-devel` (amd64: 17.0.5.0-150400.3.9.3; arm64: 17.0.8.0-150400.3.27.1) |
| Ubuntu 26.04 | `default-jdk-headless` (amd64, arm64: 2:1.25-77) |
| Ubuntu 24.04 | `default-jdk-headless` (amd64, arm64: 2:1.21-75+exp1) |
| Ubuntu 22.04 | `default-jdk-headless` (amd64, arm64: 2:1.11-72build2) |
| Ubuntu 20.04 | `default-jdk-headless` (amd64, arm64: 2:1.11-72) |

##### Bridge adapter

Zabbix bridge adapter has no special software requirements, but requires:

- A [synchronized](#time-synchronization) system clock; otherwise, Zabbix Bridge may reject access token requests from the bridge adapter.
- Outgoing internet access to Zabbix Bridge (TCP 443); see [Network connections](../concepts/bridge_adapter.md#network-connections).

#### Default ports

The following list contains ports that Zabbix components may use in a default configuration:

| Zabbix component | Protocol and port | Connection initiated by |
| --- | --- | --- |
| Zabbix agent | TCP 10050 | Zabbix server or Zabbix proxy (passive checks only) |
| Zabbix agent 2 | TCP 10050 | Zabbix server or Zabbix proxy (passive checks only) |
| Zabbix server | TCP 10051 | Active Zabbix agents, active Zabbix proxy, Zabbix sender, Zabbix frontend |
| Zabbix proxy | TCP 10051 | Active Zabbix agents, Zabbix sender, Zabbix server (passive proxy only) |
| Zabbix Java gateway | TCP 10052 | Zabbix server or proxy |
| Zabbix web service | TCP 10053 | Zabbix server |
| Zabbix MCP server | TCP 8443 | MCP clients (AI agents) |
| Zabbix frontend | TCP 80 | Web browsers, Zabbix web service (scheduled reports), API clients, Zabbix bridge adapter |
| TCP 443 |
| SNMP traps (snmptrapd) | UDP 162 | SNMP devices |
| Zabbix bridge adapter | TCP 10054 | Zabbix server |
| [Zabbix Bridge](../concepts/bridge_adapter.md#network-connections) (hosted by Zabbix) | TCP 443 | Zabbix bridge adapter, Zabbix mobile app |

Open only the ports required by the components you actually run, and restrict each firewall rule to the specific hosts that need to connect (for example, allow port 10050 only from the Zabbix server or proxy, not from any address).
Do not expose Zabbix ports directly to the internet.  
Before opening ports, harden the installation: enable [encryption](../security/cryptography.md) between components, restrict allowed hosts in component configuration files, and review the [security best practices](../security/best_practices.md).

#### Database size

Zabbix configuration data require a fixed amount of disk space and do not grow much.

Zabbix database size mainly depends on these variables, which define the amount of stored historical data:

- Number of processed values per second

This is the average number of new values Zabbix server receives every second.
For example, if we have 3000 items for monitoring with a refresh rate of 60 seconds, the number of values per second is calculated as 3000/60 = **50**.

It means that 50 new values are added to Zabbix database every second.

- Housekeeper settings for history

Zabbix keeps values for a fixed period of time, normally several weeks or months.
Each new value requires a certain amount of disk space for data and index.

So, if we would like to keep 30 days of history and we receive 50 values per second, the total number of values will be around (**30**\*24\*3600)\* **50** = 129.600.000, or about 130M of values.

Depending on the database engine used, type of received values (floats, integers, strings, log files, etc), the disk space for keeping a single value may vary from 40 bytes to hundreds of bytes.
Normally it is around 90 bytes per value for numeric items**2**.
In our case, it means that 130M of values will require 130M \* 90 bytes = **10.9GB** of disk space.

The size of text/log item values is impossible to predict exactly, but you may expect around 500 bytes per value.

- Housekeeper setting for trends

Zabbix keeps a 1-hour max/min/avg/count set of values for each item in the table **trends**.
The data is used for trending and long period graphs.
The one hour period cannot be customized.

Zabbix database, depending on the database type, requires about 90 bytes per each total.
Suppose we would like to keep trend data for 5 years.
Values for 3000 items will require 3000\*24\*365\* **90** = **2.2GB** per year, or **11GB** for 5 years.

- Housekeeper settings for events

Each Zabbix event requires approximately 250 bytes of disk space**1**.
It is hard to estimate the number of events generated by Zabbix daily.
In the worst-case scenario, we may assume that Zabbix generates one event per second.

For each recovered event, an event\_recovery record is created.
Normally most of the events will be recovered so we can assume one event\_recovery record per event.
That means additional 80 bytes per event.

Optionally events can have tags, each tag record requiring approximately 100 bytes of disk space**1**.
The number of tags per event (#tags) depends on configuration.
So each will need an additional #tags \* 100 bytes of disk space.

It means that if we want to keep 3 years of events, this would require 3\*365\*24\*3600\* (250+80+#tags\*100) = **~30GB**+#tags\*\~9GB disk space**2**.

**1** More when having non-ASCII event names, tags and values.  
**2** The size approximations are based on MySQL and might be different for other databases.

The table contains formulas that can be used to calculate the disk space required for Zabbix system:

| Parameter | Formula for required disk space (in bytes) |
| --- | --- |
| *Zabbix configuration* | Fixed size. Normally 10MB or less. |
| *History* | days\*(items/refresh rate)\*24\*3600\*bytes items : number of items days : number of days to keep history refresh rate : average refresh rate of items bytes : number of bytes required to keep single value, depends on database engine, normally ~90 bytes. |
| *Trends* | days\*(items/3600)\*24\*3600\*bytes items : number of items days : number of days to keep history bytes : number of bytes required to keep single trend, depends on the database engine, normally ~90 bytes. |
| *Events* | days\*events\*24\*3600\*bytes events : number of event per second. One (1) event per second in worst-case scenario. days : number of days to keep history bytes : number of bytes required to keep single event, depends on the database engine, normally ~330 + average number of tags per event \* 100 bytes. |

So, the total required disk space can be calculated as:

**Configuration + History + Trends + Events**

The disk space will NOT be used immediately after Zabbix installation.
Database size will grow then it will stop growing at some point, which depends on housekeeper settings.

#### Time synchronization

It is very important to have precise system time on the server with Zabbix running.
[ntpd](http://www.ntp.org/) is the most popular daemon that synchronizes the host's time with the time of other machines.
It's strongly recommended to maintain synchronized system time on all systems
Zabbix components are running on.
