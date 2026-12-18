<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/installation/guides/monitor_mysql | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/installation/guides/monitor_mysql> · Zabbix 8.0 · capturado em 2026-12-18

# MySQL server monitoring

To start monitoring a MySQL server, follow this process:

1. Create limited MySQL user.
2. Apply MySQL monitoring template.
3. Look at latest data.

To start monitoring a MySQL server you need to know its DSN, and the IP address of the Zabbix server.

A Zabbix agent will be used to monitor the MySQL server. Instructions for installing the agent will be provided in the process.

To use this guide you must have Zabbix server and the web interface [installed](../../installation.md). You must be logged in to Zabbix as the default *Admin* user.

#### Create limited MySQL user

It is recommended to create a MySQL user, limited in permissions only to those needed for monitoring MySQL.
Replace `<password>` with a strong, unique password.

```
mysql> CREATE USER 'zbx_monitor'@'%' IDENTIFIED BY '<password>'; 
mysql> GRANT REPLICATION CLIENT,PROCESS,SHOW DATABASES,SHOW VIEW ON *.* TO 'zbx_monitor'@'%';
```

#### Apply MySQL monitoring template

In Zabbix this template is ready to use. It contains pre-configured elements ready for data collection, visualisation and analysis.

To apply the template:

1. Start the [Host Wizard](../../config/hosts/host_wizard.md) in *Data collection* > *Hosts*.
2. Select the *MySQL by Zabbix agent 2* template.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/quickstart_mysql_wizard.png)

3. Create a MySQL server host, add a group for it.
   This virtual host will contain all data related to the MySQL server monitoring.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/quickstart_mysql_wizard2.png)

4. Configure and install agent 2 (Zabbix agent 2 provides MySQL monitoring out of the box).

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/quickstart_mysql_wizard3.png)

To install the agent, execute the command provided, on the machine hosting the MySQL server.
It will install the agent, and configure the agent's connection to Zabbix server with encryption.  
If you already have agent 2 installed, you can skip this step (click *Next*).
However, you will be asked to provide the pre-shared key identity and the pre-shared key to connect to the agent.

5. Enter the agent (Linux server) IP address and port.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/quickstart_mysql_wizard4.png)

6. Finish configuring the host.
   Importantly, you will be asked to enter the MySQL server DSN, MySQL user and password.
   Provide the `zbx_monitor` user with the password that you created.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/quickstart_mysql_wizard5.png)

You can leave other settings to their defaults.

6. To complete the Host Wizard, click *Create* and *Finish*.

#### Look at latest data

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/quickstart_mysql_latest.png)

Congratulations, MySQL server monitoring has been started!

Zabbix provides visualisation options and delivers alerts if any problems arise. To configure alerts in the email, see [Receiving problem notification](basic_config/notification.md).
