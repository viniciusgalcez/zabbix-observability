<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/macros/lld_macros | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/macros/lld_macros> · Zabbix 8.0 · capturado em 2026-12-18

# Low-level discovery macros

#### Overview

There is a type of macro used within the [low-level discovery](../../discovery/low_level_discovery.md) (LLD) function:

```default
{#MACRO} 
```

It is a macro that is used in an LLD rule and returns real values of the file system name, network interface, SNMP OID, etc.

These macros can be used to create entity prototypes (item, trigger, graph, LLD rule, host, and host group prototypes).
During discovery of real [file systems](../../discovery/low_level_discovery/examples/mounted_filesystems.md), [network interfaces](../../discovery/low_level_discovery/examples/network_interfaces.md), [virtual machines](../../vm_monitoring.md), etc., these macros are substituted with real values and are the basis for creating real entities.

Some low-level discovery macros come "pre-packaged" with the LLD function in Zabbix - {#FSNAME}, {#FSTYPE}, {#IFNAME}, {#SNMPINDEX}, {#SNMPVALUE}.
However, adhering to these names is not compulsory when creating a [custom](../../discovery/low_level_discovery/custom_rules.md) low-level discovery rule.
Then you may use any other LLD macro name and refer to that name.

#### Supported data types

When defining custom discovery rules, property values returned in JSON objects for LLD macros must be one of the following primitive types:

- string
- number
- boolean

Arrays, objects, and null values are not supported.
Any LLD macro referring to such a value will remain unexpanded and will appear literally (e.g., `'{#MY_MACRO}'`) during item preprocessing and creation.

#### Supported locations

LLD macros can be used:

- in the low-level discovery rule filter
- in nested low-level discovery rules, in
  - JSONPath preprocessing parameters
  - JSONPath field for custom LLD macros
- for item prototypes and discovery prototypes in
  - name
  - key parameters
  - unit
  - update interval[1](lld_macros.md#footnotes)
  - timeout[1](lld_macros.md#footnotes)
  - history storage period[1](lld_macros.md#footnotes)
  - trend storage period[1](lld_macros.md#footnotes)
  - item value preprocessing steps
  - SNMP OID
  - IPMI sensor field
  - calculated/aggregate item expression, in:
    - expression constants and function parameters
    - item key parameters
  - aggregate item filter conditions (host group name and tag name)
  - SSH script and Telnet script
  - database monitoring SQL query
  - JMX item endpoint field
  - description
  - HTTP agent URL field
  - HTTP agent HTTP query fields field
  - HTTP agent request body field
  - HTTP agent required status codes field
  - HTTP agent headers field key and value
  - HTTP agent HTTP authentication username field
  - HTTP agent HTTP authentication password field
  - HTTP agent HTTP proxy field
  - HTTP agent HTTP SSL certificate file field
  - HTTP agent HTTP SSL key file field
  - HTTP agent HTTP SSL key password field
  - telemetry query Time shift field
  - telemetry query Lookback limit field
  - telemetry query Granularity field
  - telemetry query Conditions: Attribute key and Conditions: Attribute value fields
  - tags
- for trigger prototypes in
  - name
  - operational data
  - expression (only in constants and function parameters)
  - URL
  - description
  - tags
- for graph prototypes in
  - name
- for host prototypes in
  - name
  - visible name
  - custom interface fields: IP, DNS, port, SNMPv1/SNMPv2 community, SNMPv2/SNMPv3 max repetition count, SNMPv1/SNMPv2/SNMPv3 retries, SNMPv3 context name, SNMPv3 security name, SNMPv3 authentication passphrase, SNMPv3 privacy passphrase
  - host group prototype name
  - host tag value
  - host macro value
  - (see the [full list](../../vm_monitoring/discovery_fields.md))

In all those places, except the low-level discovery rule filter, LLD macros can be used inside static user [macro context](user_macros_context.md).

#### Using macro functions

Macro functions are supported with low-level discovery macros (except in low-level discovery rule [filter](../../discovery/low_level_discovery.md#filter)), allowing a certain part of the macro value to be extracted using a regular expression.

For example, you may want to extract the customer name and interface number from the following LLD macro for the purposes of event tagging:

```default
{#IFALIAS}=customername_1
```

To do so, the `regsub` macro function can be used with the macro in the event tag value field of a trigger prototype:

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/macros/lld_macro_function.png)

Note that commas are not allowed in unquoted item [key parameters](../items/item/key.md#key-parameters), so the parameter containing a macro function has to be quoted.
The backslash (`\`) character should be used to escape double quotes inside the parameter.
Example:

```default
net.if.in["{{#IFALIAS}.regsub(\"(.*)_([0-9]+)\", \1)}",bytes]
```

For more information on macro function syntax, see: [Macro functions](macro_functions.md)

Macro functions are supported in low-level discovery macros since Zabbix 4.0.

##### Item prototypes with no key parameters

When item key parameters are not used, place the LLD macro inside the [item key](../items/item/key.md) parameter brackets `[...]` so it is treated as a parameter and substituted during discovery:

```default
v_[{#MACRO}]
```

##### Footnotes

**1** In the fields marked with [1](lld_macros.md#footnotes) a single macro has to fill the whole field.
Multiple macros in a field or macros mixed with text are not supported.
