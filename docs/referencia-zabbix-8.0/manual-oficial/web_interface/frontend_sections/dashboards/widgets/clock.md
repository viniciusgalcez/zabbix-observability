<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/dashboards/widgets/clock | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/dashboards/widgets/clock> · Zabbix 8.0 · capturado em 2026-12-18

# Clock

#### Overview

The *Clock* widget displays local, server, or host time in analog or digital format.

|  |  |
| --- | --- |
|  |  |

#### Configuration

To configure, select *Clock* as type:

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/clock.png)

In addition to the parameters that are [common](../widgets.md#common-parameters)
for all widgets, you may set the following specific options:

|  |  |
| --- | --- |
| *Time type* | Select the time type: **Local time** - current time of the device running the web browser, displayed by default in that device's time zone; **Server time** - current time of the web server that runs Zabbix frontend, displayed by default in the [time zone](../../../time_zone.md) set by `date.timezone` in the web server's PHP configuration (UTC if `date.timezone` is not set); **Host time** - time of a monitored host, based on the latest value of the selected item and displayed in the host's time zone. If the item has no data, the clock displays "No data". To display local or server time in a different time zone, use the *Override time zone* parameter. |
| *Item* | Select the item with the [`system.localtime[local]`](../../../../config/items/itemtypes/zabbix_agent.md#system.localtime) item key to display the host time. This parameter is available if *Time type* is set to "Host time". |
| *Clock type* | Select the clock type (analog or digital). |
| *Override time zone* | Select the time zone. This parameter is available for the *Local time* and *Server time* time types. |
| *Show* | Select one or more information units (date, time, time zone) to display in the digital clock. The unit size automatically adapts to the displayed units, widget size, and display scaling. This parameter is available if *Clock type* is set to "Digital". |
| *Advanced configuration* | Click the *Advanced configuration* header to display [advanced configuration](#advanced-configuration) options for the digital clock. This section is available if *Clock type* is set to "Digital". |

#### Advanced configuration

Advanced configuration options are available in the collapsible *Advanced configuration* section,
and only for those elements that are selected in the *Show* field (see above).

Additionally, advanced configuration allows you to change the background color for the whole widget.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/clock_advanced.png)

|  | |  |
| --- | --- | --- |
| *Background color* | | Select the background color from the color picker. `D` stands for default color (depends on the frontend theme). To return to the default value, click the *Use default* button in the color picker. |
| **Date** | | This section is available when the *Date* checkbox is selected for the *Show* parameter. |
|  | *Bold* | Mark the checkbox to display date in bold type. |
| *Color* | Select the date color from the color picker. `D` stands for default color (depends on the frontend theme). To return to the default value, click the *Use default* button in the color picker. |
| **Time** | | This section is available when the *Time* checkbox is selected for the *Show* parameter. |
|  | *Bold* | Mark the checkbox to display time in bold type. |
| *Color* | Select the time color from the color picker. `D` stands for default color (depends on the frontend theme). To return to the default value, click the *Use default* button in the color picker. |
| *Seconds* | Mark the checkbox to display seconds. Otherwise, only hours and minutes will be displayed. |
| *Format* | Select to display a 24-hour or 12-hour time. |
| **Time zone** | | This section is available when the *Time zone* checkbox is selected for the *Show* parameter. |
|  | *Bold* | Mark the checkbox to display time zone in bold type. |
| *Color* | Select the time zone color from the color picker. `D` stands for default color (depends on the frontend theme). To return to the default value, click the *Use default* button in the color picker. |
| *Format* | Select to display time zone in short format (e.g., `New York`) or full format (e.g.,`(UTC-04:00) America/New York`). |
