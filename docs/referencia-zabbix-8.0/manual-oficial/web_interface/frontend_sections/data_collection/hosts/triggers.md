<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/data_collection/hosts/triggers | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/data_collection/hosts/triggers> · Zabbix 8.0 · capturado em 2026-12-18

# Triggers

#### Overview

The trigger list for a host can be accessed from *Data collection* > *Hosts*
by clicking *Triggers* for the respective host.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/triggers.png)

Displayed data:

| Column | Description |
| --- | --- |
| *Severity* | Severity of the trigger is displayed by both name and cell background color. |
| *Value* | Trigger state is displayed: **OK** - OK state **PROBLEM** - Problem state |
| *Host* | Host of the trigger. Clicking the host name opens the [host configuration form](../../../../config/hosts/host.md#configuration). This column is displayed only if multiple hosts or no hosts are selected in the filter. |
| *Name* | Name of the trigger, displayed as a blue link to trigger details. Clicking the trigger name link opens the [trigger configuration form](../../../../config/triggers/trigger.md#configuration). If the host trigger belongs to a template, the template name is displayed before the trigger name as a gray link. Clicking the template link will open the trigger list on the template level. If the trigger has been created from a trigger prototype, its name is preceded by the low-level discovery rule name, in orange. Clicking the discovery rule name opens the trigger prototype list. |
| *Operational data* | Definition of the trigger's operational data, containing arbitrary strings and macros that are resolved dynamically in *Monitoring* > *Problems* and in the *Problems* and *Problems by severity* dashboard widgets. For details, see the description of the *Operational data* field in [trigger configuration](../../../../config/triggers/trigger.md#configuration). |
| *Expression* | Trigger expression is displayed. The host-item part of the expression is displayed as a link, leading to the [item configuration form](../../../../config/items/item.md#configuration). |
| *Status* | Trigger status is displayed - *Enabled*, *Disabled*, or [*Unknown*](../../../../config/triggers/expression.md#unknown-expression-state). By clicking the status you can manually change it - from Enabled to Disabled (and back); from Unknown to Disabled (and back). Problems of a disabled trigger are no longer displayed in the frontend, but are not deleted. Discovered triggers that have been lost are marked with an info icon. The tooltip text provides details on their status. |
| *Info* | If everything is working correctly, no icon is displayed in this column. In case of errors, a square icon with the letter "i" is displayed. Hover over the icon to see a tooltip with the error description. |
| *Tags* | If a trigger contains tags, tag name and value are displayed in this column. |

To configure a new trigger, click the *Create trigger* button at the upper-right corner.

##### Mass editing options

Buttons below the list offer some mass-editing options:

- *Enable* - change trigger status to *Enabled*.
- *Disable* - change trigger status to *Disabled*.
- *Copy* - copy the triggers to other hosts or templates.
- [*Mass update*](#using-mass-update) - update several properties for a number of triggers
  at once.
- *Delete* - delete the triggers.

To use these options, mark the checkboxes before the respective
triggers, then click the required button.

#### Using filter

You can use the filter to display only the triggers you are interested
in. For better search performance, data is searched with macros
unresolved.

The *Filter* icon is available at the upper-right corner. Clicking it
will open a filter where you can specify the desired filtering criteria.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/trigger_filter.png)

| Parameter | Description |
| --- | --- |
| *Host groups* | Filter by one or more host groups. Specifying a parent host group implicitly selects all nested host groups. Host groups containing templates only cannot be selected. |
| *Hosts* | Filter by one or more hosts. If host groups are already selected above, host selection is limited to those groups. |
| *Name* | Filter by trigger name. |
| *Severity* | Select to filter by one or several trigger severities. |
| *State* | Filter by trigger [expression state](../../../../config/triggers/expression.md#unknown-expression-state) (Normal/Unknown). |
| *Status* | Filter by trigger activation status (Enabled/Disabled). |
| *Value* | Filter by trigger value. |
| *Tags* | Filter by trigger tag name and value. It is possible to include as well as exclude specific tags and tag values. Several conditions can be set. Tag name matching is always case-sensitive. There are several operators available for each condition: **Exists** - include the specified tag names **Equals** - include the specified tag names and values (case-sensitive) **Contains** - include the specified tag names where the tag values contain the entered string (substring match, case-insensitive) **Does not exist** - exclude the specified tag names **Does not equal** - exclude the specified tag names and values (case-sensitive) **Does not contain** - exclude the specified tag names where the tag values contain the entered string (substring match, case-insensitive) There are two calculation types for conditions: **And/Or** - all conditions must be met, conditions having the same tag name will be grouped by the Or condition **Or** - enough if one condition is met Macros and [macro functions](../../../../config/macros/macro_functions.md) are supported both in tag name and tag value fields. |
| *Inherited* | Filter triggers inherited (or not inherited) from a template. |
| *Discovered* | Filter triggers discovered (or not discovered) by low-level discovery. |
| *With dependencies* | Filter triggers with (or without) dependencies. |

#### Using mass update

With mass update you may change some attribute for a number of triggers
at once, saving you the need to open each individual trigger for
editing.

To mass-update some triggers, do the following:

- Mark the checkboxes of the triggers you want to update in the list
- Click *Mass update* below the list
- Navigate to the tab with required attributes (*Trigger*, *Tags* or
  *Dependencies*)
- Mark the checkboxes of any attribute to update

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/triggers/trigger_mass.png)

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/triggers/trigger_mass_b.png)

The following options are available when selecting the respective button for tag update:

- *Add* - add new tags for the triggers;
- *Replace* - remove any existing tags from the trigger and replace them with the one(s) specified below;
- *Remove* - remove specified tags from triggers.

Note that tags with the same name but different values are not considered 'duplicates' and can be added to the same trigger.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/triggers/trigger_mass_c.png)

*Replace dependencies* - will remove any existing dependencies from the
trigger and replace them with the one(s) specified.

Click *Update* to apply the changes.
