<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/templates_out_of_the_box/odbc_checks | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/templates_out_of_the_box/odbc_checks> · Zabbix 8.0 · capturado em 2026-12-18

# ODBC template operation

Steps to ensure correct operation of templates that collect metrics via [ODBC monitoring](../items/itemtypes/odbc_checks.md):

1. Make sure that required ODBC driver is installed on Zabbix server or proxy.
2. [Link](../templates/linking.md#linking-a-template) the template to a target host (if the template is not available in your Zabbix installation, you may need to [import](../templates_out_of_the_box.md#template-upgrade) the template first).
3. If necessary, adjust the values of template macros.
4. Configure the instance being monitored to allow data sharing with Zabbix.

A detailed description of a template, including the full list of macros, items, and triggers, is available in the template's README file (accessible by clicking a template name).

The following templates are available:

- [MariaDB by ODBC](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/mariadb_odbc/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [MSSQL by ODBC](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/mssql_odbc/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [MySQL by ODBC](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/mysql_odbc/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Oracle by ODBC](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/oracle_odbc/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Percona by ODBC](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/percona_odbc/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [PostgreSQL by ODBC](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/postgresql_odbc/README.md?at=refs%2Fheads%2Frelease%2F8.0)
