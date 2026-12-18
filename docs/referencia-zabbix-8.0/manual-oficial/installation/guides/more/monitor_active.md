<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/installation/guides/more/monitor_active | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/installation/guides/more/monitor_active> · Zabbix 8.0 · capturado em 2026-12-18

# Monitor network traffic using active checks

### Introduction

This page walks you through the steps required to start basic monitoring of your network traffic with Zabbix using active checks.

**Who this guide is for**

This guide is designed for new Zabbix users and contains the minimum set of steps required to enable basic monitoring of
your network traffic using active checks. If you are looking for deep customization options or require more advanced configuration,
see the [Configuration](../../../config.md) section of Zabbix manual.

**Prerequisites**

Before proceeding with this guide, you need to [download and install](https://www.zabbix.com/download) Zabbix server, Zabbix frontend and Zabbix agent according to the instructions for your OS.
Note that you should install Zabbix agent on the machine that requires traffic monitoring.
This can be either the same host where Zabbix server is installed or a different host.

This guide will provide the instructions on configuring the network traffic monitoring of *eth0* interface
on a separate machine named *Remote host*.

### Configure Zabbix for monitoring

Zabbix agent can collect metrics in active or passive mode (simultaneously).
See [Passive and active agent checks](../../../concepts/agent/active_passive_protocol.md) for more info.
In this guide, monitoring by means of **active checks** will be described.

##### Configuring Zabbix agent

1. Open the [agent configuration file](../../../concepts/agent.md#configuration-file) on the machine where the agent is installed.

If you're using Zabbix agent:

```
sudo vi /etc/zabbix/zabbix_agentd.conf
```

If you're using Zabbix agent 2:

```
sudo vi /etc/zabbix/zabbix_agent2.conf
```

2. Add the IP address or DNS name (and optional port) of your Zabbix server to the ServerActive parameter. For example:

```
ServerActive=192.0.2.1:10051
```

Zabbix agent will use this address to connect to Zabbix server's trapper port (default: 10051) and request the configuration data for active checks.

3. Define the Hostname parameter, which must match the host name that will be defined in [Zabbix frontend](#zabbix-frontend). In our example, it is:

```
Hostname=Remote host
```

The Hostname value must match because, for active checks, Zabbix agent uses it to retrieve the correct host configuration from the server. Specifically, the agent initiates a connection to the server and identifies itself using the Hostname value. The server then provides the monitoring configuration for that host. If these values differ, the agent will not receive the appropriate configuration, resulting in missing metrics or monitoring issues.

4. Restart Zabbix agent.

If you're using Zabbix agent:

```
systemctl restart zabbix-agent
```

If you're using Zabbix agent 2:

```
systemctl restart zabbix-agent2
```

##### Zabbix frontend

1. Log into Zabbix frontend.

2. [Create a host](../../../config/hosts/host.md) in Zabbix web interface.

- In the *Host name* field, enter a host name (e.g., "Remote host") that matches the Hostname parameter value defined earlier in the agent configuration file.
- In the *Host groups* field, type or select a host group (e.g., "Zabbix servers").
- Leave *Interfaces* undefined; an interface is not necessary for active checks because the agent initiates the connection to the server instead of listening for a connection from the server.

![](https://www.zabbix.com/documentation/current/assets/en/manual/guides/traffic_host.png)

3. Click *Add* to add the host. This host will represent the monitored Linux machine.

### Create items

Follow the instructions on [creating an item](../../../config/items/item.md) to add the items for traffic monitoring, namely:

- [Incoming traffic](../../../config/items/itemtypes/zabbix_agent.md#net.if.in)
- [Outgoing traffic](../../../config/items/itemtypes/zabbix_agent.md#net.if.out)
- [Total traffic](../../../config/items/itemtypes/zabbix_agent.md#net.if.total)

A simple setup for the incoming traffic monitoring item with an active check would look as follows:

![](https://www.zabbix.com/documentation/current/assets/en/manual/guides/traffic_item_active.png)

To make the collected data suitable for practical use, you can set some [preprocessing](../../../config/items/preprocessing.md)
steps when creating the items. In the given case, those can be multiplication by 8 (to convert bytes to bits)
and presentation as change per second.

![](https://www.zabbix.com/documentation/current/assets/en/manual/guides/traffic_item_prepr.png)

### View collected data

Congratulations! At this point, Zabbix is already monitoring your network traffic.

To view collected metrics, open the [*Monitoring* > *Hosts*](../../../web_interface/frontend_sections/monitoring/hosts.md)
menu section and click the *Latest data* in the row of the host.

![](https://www.zabbix.com/documentation/current/assets/en/manual/guides/traffic_latest.png)

You will see the traffic data.

![](https://www.zabbix.com/documentation/current/assets/en/manual/guides/traffic_graph_active.png)

**See also:**

- [View graphs](monitor_traffic.md#view-graphs) - how to display the collected data as graphs.
- [Configure triggers](monitor_traffic.md#configure-triggers) - how to set up triggers to detect abnormal network traffic.
- [Set up problem alerts](monitor_traffic.md#set-up-problem-alerts) - how to set up notifications about problem situations.
- [Problem escalations](../../../config/notifications/action/escalations.md) - how to create multi-step alert scenarios
  (e.g., first send message to the system administrator, then, if a problem is not resolved in 45 minutes,
  send message to the data center manager).
- [Problem acknowledgment](../../../events/acknowledgment.md) - how to indicate that the problem is known,
  make comments on resolving it, suppress or close the problem.
- [Monitor Linux with Zabbix agent](monitor_linux.md) - how to start basic monitoring
  of the most important items by linking a pre-configured template.
- [Installation from packages](https://www.zabbix.com/download) - how to install Zabbix components using official RPM and DEB packages for various Linux distributions, ensuring access to the latest features and bug fixes.
