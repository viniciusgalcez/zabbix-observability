<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/discovery/low_level_discovery/item_prototypes | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/discovery/low_level_discovery/item_prototypes> · Zabbix 8.0 · capturado em 2026-12-18

# Item prototypes

Once a [rule is created](../low_level_discovery.md#configuring-lowlevel-discovery), go to the items for that rule and click *Create item prototype* to create an item prototype.

Note how the `{#FSNAME}` macro is used where a file system name is required.
The use of a low-level discovery macro is mandatory in the item key to make sure that the discovery is processed correctly.
When the discovery rule is processed, this macro will be substituted with the discovered file system.

![](https://www.zabbix.com/documentation/current/assets/en/manual/discovery/low_level_discovery/item_prototype_fs.png)

When [item key](../../config/items/item/key.md) parameters are not used, place the LLD macro inside the item key brackets `[...]` (for example, `v_[{#MACRO}]`).

Low-level discovery [macros](../../config/macros/lld_macros.md) and user [macros](../../appendix/macros/supported_by_location_user.md) are supported in item prototype configuration and item value preprocessing [parameters](../../config/items/item.md#item-value-preprocessing).Note that when used in update intervals, a single macro has to fill the whole field.
Multiple macros in one field or macros mixed with text are not supported.

Context-specific escaping of low-level discovery macros is performed for safe use in regular expression and XPath preprocessing parameters.

Attributes that are specific for item prototypes:

| Parameter | Description |
| --- | --- |
| *Create enabled* | If checked the item will be added in an enabled state. If unchecked, the item will be added to a discovered entity, but in a disabled state. |
| *Discover* | If checked (default) the item will be added to a discovered entity. If unchecked, the item will not be added to a discovered entity, unless this setting is [overridden](../low_level_discovery.md#override) in the discovery rule. |

We can create several item prototypes for each file system metric we are interested in:

![](https://www.zabbix.com/documentation/current/assets/en/manual/discovery/low_level_discovery/item_prototypes_fs.png)

Click the three-dot icon to open the menu for the specific item prototype with these options:

- *Create trigger prototype* - create a trigger prototype based on this item prototype
- *Trigger prototypes* - click to see a list with links to already-configured trigger prototypes of this item prototype
- *Create dependent item* - create a dependent item for this item prototype

*[Mass update](../../config/items/itemupdate.md#using-mass-update)* option is available if you want to update properties of several item prototypes at once.
