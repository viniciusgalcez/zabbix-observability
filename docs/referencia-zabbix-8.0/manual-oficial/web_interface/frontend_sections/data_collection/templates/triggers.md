<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/data_collection/templates/triggers | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/data_collection/templates/triggers> · Zabbix 8.0 · capturado em 2026-12-18

# Triggers

#### Overview

The trigger list for a template can be accessed from *Data collection* > *Templates* by clicking *Triggers* for the respective template.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/template_triggers.png)

Displayed data:

| Column | Description |
| --- | --- |
| *Severity* | Severity of the trigger is displayed by both name and cell background color. |
| *Template* | Template the trigger belongs to. Clicking the template name opens the [template configuration form](../../../../config/templates/template.md#creating-a-template). This column is displayed only if multiple templates or no templates are selected in the filter. |
| *Name* | Name of the trigger displayed as a blue link to trigger details. Clicking the trigger name link opens the [trigger configuration form](../../../../config/triggers/trigger.md#configuration). If the trigger is inherited from another template, the template name is displayed before the trigger name as a gray link. Clicking the template link opens the trigger list on that template level. |
| *Operational data* | Definition of the trigger's operational data, containing arbitrary strings and macros that are resolved dynamically in *Monitoring* > *Problems* and in the *Problems* and *Problems by severity* dashboard widgets. For details, see the description of the *Operational data* field in [trigger configuration](../../../../config/triggers/trigger.md#configuration). |
| *Expression* | Trigger expression is displayed. The template-item part of the expression is displayed as a link, leading to the [item configuration form](../../../../config/items/item.md#configuration). |
| *Status* | Trigger status is displayed - *Enabled* or *Disabled*. By clicking the status you can change it - from Enabled to Disabled (and back). |
| *Tags* | If a trigger contains tags, tag name and value are displayed in this column. |

To configure a new trigger, click the *Create trigger* button at the upper-right corner.

##### Mass editing options

Buttons below the list offer some mass-editing options:

- *Enable* - change trigger status to *Enabled*
- *Disable* - change trigger status to *Disabled*
- *Copy* - copy the triggers to other hosts or templates
- [*Mass update*](../hosts/triggers.md#using-mass-update) - update several properties for a number of triggers
  at once
- *Delete* - delete the triggers

To use these options, mark the checkboxes before the respective
triggers, then click the required button.

##### Using filter

You can use the filter to display only the triggers you are interested
in. For better search performance, data is searched with macros
unresolved.

The *Filter* icon is available at the upper-right corner. Clicking it
will open a filter where you can specify the desired filtering criteria.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/template_trigger_filter.png)

| Parameter | Description |
| --- | --- |
| *Template groups* | Filter by one or more template groups. Specifying a parent template group implicitly selects all nested groups. |
| *Templates* | Filter by one or more templates. If template groups are already selected above, template selection is limited to those groups. |
| *Name* | Filter by trigger name. |
| *Severity* | Select to filter by one or several trigger severities. |
| *Status* | Filter by trigger activation status (Enabled/Disabled). |
| *Tags* | Filter by trigger tag name and value. It is possible to include as well as exclude specific tags and tag values. Several conditions can be set. Tag name matching is always case-sensitive. There are several operators available for each condition: **Exists** - include the specified tag names **Equals** - include the specified tag names and values (case-sensitive) **Contains** - include the specified tag names where the tag values contain the entered string (substring match, case-insensitive) **Does not exist** - exclude the specified tag names **Does not equal** - exclude the specified tag names and values (case-sensitive) **Does not contain** - exclude the specified tag names where the tag values contain the entered string (substring match, case-insensitive) There are two calculation types for conditions: **And/Or** - all conditions must be met, conditions having the same tag name will be grouped by the Or condition **Or** - enough if one condition is met Macros and [macro functions](../../../../config/macros/macro_functions.md) are supported in tag name and tag value fields. |
| *Inherited* | Filter triggers inherited (or not inherited) from linked templates. |
| *With dependencies* | Filter triggers with (or without) dependencies. |
