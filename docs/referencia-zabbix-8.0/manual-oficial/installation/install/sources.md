<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/installation/install/sources | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/installation/install/sources> · Zabbix 8.0 · capturado em 2026-12-18

# Installation from sources

You can get the very latest version of Zabbix by compiling it from the sources.
See also [Getting Zabbix source code](#getting-zabbix-source-code).

A step-by-step tutorial for installing Zabbix from the sources is provided here.

#### Installing Zabbix daemons

##### 1 Download the source archive

Go to the [Zabbix download page](https://www.zabbix.com/download_sources) and download the source archive.
Once downloaded, extract the sources, by running:

```
tar -zxvf zabbix-8.0.0.tar.gz
```

Make sure the archive filename in the command matches the name of the downloaded file.

##### 2 Create user account

All Zabbix daemon processes run under unprivileged system users.
If a Zabbix daemon is started from an unprivileged user account, it will continue running as that user.

In the default configuration, if a daemon is started as `root`, it will switch to the `zabbix` user account, which must be present.
To create a `zabbix` system user and group, run the commands listed below.

RedHat-based system:

```
groupadd --system zabbix
useradd --system -g zabbix -d /var/lib/zabbix -s /sbin/nologin -c "Zabbix Monitoring System" zabbix
```

Debian-based system:

```
addgroup --system --quiet zabbix
adduser --quiet --system --disabled-login --ingroup zabbix --home /var/lib/zabbix --no-create-home zabbix
```

There is no need to create a separate user account for Zabbix frontend.

###### Security recommendation

If the Zabbix [server](../../concepts/server.md) and [agent](../../concepts/agent.md) run on the same machine, it is recommended to run them under **separate user accounts**.
Running both as the same user allows the agent to access the server's configuration file, which could expose sensitive informationâsuch as the database passwordâto any Admin-level user in Zabbix.

Running Zabbix as `root`, `bin`, or any other account with special rights is a security risk.

###### Home directory (optional)

Zabbix processes do not require a home directory, so creating one is generally not recommended.
However, if you need functionality that requires a home directory (for example, storing MySQL credentials in $HOME/.my.cnf), you can create it using the commands listed below:

```
mkdir -m u=rwx,g=rwx,o= -p /var/lib/zabbix
chown zabbix:zabbix /var/lib/zabbix
```

##### 3 Create Zabbix database

For Zabbix [server](../../concepts/server.md) and [proxy](../../concepts/proxy.md) daemons, as well as Zabbix frontend, a database is required.
It is not needed to run Zabbix [agent](../../concepts/agent.md).

SQL [scripts are provided](../../appendix/install/db_scripts.md) for creating database schema and inserting the dataset.
Zabbix proxy database needs only the schema while Zabbix server database requires also the dataset on top of the schema.

Having created a Zabbix database, proceed to the following steps of compiling Zabbix.

##### 4 Configure the sources

C99 with GNU extensions is required for building Zabbix server, Zabbix proxy or Zabbix agent.
This version can be explicitly specified by setting CFLAGS="-std=gnu99":

```
export CFLAGS="-std=gnu99"
```

If installing from [Zabbix Git repository](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse),
it is required to run first:

`./bootstrap.sh`

When configuring the sources for a Zabbix server or proxy, you must specify the database type to be used.
Only one database type can be compiled with a server or proxy process at a time.

To see all of the supported configuration options, inside the extracted Zabbix source directory run:

```
./configure --help
```

To configure the sources for a Zabbix server and agent, you may run something like:

```
./configure --enable-server --enable-agent --with-mysql --enable-ipv6 --with-net-snmp --with-libcurl --with-libxml2 --with-openipmi --with-ares
```

To configure the sources for a Zabbix server (with PostgreSQL etc.), you may run:

```
./configure --enable-server --with-postgresql --with-net-snmp
```

To configure the sources for a Zabbix proxy (with SQLite etc.), you may run:

```
./configure --prefix=/usr --enable-proxy --with-net-snmp --with-sqlite3 --with-ssh2
```

To configure the sources for a Zabbix agent, you may run:

```
./configure --enable-agent
```

or, for Zabbix agent 2:

```
./configure --enable-agent2
```

A [supported Go version](../requirements.md#agent-2) must be installed to build Zabbix agent 2.

Notes on compilation options:

- `--enable-agent` - compiles Zabbix agent, as well as [Zabbix get](../../concepts/get.md) and [Zabbix sender](../../concepts/sender.md) command-line utilities.
- --with-libcurl`- required for virtual machine monitoring, SMTP authentication,`web.page.\*` [Zabbix agent items](../../config/items/itemtypes/zabbix_agent.md), and [telemetry query](../../config/items/itemtypes/telemetry_query.md) items.
  See also: [Requirements](../requirements.md#serverproxy) (libcurl).
- `--with-libxml2` - required for virtual machine monitoring.
- `--with-libpcre2[=DIR]` - Zabbix always compiles with the PCRE2 library; this option only allows you to specify a custom PCRE2 installation path.
- `--with-mysql=/path/to/mysql_config` - specifies the path to a particular MySQL client library configuration.
  Useful when multiple versions of MySQL or MariaDB are installed.
- `--enable-static` - statically links libraries (not supported on [Solaris](https://docs.oracle.com/cd/E18659_01/html/821-1383/bkajp.html)).
  Use this if you plan to distribute compiled binaries to systems without the required libraries.
  Not recommended when building Zabbix server.
  To build the server statically, a static version of every external library is required.
  The configure script does not check for this automatically.
- `--with-stacksize=<value>` - sets the per-thread stack size in kilobytes (e.g., `--with-stacksize=512`).
  You can increase this value if Zabbix crashes or freezes due to stack overflows (e.g., during [preprocessing](../../config/items/preprocessing.md) on systems with low default thread stack limits).
- `--with-apm` (use only with `--enable-proxy`) - required for [application performance monitoring (APM)](../../concepts/proxy/distributed_monitoring.md#adding-proxies) on Zabbix proxy.
  See also: [Requirements](../requirements.md#serverproxy) (g++, gRPC, protobuf, Abseil).

If `./configure` fails due to missing libraries or other issues, please check the `config.log` file for detailed error information.

For example, if `libssl` is missing, the immediate error message may be misleading:

```default
checking for main in -lmysqlclient... no
configure: error: Not found mysqlclient library
```

In this case, `config.log` reveals the actual cause:

```default
/usr/bin/ld: cannot find -lssl
/usr/bin/ld: cannot find -lcrypto
```

See also:

- [Compiling Zabbix with encryption support](../../security.md#compiling-zabbix-with-encryption-support)
- Known [compilation issues](sources.md#compilation-issues)

##### 5 Make and install everything

If installing from [Zabbix Git repository](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse), it is required to run first:

`make dbschema`

```
make install
```

This step should be run as a user with sufficient permissions (commonly 'root', or by using `sudo`).

Running `make install` will by default install the daemon binaries (`zabbix_server`, `zabbix_agentd`, `zabbix_proxy`) in `/usr/local/sbin` and the client binaries (`zabbix_get`, `zabbix_sender`) in `/usr/local/bin`.

To specify a different location than `/usr/local`, use a `--prefix` key in the previous step of configuring sources, for example, `--prefix=/home/zabbix`.
In this case daemon binaries will be installed under `<prefix>/sbin`, while utilities under `<prefix>/bin`.
Man pages will be installed under `<prefix>/share`.

##### 6 Review and edit configuration files

By default, `make install` places the configuration files in `/usr/local/etc` (or in `<prefix>/etc` if you specified `--prefix`).

- edit the Zabbix [agent configuration file](../../concepts/agent.md#configuration-file) (`zabbix_agentd.conf`).

You need to configure this file for every host with `zabbix_agentd` installed.

You must specify the Zabbix server **IP address** in the file.
Connections from other hosts will be denied.

- edit the Zabbix [server configuration file](../../concepts/server.md#configuration-file) (`zabbix_server.conf`).

You must specify the database name, user and password (if using any).

The rest of the parameters will suit you with their defaults if you have a small installation (up to ten monitored hosts).
You should change the default parameters if you want to maximize the performance of Zabbix server (or proxy) though.

- if you have installed a Zabbix proxy, edit the [proxy configuration file](../../concepts/proxy.md#configuration-file) (`zabbix_proxy.conf`).

You must specify the server IP address and proxy hostname (must be known to the server), as well as the database name, user and password (if using any).

With SQLite the full path to database file must be specified; DB user and password are not required.

##### 7 Start up the daemons

Run `zabbix_server` on the server side.

```
zabbix_server
```

Make sure that your system allows allocation of 36MB (or a bit more) of shared memory; otherwise, the server may not start and you will see "Cannot allocate shared memory for <type of cache>." in the server log file.
This may happen on FreeBSD, Solaris 8.

Run `zabbix_agentd` on all the monitored machines.

```
zabbix_agentd
```

Make sure that your system allows allocation of 2MB of shared memory; otherwise, the agent may not start and you will see "Cannot allocate shared memory for collector." in the agent log file.
This may happen on Solaris 8.

If you have installed Zabbix proxy, run `zabbix_proxy`.

```
zabbix_proxy
```

#### Installing Zabbix web interface

##### Copying PHP files

Zabbix frontend is written in PHP, so to run it a PHP supported webserver is needed.
Installation is done by simply copying the PHP files from the ui directory to the webserver HTML documents directory.

Common locations of HTML documents directories for Apache web servers include:

- `/usr/local/apache2/htdocs` (default directory when installing Apache from source)
- `/srv/www/htdocs` (OpenSUSE, SLES)
- `/var/www/html` (Debian, Ubuntu, Fedora, RHEL)

It is recommended to use a subdirectory instead of the HTML root.
To create a subdirectory and copy Zabbix frontend files into it, execute the following commands, replacing the <htdocs> with actual directory:

```
mkdir <htdocs>/zabbix
cd ui
cp -a . <htdocs>/zabbix
```

If planning to use any other language than English, see [Installation of additional frontend languages](../../web_interface/locales.md) for instructions.

##### Installing frontend

Please see [Web interface installation](../frontend.md) page for information about Zabbix frontend installation wizard.

#### Installing Zabbix agent 2 loadable plugins

Installing Zabbix agent 2 loadable plugins is only required if you want to monitor targets not covered by built-in plugins (e.g., MongoDB servers or clusters, PostgreSQL and its forks, etc.).
See the full list of [loadable plugins](../../concepts/agent2/loadable_plugins.md) and [built-in plugins](../../concepts/agent2/builtin_plugins.md).

Before installing a plugin, please check its README file.
It may contain specific requirements and installation instructions.

To install from sources, first [download](https://cdn.zabbix.com/zabbix-agent2-plugins/sources/) and extract the loadable plugin source archive.

To compile the plugin, navigate to the extracted plugin directory and run `make`:

```
make
```

A [supported Go version](../requirements.md#agent-2) must be installed to build Zabbix agent 2 loadable plugins.

The plugin executable may be placed anywhere as long as it is loadable by Zabbix agent 2.
Specify the path to the plugin binary in the plugin configuration file, e.g., in `postgresql.conf` for the [PostgreSQL](../../concepts/agent2/agent2_params_plugin/postgresql_plugin.md) plugin:

```default
Plugins.PostgreSQL.System.Path=/path/to/executable/zabbix-agent2-plugin-postgresql
```

The path to the plugin configuration file must be specified in the `Include` parameter of the Zabbix agent 2 configuration file:

```default
Include=/path/to/plugin/configuration/file/postgresql.conf
```

Proceed to [setup](../../concepts/agent2/agent2_params_plugin.md#plugin-configuration-principles) for more details on configuring plugins.

Loadable plugins provided by Zabbix use simple makefiles with the following build targets:

- `make` - build the plugin
- `make clean` - delete all files that are created by building the plugin
- `make check` - run self-tests (requires a real monitoring target, e.g., a PostgreSQL database)
- `make style` - check Go code style with `golangci-lint`
- `make format` - format Go code with `go fmt`
- `make dist` - create a source archive including all dependencies

#### Installing Java gateway

It is required to install Java gateway only if you want to monitor JMX applications.
Java gateway is lightweight and does not require a database.

To install from sources, first [download](sources.md#1-download-the-source-archive) and extract the source archive.

To compile Java gateway, run the `./configure` script with `--enable-java` option.
It is recommended that you specify the `--prefix` option to request installation path other than the default /usr/local, because installing Java gateway will create a whole directory tree, not just a single executable.

```
./configure --enable-java --prefix=$PREFIX
```

To compile and package Java gateway into a JAR file, run `make`.
Note that for this step you will need `javac` and `jar` executables in your path.

```
make
```

Now you have a zabbix-java-gateway-$VERSION.jar file in `src/zabbix_java/bin`.
If you are comfortable with running Java gateway from `src/zabbix_java` in the distribution directory, then you can proceed to instructions for configuring and running [Java gateway](../../concepts/java/from_sources.md#overview-of-files).
Otherwise, make sure you have enough privileges and run `make install`.

```
make install
```

Proceed to [setup](../../concepts/java/from_sources.md) for more details on configuring and running Java gateway.

#### Installing Zabbix web service

Installing Zabbix web service is only required if you want to use [scheduled reports](../../web_interface/frontend_sections/reports/scheduled.md).

To install from sources, first [download](sources.md#1-download-the-source-archive) and extract the source archive.

To compile Zabbix web service, run the `./configure` script with `--enable-webservice` option.

A [supported Go version](../requirements.md#agent-2) must be installed to build Zabbix web service.

Run `zabbix_web_service` on the machine, where the web service is installed:

```
zabbix_web_service
```

Proceed to [setup](../../appendix/install/web_service.md) for more details on configuring Scheduled reports generation.

#### Installing Zabbix MCP server

To install from sources, first [download](sources.md#1-download-the-source-archive) and extract the source archive.

To compile Zabbix MCP server, run the following command in the MCP server source directory:

```
make build
```

A [supported Go version](../requirements.md#mcp-server) must be installed to build Zabbix MCP server.

To report a specific version in the output of `zabbix_mcp_server -V` and in the `User-Agent` of Zabbix API requests, set the `VERSION` variable, for example, `make build VERSION=8.0.0`.

To install the binary to `/usr/local/sbin` and the example configuration file to `/etc/zabbix`, run:

```
sudo make install
```

Edit the configuration file `/etc/zabbix/zabbix_mcp_server.conf` and set at least the following [parameters](../../concepts/mcp_server/mcp_server_params.md):

- `FrontendURL` - the Zabbix API URL, ending with `api_jsonrpc.php`;
- `AllowedIP` - the addresses of MCP clients that are allowed to connect.

To encrypt connections from MCP clients, set `TLSAccept=cert` and specify `TLSCertFile` and `TLSKeyFile`, or run the MCP server behind a trusted reverse proxy that handles TLS.

If the `zabbix` user does not exist (for example, if only the MCP server is installed on the machine), create it as described in [Create user account](#2-create-user-account).

Validate the configuration file and start `zabbix_mcp_server`:

```
zabbix_mcp_server -c /etc/zabbix/zabbix_mcp_server.conf -T
zabbix_mcp_server -c /etc/zabbix/zabbix_mcp_server.conf
```

Proceed to [MCP server](../../concepts/mcp_server.md) for more details on configuring the server and connecting MCP clients.

#### Getting Zabbix source code

There are several ways of getting Zabbix source code:

- You can [download](https://www.zabbix.com/download_sources) the released stable versions from the official Zabbix website
- You can [download](https://www.zabbix.com/developers) nightly builds from the official Zabbix website developer page
- You can get the latest development version from the Git source code repository system:
  - The primary location of the full repository is at <https://git.zabbix.com/scm/zbx/zabbix.git>
  - Master and supported releases are also mirrored to Github at <https://github.com/zabbix/zabbix>

A Git client must be installed to clone the repository.
The official commandline Git client package is commonly called **git** in distributions.
To install, for example, on Debian/Ubuntu, run:

```
sudo apt-get update
sudo apt-get install git
```

To grab all Zabbix source, change to the directory you want to place the code in and execute:

```
git clone https://git.zabbix.com/scm/zbx/zabbix.git
```

#### Compilation issues

These are the known issues regarding Zabbix compilation from sources.
For all other cases, see the [Known issues](../known_issues.md) page.

##### Library in a non-standard location

Zabbix allows you to specify a library located in a non-standard location.
In the example below, Zabbix will run `curl-config` from the specified non-standard location and use its output to determine the correct libcurl to use.

```
./configure --enable-server --with-mysql --with-libcurl=/usr/local/bin/curl-config
```

This will work if it is the only libcurl installed in the system, but might not if there is another libcurl installed in a standard location (by the package manager, for example).
Such is the case when you need a newer version of the library for Zabbix and the older one for other applications.

Therefore, specifying a component in a non-standard location will not always work when the same component also exists in a standard location.

For example, if you use a newer libcurl installed in `/usr/local` with the libcurl package still installed, Zabbix might pick up the wrong one and compilation will fail:

```default
/usr/bin/ld: ../../src/libs/zbxhttp/libzbxhttp.a(http.o): in function 'zbx_http_convert_to_utf8':
/tmp/zabbix-master/src/libs/zbxhttp/http.c:957: undefined reference to 'curl_easy_header'
collect2: error: ld returned 1 exit status
```

Here, the function `curl_easy_header()` is not available in the older `/usr/lib/x86_64-linux-gnu/libcurl.so`, but is available in the newer `/usr/local/lib/libcurl.so`.

The problem lies with the order of linker flags, and one solution is to specify the full path to the library in an LDFLAGS variable:

```
LDFLAGS="-Wl,--no-as-needed /usr/local/lib/libcurl.so" ./configure --enable-server --with-mysql --with-libcurl=/usr/local/bin/curl-config
```

Note the `-Wl,--no-as-needed` option which might be needed on some systems (see also: default linking options on [Debian-based](https://wiki.debian.org/ToolChain/DSOLinking) systems).

##### Stack size too small on some systems

If Zabbix crashes or freezes due to stack overflows, you can increase the per-thread stack size using the `--with-stacksize` option when [configuring the sources](sources.md#4-configure-the-sources).
This issue may occur on systems with low default thread stack limits, especially during [preprocessing](../../config/items/preprocessing.md), where multiple threads are created.

The following example sets the stack size to 512 KB per thread:

```
./configure --enable-server --with-mysql --with-stacksize=512
```

You can check the system thread stack limits at runtime using the `ulimit -s` command on Linux-based systems.
