<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/items/itemtypes | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/items/itemtypes> · Zabbix 8.0 · capturado em 2026-12-18

# Item types

#### Overview

Item types cover various methods of acquiring data from your system.
Each item type comes with its own set of supported item keys and required parameters.

The following item types are currently offered by Zabbix:

- [Zabbix agent](itemtypes/zabbix_agent.md)
  - [Zabbix agent 2](itemtypes/zabbix_agent/zabbix_agent2.md)
  - [Windows Zabbix agent](itemtypes/zabbix_agent/win_keys.md)
  - [Log file monitoring](itemtypes/zabbix_agent/log_items.md)
- [Simple check](itemtypes/simple_checks.md)
  - [VMware monitoring](../../vm_monitoring/vmware_keys.md)
- [SNMP agent](itemtypes/snmp.md)
- [SNMP trap](itemtypes/snmptrap.md)
- [Zabbix internal](itemtypes/internal.md)
- [Zabbix trapper](itemtypes/trapper.md)
- [External check](itemtypes/external.md)
- [Database monitor](itemtypes/odbc_checks.md)
- [HTTP agent](itemtypes/http.md)
  - [Prometheus check](itemtypes/http/prometheus.md)
- [IPMI agent](itemtypes/ipmi.md)
- [SSH agent](itemtypes/ssh_checks.md)
- [Telnet agent](itemtypes/telnet_checks.md)
- [JMX agent](itemtypes/jmx_monitoring.md)
- [Calculated item](itemtypes/calculated.md)
- [Dependent item](itemtypes/dependent_items.md)
- [Script item](itemtypes/script.md)
- [Browser item](itemtypes/browser.md)
- [Telemetry query](itemtypes/telemetry_query.md)

Details for all item types are included in the subpages of this section.
To look up a specific item key, open the page of the item type that supports it.
For example, `proc.num` and other item keys for monitoring a host with Zabbix agent are listed on the [Zabbix agent](itemtypes/zabbix_agent.md#supported-item-keys) page and its subpages.

Even though item types offer a lot of options for data gathering, there are further options through [user parameters](userparameters.md) or [loadable modules](../../extensions/loadablemodules.md).

Some checks are performed by Zabbix server alone (as agent-less monitoring) while others require Zabbix agent or even Zabbix Java gateway (with JMX monitoring).

If a particular item type requires a particular [interface](../hosts/host.md#configuration) (like an IPMI check needs an IPMI interface on the host) that interface must exist in the host definition.

Multiple interfaces can be set in the host definition: Zabbix agent, SNMP agent, JMX and IPMI.
If an item can use more than one interface, it will search the available host interfaces (in the order:
AgentâSNMPâJMXâIPMI) for the first appropriate one to be linked with.

All [items](item.md#configuration) that return text (character, log, text types of information) can return whitespace only as well (where applicable) setting the return value to an empty string (supported since 2.0).
