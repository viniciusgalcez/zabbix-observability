<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/data_collection/templates/discovery/item_prototypes | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/data_collection/templates/discovery/item_prototypes> · Zabbix 8.0 · capturado em 2026-12-18

# Item prototypes

#### Overview

In this section the configured item prototypes of a low-level discovery rule on the template are
displayed.

If the template is linked to the host, item prototypes will become the basis of
creating real host [items](../../hosts/items.md)
during low-level discovery.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/template_item_prototypes.png)

Displayed data:

| Column | Description |
| --- | --- |
| *Name* | Name of the item prototype, displayed as a blue link. Clicking the name opens the [item prototype configuration form](../../../../../discovery/low_level_discovery/item_prototypes.md). If the item prototype belongs to a linked template, the template name is displayed before the item prototype name as a gray link. Clicking the template link opens the item prototype list on the linked template level. If the item prototype is of the "Dependent item" type, the master item name is displayed before the item prototype name in green (as in the case of item prototypes on the [host level](../../hosts/discovery/item_prototypes.md)). |
| *Key* | Key of the item prototype is displayed. |
| *Interval* | Frequency of the check is displayed. |
| *History* | How many days to keep item data history is displayed. |
| *Trends* | How many days to keep item trends history is displayed. |
| *Type* | Type of the item prototype is displayed (Zabbix agent, SNMP agent, simple check, etc). |
| *Create enabled* | Create the item based on this prototype as: **Yes** - enabled **No** - disabled. You can switch between 'Yes' and 'No' by clicking them. |
| *Discover* | Discover the item based on this prototype: **Yes** - discover **No** - do not discover. You can switch between 'Yes' and 'No' by clicking them. |
| *Tags* | Tags of the item prototype is displayed. |

To configure a new item prototype, click the *Create item prototype* button at the upper-right corner.

##### Mass editing options

Buttons below the list offer some mass-editing options:

- *Create enabled* - create these items as *Enabled*
- *Create disabled* - create these items as *Disabled*
- *Mass update* - mass update these item prototypes
- *Delete* - delete these item prototypes

To use these options, mark the checkboxes before the respective
item prototypes, then click the required button.
