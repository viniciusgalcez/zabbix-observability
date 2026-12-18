<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/data_collection/templategroups | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/data_collection/templategroups> · Zabbix 8.0 · capturado em 2026-12-18

# Template groups

#### Overview

In the *Data collection* > *Templates groups* section users can configure and
maintain template groups.

A listing of existing template groups with their details is displayed. You
can search and filter template groups by name.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/template_groups.png)

Displayed data:

| Column | Description |
| --- | --- |
| *Name* | Name of the template group. Clicking the group name opens the [template group configuration form](../../../config/templates/template_groups.md#configuration). |
| *Templates* | Number of templates in the group (displayed in gray) followed by the list of group members.   Clicking a template name will open the [template configuration form](../../../config/templates/template.md#creating-a-template).  Clicking the number opens the list of templates in this group. |

##### Mass editing options

To delete several template groups at once, mark the checkboxes before the respective groups, then click the Delete button below the list.

##### Using filter

You can use the filter to display only the template groups you are
interested in. For better search performance, data is searched with
macros unresolved.
