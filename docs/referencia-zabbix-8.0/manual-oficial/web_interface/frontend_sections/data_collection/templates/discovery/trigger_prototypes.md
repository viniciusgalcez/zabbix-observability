<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/data_collection/templates/discovery/trigger_prototypes | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/data_collection/templates/discovery/trigger_prototypes> · Zabbix 8.0 · capturado em 2026-12-18

# Trigger prototypes

#### Overview

In this section the configured trigger prototypes of a low-level discovery rule on the template are
displayed.

If the template is linked to the host, trigger prototypes will become the basis of
creating real host [triggers](../../hosts/triggers.md)
during low-level discovery.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/template_trigger_prototypes.png)

Displayed data:

| Column | Description |
| --- | --- |
| *Severity* | Severity of the trigger is displayed by both name and cell background color. |
| *Name* | Name of the trigger prototype, displayed as a blue link. Clicking the name opens the [trigger prototype configuration form](../../../../../discovery/low_level_discovery/trigger_prototypes.md). If the trigger prototype belongs to a linked template, the template name is displayed before the trigger name as a gray link. Clicking the template link opens the trigger prototype list on the linked template level. |
| *Expression* | Trigger expression is displayed. The template-item part of the expression is displayed as a link, leading to the [item configuration form](../../../../../config/items/item.md#configuration). |
| *Operational data* | Format of the trigger's operational data, containing arbitrary strings and macros that are resolved dynamically in *Monitoring* > *Problems* and in the *Problems* and *Problems by severity* dashboard widgets. For details, see the description of the *Operational data* field in [trigger configuration](../../../../../config/triggers/trigger.md#configuration). |
| *Create enabled* | Create the trigger based on this prototype as: **Yes** - enabled **No** - disabled. You can switch between 'Yes' and 'No' by clicking them. |
| *Discover* | Discover the trigger based on this prototype: **Yes** - discover **No** - do not discover. You can switch between 'Yes' and 'No' by clicking them. |
| *Tags* | Tags of the trigger prototype are displayed. |

To configure a new trigger prototype, click the *Create trigger prototype* button at the upper-right corner.

##### Mass editing options

Buttons below the list offer some mass-editing options:

- *Create enabled* - create these triggers as *Enabled*
- *Create disabled* - create these triggers as *Disabled*
- *Mass update* - mass update these trigger prototypes
- *Delete* - delete these trigger prototypes

To use these options, mark the checkboxes before the respective
trigger prototypes, then click the required button.
