<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/installation/guides/monitor_apache | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/installation/guides/monitor_apache> · Zabbix 8.0 · capturado em 2026-12-18

# Apache web server monitoring

To start monitoring the Apache web server, follow this process:

1. Ensure access to Apache statistics.
2. Apply Apache monitoring template.
3. Look at latest data.

To use this guide you must have Zabbix server and the web interface [installed](../../installation.md). You must be logged in to Zabbix as the default *Admin* user.

#### Access to Apache stats

The goal of this step is to make sure that Apache web server statistics can be read by Zabbix.

In Apache, real-time information about the server's performance and activity is provided by the built-in `mod_status` module. When enabled, it creates a web-accessible page (usually at `/server-status`) showing performance and activity data.

To verify that `mod_status` is enabled for the Apache web server, run:

| On Debian/Ubuntu | On RHEL-based systems |
| --- | --- |
| `apache2ctl -M | grep status` | `httpd -M | grep status` |

If you see "`status_module (shared)`" in the output then the status module is enabled already. If not, then you need to enable the status module.

#### Apply Apache monitoring template

In Zabbix this template is ready to use. It contains pre-configured elements ready for data collection, visualisation and analysis.

To apply the template:

1. Start the [Host Wizard](../../config/hosts/host_wizard.md) in *Data collection* > *Hosts*.
2. Select the *Apache by HTTP* template.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/quickstart_apache_wizard.png)

3. Create an Apache host, add a group for it.
   This virtual host will contain Apache-related data.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/quickstart_apache_wizard2.png)

4. Configure the host.
   Importantly, enter the Apache web server address (127.0.0.1 on a local machine, IP address on a remote machine).

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/quickstart_apache_wizard3.png)

You can leave other settings to their defaults.

5. To complete the Host Wizard, click *Create* and *Finish*.

#### Look at latest data

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/quickstart_apache_latest.png)

Congratulations, Apache web server monitoring has been started!

Zabbix provides visualisation options and delivers alerts if any problems arise. To configure alerts in the email, see [Receiving problem notification](basic_config/notification.md).
