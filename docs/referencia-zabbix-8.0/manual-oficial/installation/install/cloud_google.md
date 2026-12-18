<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/installation/install/cloud_google | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/installation/install/cloud_google> · Zabbix 8.0 · capturado em 2026-12-18

# Google Cloud deployment guide

### Overview

This page describes how to deploy Zabbix using Google Cloud Marketplace.

Several Zabbix versions are available for deployment on the platform.
Make sure to read the documentation for the same Zabbix version that you have deployed.
Documentation for different Zabbix versions can be selected from the version dropdown menu.

### Deploying appliance

First, deploy Zabbix appliance.
That's really easy with Google Cloud Marketplace.
Simply go to [Zabbix Server](https://console.cloud.google.com/marketplace/product/zabbix-public/zabbix-server) product on the marketplace.

Click *Get started*.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/google/launch.png)

You can take the default settings or customize them.
When complete, click *Deploy*.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/google/deploy.png)

The deployment is now in progress.
Wait for it to complete.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/google/settings.png)

That's it! The deployment has now started.

### Accessing the appliance

When deployment is complete, you should see a message indicating that the appliance is being deployed.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/google/applience_overview.png)

Open a web browser to *Site Address* to view Zabbix frontend.
Before that, grab Zabbix *Admin* user's password to log in to your Zabbix appliance.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/google/frontend_password.png)

Great! You now have Zabbix appliance.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/google/appliance1.png)

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/google/appliance2.png)

You can also log in to the instance to interact with the database.
To do that go back to the Google console and follow the red arrow as shown below to start an ssh session using the *Open in browser window* option.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/google/ssh.png)

MySQL is available without a `root` password.
The password is stored in the `/root/.my.cnf` configuration file.
By default, Zabbix appliance uses the UTC timezone.
If you need to change it, edit `date.timezone` PHP configuration directive in `/etc/php.d/99-zabbix.ini` and restart the php-fpm process: `systemctl restart php-fpm`.
