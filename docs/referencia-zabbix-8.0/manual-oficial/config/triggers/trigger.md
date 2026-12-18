<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/triggers/trigger | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/triggers/trigger> · Zabbix 8.0 · capturado em 2026-12-18

# Configuring a trigger

This page describes how to configure a trigger in Zabbix frontend.

Note that official Zabbix templates contain pre-defined triggers.
See guide for applying template to [monitor Linux](../../installation/guides/monitor_linux.md).
It is also possible to [mass update](../../web_interface/frontend_sections/data_collection/hosts/triggers.md#using-mass-update) configured triggers.

Other resources:

- [Problem detection with triggers](../triggers.md) (general introduction)
- [Trigger examples](trigger_examples.md) (by use case)
- [Trigger expression and functions](expression.md) (syntax details)
- [Best practices](best_practices.md)

#### Configuration

To configure a trigger, do the following:

1. Go to *Data collection* > *Hosts*.
2. Click *Triggers* in the row of the host.
3. Click *Create trigger* to the right (or the trigger name to edit an existing trigger).
4. Enter parameters of the trigger in the form.

The **Trigger** tab contains all the essential trigger attributes.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/triggers/trigger.png)

All mandatory input fields are marked with a red asterisk.

| Parameter | Description |
| --- | --- |
| *Name* | Trigger name. Supported [macros](../../appendix/macros/supported_by_location.md) are: {HOST.HOST}, {HOST.NAME}, {HOST.PORT}, {HOST.CONN}, {HOST.DNS}, {HOST.IP}, {ITEM.VALUE}, {ITEM.VALUE.AGE}, {ITEM.VALUE.DATE}, {ITEM.VALUE.TIME}, {ITEM.VALUE.TIMESTAMP}, {ITEM.LASTVALUE}, {ITEM.LASTVALUE.AGE}, {ITEM.LASTVALUE.DATE}, {ITEM.LASTVALUE.TIME}, {ITEM.LASTVALUE.TIMESTAMP}, {ITEM.LOG.\*}, and {$MACRO} user macros. **$1, $2...$9** macros can be used to refer to the first, second...ninth constant of the expression. *Note*: $1-$9 macros will resolve correctly if referring to constants in relatively simple, straightforward expressions. For example, the name "Processor load above $1 on {HOST.NAME}" will automatically change to "Processor load above 5 on New host" if the expression is last(/New host/system.cpu.load[percpu,avg1])>5. |
| *Event name* | When defined, this name will be used to create the problem event name. By default, the event name is the same as the trigger name. The event name may be used to build meaningful alerts containing problem data (see [example](trigger_examples.md#compare-longterm-cpu-loads)). The same set of macros is supported as in the trigger name, plus {TIME}, {TIMESTAMP}, and {?EXPRESSION} expression macros. |
| *Operational data* | Enter some string (up to 2048 characters) with macros to display dynamic, real-time data in *Monitoring* > *[Problems](../../web_interface/frontend_sections/monitoring/problems.md)*. Alternatively, leave this field empty to display the latest values of all items from the trigger expression. The same set of macros is supported as in the trigger name, with the ability to resolve dynamically. For example: {ITEM.VALUE<1-9>} resolves to the item values at the moment the trigger state is changed (problem created, resolved, closed manually, or closed by correlation). {ITEM.LASTVALUE<1-9>} resolves to the latest item values. Note that closing a problem manually does not produce a new value, so both macros will still show the value from the problem time. Also note that both macros resolve to *UNKNOWN* if the latest value is older than *Max history display period* (see *[Administration > General](../../web_interface/frontend_sections/administration/general.md#gui)*). The [jsonpath](../macros/macro_functions.md#jsonpath) macro function is not supported in the frontend, so it resolves to *UNKNOWN* in *Monitoring* > *Problems*; it is resolved only by Zabbix server, for example, when {EVENT.OPDATA} is used in notifications. In {ITEM.VALUE<1-9>} and {ITEM.LASTVALUE<1-9>}, the index is the position of the item in the trigger expression (see [indexed macros](../../appendix/macros/supported_by_location.md#indexed-macros)). For example, for the expression `max(/New host/vm.memory.size[available],5m)<1G and last(/New host/vm.memory.size[total])>0`, enter `Available: {ITEM.LASTVALUE1}, total: {ITEM.LASTVALUE2}` to display the latest values of both items. |
| *Severity* | Set the required trigger [severity](best_practices/severity.md) by clicking the buttons. |
| *Expression* | Logical [expression](expression.md) used to define the conditions of a problem. [Time suffixes](../../appendix/suffixes.md#time-suffixes) and [memory size suffixes](../../appendix/suffixes.md#memory-size-suffixes) are supported. A problem is created after all the conditions included in the expression are met, i.e. the expression evaluates to TRUE. The problem will be resolved as soon as the expression evaluates to FALSE, unless additional recovery conditions are specified in *Recovery expression*. |
| *OK event generation* | OK event generation options: **Expression** - OK events are generated based on the same expression as problem events; **Recovery expression** - OK events are generated if the problem expression evaluates to FALSE and the recovery expression evaluates to TRUE; **None** - in this case the trigger will never return to an OK state on its own. |
| *Recovery expression* | Logical [expression](expression.md) (optional) defining additional conditions that have to be met before the problem is resolved, after the original problem expression has already been evaluated as FALSE. Recovery expression is useful for trigger [hysteresis](best_practices.md#hysteresis). It is **not** possible to resolve a problem by recovery expression alone if the problem expression is still TRUE. This field is only available if 'Recovery expression' is selected for *OK event generation*. |
| *PROBLEM event generation mode* | Mode for generating problem events: **Single** - a single event is generated when a trigger goes into the 'Problem' state for the first time; **Multiple** - an event is generated upon *every* 'Problem' evaluation of the trigger. |
| *OK event closes* | Select if OK event closes: **All problems** - all problems of this trigger; **All problems if tag values match** - only those trigger problems with matching event tag values. |
| *Tag for matching* | Enter event tag name to use for event correlation. This field is displayed if 'All problems if tag values match' is selected for the *OK event closes* property and is mandatory in this case. |
| *Allow manual close* | Check to allow [manual closing](../../events/manual_close.md) of problem events generated by this trigger. Manual closing is possible when acknowledging problem events. |
| *Menu entry name* | If not empty, the name entered here (up to 64 characters) is used in several frontend locations as a label for the trigger URL specified in the *Menu entry URL* parameter. If empty, the default name *Trigger URL* is used. The same set of macros is supported as in the trigger name, plus {EVENT.ID}, {HOST.ID}, and {TRIGGER.ID}. |
| *Menu entry URL* | If not empty, the URL entered here (up to 2048 characters) is available as a link in the [event menu](../../web_interface/menu/event_menu.md) in several frontend locations, for example, when clicking the problem name in *Monitoring > [Problems](../../web_interface/frontend_sections/monitoring/problems.md)* or *[Problems](../../web_interface/frontend_sections/dashboards/widgets/problems.md#using-the-widget)* dashboard widget. The same set of macros is supported as in the trigger name, plus {EVENT.ID}, {HOST.ID}, and {TRIGGER.ID}. Note: user macros with secret values will not be resolved in the URL. |
| *Description* | Text field used to provide more information about this trigger. May contain instructions for fixing specific problem, contact detail of responsible staff, etc. The same set of macros is supported as in the trigger name. |
| *Enabled* | Unchecking this box will disable the trigger if required. Problems of a disabled trigger are no longer displayed in the frontend, but are not deleted. |

The **Tags** tab allows you to define trigger-level [tags](../../events/tagging.md).
All problems of this trigger will be tagged with the values entered here.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/triggers/trigger_b.png)

In addition, the *Inherited and trigger tags* option allows you to view tags defined on the template level if the trigger comes from that template.
If there are multiple templates with the same tag, these tags are displayed once and template names are separated by commas.
A trigger does not "inherit" and display host-level tags.

| Parameter | Description |
| --- | --- |
| *Name/Value* | Set custom tags to mark trigger events. Tags are a pair of tag name and value. You can use only the name or pair it with a value. A trigger may have several tags with the same name, but different values. User macros, user macros with context, low-level discovery macros, and macro [functions](../macros/macro_functions.md) with `{{ITEM.VALUE}}`, `{{ITEM.LASTVALUE}}` are supported in event tags. Low-level discovery macros can be used inside macro context. {TRIGGER.ID} macro is supported in trigger tag values. It may be useful for identifying triggers created from trigger prototypes and, for example, suppressing problems from these triggers during maintenance. If the total length of expanded value exceeds 255, it will be cut to 255 characters. See all [macros](../../events/tagging.md#macro-support) supported for event tags. [Event tags](../../events/tagging.md) can be used for event correlation, in action conditions and will also be seen in *Monitoring* > *Problems* or the *Problems* widget. |

The **Dependencies** tab contains all the [dependencies](best_practices/dependencies.md) of the trigger.

Click *Add* to add a new dependency.

You can also configure a trigger by opening an existing one, clicking the *Clone* button and then saving under a different name.

#### Trigger expression testing

It is possible to test what the expression result would be depending on the received value.

The following expression from an official template is taken as an example:

```default
avg(/Cisco IOS SNMPv2/sensor.temp.value[ciscoEnvMonTemperatureValue.{#SNMPINDEX}],5m)>{$TEMP_WARN}
or
last(/Cisco IOS SNMPv2/sensor.temp.status[ciscoEnvMonTemperatureState.{#SNMPINDEX}])={$TEMP_WARN_STATUS}
```

To test the expression, click *Expression constructor* under the expression field.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/triggers/trigger_test.png)

In the Expression constructor, all individual expressions are listed.
To open the testing window, click *Test* below the expression list.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/triggers/expr_test_button.png)

In the testing window you can enter sample values ('80', '70', '0', '1' in this example) and then see the expression result, by clicking the *Test* button.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/triggers/expr_test.png)

The result of the individual expressions as well as the whole expression can be seen.

"TRUE" means that the specified expression is correct.
In this particular case A, "80" is greater than the `{$TEMP_WARN}` specified value, "70" in this example.
As expected, a "TRUE" result appears.

"FALSE" means that the specified expression is incorrect.
In this particular case B, `{$TEMP_WARN_STATUS}` "1" needs to be equal with specified value, "0" in this example.
As expected, a "FALSE" result appears.

The chosen expression type is "OR".
If at least one of the specified conditions (A or B in this case) is TRUE, the overall result will be TRUE as well.
Meaning that the current value exceeds the warning value and a problem has occurred.
