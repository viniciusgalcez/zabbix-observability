<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/installation | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/installation> · Zabbix 8.0 · capturado em 2026-12-18

# Installation and first steps

The following sequence outlines the Zabbix setup process:

1. Verify that the required software is installed and running.
2. Install Zabbix.
3. Install the Zabbix web interface.
4. Start monitoring.

Details for each step are provided below.

### Required software

Zabbix works well with the following software (often called the [LAMP stack](https://en.wikipedia.org/wiki/LAMP_(software_bundle))):

- **Linux operating system:** Ubuntu, Debian, CentOS, or others
- **Web server:** Apache or NGINX
- **Database server:** MySQL/MariaDB or PostgreSQL
- **PHP**

On most modern Linux systems, PHP may already be installed.
In that case, you may only need to set up the database server and web server.

For more detailed information, such as software supported versions, see [Required software](installation/requirements.md#required-software).

### Install Zabbix

The **easiest** way of installing Zabbix is from **distribution packages** (alternatively, [from containers](installation/install/containers.md)).
The packages install minor software dependencies.

Precise installation instructions, tailored for your operating system, are available on the **[Zabbix website](https://www.zabbix.com/download)**.

Select your platform and follow the instructions provided.
It is recommended to install a Zabbix server, a Zabbix agent 2 and the frontend (web interface) for a start.
You may add Zabbix proxies and more agents later.

Part of the installation process is creating a database (for keeping configuration and history data) and importing initial data into it.

### Install Zabbix web interface

Complete the steps of the web interface **[installation wizard](installation/frontend.md)**.

You will be asked for the database password (created in the previous step), so that the frontend can communicate with the database.

### Start monitoring

Log in to the Zabbix web interface.

Use **quickstart guides** to start monitoring popular resources (Linux, Apache, MySQL, or other).
These quick guides explain which templates you want to work with to start monitoring popular resources.

You may want to start with the [quickstart guide](installation/guides/monitor_linux.md) for monitoring a Linux server.
