<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/installation/guides/more/monitor_traffic | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/installation/guides/more/monitor_traffic> · Zabbix 8.0 · capturado em 2026-12-18

# Monitor network traffic with Zabbix

### Introduction

This page walks you through the steps required to start basic monitoring of your network traffic with Zabbix.

**Who this guide is for**

This guide is designed for new Zabbix users and contains the minimum set of steps required to enable basic monitoring of
your network traffic. If you are looking for deep customization options or require more advanced configuration,
see the [Configuration](../../../config.md) section of Zabbix manual.

**Prerequisites**

Before proceeding with this guide, you need to [download and install](https://www.zabbix.com/download) Zabbix
server, Zabbix frontend and Zabbix agent according to the instructions for your OS.
Note that you should install Zabbix agent on the machine that requires traffic monitoring.
This can be either the same host where Zabbix server is installed or a different host.

This guide will provide the instructions on configuring the network traffic monitoring of *eth0* interface
on a separate machine named *Remote host*.

### Configure Zabbix for monitoring

Zabbix agent can collect metrics in active or passive mode (simultaneously).
See [Passive and active agent checks](../../../concepts/agent/active_passive_protocol.md) for more info.
In this guide, monitoring by means of passive checks will be described.

##### Configuring Zabbix agent

1. Open the [agent configuration file](../../../concepts/agent.md#configuration-file) on the machine where the agent is installed:

```
sudo vi /etc/zabbix/zabbix_agentd.conf
```

2. Add the IP address or DNS name of your Zabbix server to the *Server* parameter. For example:

```
Server=192.0.2.22
```

3. Restart Zabbix agent:

```
systemctl restart zabbix-agent
```

##### Zabbix frontend

1. Log into Zabbix frontend.

2. [Create a host](../../../config/hosts/host.md) in Zabbix web interface, specifying the IP address or DNS name
of the machine on which the agent is installed.

![](https://www.zabbix.com/documentation/current/assets/en/manual/guides/traffic_host.png)

### Create items

Follow the instructions on [creating an item](../../../config/items/item.md) to add the items for traffic monitoring, namely:

- [Incoming traffic](../../../config/items/itemtypes/zabbix_agent.md#net.if.in)
- [Outgoing traffic](../../../config/items/itemtypes/zabbix_agent.md#net.if.out)
- [Total traffic](../../../config/items/itemtypes/zabbix_agent.md#net.if.total)

A simple setup for the incoming traffic monitoring item would look as follows:

![](https://www.zabbix.com/documentation/current/assets/en/manual/guides/traffic_item.png)

To make the collected data suitable for practical use, you can set some [preprocessing](../../../config/items/preprocessing.md)
steps when creating the items. In the given case, those can be multiplication by 8 (to convert bytes to bits)
and presentation as change per second.

![](https://www.zabbix.com/documentation/current/assets/en/manual/guides/traffic_item_prepr.png)

### View collected data

Congratulations! At this point, Zabbix is already monitoring your network traffic.

To view collected metrics, open the [*Monitoring* > *Hosts*](../../../web_interface/frontend_sections/monitoring/hosts.md) menu section and click *Latest data* in the row of the host.

![](https://www.zabbix.com/documentation/current/assets/en/manual/guides/traffic_latest.png)

You will see the traffic data.

![](https://www.zabbix.com/documentation/current/assets/en/manual/guides/traffic_graph.png)

### View graphs

The data collected can be displayed as [graphs](../../../web_interface/frontend_sections/monitoring/hosts/graphs.md).
To view those, in the *Latest data* section click *Graph* in the row of the item
or select required items and click *Display graph* below.

![](https://www.zabbix.com/documentation/current/assets/en/manual/guides/traffic_graph2.png)

### Configure triggers

You can set [triggers](../../../config/triggers.md) to detect abnormal network traffic. See the instructions on
[configuring a trigger](../../../config/triggers/trigger.md) and add the trigger signalling that
the total traffic is too high, for example:

![](https://www.zabbix.com/documentation/current/assets/en/manual/guides/traffic_trigger.png)

Now make the traffic exceed the threshold you have set in the trigger expression
and navigate to the *Monitoring* > *Problems* to check that the problem is listed there.

![](https://www.zabbix.com/documentation/current/assets/en/manual/guides/traffic_problem.png)

### Set up problem alerts

There are several ways of getting notifications about the problem.
Email being the most popular one, follow the instructions on setting up a
[problem notification](../basic_config/notification.md) via email.
You can also choose other [media types](../../../config/notifications/media.md) to be used
for the notification delivery.

**See also:**

- [Problem escalations](../../../config/notifications/action/escalations.md) - how to create multi-step alert scenarios
  (e.g., first send message to the system administrator, then, if a problem is not resolved in 45 minutes,
  send message to the data center manager).
- [Problem acknowledgment](../../../events/acknowledgment.md) - how to indicate that the problem is known,
  make comments on resolving it, suppress or close the problem.
- [Monitor Linux with Zabbix agent](monitor_linux.md) - how to start basic monitoring
  of the most important items by linking a pre-configured template.
