<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/reports/audit_log | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/reports/audit_log> · Zabbix 8.0 · capturado em 2026-12-18

# Audit log

#### Overview

In the *Reports* > *Audit log* section, the records of user and system activity can be viewed.

For audit records to be collected and displayed, the *Enable audit logging* checkbox has to be marked in the *Administration* > [*Audit log*](../administration/audit_log.md) section.
Without this setting enabled, the history of activities will not be recorded in the database and will not be shown in the audit log.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/audit_log.png)

Audit log displays the following data:

| Column | Description |
| --- | --- |
| *Time* | Timestamp of the audit record. |
| *User* | User who performed the activity. |
| *IP* | IP from which the activity was initiated. Clicking the hyperlink will result in filtering audit log records by this IP. |
| *Resource* | Type of the affected resource (*API token*, *Action*, *Authentication*, *Autoregistration*, etc.). |
| *ID* | ID of the affected resource. Clicking the hyperlink will result in filtering audit log records by this resource ID. |
| *Action* | Type of the activity (*Add*, [*Configuration refresh*](../administration/proxies.md#mass-editing-options), *Delete*, *Execute*, *Failed login*, *History clear*, *Login*, *Logout*, [*Push*](../../../api/reference/history/push.md), *Update*). |
| *Recordset ID* | Shared ID for all audit log records created as a result of the same operation. For example, when linking a template to a host, a separate audit log record is created for each inherited template entity (item, trigger, etc.) - all these records will have the same *Recordset ID*. Clicking the hyperlink will result in filtering audit log records by this *Recordset ID*. |
| *Details* | Description of the resource and detailed information about the performed activity. If a record contains more than two rows, an additional *Details* link will be displayed. Click this link to view the full list of changes. |

When a [trapper item](../../../config/items/itemtypes/trapper.md) or an [HTTP agent item](../../../config/items/itemtypes/http.md) (with trapping enabled) has received some data,
an entry in the audit log will be added only if the data was sent using the [`history.push`](../../../api/reference/history/push.md) API method, and not the [Zabbix sender](../../../concepts/sender.md) utility.

#### Buttons

The button at the upper-right corner of the page offers the following option:

|  |  |
| --- | --- |
|  | Export audit log records from all pages to a CSV file. If a filter is applied, only the filtered records will be exported. |

#### Using filter

The filter is located below the *Audit log* bar.
It can be opened and collapsed by clicking the *Filter* tab in the upper-right corner.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/audit_log_filter.png)

You may use the filter to narrow the records by user, affected resource, resource ID, performed operation (*Recordset ID*), and IP.
Depending on the resource, one or more specific actions can be selected in the filter.

For better search performance, all data is searched with macros unresolved.

#### Time period selector

The time period selector next to the filter allows you to select often required periods with one mouse click.
For more information, see [Time period and host selectors](../../time_period_selector.md).
