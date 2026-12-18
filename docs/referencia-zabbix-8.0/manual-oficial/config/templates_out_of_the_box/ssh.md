<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/templates_out_of_the_box/ssh | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/templates_out_of_the_box/ssh> · Zabbix 8.0 · capturado em 2026-12-18

# SSH template operation

Steps to ensure correct operation of templates that collect metrics using [SSH agent](../items/itemtypes/ssh_checks.md) items:

1. Make sure the monitoring target accepts SSH connections from Zabbix server or proxy, and create a user account for monitoring.
   Additional configuration on the target is described in the template's `README` file.
2. Create a host in Zabbix that corresponds to the monitoring target.
3. [Link the template](../templates/linking.md#linking-a-template) to the host created in Step 2 (if the template is not available in your Zabbix installation, you may need to [import](../templates_out_of_the_box.md#template-upgrade) the template first).
4. Set the template macros for the address, port, and credentials of the monitoring target.
   The SSH items in these templates take the address from a macro, not from the host interface.
5. If necessary, adjust the values of other template-level macros.

A detailed description of a template, including the full list of macros, items and triggers, is available in the template's `README` file (accessible by clicking a template name).

The following templates are available:

- [Juniper MX by NETCONF](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/net/juniper_mx_netconf/README.md?at=refs%2Fheads%2Frelease%2F8.0) (collects data via NETCONF over SSH; no MIBs used)
- [Microsoft Hyper-V Failover Cluster by SSH](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/hyper_v/hyper_v_cluster/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Microsoft Hyper-V Standalone by SSH](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/hyper_v/hyper_v_standalone/README.md?at=refs%2Fheads%2Frelease%2F8.0)
