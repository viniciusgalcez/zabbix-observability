<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/data_collection/templates/discovery/host_prototypes | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/data_collection/templates/discovery/host_prototypes> · Zabbix 8.0 · capturado em 2026-12-18

# Host prototypes

#### Overview

In this section the configured host prototypes of a low-level discovery rule on the template are
displayed.

If the template is linked to the host, host prototypes will become the basis of
creating real [hosts](../../hosts.md)
during low-level discovery.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/template_host_prototypes.png)

Displayed data:

| Column | Description |
| --- | --- |
| *Name* | Name of the host prototype, displayed as a blue link. Clicking the name opens the [host prototype configuration form](../../../../../discovery/low_level_discovery/host_prototypes.md#configuration). If the host prototype belongs to a linked template, the template name is displayed before the host name as a gray link. Clicking the template link opens the host prototype list on the linked template level. |
| *Templates* | Templates of the host prototype are displayed. |
| *Create enabled* | Create the host based on this prototype as: **Yes** - enabled **No** - disabled. You can switch between 'Yes' and 'No' by clicking them. |
| *Discover* | Discover the host based on this prototype: **Yes** - discover **No** - do not discover. You can switch between 'Yes' and 'No' by clicking them. |
| *Tags* | Tags of the host prototype are displayed. |

To configure a new host prototype, click the *Create host prototype* button at the upper-right corner.

##### Mass editing options

Buttons below the list offer some mass-editing options:

- *Create enabled* - create these hosts as *Enabled*
- *Create disabled* - create these hosts as *Disabled*
- *Delete* - delete these host prototypes

To use these options, mark the checkboxes before the respective
host prototypes, then click the required button.
