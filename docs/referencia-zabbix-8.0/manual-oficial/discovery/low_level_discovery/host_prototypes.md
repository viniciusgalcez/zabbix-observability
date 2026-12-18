<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/discovery/low_level_discovery/host_prototypes | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/discovery/low_level_discovery/host_prototypes> · Zabbix 8.0 · capturado em 2026-12-18

# Host prototypes

Host prototypes are blueprints for creating hosts through [low-level discovery](../low_level_discovery.md) rules.
Before being discovered as hosts, these prototypes cannot have items and triggers, except those linked from templates.

#### Configuration

Host prototypes are configured under [low-level discovery rules](../low_level_discovery.md#discovery-rule).

To create a host prototype:

1. Go to [*Data collection* > *Hosts*](../../web_interface/frontend_sections/data_collection/hosts.md).

2. Click *Discovery* for the required host to navigate to the list of low-level discovery rules configured for that host.

3. Click *Host prototypes* for the required discovery rule.

4. Click the *Create host prototype* button in the upper-right corner and complete the configuration form.

![](https://www.zabbix.com/documentation/current/assets/en/manual/discovery/low_level_discovery/host_prototype.png)

All mandatory input fields are marked with a red asterisk.

| Parameter | Description |
| --- | --- |
| *Host name* | This parameter must contain at least one [low-level discovery macro](../../config/macros/lld_macros.md) to ensure unique host names for created hosts. |
| *Visible name* | [Low-level discovery macros](../../config/macros/lld_macros.md) are supported. |
| *Group prototypes* | Allows specifying host group prototypes by using [low-level discovery macros](../../config/macros/lld_macros.md). Based on the specified group prototypes, [host groups](../../web_interface/frontend_sections/data_collection/hostgroups.md) will be discovered, created and linked to the created hosts; discovered groups that have already been created by other low-level discovery rules will also be linked to the created hosts. However, discovered host groups that match [manually](../../config/hosts/host_groups.md) created host groups will not be linked to the created hosts. |
| *Interfaces* | Set whether discovered hosts inherit the IP from the host that the discovery rule belongs to (default), or get [custom interfaces](#host-interfaces). [Low-level discovery macros](../../config/macros/lld_macros.md) and [user macros](../../config/macros/user_macros.md) are supported. |
| *Monitored by* | This field is synced automatically with the respective field in [host configuration](../../config/hosts/host.md#configuration). |
| *Create enabled* | Set the status of discovered hosts; if unchecked, hosts will be created as disabled. |
| *Discover* | Set whether hosts will be created from the host prototype; if unchecked, hosts will not be created from the host prototype (unless this setting is [overridden](../low_level_discovery.md#override) in the low-level discovery rule). |

[Low-level discovery macros](../../config/macros/lld_macros.md) are also supported for tag values and host prototype user macro values.  
*Value maps* are not supported for host prototypes.

For an example of how to configure a host prototype, see [*Virtual machine monitoring*](../../vm_monitoring.md#configuration-examples).

##### Host interfaces

To add custom interfaces, switch the *Interfaces* selector from "Inherit" to "Custom".
Click ![add\_link.png](https://www.zabbix.com/documentation/current/assets/en/manual/config/add_link.png) and select the interface type - Zabbix agent, SNMP, JMX, IPMI.

If *Custom* is selected, but no interfaces have been set, the hosts will be created without interfaces.  
If *Inherit* is selected and the host prototype belongs to a template, all discovered hosts will inherit the host interface from the host to which the template is linked.

If multiple custom interfaces are specified, the primary interface can be set in the *Default* column.

For an example of how to configure a custom host interface, see [*VMware monitoring setup example*](../../vm_monitoring/example.md#advanced-host-interface-configuration).

A host will only be created if a host interface contains correct data.

##### Discovered hosts

In the host list, discovered hosts are prefixed with the name of the discovery rule that created them.

Discovered hosts inherit most parameters from host prototypes as *read-only*.
Only the following discovered host parameters can be configured:

- *Templates* - link new templates or unlink manually added ones. Templates inherited from a host prototype cannot be unlinked.
- *Description* - add or edit the host description.
- *Status* - enable or disable the host.
- *Tags* - add new tags or remove manually added ones. Tags inherited from a host prototype cannot be removed. Note that tags cannot have duplicates (tags with the same name and value). If a new tag is added to the host prototype and it matches a manually added tag on a discovered host, the manually added tag will be replaced with the inherited tag during discovery.
- *Macros* - add new host macros or remove manually added ones, as well as those inherited from a host prototype; change macro values and [types](../../config/macros/user_macros.md#configuration).

Discovered hosts also inherit [user macros](../../config/macros/user_macros.md) from the host where the discovery rule is configured.
These inherited macros can be removed, and their values and types can be changed.

Discovered hosts can also discover other hosts.
For example, if a host prototype (used to discover hypervisors) has a template linked to it that includes a low-level discovery rule with its own host prototype (used to discover virtual machines), Zabbix will discover both hypervisors and their virtual machines.
To additionally discover containers on those VMs, you can create low-level discovery rules or link a new template with host prototypes to the discovered VMs or pre-configure the VM host prototype by linking a template that itself includes host prototypes.

Discovered hosts can be deleted manually. Note, however, that they will be discovered again if discovery is enabled for them.

Hosts that are no longer discovered may be:

- automatically disabled (based on the *Disable lost resources* value of the discovery rule)
- automatically deleted (based on the *Delete lost resources* value of the discovery rule).
