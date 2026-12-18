<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/templates/mass | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/templates/mass> · Zabbix 8.0 · capturado em 2026-12-18

# Mass update

#### Overview

Sometimes you may want to change some attribute for a number of
templates at once. Instead of opening each individual template for
editing, you may use the mass update function for that.

#### Using mass update

To mass-update some templates, do the following:

1. Mark the checkboxes before the templates you want to update in the [template list](../../web_interface/frontend_sections/data_collection/templates.md).
2. Click *Mass update* below the list.
3. Navigate to the tab with required attributes (*Template*, *Tags*, *Macros* or *Value mapping*).
4. Mark the checkboxes of any attribute to update and enter a new value for them.

The **Template** tab contains general template mass update options.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/templates/templ_mass.png)

The following options are available when selecting the respective button for the *Link templates* update:

- *Link* - specify which additional templates to link;
- *Replace* - specify which templates to link while at the same time unlinking any previously linked templates;
- *Unlink* - specify which templates to unlink.

To specify the templates to link/unlink, start typing the template name in the auto-complete field until a dropdown appears offering the matching templates.
Just scroll down to select the required templates.

The *Clear when unlinking* option allows you not only to unlink previously linked templates but also to remove all entities inherited from them (items, triggers, graphs, etc.).

The following options are available when selecting the respective button
for the *Template groups* update:

- *Add* - specify additional template groups from the existing ones or enter completely new template groups for the templates;
- *Replace* - remove the template from any existing template groups and replaces them with the one(s) specified in this field (existing or new template groups);
- *Remove* - remove specific template groups from templates.

These fields are auto-complete - starting to type in them offers a
dropdown of matching template groups. If the template group is new, it also
appears in the dropdown and it is indicated by *(new)* after the string.
Just scroll down to select.

The **Tags** tab allows you to mass update template-level tags.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/templates/templ_mass_c.png)

User macros, {INVENTORY.\*} macros, {HOST.HOST}, {HOST.NAME},
{HOST.CONN}, {HOST.DNS}, {HOST.IP}, {HOST.PORT} and {HOST.ID} macros are
supported in tags. Note that tags with the same name, but different
values are not considered 'duplicates' and can be added to the same
template.

The **Macros** tab allows you to mass update template-level macros.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/templates/templ_mass_d.png)

The following options are available when selecting the respective button for macros update:

- *Add* - specify additional user macros for the templates.
  If the *Update existing* checkbox is checked, value, type and description for the specified macro name will be updated.
  If unchecked, if a macro with that name already exist on the template(s), it will not be updated.
- *Update* - replace values, types and descriptions of macros specified in this list.
  If the *Add missing* checkbox is checked, macro that didn't previously exist on a template will be added as new macro.
  If unchecked, only macros that already exist on a template will be updated.
- *Remove* - remove specified macros from templates.
  If the *Except selected* checkbox is checked, all macros except specified in the list will be removed.
  If unchecked, only macros specified in the list will be removed.
- *Remove all* - remove all user macros from templates.
  If the *I confirm to remove all macros* checkbox is not checked, a new popup window will open asking to confirm removal of all macros.

The **Value mapping** tab allows you to mass update [value mappings](../items/mapping.md).

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/templates/templ_mass_e.png)

Buttons with the following options are available for value map update:

- *Add* - add value maps to the templates. If you mark *Update
  existing*, all properties of the value map with this name will be
  updated. Otherwise, if a value map with that name already exists, it
  will not be updated.
- *Update* - update existing value maps. If you mark *Add missing*, a
  value map that didn't previously exist on a template will be added
  as a new value map. Otherwise, only the value maps that already exist
  on a template will be updated.
- *Rename* - give new name to an existing value map.
- *Remove* - remove the specified value maps from the templates. If
  you mark *Except selected*, all value maps will be removed
  **except** the ones that are specified.
- *Remove all* - remove all value maps from the templates. If the *I
  confirm to remove all value maps* checkbox is not marked, a new
  popup window will open asking to confirm the removal.

The *Add from template* and *Add from host* options are available for value mapping add/update operations.
They allow you to select value mappings from a template or a host respectively.

When done with all required changes, click *Update*. The attributes
will be updated accordingly for all the selected templates.
