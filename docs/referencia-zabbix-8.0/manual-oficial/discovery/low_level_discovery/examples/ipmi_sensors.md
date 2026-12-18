<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/discovery/low_level_discovery/examples/ipmi_sensors | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/discovery/low_level_discovery/examples/ipmi_sensors> · Zabbix 8.0 · capturado em 2026-12-18

# Discovery of IPMI sensors

#### Overview

It is possible to automatically discover IPMI sensors.

To do that, you may use a combination of:

- the `ipmi.get` IPMI item as the
  master item
- dependent low-level discovery rule and item prototypes

#### Configuration

##### Master item

Create an IPMI item using the following key:

```
ipmi.get
```

![](https://www.zabbix.com/documentation/current/assets/en/manual/discovery/low_level_discovery/ipmi_get_item.png)

Set the type of information to "Text" for possibly big JSON data.

##### Dependent LLD rule

Create a low-level discovery rule as "Dependent item" type:

![](https://www.zabbix.com/documentation/current/assets/en/manual/discovery/low_level_discovery/ipmi_get_lld.png)

As master item select the `ipmi.get` item we created.

In the "LLD macros" tab define a custom macro with the corresponding
JSONPath:

![](https://www.zabbix.com/documentation/current/assets/en/manual/discovery/low_level_discovery/ipmi_get_lld_b.png)

##### Dependent item prototype

Create an item prototype with "Dependent item" type in this LLD rule. As
master item for this prototype select the `ipmi.get` item we created.

![](https://www.zabbix.com/documentation/current/assets/en/manual/discovery/low_level_discovery/ipmi_get_prototype.png)

Note the use of the `{#SENSOR_ID}` macro in the item prototype name and
key:

- *Name*: IPMI value for sensor {#SENSOR\_ID}
- *Key*: ipmi\_sensor[{#SENSOR\_ID}]

As type of information, *Numeric (unsigned)*.

In the item prototype "Preprocessing" tab select JSONPath and use the
following JSONPath expression as parameter:

```
$.[?(@.id=='{#SENSOR_ID}')].value.first()
```

![](https://www.zabbix.com/documentation/current/assets/en/manual/discovery/low_level_discovery/ipmi_get_prototype_b.png)

When discovery starts, one item per each IPMI sensor will be created.
This item will return the integer value of the given sensor.
