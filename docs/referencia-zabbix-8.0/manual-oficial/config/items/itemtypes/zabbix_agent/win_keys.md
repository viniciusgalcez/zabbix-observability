<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/items/itemtypes/zabbix_agent/win_keys | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/items/itemtypes/zabbix_agent/win_keys> · Zabbix 8.0 · capturado em 2026-12-18

# Windows Zabbix agent

### Overview

The Windows Zabbix agent items are presented in two lists:

- [Shared items](#shared-items) - the item keys that are shared with the UNIX Zabbix agent;
- [Windows-specific items](#windowsspecific-items) - the item keys that are supported **only** on Windows.

Note that all item keys supported by Zabbix agent on Windows are also supported by the new generation Zabbix agent 2.
See the [additional item keys](zabbix_agent2.md) that you can use with the agent 2 only.

See also: [Minimum permissions for Windows items](../../../../appendix/items/win_permissions.md)

### Shared items

The table below lists Zabbix agent items that are supported on Windows and are shared with the UNIX Zabbix agent:

- The item key is a link to full details of the UNIX Zabbix agent item
- Windows-relevant item comments are included

| Item key | Description | Item group |
| --- | --- | --- |
| [log](../zabbix_agent.md#log) | The monitoring of a log file. This item is not supported for Windows Event Log. The `persistent_dir` parameter is not supported on Windows. | [Log monitoring](log_items.md) |
| [log.count](../zabbix_agent.md#log.count) | The count of matched lines in a monitored log file. This item is not supported for Windows Event Log. The `persistent_dir` parameter is not supported on Windows. |
| [logrt](../zabbix_agent.md#logrt) | The monitoring of a log file that is rotated. This item is not supported for Windows Event Log. The `persistent_dir` parameter is not supported on Windows. |
| [logrt.count](../zabbix_agent.md#logrt.count) | The count of matched lines in a monitored log file that is rotated. This item is not supported for Windows Event Log. The `persistent_dir` parameter is not supported on Windows. |
| [modbus.get](../zabbix_agent.md#modbus) | Reads Modbus data. | Modbus |
| [net.dns](../zabbix_agent.md#net.dns) | Checks if the DNS service is up. The `ip`, `timeout` and `count` parameters are ignored on Windows unless using Zabbix agent 2. | Network |
| [net.dns.perf](../zabbix_agent.md#net.dns.perf) | Checks the performance of a DNS service. The `ip`, `timeout` and `count` parameters are ignored on Windows unless using Zabbix agent 2. |
| [net.dns.record](../zabbix_agent.md#net.dns.record) | Performs a DNS query. The `ip`, `timeout` and `count` parameters are ignored on Windows unless using Zabbix agent 2. |
| [net.if.discovery](../zabbix_agent.md#net.if.discovery) | The list of network interfaces. Some Windows versions (for example, Server 2008) might require the latest updates installed to support non-ASCII characters in interface names. |
| [net.if.in](../zabbix_agent.md#net.if.in) | The incoming traffic statistics on a network interface. On Windows, the item gets values from 64-bit counters if available. 64-bit interface statistic counters were introduced in Windows Vista and Windows Server 2008. If 64-bit counters are not available, the agent uses 32-bit counters. Multi-byte interface names on Windows are supported. You may obtain network interface descriptions on Windows with net.if.discovery or net.if.list items. |
| [net.if.out](../zabbix_agent.md#net.if.out) | The outgoing traffic statistics on a network interface. On Windows, the item gets values from 64-bit counters if available. 64-bit interface statistic counters were introduced in Windows Vista and Windows Server 2008. If 64-bit counters are not available, the agent uses 32-bit counters. Multi-byte interface names on Windows are supported. You may obtain network interface descriptions on Windows with net.if.discovery or net.if.list items. |
| [net.if.total](../zabbix_agent.md#net.if.total) | The sum of incoming and outgoing traffic statistics on a network interface. On Windows, the item gets values from 64-bit counters if available. 64-bit interface statistic counters were introduced in Windows Vista and Windows Server 2008. If 64-bit counters are not available, the agent uses 32-bit counters. You may obtain network interface descriptions on Windows with net.if.discovery or net.if.list items. |
| [net.tcp.listen](../zabbix_agent.md#net.tcp.listen) | Checks if this TCP port is in LISTEN state. |
| [net.tcp.port](../zabbix_agent.md#net.tcp.port) | Checks if it is possible to make a TCP connection to the specified port. |
| [net.tcp.service](../zabbix_agent.md#net.tcp.service) | Checks if a service is running and accepting TCP connections. Checking of LDAP and HTTPS on Windows is only supported by Zabbix agent 2. |
| [net.tcp.service.perf](../zabbix_agent.md#net.tcp.service.perf) | Checks the performance of a TCP service. Checking of LDAP and HTTPS on Windows is only supported by Zabbix agent 2. |
| [net.tcp.socket.count](../zabbix_agent.md#net.tcp.socket.count) | Returns the number of TCP sockets that match parameters. This item is supported on Linux by Zabbix agent, but on Windows it is supported only by [Zabbix agent 2](zabbix_agent2.md) on 64-bit Windows. |
| [net.udp.service](../zabbix_agent.md#net.udp.service) | Checks if a service is running and responding to UDP requests. |
| [net.udp.service.perf](../zabbix_agent.md#net.udp.service.perf) | Checks the performance of a UDP service. |
| [net.udp.socket.count](../zabbix_agent.md#net.udp.socket.count) | Returns the number of UDP sockets that match parameters. This item is supported on Linux by Zabbix agent, but on Windows it is supported only by [Zabbix agent 2](zabbix_agent2.md) on 64-bit Windows. |
| [proc.get](../zabbix_agent.md#proc.get) | The list of OS processes and their parameters. The `cmdline` parameter is not supported on Windows. | Processes |
| [proc.num](../zabbix_agent.md#proc.num) | The number of processes. On Windows, only the `name` and `user` parameters are supported. |
| [system.cpu.discovery](../zabbix_agent.md#system.cpu.discovery) | The list of detected CPUs/CPU cores. | System |
| [system.cpu.load](../zabbix_agent.md#system.cpu.load) | The CPU load. When a collector process is started on Zabbix agent, the following performance counters are initialized and later used for this item: `\System\Processor Queue Length` |
| [system.cpu.num](../zabbix_agent.md#system.cpu.num) | The number of CPUs. |
| [system.cpu.util](../zabbix_agent.md#system.cpu.util) | The CPU utilization percentage. The value is acquired using the *Processor Time* performance counter. Note that since Windows 8 its Task Manager shows CPU utilization based on the *Processor Utility* performance counter, while in previous versions it was the *Processor Time* counter (see [more details](../../../../appendix/items/system_cpu_util.md)). *system* is the only `type` parameter supported on Windows. |
| [system.hostname](../zabbix_agent.md#system.hostname) | The system host name. The value is acquired by either `GetComputerName()` (for **netbios**), `GetComputerNameExA()` (for **fqdn**), or `gethostname()` (for **host**) functions on Windows. See also a [more detailed description](../../../../concepts/agent/windows_agent.md#configuring-agent). |
| [system.localtime](../zabbix_agent.md#system.localtime) | The system time. |
| [system.run](../zabbix_agent.md#system.run) | Run the specified command on the host. |
| [system.sw.arch](../zabbix_agent.md#system.sw.arch) | The software architecture information. |
| [system.sw.os](../zabbix_agent.md#system.sw.os) | The operating system information. |
| [system.sw.os.get](../zabbix_agent.md#system.sw.os.get) | Detailed information about the operating system (version, type, distribution name, minor and major version, etc). |
| [system.swap.size](../zabbix_agent.md#system.swap.size) | The swap space size in bytes or in percentage from total. The `pused` type parameter is supported on Linux by Zabbix agent, but on Windows it is supported only by [Zabbix agent 2](zabbix_agent2.md). Note that this key might report incorrect swap space size/percentage on virtualized (VMware ESXi, VirtualBox) Windows platforms. In this case you may use the `perf_counter[\700(_Total)\702]` key to obtain correct swap space percentage. |
| [system.uname](../zabbix_agent.md#system.uname) | Identification of the system. On Windows the value for this item is obtained from `Win32_OperatingSystem` and `Win32_Processor` WMI classes. The OS name (including edition) might be translated to the user's display language. On some versions of Windows it contains trademark symbols and extra spaces. |
| [system.uptime](../zabbix_agent.md#system.uptime) | The system uptime in seconds. |
| [vfs.dir.count](../zabbix_agent.md#vfs.dir.count) | The directory entry count. On Windows, directory symlinks are skipped and hard links are counted only once. | Virtual file systems |
| [vfs.dir.get](../zabbix_agent.md#vfs.dir.get) | The directory entry list. On Windows, directory symlinks are skipped and hard links are counted only once. |
| [vfs.dir.size](../zabbix_agent.md#vfs.dir.size) | The directory size. On Windows any symlink is skipped and hard links are taken into account only once. |
| [vfs.file.cksum](../zabbix_agent.md#vfs.file.cksum) | The file checksum, calculated by the UNIX cksum algorithm. |
| [vfs.file.contents](../zabbix_agent.md#vfs.file.contents) | Retrieving the contents of a file. |
| [vfs.file.exists](../zabbix_agent.md#vfs.file.exists) | Checks if the file exists. On Windows the double quotes have to be backslash '\' escaped and the whole item key enclosed in double quotes when using the command line utility for calling `zabbix_get.exe` or `agent2`. Note that the item may turn unsupported on Windows if a directory is searched within a non-existing directory, e.g., `vfs.file.exists[C:\no\dir,dir]` (where 'no' does not exist). |
| [vfs.file.get](../zabbix_agent.md#vfs.file.get) | Returns information about a file. Supported file types on Windows: regular file, directory, symbolic link |
| [vfs.file.md5sum](../zabbix_agent.md#vfs.file.md5sum) | The MD5 checksum of file. |
| [vfs.file.owner](../zabbix_agent.md#vfs.file.owner) | Retrieves the owner of a file. |
| [vfs.file.regexp](../zabbix_agent.md#vfs.file.regexp) | Retrieve a string in the file. |
| [vfs.file.regmatch](../zabbix_agent.md#vfs.file.regmatch) | Find a string in the file. |
| [vfs.file.size](../zabbix_agent.md#vfs.file.size) | The file size. |
| [vfs.file.time](../zabbix_agent.md#vfs.file.time) | The file time information. On Windows XP `vfs.file.time[file,change]` may be equal to `vfs.file.time[file,access]`. |
| [vfs.fs.discovery](../zabbix_agent.md#vfs.fs.discovery) | The list of mounted filesystems with their type and mount options. The `{#FSLABEL}` macro is supported on Windows. |
| [vfs.fs.get](../zabbix_agent.md#vfs.fs.get) | The list of mounted filesystems with their type, available disk space, inode statistics and mount options. The {#FSLABEL} macro is supported on Windows. |
| [vfs.fs.size](../zabbix_agent.md#vfs.fs.size) | The disk space in bytes or in percentage from total. |
| [vm.memory.size](../zabbix_agent.md#vm.memory.size) | The memory size in bytes or in percentage from total. | Virtual memory |
| [web.page.get](../zabbix_agent.md#web.page.get) | Get the content of a web page. | Web monitoring |
| [web.page.perf](../zabbix_agent.md#web.page.perf) | The loading time of a full web page. |
| [web.page.regexp](../zabbix_agent.md#web.page.regexp) | Find a string on the web page. |
| [agent.hostmetadata](../zabbix_agent.md#agent.hostmetadata) | The agent host metadata. | Zabbix |
| [agent.hostname](../zabbix_agent.md#agent.hostname) | The agent host name. |
| [agent.ping](../zabbix_agent.md#agent.ping) | The agent availability check. |
| [agent.variant](../zabbix_agent.md#agent.variant) | The variant of Zabbix agent (Zabbix agent or Zabbix agent 2). |
| [agent.version](../zabbix_agent.md#agent.version) | The version of Zabbix agent. |
| [zabbix.stats](../zabbix_agent.md#zabbix.stats) | Returns a set of Zabbix server or proxy internal metrics remotely. |
| [zabbix.stats (queue)](../zabbix_agent.md#zabbix.stats.two) | Returns the number of monitored items in the queue which are delayed on Zabbix server or proxy remotely. |

### Windows-specific items

The table provides details on the item keys that are supported **only** by the Windows Zabbix agent.

Windows-specific items sometimes are an approximate counterpart of a similar agent item, for example, `proc_info`, supported on Windows, roughly corresponds to the `proc.mem` item, not supported on Windows.

The item key is a link to full item key details.

| Item key | Description | Item group |
| --- | --- | --- |
| [eventlog](#eventlog) | The Windows event log monitoring. | Log monitoring |
| [eventlog.count](#eventlog.count) | The count of lines in the Windows event log. |
| [net.if.list](#net.if.list) | The network interface list (includes interface type, status, IPv4 address, description). | Network |
| [perf\_counter](#perf.counter) | The value of any Windows performance counter. | Performance counters |
| [perf\_counter\_en](#perf.counter.en) | The value of any Windows performance counter in English. |
| [perf\_instance.discovery](#perf.instance.discovery) | The list of object instances of Windows performance counters. |
| [perf\_instance\_en.discovery](#perf.instance.en.discovery) | The list of object instances of Windows performance counters, discovered using the object names in English. |
| [proc\_info](#proc.info) | Various information about specific process(es). | Processes |
| [registry.data](#registry.data) | Return data for the specified value name in the Windows Registry key. | Registry |
| [registry.get](#registry.get) | The list of Windows Registry values or keys located at given key. |
| [service.discovery](#service.discovery) | The list of Windows services. | Services |
| [service.info](#service.info) | Information about a service. |
| [services](#services) | The listing of services. |
| [vm.vmemory.size](#vm.vmemory.size) | The virtual memory size in bytes or in percentage from the total. | Virtual memory |
| [wmi.get](#wmi.get) | Execute a WMI query and return the first selected object. | WMI |
| [wmi.getall](#wmi.getall) | Execute a WMI query and return the whole response. |

### Item key details

Parameters without angle brackets are mandatory.
Parameters marked with angle brackets **<** **>** are optional.

##### eventlog[name,<regexp>,<severity>,<source>,<eventid>,<maxlines>,<mode>]

The event log monitoring.  
Return value: *Log*.

Parameters:

- **name** - the name of the event log channel (*Log Name* in the Event Viewer GUI);
- **regexp** - a regular [expression](../../../regular_expressions.md#overview) describing the required pattern (case sensitive);
- **severity** - a regular expression describing severity (case insensitive).
  This parameter accepts a regular expression based on the following values: "Information", "Warning", "Error", "Critical", "Verbose" (running on Windows Vista or newer).
- **source** - a regular expression describing the source identifier (case insensitive);
- **eventid** - a regular expression describing the event identifier(s) (case sensitive);
- **maxlines** - the maximum number of new lines per second the agent will send to Zabbix server or proxy.
  This parameter overrides the value of `MaxLinesPerSecond` in [`zabbix_agentd.conf`](../../../../concepts/agent/agentd_params_win.md).
- **mode** - possible values:
  - *all* (default);
  - *skip* - skip the processing of older data (affects only newly created items).

Comments:

- The item must be configured as an [active check](../../../../concepts/agent/active_passive_protocol.md#active-checks);
- The agent is unable to send in events from the "Forwarded events" log;
- Windows Eventing 6.0 is supported;
- Selecting a non-Log [type of information](../../item.md#configuration) for this item will lead to the loss of local timestamp, as well as log severity and source information;
- See also additional information on [log monitoring](log_items.md).

Examples:

```default
eventlog[Application]
eventlog[Microsoft-Windows-Application-Experience/Program-Compatibility-Assistant]
eventlog[Security,,"Failure Audit",,^(529|680)$]
eventlog[System,,"Warning|Error"]
eventlog[System,,,,^1$]
eventlog[Windows PowerShell,,,,,,skip]
eventlog[System,,,,@TWOSHORT]
```

In the `eventlog[System,,,,@TWOSHORT]` example, `@TWOSHORT` references a [global regular expression](../../../regular_expressions.md#global-regular-expressions) named `TWOSHORT`, with *Expression type* set to *Matches regular expression* and *Expression* set to `^1$|^70$`.

##### eventlog.count[name,<regexp>,<severity>,<source>,<eventid>,<maxproclines>,<mode>]

The count of lines in the Windows event log.  
Return value: *Integer*.

Parameters:

- **name** - the name of the event log channel (*Log Name* in the Event Viewer GUI);
- **regexp** - a regular [expression](../../../regular_expressions.md#overview) describing the required pattern (case sensitive);
- **severity** - a regular expression describing severity (case insensitive).
  This parameter accepts a regular expression based on the following values: "Information", "Warning", "Error", "Critical", "Verbose" (running on Windows Vista or newer).
- **source** - a regular expression describing the source identifier (case insensitive);
- **eventid** - a regular expression describing the event identifier(s) (case sensitive);
- **maxproclines** - the maximum number of new lines per second the agent will analyze (cannot exceed 10000).
  The default value is 10\*`MaxLinesPerSecond` in [`zabbix_agentd.conf`](../../../../concepts/agent/agentd_params_win.md).
- **mode** - possible values:
  - *all* (default);
  - *skip* - skip the processing of older data (affects only newly created items).

Comments:

- The item must be configured as an [active check](../../../../concepts/agent/active_passive_protocol.md#active-checks);
- The agent is unable to send in events from the "Forwarded events" log;
- Windows Eventing 6.0 is supported;
- Selecting a non-Log [type of information](../../item.md#configuration) for this item will lead to the loss of local timestamp, as well as log severity and source information;
- See also additional information on [log monitoring](log_items.md).

Examples:

```default
eventlog.count[System,,"Warning|Error"]
eventlog.count[Windows PowerShell,,,,,,skip]
```

##### net.if.list

The network interface list (includes interface type, status, IPv4 address, description).  
Return value: *Text*.

Comments:

- Multi-byte interface names supported;
- Disabled interfaces are not listed;
- Enabling/disabling some components may change their ordering in the Windows interface name;
- Some Windows versions (for example, Server 2008) might require the latest updates installed to support non-ASCII characters in interface names.

##### perf\_counter[counter,<interval>]

The value of any Windows performance counter.  
Return value: *Integer*, *float*, *string* or *text* (depending on the request).

Parameters:

- **counter** - the path to the counter;
- **interval** - the last N seconds for storing the average value.
  The `interval` must be between 1 and 900 seconds (included) and the default value is `1`.

Comments:

- This item follows UNC paths, which can be a [security risk](../../../../security/access_control.md#unc-path-access-on-windows-by-zabbix-agent);
- `interval` is used for counters that require more than one sample (like CPU utilization), so the check returns an average value for last "interval" seconds every time;
- Performance Monitor can be used to obtain the list of available counters.
- See also: [Windows performance counters](../../perfcounters.md).

##### perf\_counter\_en[counter,<interval>]

The value of any Windows performance counter in English.  
Return value: *Integer*, *float*, *string* or *text* (depending on the request).

Parameters:

- **counter** - the path to the counter in English;
- **interval** - the last N seconds for storing the average value.
  The `interval` must be between 1 and 900 seconds (included) and the default value is `1`.

Comments:

- This item follows UNC paths, which can be a [security risk](../../../../security/access_control.md#unc-path-access-on-windows-by-zabbix-agent);
- `interval` is used for counters that require more than one sample (like CPU utilization), so the check returns an average value for last "interval" seconds every time;
- This item is only supported on **Windows Server 2008/Vista** and above;
- You can find the list of English strings by viewing the following registry key: `HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Perflib\009`.

##### perf\_instance.discovery[object]

The list of object instances of Windows performance counters.
Used for [low-level discovery](../../../../discovery/low_level_discovery/examples/windows_perf_instances.md).  
Return value: *JSON object*.

Parameter:

- **object** - the object name (localized).

##### perf\_instance\_en.discovery[object]

The list of object instances of Windows performance counters, discovered using the object names in English.
Used for [low-level discovery](../../../../discovery/low_level_discovery/examples/windows_perf_instances.md).  
Return value: *JSON object*.

Parameter:

- **object** - the object name (in English).

##### proc\_info[process,<attribute>,<type>]

Various information about specific process(es).  
Return value: *Float*.

Parameters:

- **process** - the process name;
- **attribute** - the requested process attribute;
- **type** - the representation type (meaningful when more than one process with the same name exists)

Comments:

- The following `attributes` are supported:
  - *vmsize* (default) - size of process virtual memory in Kbytes;
  - *wkset* - size of process working set (amount of physical memory used by process) in Kbytes;
  - *pf* - number of page faults;
  - *ktime* - process kernel time in milliseconds;
  - *utime* - process user time in milliseconds;
  - *io\_read\_b* - number of bytes read by process during I/O operations;
  - *io\_read\_op* - number of read operation performed by process;
  - *io\_write\_b* - number of bytes written by process during I/O operations;
  - *io\_write\_op* - number of write operation performed by process;
  - *io\_other\_b* - number of bytes transferred by process during operations other than read and write operations;
  - *io\_other\_op* - number of I/O operations performed by process, other than read and write operations;
  - *gdiobj* - number of GDI objects used by process;
  - *userobj* - number of USER objects used by process.
- Valid `types` are:
  - *avg* (default) - average value for all processes named <process>;
  - *min* - minimum value among all processes named <process>;
  - *max* - maximum value among all processes named <process>;
  - *sum* - sum of values for all processes named <process>.
- On a 64-bit system, a 64-bit Zabbix agent is required for this item to work correctly.

Examples:

```default
proc_info[iexplore.exe,wkset,sum] #retrieve the amount of physical memory taken by all Internet Explorer processes
proc_info[iexplore.exe,pf,avg] #retrieve the average number of page faults for Internet Explorer processes
```

##### registry.data[key,<value name>]

Return data for the specified value name in the Windows Registry key.  
Return value: *Integer*, *string* or *text* (depending on the value type)

Parameters:

- **key** - the registry key including the root key; root abbreviations (e.g., HKLM) are allowed;
- **value name** - the registry value name in the key (empty string "" by default).
  The default value is returned if the value name is not supplied.

Comments:

- Supported root abbreviations:

  - HKCR - HKEY\_CLASSES\_ROOT
  - HKCC - HKEY\_CURRENT\_CONFIG
  - HKCU - HKEY\_CURRENT\_USER
  - HKCULS - HKEY\_CURRENT\_USER\_LOCAL\_SETTINGS
  - HKLM - HKEY\_LOCAL\_MACHINE
  - HKPD - HKEY\_PERFORMANCE\_DATA
  - HKPN - HKEY\_PERFORMANCE\_NLSTEXT
  - HKPT - HKEY\_PERFORMANCE\_TEXT
  - HKU - HKEY\_USERS
- Keys with spaces must be double-quoted.

Examples:

```default
registry.data["HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows\Windows Error Reporting"] #return the data of the default value of this key
registry.data["HKLM\SOFTWARE\Microsoft\Windows\Windows Error Reporting","EnableZip"] #return the data of the value named "Enable Zip" in this key
```

##### registry.get[key,<mode>,<name regexp>]

The list of Windows Registry values or keys located at given key.  
Return value: *JSON object*.

Parameters:

- **key** - the registry key including the root key; root abbreviations (e.g., HKLM) are allowed (see comments for `registry.data[]` to see full list of abbreviations);
- **mode** - possible values:  
  *values* (default) or *keys*;
- **name regexp** - only discover values with names that match the regexp (default - discover all values).
  Allowed only with *values* as `mode`.

Keys with spaces must be double-quoted.

Examples:

```default
registry.get[HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall,values,"^DisplayName|DisplayVersion$"] #return the data of the values named "DisplayName" or "DisplayValue" in this key.
The JSON will include details of the key, last subkey, value name, value type and value data.
registry.get[HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall,values] #return the data of the all values in this key.
The JSON will include details of the key, last subkey, value name, value type and value data.
registry.get[HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall,keys] #return all subkeys of this key.
The JSON will include details of the key and last subkey.
```

##### service.discovery

The list of Windows services.
Used for [low-level discovery](../../../../discovery/low_level_discovery/examples/windows_services.md).  
Return value: *JSON object*.

##### service.info[service,<param>]

Information about a service.  
Return value:

- *Integer* - with `param` as *state*, *startup*;  
    
  Specifically for *state*:
  - 0 - running
  - 1 - paused
  - 2 - start pending
  - 3 - pause pending
  - 4 - continue pending
  - 5 - stop pending
  - 6 - stopped
  - 7 - unknown
  - 255 - no such service  
      
    Specifically for *startup*:
  - 0 - automatic
  - 1 - automatic delayed
  - 2 - manual
  - 3 - disabled
  - 4 - unknown
  - 5 - automatic trigger start
  - 6 - automatic delayed trigger start
  - 7 - manual trigger start
- *String* - with `param` as *displayname*, *path*, *user*;
- *Text* - with `param` as *description*.

Parameters:

- **service** - a real service name or its display name as seen in the MMC Services snap-in;
- **param** - *state* (default), *displayname*, *path*, *user*, *startup*, or *description*.

Comments:

- Items like `service.info[service,state]` and `service.info[service]` will return the same information;
- Only with `param` as *state* this item returns a value for non-existing services (255).

Examples:

```default
service.info[SNMPTRAP] - state of the SNMPTRAP service;
service.info[SNMP Trap] - state of the same service, but with the display name specified;
service.info[EventLog,startup] - the startup type of the EventLog service
```

##### services[<type>,<state>,<exclude>]

The listing of services.  
Return value: *0* - if empty; *Text* - the list of services separated by a newline.

Parameters:

- **type** - *all* (default), *automatic*, *manual*, or *disabled*;
- **state** - *all* (default), *stopped*, *started*, *start\_pending*, *stop\_pending*, *running*, *continue\_pending*, *pause\_pending*, or *paused*;
- **exclude** - the services to exclude from the result.
  Excluded services should be listed in double quotes, separated by comma, without spaces.

Examples:

```default
services[,started] #returns the list of started services;
services[automatic, stopped] #returns the list of stopped services that should be running;
services[automatic, stopped, "service1,service2,service3"] #returns the list of stopped services that should be running, excluding services named "service1", "service2" and "service3"
```

##### vm.vmemory.size[<type>]

The virtual memory size in bytes or in percentage from the total.  
Return value: *Integer* - for bytes; *float* - for percentage.

Parameter:

- **type** - possible values: *available* (available virtual memory), *pavailable* (available virtual memory, in percent), *pused* (used virtual memory, in percent), *total* (total virtual memory, default), or *used* (used virtual memory)

Comments:

- The monitoring of virtual memory statistics is based on:  
  - Total virtual memory on Windows (total physical + page file size);
  - The maximum amount of memory Zabbix agent can commit;
  - The current committed memory limit for the system or Zabbix agent, whichever is smaller.

Example:

```default
vm.vmemory.size[pavailable] #return the available virtual memory, in percentage
```

##### wmi.get[<namespace>,<query>]

Execute a WMI query and return the first selected object.  
Return value: *Integer*, *float*, *string* or *text* (depending on the request).

Parameters:

- **namespace** - the WMI namespace;
- **query** - the WMI query returning a single object.

WMI queries are performed with [WQL](https://en.wikipedia.org/wiki/WQL).

Example:

```default
wmi.get[root\cimv2,select status from Win32_DiskDrive where Name like '%PHYSICALDRIVE0%'] #returns the status of the first physical disk
```

##### wmi.getall[<namespace>,<query>]

Execute a WMI query and return the whole response.
Can be used for [low-level discovery](../../../../discovery/low_level_discovery/examples/wmi.md).  
Return value: *JSON object*

Parameters:

- **namespace** - the WMI namespace;
- **query** - the WMI query.

Comments:

- WMI queries are performed with [WQL](https://en.wikipedia.org/wiki/WQL).
- JSONPath [preprocessing](../../item.md#item-value-preprocessing) can be used to point to more specific values in the returned JSON.

Example:

```default
wmi.getall[root\cimv2,select * from Win32_DiskDrive where Name like '%PHYSICALDRIVE%'] #returns status information of physical disks
```

### Monitoring Windows services

This tutorial provides step-by-step instructions for setting up the monitoring of Windows services.
It is assumed that Zabbix server and agent are configured and operational.

##### Step 1

Get the service name.

You can get the service name by going to the MMC Services snap-in and bringing up the properties of the service.
In the *General* tab you should see a field called *Service name*.
The value that follows is the name you will use when setting up an item for monitoring.
For example, if you wanted to monitor the "workstation" service, then your service might be: **lanmanworkstation**.

##### Step 2

[Configure an item](../../item.md) for monitoring the service.

The item `service.info[service,<param>]` retrieves information about a particular service.
Depending on the information you need, specify the `param` option which accepts the following values: *displayname*, *state*, *path*, *user*, *startup* or *description*.
The default value is *state* if `param` is not specified (`service.info[service]`).

The type of return value depends on chosen `param`: integer for *state* and *startup*; character string for *displayname*, *path* and *user*; text for *description*.

Example:

- *Key:* `service.info[lanmanworkstation]`
- *Type of information:* Numeric (unsigned)

The item `service.info[lanmanworkstation]` will retrieve information about the state of the service as a numerical value.
To map a numerical value to a text representation in the frontend ("0" as "Running", "1" as "Paused", etc.), you can configure [value mapping](../../mapping.md#configuration) on the host on which the item is configured.
To do this, either [link the template](../../../templates/linking.md#linking-a-template) *Windows services by Zabbix agent* or *Windows services by Zabbix agent active* to the host, or configure on the host a new value map that is based on the *Windows service state* value map configured on the mentioned templates.

Note that both of the mentioned templates have a discovery rule configured that will discover services automatically.
If you do not want this, you can [disable the discovery rule](../../../../web_interface/frontend_sections/data_collection/hosts/discovery.md) on the host level once the template has been linked to the host.

### Discovery of Windows services

[Low-level discovery](../../../../discovery/low_level_discovery.md) provides a way to automatically create items, triggers, and graphs for different entities on a computer.
Zabbix can automatically start monitoring Windows services on your machine, without the need to know the exact name of a service or create items for each service manually.
A filter can be used to generate real items, triggers, and graphs only for services of interest.
