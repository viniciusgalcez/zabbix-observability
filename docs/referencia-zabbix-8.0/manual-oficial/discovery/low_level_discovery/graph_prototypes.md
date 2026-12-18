<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/discovery/low_level_discovery/graph_prototypes | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/discovery/low_level_discovery/graph_prototypes> · Zabbix 8.0 · capturado em 2026-12-18

# Graph prototypes

We can create graph prototypes, too:

![](https://www.zabbix.com/documentation/current/assets/en/manual/discovery/low_level_discovery/graph_prototype_fs.png)

Attributes that are specific for graph prototypes:

| Parameter | Description |
| --- | --- |
| *Discover* | If checked (default) the graph will be added to a discovered entity. If unchecked, the graph will not be added to a discovered entity, unless this setting is [overridden](../low_level_discovery.md#override) in the discovery rule. |

![](https://www.zabbix.com/documentation/current/assets/en/manual/discovery/low_level_discovery/graph_prototypes_fs.png)

Finally, we have created a discovery rule that looks as shown below. It
has five item prototypes, two trigger prototypes, and one graph
prototype.

![](https://www.zabbix.com/documentation/current/assets/en/manual/discovery/low_level_discovery/lld_rules_fs.png)
