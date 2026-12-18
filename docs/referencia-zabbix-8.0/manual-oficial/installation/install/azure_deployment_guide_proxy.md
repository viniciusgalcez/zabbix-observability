<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/installation/install/azure_deployment_guide_proxy | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/installation/install/azure_deployment_guide_proxy> · Zabbix 8.0 · capturado em 2026-12-18

# Azure deployment guide for Zabbix proxy

### Overview

This page describes how to deploy Zabbix proxy using Azure.

Several Zabbix versions are available for deployment on the platform.
Make sure to read the documentation for the same Zabbix version that you have deployed.
Documentation for different Zabbix versions can be selected from the version dropdown menu.

### Deploying Zabbix proxy

To deploy Zabbix proxy, first, navigate to the [Zabbix Azure marketplace page](https://marketplace.microsoft.com/en-us/product/zabbix.zabbix_proxy).
Click *Get it now*.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/azure/proxy/marketplace_page.png)

Here you can read additional information about the current deployment, such as the general overview, pricing plans, and more.
Click either *Create* or *Start with a pre-set configuration*.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/azure/proxy/create_start.png)

Proceed with the detailed VM configuration: select the VM size, administrator account, disk, network, management, and other settings.
These settings may vary depending on your infrastructure requirements.

You can use the following configuration as an example:

*Basics* tab:

- *Subscription*: Azure subscription 1
- *Resource group*: Zabbix\_Resources
- *Virtual machine name*: Zabbix-proxy
- *Availability options*: No infrastructure redundancy required
- *Security type*: Standard
- *Image*: Zabbix Proxy 7.4 - x64 Gen2
- *Size*: Standard\_B2ms - 2 vcpus, 8 GiB memory
- *Authentication type*: SSH public key
- *Username*: azureuser
- *SSH public key source*: Generate new key pair

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/azure/proxy/vm_configuration1.png)

*Disks* tab:

- *Encryption at host*: unchecked
- *OS disk type*: Standard SSD
- *Delete with VM*: checked
- *Enable Ultra Disk compatibility*: unchecked

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/azure/proxy/vm_configuration2.png)

Networking tab:

- *Virtual network*: Zabbix\_Resources-vnet
- *Public IP*: Zabbix-proxy-ip
- *NIC network security group*: Advanced
- *Configure network security group*: Zabbix-proxy-nsg

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/azure/proxy/vm_configuration3.png)

*Management* tab: parameters can be left by default.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/azure/proxy/vm_configuration4.png)

*Monitoring* tab: parameters can be left by default.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/azure/proxy/vm_configuration5.png)

*Advanced* tab: parameters can be left by default.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/azure/proxy/vm_configuration6.png)

*Tags* tab:

- *Name*: Resource
- *Value*: Zabbix
- *Resource*: All resource selected

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/azure/proxy/vm_configuration7.png)

Confirm the VM details and create the VM.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/azure/proxy/create_vm.png)

You will be redirected to the VM deployment status page.
Wait until the deployment is complete.

Once the deployment is complete, open the resource and note its public IP address.
Connect to Zabbix proxy using SSH and the administrator credentials created during VM deployment to configure the proxy.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/azure/proxy/ssh.png)

Zabbix proxy configuration file can be found in `/etc/zabbix/zabbix_proxy.conf`.

The initial proxy configuration consists of modifying the `ProxyMode`, `Server`, and `Hostname` parameters in Zabbix proxy configuration file.

The proxy mode can be changed by editing the [`ProxyMode`](../../concepts/proxy/proxy_params.md#proxymode) parameter.
Set `ProxyMode=0` for active mode or `ProxyMode=1` for passive mode.

The [`Server`](../../concepts/proxy/proxy_params.md#server) parameter should contain Zabbix server IP address.

The [`Hostname`](../../concepts/proxy/proxy_params.md#hostname) parameter should contain Zabbix proxy hostname.
The hostname defined here should match the proxy name provided during proxy configuration in Zabbix frontend.

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/azure/proxy/proxy_configuration1.png)

![](https://www.zabbix.com/documentation/current/assets/en/manual/installation/install_from_cloud/azure/proxy/proxy_configuration2.png)

Open Zabbix frontend and navigate to *Administration > Proxies*.
Click the *Create proxy* button.

Enter the same proxy name as the value of the *Hostname* parameter in the proxy configuration file.

Select the proxy mode and provide the proxy IP address (optional for active proxies).

Click the *Create proxy* button to create a proxy.

### Proxy database location

The SQLite proxy database can be found in `/tmp/zabbix_proxy.sqlite3` and is specified by the `DBName` parameter in Zabbix proxy configuration file.
