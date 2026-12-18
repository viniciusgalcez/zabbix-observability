<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/appendix/install/db_charset_coll | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/appendix/install/db_charset_coll> · Zabbix 8.0 · capturado em 2026-12-18

# Repairing Zabbix database character set and collation

#### MySQL/MariaDB

Historically, MySQL and its derivatives used `utf8` as an alias for `utf8mb3`, MySQL's own implementation of UTF-8 that stores at most 3 bytes per character.
Standard UTF-8 stores up to 4 bytes per character, which MySQL implements as `utf8mb4`.
Starting from MySQL 8.0.28 and MariaDB 10.6.1, the `utf8mb3` character set is deprecated, and its support will be dropped at some point, while `utf8` will become a reference to `utf8mb4`.
Since Zabbix 6.0, `utf8mb4` is supported.
To avoid future problems, it is highly recommended to use `utf8mb4`.
Another advantage of `utf8mb4` is support of supplementary Unicode characters.

As versions before Zabbix 6.0 are not aware of utf8mb4, make sure to first upgrade
Zabbix server and DB schema to 6.0.x or later before executing utf8mb4 conversion.

Note that `utf8mb4` is expected to consume slightly more disk space.

**1.** Connect to the Zabbix database with the MySQL client and check its character set and collation.

For example:

```default
mysql> SELECT @@character_set_database, @@collation_database;
+--------------------------+----------------------+
| @@character_set_database | @@collation_database |
+--------------------------+----------------------+
| latin2                   | latin2_general_ci    |
+--------------------------+----------------------+
```

Or:

```default
mysql> SELECT @@character_set_database, @@collation_database;
+--------------------------+----------------------+
| @@character_set_database | @@collation_database |
+--------------------------+----------------------+
| utf8                     | utf8_bin             |
+--------------------------+----------------------+
```

If the character set is not `utf8mb4` or the collation is not `utf8mb4_bin`, as in both examples above, continue with the next steps.

**2.** Stop Zabbix server.

**3.** Create a backup copy of the database.

**4.** Change the character set and collation at the database level:

```default
ALTER DATABASE <your DB name> CHARACTER SET utf8mb4 COLLATE utf8mb4_bin;
```

Check the result:

```default
mysql> SELECT @@character_set_database, @@collation_database;
+--------------------------+----------------------+
| @@character_set_database | @@collation_database |
+--------------------------+----------------------+
| utf8mb4                  | utf8mb4_bin          |
+--------------------------+----------------------+
```

**5.** Download the [utf8mb4\_convert.sql](https://www.zabbix.com/documentation/current/assets/en/manual/appendix/install/utf8mb4_convert.sql) script and load it into the database:

```default
mysql <your DB name> < utf8mb4_convert.sql
```

The script creates the `zbx_convert_utf8` procedure, which changes the character set and collation at the table and column level.

**6.** In the MySQL client, run the procedure, and then delete it.

For MySQL:

```default
SET @ZABBIX_DATABASE = '<your DB name>';
CALL zbx_convert_utf8();
DROP PROCEDURE zbx_convert_utf8;
```

For MariaDB, also turn off InnoDB strict mode while the procedure runs:

```default
SET @ZABBIX_DATABASE = '<your DB name>';
SET innodb_strict_mode = OFF;
CALL zbx_convert_utf8();
SET innodb_strict_mode = ON;
DROP PROCEDURE zbx_convert_utf8;
```

**7.** If the procedure completed without errors, create a backup copy of the converted database.

**8.** Start Zabbix server.
