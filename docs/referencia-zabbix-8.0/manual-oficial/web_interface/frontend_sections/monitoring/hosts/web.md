<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/monitoring/hosts/web | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/monitoring/hosts/web> · Zabbix 8.0 · capturado em 2026-12-18

# Web scenarios

#### Overview

Host [web scenario](../../../../web_monitoring.md) information can be accessed
from *Monitoring* > *Hosts* by clicking Web for the respective host.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/web_monitoring.png)

Clicking the host name brings up the [host menu](../../../menu/host_menu.md). Data of disabled hosts is
also accessible. The name of a disabled host is listed in red.

The status of a web scenario can be:

- OK (green) - all steps have succeeded and Zabbix has collected data for the scenario.
- Error (red) - one or more steps have failed (see the error message for hints on which parameters may need correction).
- Unknown (gray) - no step status is available yet or no data has been collected.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/web_monitoring_3.png)

The maximum number of scenarios displayed per page depends on the *Rows per page* user profile
[setting](../../../user_profile.md#user-profile).

By default, only values that fall within the last 24 hours are
displayed. This limit has been introduced with the aim of improving
initial loading times for large pages of latest data. You can extend
this time period by changing the value of *Max history display period*
parameter in the [*Administration* > *General* > *GUI*](../../administration/general.md#gui) menu section.

The scenario name is link to more detailed statistics about it:

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_monitoring/scenario_details2.png)

##### Using filter

The page shows a list of all web scenarios of the selected host. To view
web scenarios for another host or host group without returning to the
*Monitoring* > *Hosts* page, select that host or group in the filter. You
may also filter scenarios based on tags.

##### Buttons

View mode buttons being common for all sections are described on the
[Web interface](../../../../web_interface.md#kiosk-mode)
page.
