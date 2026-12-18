<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/data_collection/maintenance | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/data_collection/maintenance> · Zabbix 8.0 · capturado em 2026-12-18

# Maintenance

#### Overview

In the *Data collection* > *Maintenance* section users can configure and
maintain maintenance periods for hosts.

A listing of existing maintenance periods with their details is
displayed.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/maintenance_periods1.png)

Displayed data:

| Column | Description |
| --- | --- |
| *Name* | Name of the maintenance period. Clicking the maintenance period name opens the [maintenance period configuration form](../../../events/maintenance.md#configuration). |
| *Type* | The type of maintenance is displayed: *With data collection* or *No data collection* |
| *Active since* | The date and time when executing maintenance periods becomes active. Note: This time does not activate a maintenance period; maintenance periods need to be set separately. |
| *Active till* | The date and time when executing maintenance periods stops being active. |
| *State* | The state of the maintenance period: **Upcoming** - will become active soon **Active** - is active **Expired** - is not active any more |
| *Description* | Description of the maintenance period is displayed. |

To configure a new maintenance period, click the *Create maintenance
period* button in the upper-right corner.

##### Mass editing options

A button below the list offers one mass-editing option:

- *Delete* - delete the maintenance periods

To use this option, mark the checkboxes before the respective
maintenance periods and click *Delete*.

##### Using filter

You can use the filter to display only the maintenance periods you are
interested in. For better search performance, data is searched with
macros unresolved.

The *Filter* link is available above the list of maintenance periods. If
you click it, a filter becomes available where you can filter
maintenance periods by host group, name and state.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/maintenance_filter1.png)

#### Calculation of queues during maintenance

The Zabbix proxy is not aware of maintenance periods; see [Calculation of queues during maintenance](../../../events/maintenance.md#calculation-of-queues-during-maintenance) for details.
