<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/items/itemtypes/odbc_checks | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/items/itemtypes/odbc_checks> · Zabbix 8.0 · capturado em 2026-12-18

# Database monitor

#### Overview

The *Database monitor* item type in the Zabbix frontend is used for ODBC monitoring (ODBC checks).

ODBC is a C programming language middle-ware API for accessing database management systems (DBMS).
The ODBC concept was developed by Microsoft and later ported to other platforms.

Zabbix may query any database, which is supported by ODBC.
To do that, Zabbix does not directly connect to the databases, but uses the ODBC interface and drivers set up in ODBC.
This allows for more efficient monitoring of different databases for multiple purposes (for example, checking specific database queues, usage statistics, etc.).

Zabbix supports unixODBC, which is one of the most commonly used open source ODBC API implementations.

See also: [known issues](../../../installation/known_issues.md#odbc-checks) for ODBC checks.

#### Installing unixODBC

The recommended way of installing unixODBC is to use the Linux operating system default package repositories.
In the most popular Linux distributions, unixODBC is included in the package repository by default.
If packages are not available, the source files can be obtained at the unixODBC homepage: <http://www.unixodbc.org/download.html>.

To install unixODBC, use the package manager for the system of your choice:

```
# For Ubuntu/Debian systems:
apt install unixodbc unixodbc-dev

# For RedHat/Fedora-based systems:
dnf install unixODBC unixODBC-devel

# For SUSE-based systems:
zypper in unixODBC-devel
```

The `unixodbc-dev` or `unixODBC-devel` package is necessary to compile Zabbix with unixODBC support.
To enable ODBC support, Zabbix should be compiled with the following [configuration option](../../../installation/install/sources.md#4-configure-the-sources):

```
--with-unixodbc[=ARG] # Use ODBC driver against unixODBC package.
```

#### Installing unixODBC drivers

The unixODBC database driver should be installed for the database that will be monitored.
For a list of supported databases and drivers, see the unixODBC homepage: <http://www.unixodbc.org/drivers.html>.

In some Linux distributions, database drivers are included in package repositories.

##### MySQL

To install the MySQL unixODBC database driver, use the package manager for the system of your choice:

```
# For Ubuntu/Debian systems:
apt install odbc-mariadb

# For RedHat/Fedora-based systems:
dnf install mariadb-connector-odbc

# For SUSE-based systems:
zypper install mariadb-connector-odbc
```

To install the database driver without a package manager, please refer to [MySQL documentation](https://dev.mysql.com/downloads/connector/odbc/) for `mysql-connector-odbc`, or [MariaDB documentation](https://mariadb.com/kb/en/mariadb-connector-odbc/) for `mariadb-connector-odbc`.

##### PostgreSQL

To install the PostgreSQL unixODBC database driver, use the package manager for the system of your choice:

```
# For Ubuntu/Debian systems:
apt install odbc-postgresql

# For RedHat/Fedora-based systems:
dnf install postgresql-odbc

# For SUSE-based systems:
zypper install psqlODBC
```

To install the database driver without a package manager, please refer to [PostgreSQL documentation](https://www.postgresql.org/download/linux/).

##### Oracle

To install the unixODBC database driver, please refer to [Oracle documentation](https://www.oracle.com/database/technologies/releasenote-odbc-ic.html).

##### MSSQL

To install the MSSQL unixODBC database driver, use the package manager for the system of your choice:

```
# For Ubuntu/Debian systems:
apt install tdsodbc

# For RedHat/Fedora-based systems (EPEL packages: https://docs.fedoraproject.org/en-US/epel/):
dnf install epel-release
dnf install freetds

# For SUSE-based systems:
zypper install libtdsodbc0
```

To install the database driver without a package manager, please refer to [FreeTDS user guide](http://www.freetds.org/userguide/).

#### Configuring unixODBC

To configure unixODBC, you may need to edit or create the `odbcinst.ini` and `odbc.ini` files, as described below.

You can verify the location of these files by executing the following command:

```
odbcinst -j
```

The command result should contain information that is similar to the following:

```
unixODBC 2.3.9
DRIVERS............: /etc/odbcinst.ini
SYSTEM DATA SOURCES: /etc/odbc.ini
FILE DATA SOURCES..: /etc/ODBCDataSources
```

##### odbcinst.ini

The `odbcinst.ini` file lists the installed ODBC database drivers.

If this file does not exist, you may need to create it manually.

This file is not required if the driver is specified in the connection string as a path to the driver library.
For example, the following item connects to PostgreSQL without any entries in `odbcinst.ini` and `odbc.ini`: `db.odbc.select[pg_version,,"Driver=/usr/lib64/psqlodbcw.so;Servername=192.0.2.10;Port=5432;Database=zabbix;SSLmode=require"]`

```
[TEST_MYSQL]
Description=ODBC for MySQL
Driver=/usr/lib/libmyodbc5.so
FileUsage=1
```

| Parameter | Description |
| --- | --- |
| TEST\_MYSQL | Database driver name. |
| Description | Database driver description. |
| Driver | Database driver library location. |
| FileUsage | Determines whether the database driver supports connecting to a database server without the support for accessing local files (0); supports reading data from files (1); supports writing data to files (2). |
| Threading | Thread serialization level. Supported for PostgreSQL. Since 1.6, if the driver manager is built with thread support, you may add another driver entry. |

##### odbc.ini

The `odbc.ini` file is used to configure data sources.

This file is not required if the item uses a connection string that does not reference a data source (that is, does not contain `DSN=`).
In this case, all connection parameters must be specified in the connection string.

Do not use the `root` account for database monitoring.
Instead, create a dedicated database user with only the privileges your monitoring queries need (typically `SELECT` on the relevant schemas).
Use a strong, unique password for this user.

For example, in MySQL:

```
CREATE USER 'zbx_monitor'@'127.0.0.1' IDENTIFIED BY '<password>';
GRANT SELECT ON zabbix.* TO 'zbx_monitor'@'127.0.0.1';
```

In PostgreSQL, execute the following commands in the `psql` client as a superuser (for example, `sudo -u postgres psql`):

```
CREATE USER zbx_monitor WITH PASSWORD '<password>';
GRANT CONNECT ON DATABASE zabbix TO zbx_monitor;
\c zabbix
GRANT USAGE ON SCHEMA public TO zbx_monitor;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO zbx_monitor;
```

It is recommended to enable TLS whenever possible, and always enable it when the database server is not running on the local host.
The parameter name and values depend on the driver, for example `SSLMODE=REQUIRED` for MySQL Connector/ODBC or `SSLmode=require` for PostgreSQL (psqlODBC).
See your driver's documentation for the exact options.

Instead of storing the password in `odbc.ini`, you can enter it in the *Password* field when [configuring an item](#item-configuration-in-zabbix-frontend) (and, optionally, the user in *User name*).

Note that the list of supported parameters depends on the database driver (for example, Oracle databases use `ServerName` instead of `Server`, while PostgreSQL (psqlODBC) uses `Servername` and `Username` instead of `Server` and `User`).

The `odbc.ini` file for MySQL may contain the following parameters:

```
[TEST_MYSQL]
Description=MySQL Test Database
Driver=mysql
Server=127.0.0.1
User=zbx_monitor
Password=<password>
Port=3306
Socket=
Database=zabbix
```

| Parameter | Description |
| --- | --- |
| TEST\_MYSQL | Data source name (DSN). |
| Description | Data source description. |
| Driver | Database driver name (as specified in `odbcinst.ini`). |
| Server | Database server IP/DNS. |
| User | Database user for connection. |
| Password | Database user password. |
| Port | Database connection port. |
| Socket | Database connection socket. |
| Database | Database name. |

For other possible configuration parameter options, see [MySQL documentation](https://dev.mysql.com/doc/connector-odbc/en/connector-odbc-configuration-connection-parameters.html).

The `odbc.ini` file for PostgreSQL may contain additional parameters:

```
[TEST_PSQL]
Description=PostgreSQL Test Database
Driver=postgresql
Username=zbx_monitor
Password=<password>
Servername=127.0.0.1
Database=zabbix
Port=5432
ReadOnly=No
Protocol=8.0+
ShowOidColumn=No
FakeOidIndex=No
RowVersioning=No
ShowSystemTables=No
Fetch=Yes
BoolsAsChar=Yes
SSLmode=require
ConnSettings=
```

| Parameter | Description |
| --- | --- |
| Username | Database user for connection. |
| Servername | Database server IP/DNS. |
| ReadOnly | Specifies whether the database connection allows only read operations (`SELECT` queries) and restricts modifications (`INSERT`, `UPDATE`, and `DELETE` statements); useful for scenarios where data should remain unchanged. |
| Protocol | PostgreSQL backend protocol version (ignored when using SSL connections). |
| ShowOidColumn | Specifies whether to include Object ID (OID) in SQLColumns. |
| FakeOidIndex | Specifies whether to create a fake unique index on OID. |
| RowVersioning | Specifies whether to enable applications to detect if data has been modified by other users while you are attempting to update a row. Note that this parameter can speed up the update process, since, to update a row, every single column does not need to be specified in the `WHERE` clause. |
| ShowSystemTables | Specifies whether the database driver should treat system tables as regular tables in SQLTables; useful for accessibility, allowing visibility into system tables. |
| Fetch | Specifies whether the driver should automatically use declare cursor/fetch to handle `SELECT` statements and maintain a cache of 100 rows. |
| BoolsAsChar | Controls the mapping of Boolean types. If set to "Yes", Bools are mapped to `SQL_CHAR`; otherwise, they are mapped to `SQL_BIT`. |
| SSLmode | Specifies the SSL mode for the connection. Note that with `require`, the connection fails if the server does not support SSL. |
| ConnSettings | Additional settings sent to the backend on connection. |

If `odbc.ini` contains passwords, restrict access so that only the user running Zabbix server or Zabbix proxy can read it:

```
chown zabbix:zabbix /etc/odbc.ini
chmod 0600 /etc/odbc.ini
```

##### Testing ODBC connection

To test if the ODBC connection is working successfully, you can use the `isql` utility (included in the `unixODBC` package).

Specify `<user>` and `<password>` only if they are not stored in `odbc.ini`:

```
sudo -u zabbix isql -v <dsn> <user> '<password>'
+---------------------------------------+
| Connected!                            |
|                                       |
| sql-statement                         |
| help [tablename]                      |
| quit                                  |
|                                       |
+---------------------------------------+
```

#### Zabbix server or proxy in a container

The official Zabbix server and proxy Docker images include unixODBC but no database drivers.
To use database monitoring in a container, build a custom image based on the official one that installs the required driver, and add the `odbcinst.ini` and `odbc.ini` files to it.

For example, for Zabbix server (MySQL) on Ubuntu with the MariaDB driver:

```
FROM zabbix/zabbix-server-mysql:ubuntu-8.0-latest
USER root
RUN apt-get update && apt-get install -y --no-install-recommends odbc-mariadb
COPY odbcinst.ini odbc.ini /etc/
USER 1997
```

The official images run as a non-root user (UID 1997), so the example switches to `root` to install the driver and back to `1997` at the end.
Instead of copying `odbc.ini` into the image, you can also mount it when starting the container (for example, `-v ./odbc.ini:/etc/odbc.ini:ro`).

#### Item configuration in Zabbix frontend

Configure a **Database monitoring** [item](../item.md#overview).

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/items/itemtypes/db_monitor.png)

All mandatory input fields are marked with a red asterisk.

For database monitoring items, you must specify:

|  |  |
| --- | --- |
| *Type* | Select "Database monitor" here. |
| *Key* | Enter one of the supported item keys: [**db.odbc.select[]**](#db.odbc.select) - this item returns one value (the first column of the first row of the SQL query result); [**db.odbc.get[]**](#db.odbc.get) - this item returns multiple rows/columns in JSON format; [**db.odbc.discovery[]**](#db.odbc.discovery) - this item returns low-level discovery data. |
| *User name* | Enter the database user name (up to 255 characters). This parameter is optional if the database user name is specified in the `odbc.ini` file. If a connection string is used, and the *User name* field is not empty, then it is appended to the connection string as `UID=<user>`. |
| *Password* | Enter the database user password (up to 255 characters). This parameter is optional if the password is specified in the `odbc.ini` file. If provided, it overrides the password specified in `odbc.ini`. If a connection string is used and the *Password* field is not empty, the password is appended to the connection string after the user name as `PWD=<password>`, for example, `UID=<user>;PWD=<password>`. In this case, do not also specify `PWD` in the connection string; if both are present, which value is used depends on the ODBC driver. Special characters are supported in this field. When a connection string is used, some passwords require special handling; see [Passwords with special characters](#passwords-with-special-characters). To test the resulting string, you can run the following command: `isql -v -k 'Driver=libmaodbc.so;Database=zabbix;UID=zabbix;PWD=<password>'`. |
| *SQL query* | Enter the SQL query. Note that with `db.odbc.select[]`, the query must return one value only. |
| *Type of information* | Select the type of information that will be returned by the query here. If the type of information is selected incorrectly, the item will become unsupported. |

##### Passwords with special characters

If a DSN is used, the password from the *Password* field is passed to the ODBC driver unchanged, so passwords containing any characters are supported.

If a password does not work with a connection string, use a DSN instead.

If a connection string is used, the password is processed before being appended:

- A password that starts with `{` and ends with `}` or `};` is considered to be already enclosed in curly brackets and is appended unchanged.
- Otherwise, if a password contains `;`, it is enclosed in curly brackets (`{}`), every `}` in it is doubled, and `;` is added after the closing bracket.
- Any other password is appended unchanged.

The table below demonstrates how passwords with special characters must be entered in the *Password* field and how they appear in the resulting connection string.

| Actual password | Value in *Password* field | Resulting connection string | Comment |
| --- | --- | --- | --- |
| `abc;def` | `abc;def` | `PWD={abc;def};` | Enclosed automatically. |
| `abc{};hello` | `abc{};hello` | `PWD={abc{}};hello};` | Enclosed automatically, `}` doubled. Not supported by Oracle driver; use a DSN instead. |
| `abc%` | `{abc%};` | `PWD={abc%};` | Required for PostgreSQL. For other databases, enter the password as is. |
| `{abc` | `{{abc};` | `PWD={{abc};` | Required for MySQL, MariaDB and MSSQL. For PostgreSQL and Oracle, enter the password as is. |
| `{abc}` | `{{abc}}};` | `PWD={{abc}}};` | The password must be enclosed in `{}`, every `}` doubled, and followed by `;`. For Oracle, enter the password as is. Not supported by the FreeTDS driver; use a DSN instead. |
| `{abc};` | `{{abc}};};` | `PWD={{abc}};};` | The password must be enclosed in `{}`, every `}` doubled, and followed by `;`. Not supported by Oracle and FreeTDS drivers; use a DSN instead. |
| `abc;def%` | `abc;def%` | `PWD={abc;def%};` | Enclosed automatically. Not supported by the Oracle driver; use a DSN instead. |
| `{$ABC}` | not supported | not supported | Matches the user macro syntax and is resolved as a macro. |

##### Important notes

- Database monitoring items will become unsupported if no *odbc poller* processes are started in the server or proxy configuration.
  To activate ODBC pollers, set the `StartODBCPollers` parameter in Zabbix [server](../../../concepts/server/server_params.md#startodbcpollers) configuration file or, for checks performed by proxy, in Zabbix [proxy](../../../concepts/proxy/proxy_params.md#startodbcpollers) configuration file.
- The *Timeout* parameter value in the [item configuration](../item.md#configuration) form is used as the ODBC login timeout and the query execution timeout.
  Note that these timeout settings might be ignored if the installed ODBC driver does not support them.
- The SQL command must return a result set like any query using the `select` statement.
  The query syntax will depend on the RDBMS which will process them.
  The syntax of request to a storage procedure must be started with the `call` keyword.

#### Item key details

Parameters without angle brackets are mandatory.
Parameters marked with angle brackets **<** **>** are optional.

##### db.odbc.select[<unique short description>,<dsn>,<connection string>]

Returns one value, that is, the first column of the first row of the SQL query result.  
Return value: Depending on the SQL query.

Parameters:

- **unique short description** - a unique short description to identify the item (for use in triggers, etc.);
- **dsn** - the data source name (as specified in `odbc.ini`);
- **connection string** - the connection string (may contain driver-specific arguments).

Comments:

- Although `dsn` and `connection string` are optional parameters, at least one of them is required; if both are defined, `dsn` will be ignored.
- If a query returns more than one column, only the first column is read.
  If a query returns more than one line, only the first line is read.
- If a query returns no lines, or the first column of the first line is `NULL`, the item becomes *Not supported*.

##### db.odbc.get[<unique short description>,<dsn>,<connection string>]

Transforms the SQL query result into a JSON array.  
Return value: *JSON object*.

Parameters:

- **unique short description** - a unique short description to identify the item (for use in triggers, etc.);
- **dsn** - the data source name (as specified in `odbc.ini`);
- **connection string** - the connection string (may contain driver-specific arguments).

Comments:

- Although `dsn` and `connection string` are optional parameters, at least one of them is required; if both are defined, `dsn` will be ignored.
- Multiple rows/columns in JSON format may be returned.
  This item may be used as a master item that collects all data in one system call, while JSONPath preprocessing may be used in dependent items to extract individual values.
  For more information, see an [example](../../../discovery/low_level_discovery/examples/sql_queries.md#using-db-odbc-get) of the returned format, used in low-level discovery.

Example:

```default
# Connection for MySQL ODBC driver 5:
db.odbc.get[MySQL example,,"Driver=/usr/local/lib/libmyodbc5a.so;Database=master;Server=127.0.0.1;Port=3306"]
```

##### db.odbc.discovery[<unique short description>,<dsn>,<connection string>]

Transforms the SQL query result into a JSON array, used for [low-level discovery](../../../discovery/low_level_discovery/examples/sql_queries.md).
The column names from the query result are turned into low-level discovery macro names paired with the discovered field values.
These macros can be used in creating item, trigger, etc. prototypes.  
Return value: *JSON object*.

Parameters:

- **unique short description** - a unique short description to identify the item (for use in triggers, etc.);
- **dsn** - the data source name (as specified in `odbc.ini`);
- **connection string** - the connection string (may contain driver-specific arguments).

Comments:

- Although `dsn` and `connection string` are optional parameters, at least one of them is required; if both are defined, `dsn` will be ignored.

#### Error messages

ODBC error messages are structured into fields to provide detailed information.
For example, an error message might look like this:

```default
Cannot execute ODBC query: [SQL_ERROR]:[42601][7][ERROR: syntax error at or near ";"; Error while executing the query]
```

- "`Cannot execute ODBC query`" - Zabbix message
- "`[SQL_ERROR]`" - ODBC return code
- "`[42601]`" - SQLState
- "`[7]`" - Native error code
- "`[ERROR: syntax error at or near ";"; Error while executing the query]`" - Native error message

Note that the error message length is limited to 2048 bytes, so the message can be truncated.
If there is more than one ODBC diagnostic record, Zabbix tries to concatenate them (separated with `|`) as far as the length limit allows.
