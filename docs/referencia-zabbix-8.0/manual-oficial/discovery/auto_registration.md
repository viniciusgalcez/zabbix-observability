<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/discovery/auto_registration | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/discovery/auto_registration> · Zabbix 8.0 · capturado em 2026-12-18

# Active agent autoregistration

#### Overview

It is possible to allow active Zabbix agent autoregistration, after which the server can start monitoring them.
This way new hosts can be added for monitoring without configuring them manually on the server.

Autoregistration can happen when a previously unknown active agent asks for checks.

The feature might be very handy for automatic monitoring of new cloud nodes.
As soon as you have a new node in the Zabbix Cloud will automatically start the collection of performance and availability data of the host.

Active agent autoregistration also supports the monitoring of added hosts with passive checks.
When the active agent asks for checks, providing it has the [`ListenIP`](../concepts/agent/agentd_params.md#listenip) or [`ListenPort`](../concepts/agent/agentd_params.md#listenport) configuration parameters defined in the configuration file, these are sent along to the server.
If multiple IP addresses are specified, the first one is sent to the server.

Server, when adding the new autoregistered host, uses the received IP address and port to configure the agent.
If no IP address value is received, the one used for the incoming connection is used.
If no port value is received, `10050` is used.

It is possible to specify that the host should be autoregistered with a [DNS name](#using-dns-as-default-interface) as the default agent interface.

Autoregistration is rerun:

- if host [metadata](#using-host-metadata) information changes:
  - due to HostMetadata changed and agent restarted
  - due to value returned by HostMetadataItem changed
- for manually created hosts with metadata missing
- if a host is manually changed to be monitored by another Zabbix proxy
- if autoregistration for the same host comes from a new Zabbix proxy

The active agent autoregistration heartbeat for Zabbix server and Zabbix proxy is 120 seconds.
So in case a discovered host is deleted, the autoregistration will be rerun in 120 seconds.

#### Configuration

##### Specify server

Make sure you have the Zabbix server identified in the [agent configuration file](../concepts/agent/agentd_params.md) (`zabbix_agentd.conf`):

```
ServerActive=10.0.0.1
```

Unless you specifically define a *Hostname* in `zabbix_agentd.conf`, the system hostname of agent location will be used by server for naming the host.
The system hostname in Linux can be obtained by running the `hostname` command.

If *Hostname* is defined in Zabbix agent configuration as a comma-delimited list of hosts, hosts will be created for all listed hostnames.

Restart the agent after making any changes to the configuration file.

##### Action for active agent autoregistration

When server receives an autoregistration request from an agent it calls an [action](../config/notifications/action.md).
An action of event source "Autoregistration" must be configured for agent autoregistration.

Setting up [network discovery](network_discovery.md) is not required to have active agents autoregister.

In the Zabbix frontend:

1. Go to *Alerts* > *Actions*.
2. Select *Autoregistration actions*.
3. Click *Create action*.
4. In the *Action* tab, give your action a name.
5. Optionally specify [conditions](../config/notifications/action/conditions.md#autoregistration-actions).
   You can do a substring match or regular expression match in the conditions for host name/host metadata.
   If you are going to use the *Host metadata* condition type, see [Using host metadata](auto_registration.md#using-host-metadata).
6. In the *Operations* tab, add relevant operations, such as *Add host*, *Add to host group* (for example, *Discovered hosts*), *Link templates*, etc.

If the hosts that will be autoregistering are likely to be supported for active monitoring only (such as hosts that are firewalled from your Zabbix server) then you might want to create a specific template like *Template\_Linux-active* to link to.

Created hosts are added to the *Discovered hosts* group (by default, configurable in *Administration* > *General* > *[Other](../web_interface/frontend_sections/administration/general.md#other)*).
If you wish hosts to be added to another group, add a *Remove from host group* operation (specifying "Discovered hosts") and also add an *Add to host group* operation (specifying another host group), because a host must belong to a host group.

#### Secure autoregistration

A secure way of autoregistration is possible by configuring PSK-based authentication with encrypted connections.

The level of encryption is configured globally in *Administration* > *General* > [*Autoregistration*](../web_interface/frontend_sections/administration/general.md#autoregistration).
It is possible to select no encryption, TLS encryption with PSK authentication or both (so that some hosts may register without encryption while others through encryption).

Authentication by PSK is verified by Zabbix server before adding a host.
If successful, the host is added and [*Connections from/to host*](../config/hosts/host.md#encryption) are set to 'PSK' only with identity/pre-shared key the same as in the global autoregistration setting.

To ensure security of autoregistration on installations using proxies, encryption between Zabbix server and proxy should be enabled.

#### Using DNS as default interface

HostInterface and HostInterfaceItem [configuration parameters](../concepts/agent/agentd_params.md) allow you to specify a custom value for the host interface during autoregistration.

More specifically, they are useful if the host should be autoregistered with a DNS name as the default agent interface rather than its IP address.
In that case the DNS name should be specified or returned as the value of either HostInterface or HostInterfaceItem parameters.
If the value of one of these parameters changesâfor example, from an IP address to a DNS name or vice versaâthe default interface of the autoregistered host will be updated accordingly.
This update is applied to the existing host, not by creating a new one.
To send the new value, the agent must be restarted so that it re-initiates the autoregistration process.

If HostInterface or HostInterfaceItem parameters are not configured, the listen\_dns parameter is used instead.
This value is determined by performing a reverse DNS lookup of the agent's IP address.
If reverse DNS is not properly configured or returns an invalid name, it may result in incorrect or failed autoregistration due to an invalid interface value.

#### Using host metadata

When agent is sending an autoregistration request to the server it sends its hostname.
In some cases (for example, Amazon cloud nodes) a hostname is not enough for Zabbix server to differentiate discovered hosts.
Host metadata can be optionally used to send other information from an agent to the server.

Host metadata is configured in the [agent configuration file](../concepts/agent/agentd_params.md) (`zabbix_agentd.conf`).
There are 2 ways of specifying host metadata in the configuration file:

```
HostMetadata
HostMetadataItem
```

See the description of the options in the link above.

The HostMetadataItem parameter may return up to 65535 UTF-8 code points.
A longer value will be truncated.

Note that on MySQL, the effective maximum length in characters will be less if the returned value contains multibyte characters.
For example, a value containing 3-byte characters only will be limited to 21844 characters in total, while a value containing 4-byte characters only will be limited to 16383 symbols.

An autoregistration attempt happens every time an active agent sends a request to refresh active checks to the server.
The delay between requests is specified in the [RefreshActiveChecks](../concepts/agent/agentd_params.md) parameter of the agent.
The first request is sent immediately after the agent is restarted.

#### Examples

##### Autoregistration by OS using HostMetadata

Say you would like the hosts to be autoregistered by the Zabbix server.
You have active Zabbix agents (see "Configuration" section above) on your network.
There are Windows hosts and Linux hosts on your network and you have "Linux by Zabbix agent" and "Windows by Zabbix agent" templates available in your Zabbix frontend.
So at host registration, you would like the appropriate Linux/Windows template to be applied to the host being registered.
By default, only the hostname is sent to the server at autoregistration, which might not be enough.
In order to make sure the proper template is applied to the host you should use host metadata.

**Frontend configuration**

The first thing to do is to configure the frontend.
Create 2 actions.
The first action:

- Name: Linux host autoregistration
- Conditions: Host metadata contains *Linux*
- Operations: Link templates: Linux by Zabbix agent

You can skip an "Add host" operation in this case.
Linking a template to a host requires adding the host first so the server will do that automatically.

The second action:

- Name: Windows host autoregistration
- Conditions: Host metadata contains *Windows*
- Operations: Link templates: Windows by Zabbix agent

**Agent configuration**

Now you need to configure the agents.
Add the next line to the agent configuration files:

```
HostMetadataItem=system.uname
```

This way you make sure host metadata will contain "Linux" or "Windows" depending on the host an agent is running on.
An example of host metadata in this case:

```default
Linux: Linux server3 3.2.0-4-686-pae #1 SMP Debian 3.2.41-2 i686 GNU/Linux
Windows: Windows WIN-0PXGGSTYNHO 6.0.6001 Windows Server 2008 Service Pack 1 Intel IA-32
```

Do not forget to restart the agent after making any changes to the configuration file.

##### Using HostMetadata to control autoregistration and templates

***Step 1 - Protect registration with HostMetadata***

Using host metadata to allow some basic protection against unwanted hosts registering.

**Frontend configuration**

Create an action in the frontend, using some hard-to-guess secret code to disallow unwanted hosts:

- Name: Autoregistration action Linux
- Conditions:
  - Type of calculation: AND
  - Condition (A): Host metadata contains //Linux//
  - Condition (B): Host metadata contains //21df83bf21bf0be663090bb8d4128558ab9b95fba66a6dbf834f8b91ae5e08ae//
- Operations:
  - Send message to users: Admin via all media
  - Add to host groups: Linux servers
  - Link templates: Linux by Zabbix agent

Please note that this method alone does not provide strong protection because data is transmitted in plain text.
Configuration cache reload is required for changes to have an immediate effect.

**Agent configuration**

Add the next line to the agent configuration file:

```
HostMetadata=Linux    21df83bf21bf0be663090bb8d4128558ab9b95fba66a6dbf834f8b91ae5e08ae
```

where "Linux" is a platform, and the rest of the string is the hard-to-guess secret text.

Do not forget to restart the agent after making any changes to the configuration file.

***Step 2 - Add template to registered host***

It is possible to add additional templates for an already registered host.
In this case the MySQL by Zabbix agent template will be linked only to hosts whose HostMetadata contains the token `MySQL`.

**Frontend configuration**

Update the action in the frontend:

- Name: Autoregistration action Linux
- Conditions:
  - Type of calculation: AND
  - Condition (A): Host metadata contains Linux
  - Condition (B): Host metadata contains 21df83bf21bf0be663090bb8d4128558ab9b95fba66a6dbf834f8b91ae5e08ae
  - Condition (C): Host metadata contains MySQL
- Operations:
  - Send message to users: Admin via all media
  - Add to host groups: Linux servers
  - Link templates: Linux by Zabbix agent
  - Link templates: MySQL by Zabbix Agent

**Agent configuration**

Update the next line in the agent configuration file:

```
HostMetadata=MySQL on Linux 21df83bf21bf0be663090bb8d4128558ab9b95fba66a6dbf834f8b91ae5e08ae
```

Do not forget to restart the agent after making any changes to the configuration file.
