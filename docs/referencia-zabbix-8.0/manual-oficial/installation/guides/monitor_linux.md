<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/installation/guides/monitor_linux | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/installation/guides/monitor_linux> · Zabbix 8.0 · capturado em 2026-12-18

# Linux server monitoring

To start monitoring a Linux server, follow this process:

1. Apply the Linux monitoring template.
2. Install Zabbix agent on the server.
3. Look at latest data.

To start monitoring a non-local Linux server you need to know its IP address, and the IP address of the Zabbix server.

A Zabbix agent will be used on the Linux server to monitor it. Instructions for installing the agent will be provided in the process.

To use this guide you must have Zabbix server and the web interface [installed](../../installation.md). You must be logged in to Zabbix as the default *Admin* user.

#### Apply Linux monitoring template

In Zabbix this template is ready to use. It contains pre-configured elements ready for data collection, visualisation and analysis.

To apply the template:

1. Start the [Host Wizard](../../config/hosts/host_wizard.md) in *Data collection* > *Hosts*.
2. Select the *Linux by Zabbix agent active* template.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/quickstart_linux_wizard.png)

3. Create a host for the Linux server, add a group for it.
   This virtual host will contain all data related to the Linux server monitoring.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/quickstart_linux_wizard2.png)

4. Configure and install the agent.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/quickstart_linux_wizard3.png)

To install the agent, execute the command provided, on the Linux server.
It will install the agent, and configure the agent's connection to Zabbix server with encryption.  
If you already have the agent installed, you can skip this step (click *Next*).
However, you will be asked to provide the pre-shared key identity and the pre-shared key to connect to the agent.

You can leave other settings to their defaults.

5. Finish configuring the host: click *Create* and *Finish*.

#### Look at latest data

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/quickstart_linux_latest.png)

Congratulations, Linux server monitoring has been started!

Zabbix provides visualisation options and delivers alerts if any problems arise. To configure alerts in the email, see [Receiving problem notification](basic_config/notification.md).
