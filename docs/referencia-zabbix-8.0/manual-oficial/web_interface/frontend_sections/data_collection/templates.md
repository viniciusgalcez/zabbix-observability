<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/data_collection/templates | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/data_collection/templates> · Zabbix 8.0 · capturado em 2026-12-18

# Templates

#### Overview

In the *Data collection* > *Templates* section users can configure and
maintain templates.

A listing of existing templates with their details is displayed.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/templates.png)

Template details are displayed in a customizable table.
The ![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/configuration/button_customize_table.png) *Customize table* button in the table header lets you show, hide, or reorder columns, and reset the layout to default.
You can also resize each column by dragging its right border; double-click the border to reset.
All customizations are applied immediately and always remembered for the current user.

The following columns are available:

| Column | Description |
| --- | --- |
| *Name* | Name of the template. Clicking the template name opens the [template configuration form](../../../config/templates/template.md#creating-a-template). |
| *Hosts* | Number of editable hosts to which the template is linked; read-only hosts are not included. Clicking *Hosts* will open the host list with only those hosts filtered that are linked to the template. |
| *Entities (Items, Triggers, Graphs, Dashboards, Discovery, Web)* | Number of the respective entities in the template (displayed in gray). Clicking the entity name will, in the whole listing of that entity, filter out those that belong to the template. |
| *Linked templates* | Templates that are [linked](../../../config/templates/nesting.md) to the template. |
| *Linked to templates* | Templates that the template is [linked](../../../config/templates/nesting.md) to. |
| *Vendor*, *Version* | Template vendor and version; displayed if the template configuration contains such information, and only for [out-of-the-box templates](../../../config/templates_out_of_the_box.md), [imported templates](../../../config/xml_export_import/templates.md#importing), or templates modified through the [Template API](../../../api/reference/template.md). For out-of-the-box templates, version is displayed as follows: major version of Zabbix, delimiter ("-"), revision number (increased with each new version of the template, and reset with each major version of Zabbix). For example, 7.0-0, 7.0-3, 8.0-0, 8.0-3. |
| *Tags* | Template [tags](../../../events/tagging.md) are displayed, with macros unresolved. Hovering or clicking the  three dots icon after the displayed tags opens a pop-up with all tags. Clicking the  *Options* button in the column header lets you set the number of tags displayed (1â3), choose how tag names are displayed (full, shortened, or none), set tag display priority, or duplicate the column (duplicated columns can be renamed or deleted). |
| *Tag value* | Template [tag](../../../events/tagging.md) values are displayed, with macros unresolved. Clicking the  *Options* button in the column header lets you rename the column, choose which tag values to display, or duplicate the column (duplicated columns can be renamed or deleted). |
| *Custom text* | Custom text, macro values, or a combination of both is displayed. Clicking the  *Options* button in the column header lets you rename the column, enter the custom text or macros, or duplicate the column (duplicated columns can be renamed or deleted). [Supported macros](../../../appendix/macros/supported_by_location.md): `{HOST.ID}`, `{HOST.HOST}`, `{HOST.NAME}`, `{HOST.DESCRIPTION}`, and [user macros](../../../config/macros/user_macros.md). |

To [configure a new template](../../../config/templates/template.md), click the *Create template* button in the upper-right corner.

To [import a template](../../../config/xml_export_import/templates.md#importing) from a YAML, XML, or JSON file, click the *Import* button in the upper-right corner.

##### Mass editing options

Buttons below the list offer some mass-editing options:

- *Export* - export the template to a YAML, XML or JSON file;
- *Mass update* - [update several properties](../../../config/templates/mass.md) for a number of templates at once;
- *Delete* - delete the template while leaving its linked entities (items, triggers etc.) with the hosts;
- *Delete and clear* - delete the template and its linked entities from the hosts.

To use these options, mark the checkboxes before the respective
templates, then click the required button.

##### Using filter

You can use the filter to display only the templates you are interested
in. For better search performance, data is searched with macros
unresolved.

The *Filter* link is available below *Create template* and *Import*
buttons. If you click it, a filter becomes available where you can
filter templates by template group, linked templates, name and tags.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/template_filter.png)

| Parameter | Description |
| --- | --- |
| *Template groups* | Filter by one or more template groups. Specifying a parent template group implicitly selects all nested groups. |
| *Linked templates* | Filter by directly linked templates. |
| *Name* | Filter by template name. |
| *Vendor* | Filter by template vendor. |
| *Version* | Filter by template version. |
| *Tags* | Filter by template tag name and value. Filtering is possible only by template-level tags (not inherited ones). It is possible to include as well as exclude specific tags and tag values. Several conditions can be set. Tag name matching is always case-sensitive.  There are several operators available for each condition: **Exists** - include the specified tag names; **Equals** - include the specified tag names and values (case-sensitive); **Contains** - include the specified tag names where the tag values contain the entered string (substring match, case-insensitive); **Does not exist** - exclude the specified tag names; **Does not equal** - exclude the specified tag names and values (case-sensitive); **Does not contain** - exclude the specified tag names where the tag values contain the entered string (substring match, case-insensitive).  There are two calculation types for conditions: **And/Or** - all conditions must be met, conditions having the same tag name will be grouped by the Or condition; **Or** - enough if one condition is met. |
