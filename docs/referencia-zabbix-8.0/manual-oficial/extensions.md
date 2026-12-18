<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/extensions | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/extensions> · Zabbix 8.0 · capturado em 2026-12-18

# Extensions

#### Overview

Although Zabbix offers a multiplicity of features, there is always room for additional functionality.
Extensions are a convenient way of modifying and enhancing the monitoring capabilities of Zabbix
without changing its source code.

You can extend Zabbix functionality either by using built-in extension options
(trapper items, user parameters, etc.) or by using or creating custom extensions (loadable modules, plugins, etc.).

This section provides an overview with references to all the options for extending Zabbix.

#### Data collection with custom commands

##### Trapper items

[Trapper items](config/items/itemtypes/trapper.md) are items that accept incoming data instead of querying for it.
Trapper items are useful for sending specific data to Zabbix server or proxy, for example, periodic availability and performance data in the case of long-running user scripts.
Sending data to Zabbix server or proxy is possible using the [Zabbix sender](concepts/sender.md) utility or Zabbix sender [protocol](concepts/sender/sender_protocol.md).
Sending data to Zabbix server is also possible using the [`history.push`](api/reference/history/push.md) API method.

##### External checks

An [external check](config/items/itemtypes/external.md) is an item for executing checks
by running an executable, for example, a [shell script](appendix/command_execution.md) or a binary.

External checks are executed by Zabbix server or proxy (when host is monitored by proxy),
and do not require an agent running on the host being monitored.

##### User parameters

A [user parameter](config/items/userparameters.md) is a user-defined command (associated with a user-defined key)
that, when executed, can retrieve the data you need from the host where Zabbix agent is running.
User parameters are useful for configuring agent or agent 2 items that are not predefined in Zabbix.

##### `system.run[]` Zabbix agent items

