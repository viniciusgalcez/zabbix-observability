<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/templates_out_of_the_box/zabbix_agent | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/templates_out_of_the_box/zabbix_agent> · Zabbix 8.0 · capturado em 2026-12-18

# Zabbix agent template operation

Steps to ensure correct operation of templates that collect metrics with [Zabbix agent](../../concepts/agent.md):

1. Make sure that Zabbix agent is installed on the host. For active checks, also make sure that the Zabbix server/proxy address is added to the 'ServerActive' parameter of the [agent configuration file](../../concepts/agent/agentd_params.md#serveractive).
2. [Link](../templates/linking.md#linking-a-template) the template to a target host (if the template is not available in your Zabbix installation, you may need to [import](../templates_out_of_the_box.md#template-upgrade) the template first).
3. If necessary, adjust the values of template macros.
4. Configure the instance being monitored to allow data sharing with
   Zabbix.

A detailed description of a template, including the full list of macros, items, and triggers, is available in the template's README file (accessible by clicking a template name).

The following templates are available:

- [AIX by Zabbix agent](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/os/aix/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Apache by Zabbix agent](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/apache_agent/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Apache by Zabbix agent active](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/apache_agent_active/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [FreeBSD by Zabbix agent](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/os/freebsd/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [HAProxy by Zabbix agent](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/haproxy_agent/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [HP-UX by Zabbix agent](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/os/hp-ux/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [IIS by Zabbix agent](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/iis_agent/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [IIS by Zabbix agent active](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/iis_agent_active/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Linux by Zabbix agent](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/os/linux/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Linux by Zabbix agent active](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/os/linux_active/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [macOS by Zabbix agent](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/os/macos/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [MariaDB by Zabbix agent](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/mariadb_agent/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [MariaDB by Zabbix agent active](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/mariadb_agent_active/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Microsoft Exchange Server 2016 by Zabbix agent](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/exchange/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Microsoft Exchange Server 2016 by Zabbix agent active](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/exchange_active/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [MySQL by Zabbix agent](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/mysql_agent/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [MySQL by Zabbix agent active](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/mysql_agent_active/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Nginx by Zabbix agent](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/nginx_agent/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Nginx by Zabbix agent active](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/nginx_agent_active/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [OpenBSD by Zabbix agent](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/os/openbsd/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [OS processes by Zabbix agent](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/process/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Percona by Zabbix agent](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/percona_agent/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Percona by Zabbix agent active](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/percona_agent_active/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [PHP-FPM by Zabbix agent](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/php-fpm_agent/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [PHP-FPM by Zabbix agent active](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/php-fpm_agent_active/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Podman by Zabbix agent](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/podman/podman_agent/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Podman by Zabbix agent active](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/podman/podman_agent_active/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [PostgreSQL by Zabbix agent](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/postgresql_agent/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [PostgreSQL by Zabbix agent active](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/postgresql_agent_active/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [RabbitMQ cluster by Zabbix agent](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/rabbitmq_agent/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [RabbitMQ node by Zabbix agent](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/rabbitmq_agent/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Solaris by Zabbix agent](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/os/solaris/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Windows by Zabbix agent](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/os/windows_agent/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Windows by Zabbix agent active](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/os/windows_agent_active/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Zabbix agent](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/zabbix_agent/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Zabbix agent active](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/zabbix_agent/README.md?at=refs%2Fheads%2Frelease%2F8.0)
