<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/monitoring/hosts/dashboards | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/monitoring/hosts/dashboards> · Zabbix 8.0 · capturado em 2026-12-18

# Host dashboards

#### Overview

Host dashboards look similar to [global dashboards](../../dashboards.md);
however, host dashboards lack an [owner](../../dashboards.md#create-dashboard) and display data only for the selected host.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/visualization/host_dashboards.png)

When viewing host dashboards, you can switch between the configured dashboards by clicking:

- the dashboard tabs;
- the ![](https://www.zabbix.com/documentation/current/assets/en/manual/config/visualization/arrow_left.png) ![](https://www.zabbix.com/documentation/current/assets/en/manual/config/visualization/arrow_right.png) arrow buttons under the header;
- the ![](https://www.zabbix.com/documentation/current/assets/en/manual/config/visualization/arrow_down.png) arrow button under the header, which will display the full list of host dashboards available.

To switch to the *Monitoring* > *Hosts* section, click the *All hosts* navigation link under the header in the upper-left corner.

#### Configuration

Host dashboards are configured at the [template](../../../../config/templates/template.md#adding-dashboards) level.
Once a template is linked to a host, host dashboards are generated for that host.
Note that host dashboards *cannot* be configured in the [*Dashboards*](../../dashboards.md) section, which is reserved for global dashboards.

Widgets of host dashboards can also be configured only at the [template](../../../../config/templates/template.md#adding-dashboards) level, except for changing the [refresh interval](../../dashboards/widgets.md#common-parameters).
Moreover, widgets of host dashboards can only be copied to other host dashboards within the same template.
Note that widgets from global dashboards *cannot* be copied to host dashboards.

Host dashboards used to be host screens before Zabbix 5.2.
When importing an older template that contains screens, the screen import will be ignored.

#### Access

Host dashboards can be accessed:

- after searching for a host name in [global search](../../../global_search.md) (click the *Dashboards* link provided in the search results);
- after clicking a host name in *Inventory* > [*Hosts*](../../inventory/hosts.md) (click the *Dashboards* link provided in the host overview);
- from the [host menu](../../../menu/host_menu.md) by clicking *Dashboards*.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/visualization/host_menu_dashboards.png)

Note that host dashboards *cannot* be directly accessed in the *[Dashboards](../../dashboards.md)* section, which is reserved for global dashboards.
