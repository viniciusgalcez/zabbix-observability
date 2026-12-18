<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/templates_out_of_the_box/jmx | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/templates_out_of_the_box/jmx> · Zabbix 8.0 · capturado em 2026-12-18

# JMX template operation

Steps to ensure correct operation of templates that collect metrics using [JMX agent](../items/itemtypes/jmx_monitoring.md) items:

1. Make sure that Zabbix [Java gateway](../../concepts/java.md) is installed and set up properly.
2. [Link](../templates/linking.md#linking-a-template) the template to the target host. The host should have the JMX interface set up. If the template is not available in your Zabbix installation, you may need to [import](../templates_out_of_the_box.md#template-upgrade) the template first.
3. If necessary, adjust the values of template macros.
4. Configure the instance being monitored to allow data sharing with Zabbix.

A detailed description of a template, including the full list of macros, items, and triggers, is available in the template's README file (accessible by clicking a template name).

The following templates are available:

- [Apache ActiveMQ by JMX](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/activemq_jmx/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Apache Cassandra by JMX](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/cassandra_jmx/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Apache Kafka by JMX](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/kafka_jmx/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Apache Tomcat by JMX](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/tomcat_jmx/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Generic Java JMX](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/generic_java_jmx/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [GridGain by JMX](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/gridgain_jmx/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Ignite by JMX](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/ignite_jmx/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Jira Data Center by JMX](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/jira_datacenter_jmx/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [WildFly Domain by JMX](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/wildfly_domain_jmx/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [WildFly Server by JMX](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/wildfly_server_jmx/README.md?at=refs%2Fheads%2Frelease%2F8.0)
