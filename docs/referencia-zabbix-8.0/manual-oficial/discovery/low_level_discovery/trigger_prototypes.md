<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/discovery/low_level_discovery/trigger_prototypes | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/discovery/low_level_discovery/trigger_prototypes> · Zabbix 8.0 · capturado em 2026-12-18

# Trigger prototypes

We create trigger prototypes in a similar way as item prototypes:

![](https://www.zabbix.com/documentation/current/assets/en/manual/discovery/low_level_discovery/trigger_prototype_fs.png)

Attributes that are specific for trigger prototypes:

| Parameter | Description |
| --- | --- |
| *Create enabled* | If checked the trigger will be added in an enabled state. If unchecked, the trigger will be added to a discovered entity, but in a disabled state. |
| *Discover* | If checked (default) the trigger will be added to a discovered entity. If unchecked, the trigger will not be added to a discovered entity, unless this setting is [overridden](../low_level_discovery.md#override) in the discovery rule. |

When real triggers are created from the prototypes, there may be a need to be flexible as to what constant ('20' in our example) is used for comparison in the expression.
Instead of a constant, you can use a [user macro](../../config/macros/user_macros.md) and define its value in the *Macros* tab of the template or host, or globally in *Administration* > *Macros*.
To set different thresholds for different discovered entities, use a low-level discovery macro as the [macro context](../../config/macros/user_macros_context.md#use-cases):

```default
last(/host/vfs.fs.size[{#FSNAME},pfree])<{$LOW_SPACE_LIMIT:"{#FSNAME}"}
```

For example, if `{$LOW_SPACE_LIMIT}` is 10 and `{$LOW_SPACE_LIMIT:/home}` is 20, the threshold is 20% for `/home` and 10% for all other file systems.

You can define [dependencies](../../config/triggers/best_practices/dependencies.md) between trigger prototypes.
To do that, go to the *Dependencies* tab.
A trigger prototype may depend on another trigger prototype from the same low-level discovery (LLD) rule or on a regular trigger.
A trigger prototype may not depend on a trigger prototype from a different LLD rule or on a trigger created from trigger prototype.
Host trigger prototype cannot depend on a trigger from a template.

![](https://www.zabbix.com/documentation/current/assets/en/manual/discovery/low_level_discovery/trigger_prototypes_fs.png)
