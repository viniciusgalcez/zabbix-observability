<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/concepts/sender | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/concepts/sender> · Zabbix 8.0 · capturado em 2026-12-18

# Sender

### Overview

Zabbix sender is a command line utility that may be used to send performance data to Zabbix server or proxy for processing.

The utility is usually used in long running user scripts for periodical sending of availability and performance data.

For sending results directly to Zabbix server or proxy, a [*Zabbix trapper*](../config/items/itemtypes/trapper.md) item type must be configured.

See also:

- [Zabbix sender protocol](sender/sender_protocol.md)
- [Zabbix sender dynamic link library for Windows](sender/sender_dll_windows.md)
- [Python library for Zabbix](https://www.zabbix.com/documentation/current/en/devel/python) that has built-in functionality to act like Zabbix sender

### Running Zabbix sender

An example of running Zabbix UNIX sender:

```
cd bin
./zabbix_sender -z zabbix -s "Linux DB3" -k db.connections -o 43
```

where:

- `z` - Zabbix server host (IP address can be used as well);
- `s` - technical name of monitored host (as registered in Zabbix frontend);
- `k` - item key;
- `o` - value to send.

Options that contain whitespaces, must be quoted using double quotes.

Zabbix sender can be used to send multiple values from an input file.
See the [Zabbix sender manpage](https://www.zabbix.com/documentation/current/en/manpages/zabbix_sender) for more information.

If a [configuration file](agent.md#configuration-file) is specified, Zabbix sender uses all addresses defined in the agent [`ServerActive`](agent/agentd_params.md#serveractive) configuration parameter to send data.
If sending to one address fails, the sender tries sending to the other addresses.
If sending of batch data fails to one address, the following batches are not sent to this address.

Zabbix sender accepts strings in UTF-8 encoding (for both Unix-like systems and Windows) without byte order mark (BOM) first in the file.

Zabbix sender on Windows can be run similarly:

```
zabbix_sender.exe [options]
```

`zabbix_sender` realtime sending scenarios will gather multiple values passed to it in close succession and send them to the server in a single connection.
A value that is not further apart from the previous value than 0.2 seconds can be put in the same stack, but maximum polling time still is 1 second.

Zabbix sender will terminate if invalid (not following `parameter=value` notation) parameter entry is present in the specified configuration file.

### Running Zabbix sender with low-level discovery

An example of running Zabbix sender for sending a JSON-formatted value for low-level discovery:

```
./zabbix_sender -z 192.168.1.113 -s "Zabbix server" -k trapper.discovery.item -o '[{"{#FSNAME}":"/","{#FSTYPE}":"rootfs"},{"{#FSNAME}":"/sys","{#FSTYPE}":"sysfs"}]'
```

For this to work, the low-level discovery rule must have the *Zabbix trapper* item type (in this example, with `trapper.discovery.item` key).
