<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/appendix/install/timescaledb | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/appendix/install/timescaledb> · Zabbix 8.0 · capturado em 2026-12-18

# TimescaleDB setup

#### Overview

Zabbix supports TimescaleDB, a PostgreSQL-based database solution of automatically partitioning data into time-based chunks to support faster performance at scale.

Currently, TimescaleDB is not supported by Zabbix proxy.

Instructions on this page can be used for the following scenarios:

- Creating a TimescaleDB database or migrating from existing PostgreSQL tables to TimescaleDB (see [Configuration](#configuration)).
- Upgrading an existing TimescaleDB database schema when upgrading Zabbix (see [Upgrading TimescaleDB schema](#upgrading-timescaledb-schema)).

#### Configuration

**Pre-requisites**: TimescaleDB extension of a [supported version](../../installation/requirements.md#thirdparty-external-surrounding-software) installed on the database server.
For installation instructions, see [TimescaleDB documentation](https://docs.tigerdata.com/self-hosted/latest/install/).

Before installing TimescaleDB, install a supported PostgreSQL release from the [official PostgreSQL](https://www.postgresql.org/download/) repository.

Enable TimescaleDB extension for the specific database by executing:

```
echo "CREATE EXTENSION IF NOT EXISTS timescaledb CASCADE;" | sudo -u postgres psql zabbix
```

Running this command requires database administrator privileges.

If you use a database schema other than 'public' you need to add a SCHEMA clause to the command above.
E.g.:  
`echo "CREATE EXTENSION IF NOT EXISTS timescaledb SCHEMA yourschema CASCADE;" | sudo -u postgres psql zabbix`

Then run the `postgresql/timescaledb/schema.sql` script.
For new installations, the script must be run after the regular PostgreSQL database has been created with initial schema/data (see [database creation](db_scripts.md)).

```
cat /usr/share/zabbix/sql-scripts/postgresql/timescaledb/schema.sql | sudo -u zabbix psql zabbix
```

Please ignore warning messages informing that the best practices are not followed while running `schema.sql` script on TimescaleDB version 2.9.0 and higher.
Regardless of this warning, the configuration will be completed successfully.

The migration of existing history, trends and audit log data may take a lot of time.
Zabbix server and frontend must be down for the period of migration.

The `schema.sql` script sets the following housekeeping parameters:

- Override item history period
- Override item trend period

In order to use partitioned housekeeping for history and trends, both these options must be enabled.
It is also possible to enable override individually either for history only or trends only.

For PostgreSQL and TimescaleDB, the `postgresql/timescaledb/schema.sql` script sets two additional parameters:

- Enable compression
- Compress records older than 7 days

To successfully remove compressed data by housekeeper, both *Override item history period* and *Override item trend period* options must be enabled.
If override is disabled and tables have compressed chunks, the housekeeper will not remove data from these tables, and warnings about incorrect configuration will be displayed in the [*Housekeeping*](../../web_interface/frontend_sections/administration/housekeeping.md) and [*System information*](../../web_interface/frontend_sections/reports/status_of_zabbix.md) sections.

All of these parameters can be changed in *Administration* > [*Housekeeping*](../../web_interface/frontend_sections/administration/housekeeping.md) after the installation.

You may want to run the timescaledb-tune tool provided by TimescaleDB to optimize PostgreSQL configuration parameters in your `postgresql.conf`.

##### Upgrading TimescaleDB schema

When upgrading Zabbix to a version that contains new TimescaleDB hypertables, Zabbix server does not automatically configure those hypertables (for example, when upgrading to Zabbix 8.0, as version 8.0.0 has introduced the `history_json` hypertable).
With compression enabled, Zabbix server then logs warnings such as `Table "history_json" is not a hypertable`.

To configure new TimescaleDB hypertables, follow these steps:

1. Make sure that you have the `postgresql/timescaledb/schema.sql` script of the Zabbix version you are upgrading to:

- If upgrading from packages, upgrade the `zabbix-sql-scripts` package along with the other Zabbix packages.
  To check its version, run `rpm -q zabbix-sql-scripts` (RHEL) or `dpkg-query -W zabbix-sql-scripts` (Debian/Ubuntu).
- If upgrading from sources, use the script from the new version's source archive.

2. Start Zabbix server to upgrade the existing database.

3. Check the server log file for the `database upgrade fully completed` message, then stop Zabbix server.

4. Run the script to configure the new TimescaleDB hypertables:

```
cat /usr/share/zabbix/sql-scripts/postgresql/timescaledb/schema.sql | sudo -u zabbix psql zabbix
```

The last notice in the output should be `TimescaleDB is configured successfully`.
The `TimescaleDB extension is already installed; not changing configuration` notice is expected; it means your existing housekeeping and compression settings are kept.

5. Start Zabbix server.

1. The `postgresql/timescaledb/schema.sql` script must match the upgraded database: use the script of the new version, and run it only after the database upgrade is completed.
For example:

- a script from Zabbix 7.0 fails on an upgraded database with `ERROR: relation "config" does not exist`, as the `settings` table replaces the `config` table since Zabbix 7.4.0;
- a script from Zabbix 7.4 completes without errors but does not configure the `history_json` hypertable;
- the 8.0 script, if run before the database upgrade, fails with `ERROR: relation "settings" does not exist` (when upgrading from 7.0) or `ERROR: relation "history_json" does not exist` (when upgrading from 7.4).

If the script fails, no tables are converted to hypertables; fix the cause and run the script again.

2. Please ignore warning messages informing that the best practices are not followed while running the `postgresql/timescaledb/schema.sql` script on TimescaleDB version 2.9.0 and higher.
Regardless of this warning, the configuration will be completed successfully.

#### TimescaleDB compression

Native TimescaleDB compression is supported for all Zabbix tables that are TimescaleDB hypertables.
During the upgrade or migration to TimescaleDB, initial compression of the large tables may take a lot of time.

Note that compression is supported under the "timescale" Timescale Community license and it is not supported under "apache" Apache 2.0 license.
If Zabbix detects that compression is not supported a warning message is written into the Zabbix server log and users cannot enable compression in the frontend.

Users are encouraged to get familiar with compression in [TimescaleDB documentation](https://docs.tigerdata.com/use-timescale/latest/compression/) before using compression.

Note that there are certain limitations imposed by compression, specifically:

- Compressed chunk modifications (inserts, deletes, updates) are not allowed
- Schema changes for compressed tables are not allowed.

Compression settings can be changed in the *History, trends and audit log compression* block in *Administration* > *Housekeeping* section of Zabbix frontend.

| Parameter | Default | Comments |
| --- | --- | --- |
| *Enable compression* | Enabled | Checking or unchecking the checkbox does not activate/deactivate compression immediately. Because compression is handled by the Housekeeper, the changes will take effect in up to 2 times `HousekeepingFrequency` hours (set in [`zabbix_server.conf`](../../concepts/server/server_params.md))  After disabling compression, new chunks that fall into the compression period will not be compressed. However, all previously compressed data will stay compressed. To uncompress previously compressed chunks, follow the instructions in [TimescaleDB documentation](https://docs.tigerdata.com/use-timescale/latest/compression/).  When upgrading from older versions of Zabbix with TimescaleDB support, compression will not be enabled by default. |
| *Compress records older than* | 7d | This parameter cannot be less than 7 days.  Due to immutability of compressed chunks all late data (e.g., data delayed by a proxy) that is older than this value will be discarded. |

:::note
For better trend update performance, you may want to lower the "chunk\_time\_interval" for `trends` and `trends_uint` tables from 30 days to 7 days or less depending on how many items use trends.
The purpose of this setting is to adhere to TimescaleDB's best practices and to ensure that the chunk size remains within the system's available resources.
:::
