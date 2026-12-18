<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/administration/proxies | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/administration/proxies> · Zabbix 8.0 · capturado em 2026-12-18

# Proxies

#### Overview

In the *Administration* > *Proxies* section proxies for [distributed monitoring](../../../concepts/proxy/distributed_monitoring.md) can be configured in the Zabbix frontend.

#### Proxies

A listing of existing proxies with their details is displayed.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/proxies.png)

Displayed data:

| Column | Description |
| --- | --- |
| *Name* | Name of the proxy. Clicking the proxy name opens the [proxy configuration form](../../../concepts/proxy/distributed_monitoring.md#configuration). If the proxy belongs to a proxy group, the group name is displayed before the proxy name as a gray link. Clicking the group name opens the [proxy group configuration form](../../../concepts/proxy/ha.md#configuring-a-proxy-group). |
| *Mode* | Proxy mode - *Active* or *Passive*. |
| *Encryption* | Encryption status for connections from the proxy: **None** - no encryption; **PSK** - using pre-shared key; **Cert** - using certificate. |
| *State* | State of the proxy: **Unknown** - proxy was created while Zabbix server was down, or server has not yet updated the state; **Online** - proxy has communicated with Zabbix server (passive proxy responded to server request; active proxy sent request) within the failover period; **Offline** - proxy has not communicated with Zabbix server within the failover period. |
| *Version* | Proxy version (three digit version number). If proxy is outdated or unsupported, version number is highlighted (red) and info status icon (yellow or red) is displayed. Hover over the icon for details. |
| *Last seen (age)* | The time when the proxy was last seen by the server. |
| *Item count* | The number of enabled items on enabled hosts assigned to the proxy. |
| *Required vps* | Required proxy performance (the number of values that need to be collected per second). |
| *Hosts* | Count of enabled hosts assigned to the proxy and a list of hosts monitored by the proxy. Clicking the host name opens the [host configuration form](../../../config/hosts/host.md#configuration). |

To configure a new proxy, click the *Create proxy* button in the upper-right corner.
To deploy a new proxy in Zabbix Cloud, click the *Create proxy in Cloud* button next to it.
This opens Zabbix Cloud in a new browser tab, where you can create a proxy node.
Once the proxy node is created, configure the proxy using the *Create proxy* button.
For more information, see [Set up a Zabbix Cloud proxy](https://www.zabbix.com/documentation/current/en/cloud/proxy_configuration).

##### Mass editing options

Buttons below the list offer some mass-editing options:

- *Refresh configuration* - refresh configuration of the proxies;
- *Enable hosts* - change the status of hosts monitored by the proxy to *Monitored*;
- *Disable hosts* - change the status of hosts monitored by the proxy to *Not monitored*;
- *Delete* - delete the proxies.

To use these options, mark the checkboxes before the respective proxies, then click the required button.

##### Using filter

You can use the filter to display only the proxies you are interested in.
For better search performance, data is
searched with macros unresolved.

The *Filter* link is available above the list of proxies.
If you click it, a filter becomes available where you can
filter proxies by name, mode and version.
Note that the filter option *Outdated* displays both outdated (partially
supported) and unsupported proxies.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/proxies_filter1.png)
