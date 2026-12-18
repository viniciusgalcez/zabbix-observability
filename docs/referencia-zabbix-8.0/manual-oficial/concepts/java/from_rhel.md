<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/concepts/java/from_rhel | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/concepts/java/from_rhel> · Zabbix 8.0 · capturado em 2026-12-18

# Setup from RHEL packages

#### Overview

If [installed from packages](https://www.zabbix.com/download), the following information will help you in setting up Zabbix [Java gateway](../java.md).

#### Configuring and running Java gateway

Configuration parameters of Zabbix Java gateway may be tuned in the file:

```
/etc/zabbix/zabbix_java_gateway.conf
```

For more details, see Zabbix Java gateway configuration [parameters](java_gateway_params.md).

To start Zabbix Java gateway:

```
systemctl restart zabbix-java-gateway
```

To automatically start Zabbix Java gateway on boot:

RHEL 7 and later:

```
systemctl enable zabbix-java-gateway
```

RHEL prior to 7:

```
chkconfig --level 12345 zabbix-java-gateway on
```

#### Configuring server for use with Java gateway

With Java gateway up and running, you have to tell Zabbix server where to find Zabbix Java gateway.
This is done by specifying `JavaGateway` and `JavaGatewayPort` parameters in the [server configuration file](../server/server_params.md).
If the host on which JMX application is running is monitored by Zabbix proxy, then you specify the connection parameters in the [proxy configuration file](../proxy/proxy_params.md) instead.

```
JavaGateway=192.168.3.14
JavaGatewayPort=10052
```

By default, server does not start any processes related to JMX monitoring.
If you wish to use it, however, you have to specify the number of pre-forked instances of Java pollers.
You do this in the same way you specify regular pollers and trappers.

```
StartJavaPollers=5
```

Do not forget to restart server or proxy, once you are done with configuring them.

#### Debugging Java gateway

Zabbix Java gateway log file is:

```
/var/log/zabbix/zabbix_java_gateway.log
```

If you like to increase the logging, edit the file:

```
/etc/zabbix/zabbix_java_gateway_logback.xml
```

and change `info` in `level="info"` to `debug` or even `trace` (for deep troubleshooting):

```
<configuration scan="true" scanPeriod="15 seconds">
[...]
      <root level="info">
              <appender-ref ref="FILE" />
      </root>

</configuration>
```

#### JMX monitoring

See [JMX monitoring](../../config/items/itemtypes/jmx_monitoring.md) page for more details.
