<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/installation/install/aws_deployment_guide | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/installation/install/aws_deployment_guide> · Zabbix 8.0 · capturado em 2026-12-18

# AWS deployment guide for Zabbix server

### Overview

This page describes how to deploy Zabbix server using AWS.

Several Zabbix versions are available for deployment on the platform.
Make sure to read the documentation for the same Zabbix version that you have deployed.
Documentation for different Zabbix versions can be selected from the version dropdown menu.

### Deploying the appliance

To deploy Zabbix appliance, first, let's navigate to the [Zabbix AWS marketplace page](https://aws.amazon.com/marketplace/pp/prodview-jf4elxhe5llj4).
Next, click on the *View purchase options* to deploy the image and proceed to the subscription page.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/aws/server/marketplace_page.png)

Click the *Accept terms* button to accept *Terms and Conditions*.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/aws/server/terms_conditions.png)

Click the *Continue to Configuration* button to move to the Configuration section for Zabbix appliance.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/aws/server/continue_configuration.png)

Select the Fulfilment option, Zabbix version, and your preferred Region.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/aws/server/configuration.png)

Click the *Continue to Launch* button.
On the Launch page, select the preferred Launch option, EC2 Instance Type, VPC, and Subnet settings.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/aws/server/launch_software.png)

At the bottom of the Launch page, specify the Security Group settings and select or create an EC2 key pair - make sure to save your private key in a safe location!

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/aws/server/security_group.png)

If you select *Create a new Security Group based on seller settings*, TCP port 10051 (Zabbix server) will be allowed.
Note: If you wish to access the instance via SSH and HTTP/HTTPS (Web frontend), you will also need to permit SSH and HTTP/HTTPS connections in your Security Group settings.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/aws/server/security_group_settings.png)

Congratulations, your Zabbix appliance has been successfully deployed.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/aws/server/appliance_prepared.png)

### Accessing the appliance

Open the *Instances* section and select the newly deployed Zabbix appliance instance.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/aws/server/instances.png)

To access Zabbix frontend using the instance's Public IPv4 address or Public IPv4 DNS, allow inbound HTTPS traffic on port 443 in the Security Group.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/aws/server/access_instances.png)

Now we can access Zabbix frontend by opening the Public IPv4 address or Public IPv4 DNS of Zabbix appliance.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/aws/server/zabbix_frontend.png)

To obtain the password, we need to connect to the machine either using the serial console or SSH.
The default SSH username is rocky.
Donât forget to use the key pair you selected or generated previously.
Please note that generating credentials may take time.
Credential generation may take a few minutes.
Wait a few minutes before attempting to connect.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/aws/server/ssh.png)

Now you can use this information to log in to your Zabbix frontend.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/aws/server/zabbix_dashboard.png)

### Accessing the Database

You can access Zabbix database using the `root` user without entering a password.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/aws/server/accessing_database.png)

The credentials are stored in the `/root/.my.cnf` configuration file.

The default Zabbix frontend timezone can be changed in *Administration > General > GUI*
