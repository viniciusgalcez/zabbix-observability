<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/introduction | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/introduction> · Zabbix 8.0 · capturado em 2026-12-18

# What is Zabbix

Zabbix was created by Alexei Vladishev, and currently is actively developed and supported by Zabbix SIA.

Zabbix is an enterprise-class open source distributed monitoring solution.

Zabbix is a software that monitors numerous parameters of a network and the health and integrity of servers, virtual machines, applications, services, databases, websites, the cloud and more.
Zabbix uses a flexible notification mechanism that allows users to configure email-based alerts for virtually any event.
This allows a fast reaction to server problems.
Zabbix offers excellent reporting and data visualization features based on the stored data.
This makes Zabbix ideal for capacity planning.

Zabbix supports both polling and trapping.
All Zabbix reports and statistics, as well as configuration parameters, are accessed through a web-based frontend.
A web-based frontend ensures that the status of your network and the health of your servers can be assessed from any location.
Properly configured, Zabbix can play an important role in monitoring IT infrastructure.
This is equally true for small organizations with a few servers and for large companies with a multitude of servers.

Zabbix is available at no cost.
Zabbix is written and distributed under the AGPL-3.0 license.
It means that its source code is freely distributed and available for the general public.

[Commercial support](http://www.zabbix.com/support.php) is available and provided by Zabbix Company and its partners around the world.

Learn more about [Zabbix features](#features).

#### Users of Zabbix

Many organizations of different size around the world rely on Zabbix as a primary monitoring platform.

#### Architecture

Zabbix consists of several major software components.
Their responsibilities are outlined below.

![](https://www.zabbix.com/documentation/current/assets/en/manual/introduction/architecture.png)

##### Server

[Zabbix server](concepts/server.md) is the central component to which agents report availability and integrity information and statistics.
The server is the central repository in which all configuration, statistical and operational data is stored.

##### Database storage

All configuration information as well as the data gathered by Zabbix is stored in a database.

##### Web interface

For an easy access to Zabbix from anywhere and from any platform, the web-based interface is provided.
The interface is part of Zabbix server, and usually (but not necessarily) runs on the same physical machine as the one running the server.

##### Proxy

[Zabbix proxy](concepts/proxy.md) can collect performance and availability data on behalf of Zabbix server.
A proxy is an optional part of Zabbix deployment; however, it may be very beneficial to distribute the load of a single Zabbix server.

##### Agent

Zabbix agents are deployed on monitoring targets to actively monitor local resources and applications and report the gathered data to Zabbix server.
Since Zabbix 4.4, there are two types of agents available: the [Zabbix agent](concepts/agent.md) (lightweight, supported on many platforms, written in C) and the [Zabbix agent 2](concepts/agent2.md) (extra-flexible, easily extendable with plugins, written in Go).

#### Data flow

In addition it is important to take a step back and have a look at the overall data flow within Zabbix.
In order to create an item that gathers data you must first create a host.
Moving to the other end of the Zabbix spectrum you must first have an item to create a trigger.
You must have a trigger to create an action.
Thus if you want to receive an alert that your CPU load is too high on *Server X* you must first create a host entry for *Server X* followed by an item for monitoring its CPU, then a trigger which activates if the CPU is too high, followed by an action which sends you an email.
While that may seem like a lot of steps, with the use of templating it really isn't.
However, due to this design it is possible to create a very flexible setup.

![](https://www.zabbix.com/documentation/current/assets/en/manual/introduction/data_flow.png)

#### Features

Zabbix is a highly integrated network monitoring solution, offering a multiplicity of features in a single package.

**[Data gathering](config/items.md)**

- availability and performance checks
- support for SNMP (both trapping and polling), IPMI, JMX, VMware monitoring
- custom checks
- gathering desired data at custom intervals
- performed by server/proxy and by agents

**[Flexible threshold definitions](config/triggers.md)**

- you can define very flexible problem thresholds, called triggers, referencing values from the backend database

**[Highly configurable alerting](config/notifications.md)**

- sending notifications can be customized for the escalation schedule, recipient, media type
- notifications can be made meaningful and helpful using macro variables
- automatic actions include remote commands

**[Real-time graphing](config/visualization/graphs/simple.md)**

- monitored items are immediately graphed using the built-in graphing functionality

**[Web monitoring capabilities](web_monitoring.md)**

- Zabbix can follow a path of simulated mouse clicks on a web site and check for functionality and response time

**[Extensive visualization options](config/visualization.md)**

- ability to create custom graphs that can combine multiple items into a single view
- network maps
- slideshows in a dashboard-style overview
- reports
- high-level (business) view of monitored resources

**[Historical data storage](installation/requirements.md#database-size)**

- data stored in a database
- configurable history
- built-in housekeeping procedure

**[Easy configuration](config/hosts.md)**

- add monitored devices as hosts
- hosts are picked up for monitoring, once in the database
- apply templates to monitored devices

**[Use of templates](config/templates.md)**

- grouping checks in templates
- templates can inherit other templates

**[Network discovery](discovery.md)**

- automatic discovery of network devices
- agent autoregistration
- discovery of file systems, network interfaces and SNMP OIDs

**[Fast web interface](web_interface.md)**

- a web-based frontend in PHP
- accessible from anywhere
- you can click your way through
- audit log

**[Zabbix API](api.md)**

- Zabbix API provides programmable interface to Zabbix for mass manipulations, third-party software integration and other purposes.

**[Permissions system](config/users_and_usergroups.md)**

- secure user authentication
- certain users can be limited to certain views

**[Full featured and easily extensible agent](concepts/agent.md)**

- deployed on monitoring targets
- can be deployed on both Linux and Windows

**[Binary daemons](concepts/server.md)**

- written in C, for performance and small memory footprint
- easily portable

**[Ready for complex environments](concepts/proxy/distributed_monitoring.md)**

- remote monitoring made easy by using a Zabbix proxy

#### Glossary

In this section you can learn the meaning of some terms commonly used in Zabbix.

***[host](config/hosts.md)***

- *any physical or virtual device, application, service, or any other logically-related collection of monitored parameters.*

***[host group](config/hosts.md)***

- *a logical grouping of hosts.
Host groups are used when assigning access rights to hosts for different user groups.*

***[item](config/items.md)***

- *a particular piece of data that you want to receive from a host, a metric of data.*

***[value preprocessing](config/items/item.md#item-value-preprocessing)***

- *a transformation of received metric value* before saving it to the database.

***[trigger](config/triggers.md)***

- *a logical expression that defines a problem threshold and is used to "evaluate" data received in items.*

When received data is above the threshold, triggers go from *Ok* into a *Problem* state.
When received data is below the threshold, triggers stay in/return to an *Ok* state.

***[template](config/templates.md)***

- *a set of entities (items, triggers, graphs, low-level discovery rules, web scenarios) ready to be applied to one or several hosts.*

The job of templates is to speed up the deployment of monitoring tasks on a host; also to make it easier to apply mass changes to monitoring tasks.
Templates are linked directly to individual hosts.

***[template group](config/templates.md)***

- *a logical grouping of templates.
Template groups are used when assigning access rights to templates for different user groups.*

***[event](events.md)***

- *a single occurrence of something that deserves attention such as a trigger changing state or a discovery/agent autoregistration taking place.*

***[event tag](events/tagging.md)***

- *a pre-defined marker for the event.*
It may be used in event processing, permission granulation, etc.

***[complex event processing](events/complex_event_processing.md)***

- *rule-based processing for Zabbix events, allowing to process or transform events.*

***[problem](web_interface/frontend_sections/monitoring/problems.md)***

- *a trigger that is in "Problem" state.*

***[problem update](events/acknowledgment.md#updating-problems)***

- *problem management options provided by Zabbix, such as adding comment, acknowledging, changing severity or closing manually.*

***[action](config/notifications/action.md)***

- *a predefined means of reacting to an event.*

An action consists of operations (e.g., sending a notification) and conditions (*when* the operation is carried out)

***[escalation](config/notifications/action/escalations.md)***

- *a custom scenario for executing operations within an action; a sequence of sending notifications/executing remote commands.*

***[macro](config/macros.md)***

- *a variable placeholder that resolves to a specific value depending on the context.*

***[media](config/notifications/media.md)***

- *a means of delivering notifications; delivery channel.*

***[notification](config/notifications/action/operation/message.md)***

- *a message about some event sent to a user via the chosen media channel.*

***[remote command](config/notifications/action/operation/remote_command.md)***

- *a pre-defined command that is automatically executed on a monitored host upon some condition.*

***[web scenario](web_monitoring.md)***

- *one or several HTTP requests to check the availability of a web site.*

***[frontend](introduction.md#architecture)***

- *the web interface provided with Zabbix.*

***[dashboard](web_interface/frontend_sections/dashboards.md)***

- *customizable section of the web interface displaying summaries and visualizations* of important information in visual units called widgets.

***[widget](web_interface/frontend_sections/dashboards/widgets.md)***

- *visual unit displaying information of a certain kind and source* (a summary, a map, a graph, the clock, etc.), used in the dashboard.

***[Zabbix API](api.md)***

- *Zabbix API allows you to use the JSON RPC protocol to create, update and fetch Zabbix objects (like hosts, items, graphs and others) or perform any other custom tasks.*

***[Zabbix server](concepts/server.md)***

- *a central process of Zabbix software that performs monitoring, interacts with Zabbix proxies and agents, calculates triggers, sends notifications; a central repository of data.*

***[Zabbix proxy](concepts/proxy.md)***

- *a process that may collect data on behalf of Zabbix server, taking some processing load from the server.*

***[Zabbix agent](concepts/agent.md)***

- *a process deployed on monitoring targets to actively monitor local resources and applications.*

***[Zabbix agent 2](concepts/agent2.md)***

- *a new generation of Zabbix agent for actively monitoring local resources and applications, allowing the use of custom plugins for monitoring.*

Because Zabbix agent 2 shares much functionality with Zabbix agent, the term "Zabbix agent" in documentation stands for both - Zabbix agent and Zabbix agent 2, if the functional behavior is the same.
Zabbix agent 2 is only specifically named where its functionality differs.

***[encryption](security.md)***

- *support of encrypted communications between Zabbix components (server, proxy, agent, zabbix\_sender and zabbix\_get utilities)* using Transport Layer Security (TLS) protocol.

***[agent autoregistration](discovery/auto_registration.md)***

- *automated process whereby a Zabbix agent itself is registered* as a host and started to monitor.

***[network discovery](discovery/network_discovery.md)***

- *automated discovery of network devices*.

***[low-level discovery](discovery/low_level_discovery.md)***

- *automated discovery of low-level entities on a particular device* (e.g., file systems, network interfaces, etc).

***[low-level discovery rule](discovery/low_level_discovery.md#discovery-rule)***

- *set of definitions for automated discovery of low-level entities* on a device.

***[item prototype](discovery/low_level_discovery/item_prototypes.md)***

- *a metric with certain parameters as variables, ready for low-level discovery*.
After low-level discovery the variables are automatically substituted with the real discovered parameters and the metric automatically starts gathering data.

***[trigger prototype](discovery/low_level_discovery/trigger_prototypes.md)***

- *a trigger with certain parameters as variables, ready for low-level discovery*.
After low-level discovery the variables are automatically substituted with the real discovered parameters and the trigger automatically starts evaluating data.

*Prototypes* of some other Zabbix entities are also in use in low-level discovery - graph prototypes, host prototypes, host group prototypes.
