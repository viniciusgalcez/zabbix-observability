<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/events/event_correlation/trigger | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/events/event_correlation/trigger> · Zabbix 8.0 · capturado em 2026-12-18

# Trigger-based event correlation

#### Overview

Trigger-based event correlation allows separate problems reported by one trigger to be correlated.

While generally an OK event can close all problem events created by one
trigger, there are cases when a more detailed approach is needed. For
example, when monitoring log files you may want to discover certain
problems in a log file and close them individually rather than all
together.

This is the case with triggers that have *PROBLEM event generation mode* parameter set to *Multiple*. Such triggers are normally used for log monitoring, trap processing, etc.

It is possible in Zabbix to relate problem events based on
[tagging](../tagging.md). Tags are used to extract values and
create identification for problem events. Taking advantage of that,
problems can also be closed individually based on matching tag.

In other words, the same trigger can create separate events identified
by the event tag. Therefore problem events can be identified one-by-one
and closed separately based on the identification by the event tag.

#### How it works

In log monitoring you may encounter lines similar to these:

```
Line1: Service 1 stopped
Line2: Service 2 stopped
Line3: Service 1 was restarted
Line4: Service 2 was restarted
```

The idea of event correlation is to be able to match the problem event
from Line1 to the resolution from Line3 and the problem event from Line2
to the resolution from Line4, and close these problems one by one:

```
Line1: Service 1 stopped
Line3: Service 1 was restarted #problem from Line 1 closed

Line2: Service 2 stopped
Line4: Service 2 was restarted #problem from Line 2 closed
```

To do this you need to tag these related events as, for example,
"Service 1" and "Service 2". That can be done by applying a
regular expression to the log line to extract the tag value. Then, when
events are created, they are tagged "Service 1" and "Service 2"
respectively and problem can be matched to the resolution.

#### Configuration

##### Item

To begin with, you may want to set up an item that monitors a log file,
for example:

```
log[/var/log/syslog]
```

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/event_correlation/correlation_item.png)

With the item set up, wait a minute for the configuration changes to be
picked up and then go to [Latest
data](../../web_interface/frontend_sections/monitoring/latest_data.md) to
make sure that the item has started collecting data.

##### Trigger

With the item working you need to configure the
[trigger](../../config/triggers/trigger.md). It's important to decide
what entries in the log file are worth paying attention to. For example,
the following trigger expression will search for a string like
'Stopping' to signal potential problems:

```
find(/My host/log[/var/log/syslog],,"regexp","Stopping")=1 
```

To make sure that each line containing the string
"Stopping" is considered a problem also set the *Problem event
generation mode* in trigger configuration to 'Multiple'.

Then define a recovery expression. The following recovery expression
will resolve all problems if a log line is found containing the string
"Starting":

```
find(/My host/log[/var/log/syslog],,"regexp","Starting")=1 
```

Since we do not want that it's important to make sure somehow that the
corresponding root problems are closed, not just all problems. That's
where tagging can help.

Problems and resolutions can be matched by specifying a tag in the
trigger configuration. The following settings have to be made:

- *Problem event generation mode*: Multiple
- *OK event closes*: All problems if tag values match
- Enter the name of the tag for event matching

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/event_correlation/correlation_trigger.png)

- configure the [tags](../tagging.md) to extract tag values
  from log lines

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/event_correlation/correlation_trigger2.png)

If configured successfully you will be able to see problem events tagged
by application and matched to their resolution in *Monitoring* > *Problems*.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/matched_problems.png)

Because misconfiguration is possible, when similar
event tags may be created for **unrelated** problems, please review the
cases outlined below!

- Indexed macros always refer to the *Expression* field of the trigger configuration, not the *Recovery expression*.
  For example, in a recovery event, **{ITEM.VALUE1}** will resolve to the latest value of the first item **in the problem expression** at the time of recovery.
  If the recovery expression is based on a different item and the value of the problem expression item changes by the time of recovery, the events will get different tags and will not be correlated.
- With two applications writing error and recovery messages to the
  same log file a user may decide to use two *service* tags in the
  same trigger with different tag values by using separate regular
  expressions in the tag values to extract the names of, say,
  service A and service B from the {ITEM.VALUE} macro (e.g.,
  when the message formats differ). However, this may not work as
  planned if there is no match to the regular expressions.
  Non-matching regexps will yield empty tag values and a single empty
  tag value in both problem and OK events is enough to correlate them.
  So a recovery message from service A may accidentally close an
  error message from service B.
- Actual tags and tag values only become visible when a trigger fires.
  If the regular expression used is invalid, it is silently replaced
  with an \*UNKNOWN\* string. If the initial problem event with an
  \*UNKNOWN\* tag value is missed, there may appear subsequent OK
  events with the same \*UNKNOWN\* tag value that may close problem
  events which they shouldn't have closed.
- If a user uses the {ITEM.VALUE} macro without macro functions as the
  tag value, the 255-character limitation applies. When log messages
  are long and the first 255 characters are non-specific, this may
  also result in similar event tags for unrelated problems.
