<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/templates_out_of_the_box/ipmi | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/templates_out_of_the_box/ipmi> · Zabbix 8.0 · capturado em 2026-12-18

# IPMI template operation

Templates that collect metrics using [IPMI agent](../items/itemtypes/ipmi.md) items do not require any specific setup.
To start monitoring, [link](../templates/linking.md#linking-a-template) the template to a target host (if the template is not available in your Zabbix installation, you may need to [import](../templates_out_of_the_box.md#template-upgrade) the template first).

A detailed description of a template, including the full list of macros, items, and triggers, is available in the template's README file (accessible by clicking a template name).

The following templates are available:

- [Chassis by IPMI](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/server/chassis_ipmi/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Intel SR1530 IPMI](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/server/intel_sr1530_ipmi/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Intel SR1630 IPMI](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/server/intel_sr1630_ipmi/README.md?at=refs%2Fheads%2Frelease%2F8.0)