`system.run[]` Zabbix [agent item](config/items/itemtypes/zabbix_agent.md#system.run)
is an item for a user-defined command (associated with a predefined key `system.run[]`,
for example, `system.run[myscript.sh]`) that can be executed on the host where Zabbix agent is running.

`system.run[]` items are disabled by default and, if used, must be enabled ([allowed](config/items/restrict_checks.md)) and defined in the Zabbix agent or Zabbix agent 2 configuration file ([`AllowKey`](concepts/agent/agentd_params.md#allowkey) or [`AllowKeyRegexp`](concepts/agent/agentd_params.md#allowkeyregexp) configuration parameter).

User-defined commands in items such as external checks, user parameters and `system.run[]` Zabbix agent items
are executed from the OS user that is used to run Zabbix components.
To execute these commands, this user must have the necessary permissions.

##### HTTP agent items

[HTTP agent](config/items/itemtypes/http.md) item is an item for executing data requests over HTTP/HTTPS.
HTTP agent items are useful for sending requests to HTTP endpoints to retrieve data from services such as *Elasticsearch* and *OpenWeatherMap*, for checking the status of Zabbix API or the status of Apache or NGINX web server, etc.
HTTP agent items (with trapping enabled) can also function as [trapper items](#trapper-items).

##### Script items

A [script item](config/items/itemtypes/script.md)
is an item for executing user-defined JavaScript code that retrieves data over HTTP/HTTPS.
Script items are useful when the functionality provided by HTTP agent items is not enough.
For example, in demanding data collection scenarios that require multiple steps or complex logic,
a script item can be configured to make an HTTP call, then process the data received,
and then pass the transformed value to a second HTTP call.

HTTP agent items and script items are supported by Zabbix server and proxy, and do not require an agent running on the host being monitored.

#### Advanced extensions

##### Loadable modules

[Loadable modules](extensions/loadablemodules.md), written in C, are a versatile
and performance-minded option for extending the functionality of Zabbix components (server, proxy, agent)
on UNIX platforms. A loadable module is basically a shared library used by Zabbix daemon and loaded on startup.
The library should contain certain functions,
so that a Zabbix process may detect that the file is indeed a module it can load and work with.

Loadable modules have a number of benefits, including the ability to add new metrics or implement any other logic
(for example, Zabbix [history data export](extensions/loadablemodules.md#providing-history-export-callbacks)),
great performance, and the option to develop, use and share the functionality they provide.
It contributes to trouble-free maintenance
and helps to deliver new functionality easier and independently of the Zabbix core code base.

Loadable modules are especially useful in a complex monitoring setup.
When monitoring embedded systems, having a large number of monitored parameters
or heavy scripts with complex logic or long startup time,
extensions such as user parameters, `system.run[]` Zabbix agent items, and external checks
will have an impact on performance.
Loadable modules offer a way of extending Zabbix functionality without sacrificing performance.

##### Plugins

Plugins extend the monitoring capabilities of Zabbix agent 2.
Written in the Go programming language, they provide an alternative to loadable modules (written in C).

It is possible to develop your own plugin (independent data collector) for Zabbix agent 2. See [Developer center](https://www.zabbix.com/documentation/current/en/devel/plugins).

#### Alert customization

##### Webhooks

A [webhook](config/notifications/media/webhook.md)
is a Zabbix [media type](config/notifications/media.md)
that provides an option to extend Zabbix alerting capabilities
to external software such as helpdesk systems, chats, or messengers.
Similarly to script items, webhooks are useful for making HTTP calls using custom JavaScript code,
for example, to push notifications to different platforms such as Microsoft Teams, Discord, and Jira.
It is also possible to return some data (for example, about created helpdesk tickets) that is then displayed in Zabbix.

Existing webhooks are available
in the Zabbix [Git repository](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media?at=refs%2Fheads%2Frelease%2F8.0).
For custom webhook development,
see [Webhook development guidelines](https://www.zabbix.com/documentation/guidelines/en/webhooks).

##### Alert scripts

An [alert script](config/notifications/media/script.md)
is a Zabbix [media type](config/notifications/media.md)
that provides an option to create an alternative way (script) to handle Zabbix alerts.
Alert scripts are useful if you are not satisfied with the existing media types for sending alerts in Zabbix.

#### Frontend customization

##### Custom themes

It is possible to change Zabbix frontend visual appearance by using custom themes. See the
[instructions](web_interface/theming.md) on creating and applying your own themes.

##### Frontend modules

[Frontend modules](extensions/frontendmodules.md) provide an option to extend Zabbix frontend functionality
by adding third-party modules or by developing your own.
With frontend modules you can add new menu items, their respective views, actions, etc.

#### Global scripts

A [global script](web_interface/frontend_sections/alerts/scripts.md)
is a user-defined set of commands that can be executed on a monitoring target (by shell (/bin/sh) interpreter),
depending on the configured scope and user permissions.
Global scripts can be configured for the following actions:

- Action [operation](config/notifications/action/operation.md)
- [Manual host action](web_interface/menu/host_menu.md#overview)
- [Manual event action](web_interface/menu/event_menu.md#content)

Global scripts are useful in many cases.
For example, if configured for action operations or manual host actions, you can use global scripts
to automatically or manually execute [remote commands](config/notifications/action/operation/remote_command.md)
such as restarting an application (web server, middleware, CRM, etc.)
or freeing disk space (removing older files, cleaning `/tmp`, etc).
Or, another example, if configured for manual event actions,
you can use global scripts to manage problem tickets in external systems.

Global scripts can be executed by Zabbix server, proxy or agent.

User-defined commands are executed from the OS user that is used to run Zabbix components.
To execute these commands, this user must have the necessary permissions.

#### Zabbix API

[Zabbix API](api.md) is an HTTP-based API that is part of Zabbix frontend.
With Zabbix API, you can do any of the following operations:

- Programmatically retrieve and modify the configuration of Zabbix.
- Import and export Zabbix configuration.
- Access Zabbix historical and trend data.
- Configure applications to work with Zabbix.
- Integrate Zabbix with third-party software.
- Automate routine tasks.

Zabbix API consists of a multiplicity of methods that are nominally grouped into separate APIs.
Each method performs a specific task.
For the available methods, as well as an overview of the functions provided by Zabbix API,
see Zabbix API [Method reference](api/reference.md).
