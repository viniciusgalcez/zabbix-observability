<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/installation/install/azure_deployment_guide | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/installation/install/azure_deployment_guide> · Zabbix 8.0 · capturado em 2026-12-18

# Azure deployment guide for Zabbix server

### Overview

This page describes how to deploy Zabbix server using Azure.

Several Zabbix versions are available for deployment on the platform.
Make sure to read the documentation for the same Zabbix version that you have deployed.
Documentation for different Zabbix versions can be selected from the version dropdown menu.

### Deploying the appliance

To deploy Zabbix appliance, first, navigate to [Zabbix Azure Marketplace page](https://marketplace.microsoft.com/en-us/product/zabbix.zabbix_server).
Review the overview, then click *Get it now*.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/azure/server/marketplace_page.png)

Review the deployment overview, pricing plans, and other details.
Next, click either *Create* or *Start with a pre-set configuration* to deploy your Zabbix appliance.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/azure/server/create_start.png)

Configure the VM by selecting the VM size, creating an administrator account, and defining disk, network, management, and other settings.
These settings may vary depending on your infrastructure requirements.

You can use the following configuration as an example:

*Basics* tab:

- *Subscription*: Azure subscription 1
- *Resource group*: Zabbix\_Resources
- *Virtual machine name*: Zabbix-server--7.4
- *Availability options*: No infrastructure redundancy required
- *Security type*: Standard
- *Image*: Zabbix Server 7.4 - x64 Gen2
- *Size*: Standard\_DS2\_V2 - 2 vcpus, 7 GiB memory
- *Authentication type*: SSH public key
- *Username*: azureuser
- *SSH public key source*: Generate new key pair

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/azure/server/vm_configuration1.png)

*Disks* tab:

- *Encryption at host*: unchecked
- *OS disk type*: Standard SSD
- *Delete with VM*: checked
- *Enable Ultra Disk compatibility*: unchecked

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/azure/server/vm_configuration2.png)

Networking tab:

- *Virtual network*: Zabbix\_Resources-vnet
- *Public IP*: Zabbix-server-7.4-ip
- *NIC network security group*: Advanced
- *Configure network security group*: Zabbix-server-7.4-nsg

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/azure/server/vm_configuration3.png)

*Management* tab: parameters can be left by default.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/azure/server/vm_configuration4.png)

*Monitoring* tab: parameters can be left by default.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/azure/server/vm_configuration5.png)

*Advanced* tab: parameters can be left by default.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/azure/server/vm_configuration6.png)

*Tags* tab:

- *Name*: Resource
- *Value*: Zabbix
- *Resource*: All resource selected

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/azure/server/vm_configuration7.png)

Confirm the VM details and create the VM.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/azure/server/create_vm.png)

You will be redirected to the VM deployment status page.
Wait until the deployment is complete.

Once the deployment is complete, open the resource and note its public IP address.
You will now have to connect to Zabbix server using SSH (or another available method) to obtain Zabbix frontend login credentials.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/azure/server/ssh.png)

Access Zabbix frontend by opening the public IP address of Zabbix appliance in a web browser.
To log in, use the username and password obtained in the previous step.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/azure/server/zabbix_frontend.png)

### Accessing the Database

You can access Zabbix database using the `root` user without entering a password.
The credentials are stored in the `/root/.my.cnf` configuration file.
