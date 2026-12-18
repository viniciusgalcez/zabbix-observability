<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/concepts/proxy/distributed_monitoring | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/concepts/proxy/distributed_monitoring> · Zabbix 8.0 · capturado em 2026-12-18

# Distributed monitoring using proxies

### Overview

Zabbix proxies can be used to create an effective and reliable distributed monitoring setup.

Proxies are deployed locally to collect performance and availability data.
Then the data is reported to a centralized server.

A Zabbix proxy can be used to:

- Monitor remote locations
- Monitor locations having unreliable communications
- Offload Zabbix server when monitoring thousands of devices
- Collect telemetry data for application performance monitoring ([APM](../../web_interface/frontend_sections/apm.md))

![](https://www.zabbix.com/documentation/current/assets/en/manual/proxies/proxy.png)

The proxy requires only one TCP connection to the Zabbix server.
This way it is easier to get around a firewall as you only need to configure one firewall rule.

Zabbix proxy must use a separate database.
Pointing it to the Zabbix server database will break the configuration.

All data collected by the proxy is stored locally before transmitting it over to the server.
This way no data is lost due to any temporary communication problems with the server.
The `ProxyLocalBuffer` and `ProxyOfflineBuffer` parameters in the [proxy configuration file](proxy_params.md) control for how long the data is kept locally.

It may happen that a proxy, which receives the latest configuration changes directly from Zabbix server database, has a more up-to-date configuration than Zabbix server whose configuration may not be updated as fast due to the value of [CacheUpdateFrequency](../server/server_params.md).
As a result, proxy may start gathering data and send them to Zabbix server that ignores these data.

Zabbix proxy is a data collector.
It does not calculate triggers, process events or send alerts.
For an overview of what proxy functionality is, review the following table:

| Function | | Supported by proxy |
| --- | --- | --- |
| Items | | |
|  | *Zabbix agent checks* | **Yes** |
| *Zabbix agent checks (active)* | **Yes** 1 |
| *Simple checks* | **Yes** |
| *Trapper items* | **Yes** |
| *SNMP checks* | **Yes** |
| *SNMP traps* | **Yes** |
| *IPMI checks* | **Yes** |
| *JMX checks* | **Yes** |
| *Log file monitoring* | **Yes** |
| *Internal checks* | **Yes** |
| *SSH checks* | **Yes** |
| *Telnet checks* | **Yes** |
| *External checks* | **Yes** |
| *Dependent items* | **Yes** |
| *Script items* | **Yes** |
| *Browser items* | **Yes** |
| *Telemetry query items* | **Yes** |
| Built-in web monitoring | | **Yes** |
| Item value preprocessing | | **Yes** |
| Network discovery | | **Yes** |
| Active agent autoregistration | | **Yes** |
| Low-level discovery | | **Yes** 2 |
| Remote commands | | **Yes** |
| Telemetry data collection (APM) | | **Yes** 3 |
| Calculating triggers | | *No* |
| Processing events | | *No* |
| Event correlation | | *No* |
| Sending alerts | | *No* |

[1] To make sure that an agent asks the proxy (and not the server) for active checks, the proxy must be listed in the **ServerActive** parameter in the agent configuration file.  
[2] For LLD, Zabbix proxy only collects and preprocesses the data and then sends it to Zabbix server for further processing.  
[3] Telemetry data is collected only if APM is enabled on the proxy (see the *APM* tab in [proxy configuration](#adding-proxies)); Zabbix server cannot receive telemetry data.

##### Proxy features

When making a choice of using/not using a proxy, several considerations
must be taken into account.

|  | Proxy |
| --- | --- |
| *Lightweight* | **Yes** |
| *GUI* | No |
| *Works independently* | **Yes** |
| *Easy maintenance* | **Yes** |
| *Automatic DB creation* | **Yes**1 |
| *Local administration* | No |
| *Ready for embedded hardware* | **Yes** |
| *One way TCP connections* | **Yes** |
| *Centralized configuration* | **Yes** |
| *Generates notifications* | No |

1 Automatic DB creation feature works only with SQLite.
Other supported databases require [manual setup](../../appendix/install/db_scripts.md).

The Zabbix proxy is not aware of maintenance periods; see [Calculation of queues during maintenance](../../events/maintenance.md#calculation-of-queues-during-maintenance) for details.

##### Protection from overloading

If Zabbix server was down for some time, and proxies have collected a lot of data, and then the server starts, it may get overloaded (history cache usage stays at 95-100% for some time).
This overload could result in a performance hit, where checks are processed slower than they should.
Protection from this scenario was implemented to avoid problems that arise due to overloading history cache.

When Zabbix server history cache is full the history cache write access is being throttled, stalling server data gathering processes.
The most common history cache overload case is after server downtime when proxies are uploading gathered data.
To avoid this proxy throttling was added (currently it cannot be disabled).

When history cache usage reaches 80%, the Zabbix server enters throttling mode.
In throttling mode the server accepts proxy data only when history cache usage is below 60%, rotating the accepted proxies.
Once history cache usage drops below 20%, the server switches back to normal mode.

Additionally, when history cache usage exceeds 60%, the Zabbix server can defer individual proxies while in normal mode if their uploads are truncated because of upload limits.
This decision is applied at the instant the server evaluates a proxy upload and therefore may not always be reflected immediately in history cache usage graphs (the `zabbix[wcache,history,pused]` internal item and its update interval may miss short spikes).

This throttling mode will continue until either cache usage hits 80% again or falls down to 20% or the throttling list is empty.
In the first case the server will stop accepting proxy data again.
In the other two cases the server will start working normally, accepting data from all proxies.

The above information can be illustrated in the following table:

| History write cache usage | Zabbix server mode | Zabbix server action |
| --- | --- | --- |
| Above 60% (in "Normal" mode, until reaching 80%) | Normal | Defers proxies whose upload batch was truncated because of upload limits; keeps accepting other proxies. |
| Reaches 80% | Wait | Stops accepting proxy data, but keeps a throttling list (a prioritized list of proxies to contact later). |
| Drops below 60% (after "Wait" mode) | Throttling | Starts accepting proxy data again, rotating through the proxies on the throttling list. |
| Drops below 20% (after "Throttling" mode) | Normal | Drops the throttling list and starts accepting proxy data normally. |

You may use the [zabbix[wcache,history,pused]](../../config/items/itemtypes/internal.md#wcache) internal item to correlate this behavior of Zabbix server with a metric.

### Configuration

Once you have [installed](../../installation.md) and [configured](proxy_params.md) a proxy, it is time to configure it in the Zabbix frontend.

##### Adding proxies

Instead of installing a proxy on your own infrastructure, you can deploy one in Zabbix Cloud.
To do so, click *Create proxy in Cloud* in *Administration* > *Proxies*; Zabbix Cloud will open in a new browser tab.
After creating a proxy node there, configure the proxy in Zabbix frontend as described below.
For more information, see [Set up a Zabbix Cloud proxy](https://www.zabbix.com/documentation/current/en/cloud/proxy_configuration).

To configure a proxy in Zabbix frontend:

1. Go to *Administration* > *Proxies*.
2. Click *Create proxy*.
3. Enter the proxy parameters in the form.

![](https://www.zabbix.com/documentation/current/assets/en/manual/distributed_monitoring/proxy.png)

| Parameter | | Description |
| --- | --- | --- |
| *Proxy name* | | Enter the proxy name. It must be the same name as in the *Hostname* parameter in the proxy configuration file. |
| *Proxy group* | | Select one proxy group for proxy [load balancing/high availability](ha.md). |
| *Address for active agents* | | Enter address the monitored active agents or senders must connect to. Supported **only** for Zabbix 7.0 agents or later. This address is used to connect to both active and passive proxies. This field is only available if a proxy group is selected in the *Proxy group* field. |
|  | *Address* | IP address/DNS name to connect to. |
| *Port* | TCP port number (10051 by default) to connect to. User macros are supported. |
| *Proxy mode* | | Select the proxy mode. **Active** - the proxy will connect to the Zabbix server and request configuration data **Passive** - Zabbix server connects to the proxy *Note* that without encrypted communications (sensitive) proxy configuration data may become available to parties having access to the Zabbix server trapper port when using an active proxy. This is possible because anyone may pretend to be an active proxy and request configuration data if authentication does not take place or proxy addresses are not limited in the *Proxy address* field. |
| *Proxy address* | | If specified then active proxy requests are only accepted from this list of comma-delimited IP addresses, optionally in CIDR notation, or DNS names of active Zabbix proxy. This field is only available if an active proxy is selected in the *Proxy mode* field. Macros are not supported. |
| *Interface* | | Enter interface details for a passive proxy. This field is only available if a passive proxy is selected in the Proxy mode field. |
|  | *Address* | IP address/DNS name of the passive proxy. |
| *Port* | TCP port number of the passive proxy (10051 by default). User macros are supported. |
| *Description* | | Enter the proxy description. |

The **Encryption** tab allows you to require [encrypted connections](../../security.md) with the proxy.

| Parameter | Description |
| --- | --- |
| *Connections to proxy* | How the server connects to the passive proxy: no encryption (default), using PSK (pre-shared key) or certificate. |
| *Connections from proxy* | Select what type of connections are allowed from the active proxy. Several connection types can be selected at the same time (useful for testing and switching to other connection type). Default is "No encryption". |
| *Issuer* | Allowed issuer of certificate. Certificate is first validated with CA (certificate authority). If it is valid, signed by the CA, then the *Issuer* field can be used to further restrict allowed CA. This field is optional, intended to use if your Zabbix installation uses certificates from multiple CAs. |
| *Subject* | Allowed subject of certificate. Certificate is first validated with CA. If it is valid, signed by the CA, then the *Subject* field can be used to allow only one value of *Subject* string. If this field is empty then any valid certificate signed by the configured CA is accepted. |
| *PSK identity* | Pre-shared key identity string. Do not put sensitive information in the PSK identity, it is transmitted unencrypted over the network to inform a receiver which PSK to use. |
| *PSK* | Pre-shared key (hex-string). Maximum length: 512 hex-digits (256-byte PSK) if Zabbix uses GnuTLS or OpenSSL library, 64 hex-digits (32-byte PSK) if Zabbix uses mbed TLS (PolarSSL) library. Example: 1f87b595725ac58dd977beef14b97461a7c1045b9a1c963065002c5473194952 |

The **APM** tab allows you to configure application performance monitoring (APM) on the proxy.
The proxy can collect telemetry data (traces, metrics, and logs) sent by applications or OpenTelemetry collectors over the OpenTelemetry protocol (OTLP/gRPC), and write the data to the [telemetry data source](../../web_interface/frontend_sections/administration/general.md#apm).

![](https://www.zabbix.com/documentation/current/assets/en/manual/distributed_monitoring/proxy_apm.png)

| Parameter | | Description |
| --- | --- | --- |
| *Data collection enabled* | | Mark the checkbox to enable telemetry data collection on the proxy. Before enabling telemetry data collection, set the [`StartAPMCollector`](proxy_params.md#startapmcollector) parameter to `1` in the proxy configuration file (requires Zabbix proxy with [APM support](../../installation/install/packages.md#package-installation-notes)). |
| *Max messages per second* | | Set the maximum number of messages per second the proxy accepts: **Unlimited** - accept all incoming messages. **Custom** - accept up to the specified number of messages per second.  A message is an OTLP request sent by an application, an OpenTelemetry collector, or another telemetry source. Its size depends on the sender; for example, an OpenTelemetry collector may batch thousands of spans into one message, while a simple application may send smaller messages (e.g., one per trace).  If the limit is exceeded, the proxy responds with the gRPC status code `UNAVAILABLE` (temporary error), so the sender may retry sending the message later, depending on its configuration. |
| *Resource attributes* | | Specify the [resource attributes](https://opentelemetry.io/docs/concepts/resources/) to add to incoming telemetry data of the selected category (e.g., to mark all data received by this proxy with its environment or region). You can then use these attributes to filter telemetry data, for example, in [telemetry query](../../config/items/itemtypes/telemetry_query.md) item conditions.  If incoming data already contains a resource attribute with the same key, the incoming attribute is kept instead of the one specified here. |
|  | *Key* | Enter the attribute key (e.g., `deployment.environment`, `cloud.region`). Must be unique for the selected *Category*. |
| *Value* | Enter the attribute value (e.g., `production`, `eu-central-1`). Can be empty. |
| *Category* | Select the category of incoming data the attribute applies to: *Traces*, *Metrics*, or *Logs*. |

The **Timeouts** tab allows you to override [global](../../web_interface/frontend_sections/administration/general.md#timeouts) timeouts for item types that support it.

![](https://www.zabbix.com/documentation/current/assets/en/manual/distributed_monitoring/proxy_timeout.png)

| Parameter | Description |
| --- | --- |
| *Timeouts for item types* | Set [item timeout](../../config/items/item.md#flexible-timeout-support) (based on its type): **Global** - use global timeout (displayed in the grayed out *Timeout* field per item type); **Override** - set a custom timeout (in the *Timeout* field for each item type). Allowed range: 1 - 600s (default: inherited from [global](../../web_interface/frontend_sections/administration/general.md#timeouts) timeouts). [Time suffixes](../../appendix/suffixes.md#time-suffixes), e.g., 30s, 1m, and [user macros](../../config/macros/user_macros.md) are supported.  Clicking the *Global timeouts* link allows you to configure [global](../../web_interface/frontend_sections/administration/general.md#timeouts) timeouts. Note that the *Global timeouts* link is visible only to users of *Super admin* type with permissions to the *Administration* > [*General*](../../web_interface/frontend_sections/administration/general.md) frontend section.  Note that while proxy-level timeouts override the global ones, they will be overridden by individual item timeouts, if [configured](../../config/items/item.md#configuration). |

If the proxy major version does not match the server major version, ![](https://www.zabbix.com/documentation/current/assets/en/manual/distributed_monitoring/info_yellow.png) icon will be displayed next to *Timeouts for item types*, with the hover message "Timeouts disabled because the proxy and server versions do not match".
In such cases, the proxy will use the [`Timeout`](proxy_params.md#timeout) parameter from the proxy configuration file.

The editing form of an existing proxy has the following additional buttons:

- *Refresh configuration* - refresh configuration of the proxy;
- *Clone* - create a new proxy based on the properties of the existing proxy;
- *Delete* - delete the proxy.

##### Host configuration

You can specify that an individual host should be monitored by a proxy or proxy group in the [host configuration](../../config/hosts/host.md) form, using the *Monitored by* field.

![](https://www.zabbix.com/documentation/current/assets/en/manual/proxies/proxy_set.png)

Host [mass update](../../config/hosts/hostupdate.md) is another way of specifying that hosts should be monitored by a proxy or proxy group.
