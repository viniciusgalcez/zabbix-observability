<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/vm_monitoring/vmware_keys | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/vm_monitoring/vmware_keys> · Zabbix 8.0 · capturado em 2026-12-18

# VMware monitoring item keys

### Overview

This page provides details on the simple checks that can be used to monitor [VMware environments](../vm_monitoring.md).
The metrics are grouped by the monitoring target.

### Supported item keys

The item keys are listed without parameters and additional information. Click the item key to see the full details.

| Item key | Description | Item group |
| --- | --- | --- |
| [vmware.eventlog](#vmware.eventlog) | The VMware event log. | General service |
| [vmware.fullname](#vmware.fullname) | The VMware service full name. |
| [vmware.version](#vmware.version) | The VMware service version. |
| [vmware.cl.perfcounter](#vmware.cl.perfcounter) | The VMware cluster performance counter metrics. | Cluster |
| [vmware.cluster.alarms.get](#vmware.cluster.alarms) | The VMware cluster alarms data. |
| [vmware.cluster.discovery](#vmware.cluster.discovery) | The discovery of VMware clusters. |
| [vmware.cluster.property](#vmware.cluster.property) | The VMware cluster property. |
| [vmware.cluster.status](#vmware.cluster.status) | The VMware cluster status. |
| [vmware.cluster.tags.get](#vmware.cluster.tags) | The VMware cluster tags array. |
| [vmware.datastore.alarms.get](#vmware.datastore.alarms) | The VMware datastore alarms data. | Datastore |
| [vmware.datastore.discovery](#vmware.datastore.discovery) | The discovery of VMware datastores. |
| [vmware.datastore.hv.list](#vmware.datastore.hv.list) | The list of datastore hypervisors. |
| [vmware.datastore.perfcounter](#vmware.datastore.perfcounter) | The VMware datastore performance counter value. |
| [vmware.datastore.property](#vmware.datastore.property) | The VMware datastore property. |
| [vmware.datastore.read](#vmware.datastore.read) | The amount of time for a read operation from the datastore. |
| [vmware.datastore.size](#vmware.datastore.size) | The VMware datastore space in bytes or in percentage from total. |
| [vmware.datastore.tags.get](#vmware.datastore.tags) | The VMware datastore tags array. |
| [vmware.datastore.write](#vmware.datastore.write) | The amount of time for a write operation to the datastore. |
| [vmware.dc.alarms.get](#vmware.dc.alarms) | The VMware datacenter alarms data. | Datacenter |
| [vmware.dc.discovery](#vmware.dc.discovery) | The discovery of VMware datacenters. |
| [vmware.dc.tags.get](#vmware.dc.tags) | The VMware datacenter tags array. |
| [vmware.dvswitch.discovery](#vmware.dvswitch.discovery) | The discovery of VMware vSphere Distributed Switches. | vSphere Distributed Switch |
| [vmware.dvswitch.fetchports.get](#vmware.dvswitch.fetchports) | The VMware vSphere Distributed Switch ports data. |
| [vmware.hv.alarms.get](#vmware.hv.alarms) | The VMware hypervisor alarms data. | Hypervisor |
| [vmware.hv.cluster.name](#vmware.hv.cluster) | The VMware hypervisor cluster name. |
| [vmware.hv.connectionstate](#vmware.hv.connectionstate) | The VMware hypervisor connection state. |
| [vmware.hv.cpu.usage](#vmware.hv.cpu) | The VMware hypervisor processor usage (Hz). |
| [vmware.hv.cpu.usage.perf](#vmware.hv.cpu.perf) | The VMware hypervisor processor usage as a percentage during the interval. |
| [vmware.hv.cpu.utilization](#vmware.hv.cpu.utilization) | The VMware hypervisor processor usage as a percentage during the interval, depends on power management or HT. |
| [vmware.hv.datacenter.name](#vmware.hv.datacenter) | The VMware hypervisor datacenter name. |
| [vmware.hv.datastore.discovery](#vmware.hv.datastore.discovery) | The discovery of VMware hypervisor datastores. |
| [vmware.hv.datastore.list](#vmware.hv.datastore.list) | The list of VMware hypervisor datastores. |
| [vmware.hv.datastore.multipath](#vmware.hv.datastore.multipath) | The number of available datastore paths. |
| [vmware.hv.datastore.read](#vmware.hv.datastore.read) | The average amount of time for a read operation from the datastore. |
| [vmware.hv.datastore.size](#vmware.hv.datastore.size) | The VMware datastore space in bytes or in percentage from total. |
| [vmware.hv.datastore.write](#vmware.hv.datastore.write) | The average amount of time for a write operation to the datastore. |
| [vmware.hv.discovery](#vmware.hv.discovery) | The discovery of VMware hypervisors. |
| [vmware.hv.diskinfo.get](#vmware.hv.diskinfo) | The VMware hypervisor disk data. |
| [vmware.hv.fullname](#vmware.hv.fullname) | The complete product name, including version information. |
| [vmware.hv.hw.cpu.freq](#vmware.hv.hw.cpu.freq) | The VMware hypervisor processor frequency. |
| [vmware.hv.hw.cpu.model](#vmware.hv.hw.cpu.model) | The VMware hypervisor processor model. |
| [vmware.hv.hw.cpu.num](#vmware.hv.hw.cpu.num) | The number of processor cores on VMware hypervisor. |
| [vmware.hv.hw.cpu.threads](#vmware.hv.hw.cpu.threads) | The number of processor threads on VMware hypervisor. |
| [vmware.hv.hw.memory](#vmware.hv.hw.memory) | The VMware hypervisor total memory size. |
| [vmware.hv.hw.model](#vmware.hv.hw.model) | The VMware hypervisor model. |
| [vmware.hv.hw.sensors.get](#vmware.hv.hw.sensors) | The VMware hypervisor hardware sensors value. |
| [vmware.hv.hw.serialnumber](#vmware.hv.hw.serialnumber) | The VMware hypervisor serial number. |
| [vmware.hv.hw.uuid](#vmware.hv.hw.uuid) | The VMware hypervisor BIOS UUID. |
| [vmware.hv.hw.vendor](#vmware.hv.hw.vendor) | The VMware hypervisor vendor name. |
| [vmware.hv.maintenance](#vmware.hv.maintenance) | The VMware hypervisor maintenance status. |
| [vmware.hv.memory.size.ballooned](#vmware.hv.memory.size.ballooned) | The VMware hypervisor ballooned memory size. |
| [vmware.hv.memory.used](#vmware.hv.memory.used) | The VMware hypervisor used memory size. |
| [vmware.hv.net.if.discovery](#vmware.hv.net.if.discovery) | The discovery of VMware hypervisor network interfaces. |
| [vmware.hv.network.in](#vmware.hv.network.in) | The VMware hypervisor network input statistics. |
| [vmware.hv.network.linkspeed](#vmware.hv.network.linkspeed) | The VMware hypervisor network interface speed. |
| [vmware.hv.network.out](#vmware.hv.network.out) | The VMware hypervisor network output statistics. |
| [vmware.hv.perfcounter](#vmware.hv.perfcounter) | The VMware hypervisor performance counter value. |
| [vmware.hv.property](#vmware.hv.property) | The VMware hypervisor property. |
| [vmware.hv.power](#vmware.hv.power) | The VMware hypervisor power usage. |
| [vmware.hv.sensor.health.state](#vmware.hv.sensor.health) | The VMware hypervisor health state rollup sensor. |
| [vmware.hv.sensors.get](#vmware.hv.sensors) | The VMware hypervisor HW vendor state sensors. |
| [vmware.hv.status](#vmware.hv.status) | The VMware hypervisor status. |
| [vmware.hv.tags.get](#vmware.hv.tags) | The VMware hypervisor tags array. |
| [vmware.hv.uptime](#vmware.hv.uptime) | The VMware hypervisor uptime. |
| [vmware.hv.version](#vmware.hv.version) | The VMware hypervisor version. |
| [vmware.hv.vm.num](#vmware.hv.vm.num) | The number of virtual machines on the VMware hypervisor. |
| [vmware.rp.cpu.usage](#vmware.rp.cpu) | The CPU usage in hertz during the interval on VMware Resource Pool. | Resource pool |
| [vmware.rp.memory](#vmware.rp.memory) | The memory metrics of VMware resource pool. |
| [vmware.alarms.get](#vmware.alarms) | The VMware virtual center alarms data. | Virtual center |
| [vmware.vm.alarms.get](#vmware.vm.alarms) | The VMware virtual machine alarms data. | Virtual machine |
| [vmware.vm.attribute](#vmware.vm.attribute) | The VMware virtual machine custom attribute value. |
| [vmware.vm.cluster.name](#vmware.vm.cluster.name) | The VMware virtual machine name. |
| [vmware.vm.consolidationneeded](#vmware.vm.consolidationneeded) | The VMware virtual machine disk requires consolidation. |
| [vmware.vm.cpu.latency](#vmware.vm.cpu.latency) | The percentage of time the virtual machine is unable to run because it is contending for access to the physical CPU(s). |
| [vmware.vm.cpu.num](#vmware.vm.cpu.num) | The number of processors on VMware virtual machine. |
| [vmware.vm.cpu.readiness](#vmware.vm.cpu.readiness) | The percentage of time that the virtual machine was ready, but could not get scheduled to run on the physical CPU. |
| [vmware.vm.cpu.ready](#vmware.vm.cpu.ready) | The time that the virtual machine was ready, but could not get scheduled to run on the physical CPU. |
| [vmware.vm.cpu.swapwait](#vmware.vm.cpu.swapwait) | The percentage of CPU time spent waiting for swap-in. |
| [vmware.vm.cpu.usage](#vmware.vm.cpu.usage) | The VMware virtual machine processor usage (Hz). |
| [vmware.vm.cpu.usage.perf](#vmware.vm.cpu.usage.perf) | The VMware virtual machine processor usage as a percentage during the interval. |
| [vmware.vm.datacenter.name](#vmware.vm.datacenter.name) | The VMware virtual machine datacenter name. |
| [vmware.vm.discovery](#vmware.vm.discovery) | The discovery of VMware virtual machines. |
| [vmware.vm.guest.memory.size.swapped](#vmware.vm.guest.memory.size.swapped) | The amount of guest physical memory that is swapped out to the swap space. |
| [vmware.vm.guest.osuptime](#vmware.vm.guest.osuptime) | The total time elapsed since the last operating system boot-up. |
| [vmware.vm.hv.maintenance](#vmware.vm.hv.maintenance) | The VMware virtual machine hypervisor maintenance status. |
| [vmware.vm.hv.name](#vmware.vm.hv.name) | The VMware virtual machine hypervisor name. |
| [vmware.vm.memory.size](#vmware.vm.memory.size) | The VMware virtual machine total memory size. |
| [vmware.vm.memory.size.ballooned](#vmware.vm.memory.size.ballooned) | The VMware virtual machine ballooned memory size. |
| [vmware.vm.memory.size.compressed](#vmware.vm.memory.size.compressed) | The VMware virtual machine compressed memory size. |
| [vmware.vm.memory.size.consumed](#vmware.vm.memory.size.consumed) | The amount of host physical memory consumed for backing up guest physical memory pages. |
| [vmware.vm.memory.size.private](#vmware.vm.memory.size.private) | The VMware virtual machine private memory size. |
| [vmware.vm.memory.size.shared](#vmware.vm.memory.size.shared) | The VMware virtual machine shared memory size. |
| [vmware.vm.memory.size.swapped](#vmware.vm.memory.size.swapped) | The VMware virtual machine swapped memory size. |
| [vmware.vm.memory.size.usage.guest](#vmware.vm.memory.size.usage.guest) | The VMware virtual machine guest memory usage. |
| [vmware.vm.memory.size.usage.host](#vmware.vm.memory.size.usage.host) | The VMware virtual machine host memory usage. |
| [vmware.vm.memory.usage](#vmware.vm.memory.usage) | The percentage of host physical memory that has been consumed. |
| [vmware.vm.net.if.discovery](#vmware.vm.net.if.discovery) | The discovery of VMware virtual machine network interfaces. |
| [vmware.vm.net.if.in](#vmware.vm.net.if.in) | The VMware virtual machine network interface input statistics. |
| [vmware.vm.net.if.out](#vmware.vm.net.if.out) | The VMware virtual machine network interface output statistics. |
| [vmware.vm.net.if.usage](#vmware.vm.net.if.usage) | The VMware virtual machine network utilization during the interval. |
| [vmware.vm.perfcounter](#vmware.vm.perfcounter) | The VMware virtual machine performance counter value. |
| [vmware.vm.powerstate](#vmware.vm.powerstate) | The VMware virtual machine power state. |
| [vmware.vm.property](#vmware.vm.property) | The VMware virtual machine property. |
| [vmware.vm.snapshot.get](#vmware.vm.snapshot) | The VMware virtual machine snapshot state. |
| [vmware.vm.state](#vmware.vm.state) | The VMware virtual machine state. |
| [vmware.vm.storage.committed](#vmware.vm.storage.committed) | The VMware virtual machine committed storage space. |
| [vmware.vm.storage.readoio](#vmware.vm.storage.readoio) | The average number of outstanding read requests to the virtual disk during the collection interval. |
| [vmware.vm.storage.totalreadlatency](#vmware.vm.storage.totalreadlatency) | The average time a read from the virtual disk takes. |
| [vmware.vm.storage.totalwritelatency](#vmware.vm.storage.totalwritelatency) | The average time a write to the virtual disk takes. |
| [vmware.vm.storage.uncommitted](#vmware.vm.storage.uncommitted) | The VMware virtual machine uncommitted storage space. |
| [vmware.vm.storage.unshared](#vmware.vm.storage.unshared) | The VMware virtual machine unshared storage space. |
| [vmware.vm.storage.writeoio](#vmware.vm.storage.writeoio) | The average number of outstanding write requests to the virtual disk during the collection interval. |
| [vmware.vm.tags.get](#vmware.vm.tags) | The VMware virtual machine tags array. |
| [vmware.vm.tools](#vmware.vm.tools) | The VMware virtual machine guest tools state or version. |
| [vmware.vm.uptime](#vmware.vm.uptime) | The VMware virtual machine uptime. |
| [vmware.vm.vfs.dev.discovery](#vmware.vm.vfs.dev.discovery) | The discovery of VMware virtual machine disk devices. |
| [vmware.vm.vfs.dev.read](#vmware.vm.vfs.dev.read) | The VMware virtual machine disk device read statistics. |
| [vmware.vm.vfs.dev.write](#vmware.vm.vfs.dev.write) | The VMware virtual machine disk device write statistics. |
| [vmware.vm.vfs.fs.discovery](#vmware.vm.vfs.fs.discovery) | The discovery of VMware virtual machine file systems. |
| [vmware.vm.vfs.fs.size](#vmware.vm.vfs.fs.size) | The VMware virtual machine file system statistics. |

### Item key details

Parameters without angle brackets are mandatory. Parameters marked with angle brackets **<** **>** are optional.

##### vmware.eventlog[url,<mode>,<severity>]

The VMware event log.  
Return value: *Log*.

Parameters:

- **url** - the VMware service URL;
- **mode** - *all* (default) or *skip* - skip the processing of older data;
- **severity** - filter by severity: *error*, *warning*, *info* or *user*. This parameter must be quoted if more than one severity is specified in a comma-delimited list (e.g.,`"error,warning,info,user"`). Disabled by default.

Comments:

- There must be only one `vmware.eventlog` item key per URL;
- See also [example of filtering](../config/items/preprocessing/examples.md#filtering-vmware-event-log-records) VMware event log records.

##### vmware.fullname[url]

The VMware service full name.  
Return value: *String*.

Parameters:

- **url** - the VMware service URL.

##### vmware.version[url]

The VMware service version.  
Return value: *String*.

Parameters:

- **url** - the VMware service URL.

##### vmware.cl.perfcounter[url,id,path,<instance>]

The VMware cluster performance counter metrics.  
Return value: *Integer*.

Parameters:

- **url** - the VMware service URL;
- **id** - the VMware cluster ID. `id` can be received from `vmware.cluster.discovery[]` as {#CLUSTER.ID}.
- **path** - the performance counter path**[1](vmware_keys.md#footnotes)**;
- **instance** - the performance counter instance.

##### vmware.cluster.alarms.get[url,id]

The VMware cluster alarms data.  
Return value: [JSON object](vmware_json.md#vmware--alarms-get).

Parameters:

- **url** - the VMware service URL;
- **id** - the VMware cluster ID.

##### vmware.cluster.discovery[url]

The discovery of VMware clusters.  
Return value: [JSON object](discovery_fields.md).

Parameters:

- **url** - the VMware service URL.

##### vmware.cluster.property[url,id,prop]

The VMware cluster property.  
Return value: *String*.

Parameters:

- **url** - the VMware service URL;
- **id** - the VMware cluster ID;
- **prop** - the property path which is the name of a property of the VM object as defined in the [VMware SDK](https://vdc-repo.vmware.com/vmwb-repository/dcr-public/1ef6c336-7bef-477d-b9bb-caa1767d7e30/82521f49-9d9a-42b7-b19b-9e6cd9b30db1/vim.VirtualMachine.html).

Examples:

```
vmware.vm.property[{$VMWARE.URL},{$VMWARE.VM.UUID},overallStatus]
vmware.vm.property[{$VMWARE.URL},{$VMWARE.VM.UUID},runtime.powerState]
```

##### vmware.cluster.status[url,name]

The VMware cluster status.  
Return value: *0* - gray; *1* - green; *2* - yellow; *3* - red.

Parameters:

- **url** - the VMware service URL;
- **name** - the VMware cluster name.

##### vmware.cluster.tags.get[url,id]

The VMware cluster tags array.  
Return value: [JSON object](vmware_json.md#vmware--tags-get).

Parameters:

- **url** - the VMware service URL;
- **id** - the VMware cluster ID.

This item works with vSphere 6.5 and newer.

##### vmware.datastore.alarms.get[url,uuid]

The VMware datastore alarms data.  
Return value: [JSON object](vmware_json.md#vmware--alarms-get).

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware datastore global unique identifier.

##### vmware.datastore.discovery[url,<filter\_uuid>]

The discovery of VMware datastores.  
Return value: [JSON object](discovery_fields.md).

Parameters:

- **url** - the VMware service URL;
- **filter\_uuid** - a single HV or VM unique identifier (default: empty). If specified, only linked datastores will be discovered.

##### vmware.datastore.hv.list[url,datastore]

The list of datastore hypervisors.  
Return value: *String*.

Parameters:

- **url** - the VMware service URL;
- **datastore** - the datastore UUID or name.

Output example:

```
esx7-01-host.zabbix.sandbox
esx7-02-host.zabbix.sandbox
```

##### vmware.datastore.perfcounter[url,uuid,path,<instance>]

The VMware datastore performance counter value.  
Return value: *Integer* **[2](vmware_keys.md#footnotes)**.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware datastore global unique identifier;
- **path** - the performance counter path**[1](vmware_keys.md#footnotes)**;
- **instance** - the performance counter instance. Use empty instance for aggregate values (default). `instance` can be received from `vmware.datastore.discovery[]` as part of the {#DATASTORE.EXTENT} array.

##### vmware.datastore.property[url,uuid,prop]

The VMware datastore property.  
Return value: *String*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware datastore global unique identifier;
- **prop** - the property path.

##### vmware.datastore.read[url,datastore,<mode>]

The amount of time for a read operation from the datastore (milliseconds).  
Return value: *Integer* **[2](vmware_keys.md#footnotes)**.

Parameters:

- **url** - the VMware service URL;
- **datastore** - the datastore UUID or name;
- **mode** - *latency* (average value, default) or *maxlatency* (maximum value).

##### vmware.datastore.size[url,datastore,<mode>]

The VMware datastore space in bytes or in percentage from total.  
Return value: *Integer* - for bytes; *Float* - for percentage.

Parameters:

- **url** - the VMware service URL;
- **datastore** - the datastore UUID or name;
- **mode** - possible values: *total* (default), *free*, *pfree* (free percentage), *uncommitted*.

##### vmware.datastore.tags.get[url,uuid]

The VMware datastore tags array.  
Return value: [JSON object](vmware_json.md#vmware--tags-get).

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware datastore global unique identifier.

This item works with vSphere 6.5 and newer.

##### vmware.datastore.write[url,datastore,<mode>]

The amount of time for a write operation to the datastore (milliseconds).  
Return value: *Integer* **[2](vmware_keys.md#footnotes)**.

Parameters:

- **url** - the VMware service URL;
- **datastore** - the datastore UUID or name;
- **mode** - *latency* (average value, default) or *maxlatency* (maximum value).

##### vmware.dc.alarms.get[url,id]

The VMware datacenter alarms data.  
Return value: [JSON object](vmware_json.md#vmware--alarms-get).

Parameters:

- **url** - the VMware service URL;
- **id** - the VMware datacenter ID.

##### vmware.dc.discovery[url]

The discovery of VMware datacenters.  
Return value: [JSON object](discovery_fields.md).

Parameters:

- **url** - the VMware service URL.

##### vmware.dc.tags.get[url,id]

The VMware datacenter tags array.  
Return value: [JSON object](vmware_json.md#vmware--tags-get).

Parameters:

- **url** - the VMware service URL;
- **id** - the VMware datacenter ID.

This item works with vSphere 6.5 and newer.

##### vmware.dvswitch.discovery[url]

The discovery of VMware vSphere Distributed Switches.  
Return value: [JSON object](discovery_fields.md).

Parameters:

- **url** - the VMware service URL.

##### vmware.dvswitch.fetchports.get[url,uuid,<filter>,<mode>]

The VMware vSphere Distributed Switch ports data.  
Return value: [JSON object](vmware_json.md#vmware-dvswitch-fetchports-get).

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware DVSwitch global unique identifier.
- **filter** - a single string with comma-separated criteria for selecting ports;
- **mode** - *state* (all XML without "config" XML nodes, default) or *full*.

The **filter** parameter supports the [criteria](https://developer.broadcom.com/xapis/vsphere-web-services-api/latest/vim.dvs.PortCriteria.html) available in the VMware data object DistributedVirtualSwitchPortCriteria.

Example:

```
vmware.dvswitch.fetchports.get[{$VMWARE.URL},{$VMWARE.DVS.UUID},"connected:true,active:true,uplinkPort:false,nsxPort:false,inside:true,host:host-1012",state]
```

##### vmware.hv.alarms.get[url,uuid]

The VMware hypervisor alarms data.  
Return value: [JSON object](vmware_json.md#vmware--alarms-get).

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier.

##### vmware.hv.cluster.name[url,uuid]

The VMware hypervisor cluster name.  
Return value: *String*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier.

##### vmware.hv.connectionstate[url,uuid]

The VMware hypervisor connection state.  
Return value: *String*: *connected*, *disconnected*, or *notResponding*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier.

##### vmware.hv.cpu.usage[url,uuid]

The VMware hypervisor processor usage (Hz).  
Return value: *Integer*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier.

##### vmware.hv.cpu.usage.perf[url,uuid]

The VMware hypervisor processor usage as a percentage during the interval.  
Return value: *Float*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier.

##### vmware.hv.cpu.utilization[url,uuid]

The VMware hypervisor processor usage as a percentage during the interval, depends on power management or HT.  
Return value: *Float*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier.

##### vmware.hv.datacenter.name[url,uuid]

The VMware hypervisor datacenter name.  
Return value: *String*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier.

##### vmware.hv.datastore.discovery[url,uuid]

The discovery of VMware hypervisor datastores.  
Return value: [JSON object](discovery_fields.md).

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier.

##### vmware.hv.datastore.list[url,uuid]

The list of VMware hypervisor datastores.  
Return value: *String*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier.

Output example:

```
SSD-RAID1-VAULT1
SSD-RAID1-VAULT2
SSD-RAID10
```

##### vmware.hv.datastore.multipath[url,uuid,<datastore>,<partitionid>]

The number of available datastore paths.  
Return value: *Integer*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier;
- **datastore** - the datastore UUID or name;
- **partitionid** - the internal ID of physical device from `vmware.hv.datastore.discovery`.

##### vmware.hv.datastore.read[url,uuid,datastore,<mode>]

The average amount of time for a read operation from the datastore (milliseconds).  
Return value: *Integer* **[2](vmware_keys.md#footnotes)**.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier;
- **datastore** - the datastore UUID or name;
- **mode** - *latency* (default).

##### vmware.hv.datastore.size[url,uuid,datastore,<mode>]

The VMware datastore space in bytes or in percentage from total.  
Return value: *Integer* - for bytes; *Float* - for percentage.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier;
- **datastore** - the datastore UUID or name;
- **mode** - possible values: *total* (default), *free*, *pfree* (free percentage), *uncommitted*.

##### vmware.hv.datastore.write[url,uuid,datastore,<mode>]

The average amount of time for a write operation to the datastore (milliseconds).  
Return value: *Integer* **[2](vmware_keys.md#footnotes)**.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier;
- **datastore** - the datastore UUID or name;
- **mode** - *latency* (default).

##### vmware.hv.discovery[url]

The discovery of VMware hypervisors.  
Return value: [JSON object](discovery_fields.md).

Parameters:

- **url** - the VMware service URL.

##### vmware.hv.diskinfo.get[url,uuid]

The VMware hypervisor disk data.  
Return value: [JSON object](vmware_json.md#vmware-hv-diskinfo-get).

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier.

##### vmware.hv.fullname[url,uuid]

The complete product name, including version information.  
Return value: *String*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier.

##### vmware.hv.hw.cpu.freq[url,uuid]

The VMware hypervisor processor frequency (Hz).  
Return value: *Integer*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier.

##### vmware.hv.hw.cpu.model[url,uuid]

The VMware hypervisor processor model.  
Return value: *String*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier.

##### vmware.hv.hw.cpu.num[url,uuid]

The number of processor cores on VMware hypervisor.  
Return value: *Integer*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier.

##### vmware.hv.hw.cpu.threads[url,uuid]

The number of processor threads on VMware hypervisor.  
Return value: *Integer*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier.

##### vmware.hv.hw.memory[url,uuid]

The VMware hypervisor total memory size (bytes).  
Return value: *Integer*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier.

##### vmware.hv.hw.model[url,uuid]

The VMware hypervisor model.  
Return value: *String*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier.

##### vmware.hv.hw.sensors.get[url,uuid]

The VMware hypervisor hardware sensors value.  
Return value: [JSON object](vmware_json.md#vmware-hv-hw-sensors-get).

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier.

##### vmware.hv.hw.serialnumber[url,uuid]

The VMware hypervisor serial number.  
Return value: *String*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier.

This item works with vSphere API 6.7 and newer.

##### vmware.hv.hw.uuid[url,uuid]

The VMware hypervisor BIOS UUID.  
Return value: *String*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier.

This item works with vSphere API 6.7 and newer.

##### vmware.hv.hw.vendor[url,uuid]

The VMware hypervisor vendor name.  
Return value: *String*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier.

This item works with vSphere API 6.7 and newer.

##### vmware.hv.maintenance[url,uuid]

The VMware hypervisor maintenance status.  
Return value: *0* - not in maintenance; *1* - in maintenance.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier.

##### vmware.hv.memory.size.ballooned[url,uuid]

The VMware hypervisor ballooned memory size (bytes).  
Return value: *Integer*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier.

##### vmware.hv.memory.used[url,uuid]

The VMware hypervisor used memory size (bytes).  
Return value: *Integer*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier.

##### vmware.hv.net.if.discovery[url,uuid]

The discovery of VMware hypervisor network interfaces.  
Return value: *JSON object*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier.

##### vmware.hv.network.in[url,uuid,<mode>]

The VMware hypervisor network input statistics (bytes per second).  
Return value: *Integer* **[2](vmware_keys.md#footnotes)**.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier;
- **mode** - *bps* (default), *packets*, *dropped*, *errors*, *broadcast*.

##### vmware.hv.network.linkspeed[url,uuid,ifname]

The VMware hypervisor network interface speed.  
Return value: *Integer*. Returns *0*, if the network interface is down; otherwise, the speed value of the interface.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier;
- **ifname** - the interface name.

##### vmware.hv.network.out[url,uuid,<mode>]

The VMware hypervisor network output statistics (bytes per second).  
Return value: *Integer* **[2](vmware_keys.md#footnotes)**.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier;
- **mode** - *bps* (default), *packets*, *dropped*, *errors*, *broadcast*.

##### vmware.hv.perfcounter[url,uuid,path,<instance>]

The VMware hypervisor performance counter value.  
Return value: *Integer* **[2](vmware_keys.md#footnotes)**.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier;
- **path** - the performance counter path **[1](vmware_keys.md#footnotes)**;
- **instance** - the performance counter instance. Use empty instance for aggregate values (default).

##### vmware.hv.property[url,uuid,prop]

The VMware hypervisor property.  
Return value: *String*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier;
- **prop** - the property path.

##### vmware.hv.power[url,uuid,<max>]

The VMware hypervisor power usage (W).  
Return value: *Integer*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier;
- **max** - the maximum allowed power usage.

##### vmware.hv.sensor.health.state[url,uuid]

The VMware hypervisor health state rollup sensor.  
Return value: *Integer*: *0* - gray; *1* - green; *2* - yellow; *3* - red.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier.

Note that the item might not work in VMware vSphere 6.5 and newer, because VMware has deprecated the *VMware Rollup Health State* sensor.

##### vmware.hv.sensors.get[url,uuid]

The VMware hypervisor HW vendor state sensors.  
Return value: [JSON object](vmware_json.md#vmware-hv-sensors-get).

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier.

##### vmware.hv.status[url,uuid]

The VMware hypervisor status.  
Return value: *Integer*: *0* - gray; *1* - green; *2* - yellow; *3* - red.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier.

This item uses the host system overall status property.

##### vmware.hv.tags.get[url,uuid]

The VMware hypervisor tags array.  
Return value: [JSON object](vmware_json.md#vmware--tags-get).

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier.

This item works with vSphere 6.5 and newer.

##### vmware.hv.uptime[url,uuid]

The VMware hypervisor uptime (seconds).  
Return value: *Integer*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier.

This item uses the host system overall status property.

##### vmware.hv.version[url,uuid]

The VMware hypervisor version.  
Return value: *String*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier.

##### vmware.hv.vm.num[url,uuid]

The number of virtual machines on the VMware hypervisor.  
Return value: *Integer*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware hypervisor global unique identifier.

##### vmware.rp.cpu.usage[url,rpid]

The CPU usage in hertz during the interval on VMware Resource Pool.  
Return value: *Integer*.

Parameters:

- **url** - the VMware service URL;
- **rpid** - the VMware resource pool ID.

##### vmware.rp.memory[url,rpid,<mode>]

The memory metrics of VMware resource pool.  
Return value: *Integer*.

Parameters:

- **url** - the VMware service URL;
- **rpid** - the VMware resource pool ID;
- **mode** - possible values:  
  *consumed* (default) - the amount of host physical memory consumed for backing up guest physical memory pages  
   *ballooned* - the amount of guest physical memory reclaimed from the virtual machine by the balloon driver in the guest  
  *overhead* - the host physical memory consumed by ESXi data structures for running the virtual machines

##### vmware.alarms.get[url]

The VMware virtual center alarms data.  
Return value: [JSON object](vmware_json.md#vmware--alarms-get).

Parameters:

- **url** - the VMware service URL.

##### vmware.vm.alarms.get[url,uuid]

The VMware virtual machine alarms data.  
Return value: [JSON object](vmware_json.md#vmware--alarms-get).

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier.

##### vmware.vm.attribute[url,uuid,name]

The VMware virtual machine custom attribute value.  
Return value: *String*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier;
- **name** - the custom attribute name.

##### vmware.vm.cluster.name[url,uuid]

The VMware virtual machine name.  
Return value: *String*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier.

##### vmware.vm.consolidationneeded[url,uuid]

The VMware virtual machine disk requires consolidation.  
Return value: *String*: *true* - consolidation is needed; *false* - consolidation is not needed.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier.

##### vmware.vm.cpu.latency[url,uuid]

The percentage of time the virtual machine is unable to run because it is contending for access to the physical CPU(s).  
Return value: *Float*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier.

##### vmware.vm.cpu.num[url,uuid]

The number of processors on VMware virtual machine.  
Return value: *Integer*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier.

##### vmware.vm.cpu.readiness[url,uuid,<instance>]

The percentage of time that the virtual machine was ready, but could not get scheduled to run on the physical CPU.  
Return value: *Float*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier;
- **instance** - the CPU instance.

##### vmware.vm.cpu.ready[url,uuid]

The time (in milliseconds) that the virtual machine was ready, but could not get scheduled to run on the physical CPU. CPU ready time is dependent on the number of virtual machines on the host and their CPU loads (%).  
Return value: *Integer* **[2](vmware_keys.md#footnotes)**.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier.

##### vmware.vm.cpu.swapwait[url,uuid,<instance>]

The percentage of CPU time spent waiting for swap-in.  
Return value: *Float*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier;
- **instance** - the CPU instance.

##### vmware.vm.cpu.usage[url,uuid]

The VMware virtual machine processor usage (Hz).  
Return value: *Integer*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier.

##### vmware.vm.cpu.usage.perf[url,uuid]

The VMware virtual machine processor usage as a percentage during the interval.  
Return value: *Float*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier.

##### vmware.vm.datacenter.name[url,uuid]

The VMware virtual machine datacenter name.  
Return value: *String*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier.

##### vmware.vm.discovery[url]

The discovery of VMware virtual machines.  
Return value: [JSON object](discovery_fields.md).

Parameters:

- **url** - the VMware service URL.

##### vmware.vm.guest.memory.size.swapped[url,uuid]

The amount of guest physical memory that is swapped out to the swap space (KB).  
Return value: *Integer*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier.

##### vmware.vm.guest.osuptime[url,uuid]

The total time elapsed since the last operating system boot-up (in seconds).  
Return value: *Integer*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier.

##### vmware.vm.hv.maintenance[url,uuid]

The VMware virtual machine hypervisor maintenance status.  
Return value: *0* - not in maintenance; *1* - in maintenance.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier.

##### vmware.vm.hv.name[url,uuid]

The VMware virtual machine hypervisor name.  
Return value: *String*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier.

##### vmware.vm.memory.size[url,uuid]

The VMware virtual machine total memory size (bytes).  
Return value: *Integer*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier.

##### vmware.vm.memory.size.ballooned[url,uuid]

The VMware virtual machine ballooned memory size (bytes).  
Return value: *Integer*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier.

##### vmware.vm.memory.size.compressed[url,uuid]

The VMware virtual machine compressed memory size (bytes).  
Return value: *Integer*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier.

##### vmware.vm.memory.size.consumed[url,uuid]

The amount of host physical memory consumed for backing up guest physical memory pages (KB).  
Return value: *Integer*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier.

##### vmware.vm.memory.size.private[url,uuid]

The VMware virtual machine private memory size (bytes).  
Return value: *Integer*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier.

##### vmware.vm.memory.size.shared[url,uuid]

The VMware virtual machine shared memory size (bytes).  
Return value: *Integer*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier.

##### vmware.vm.memory.size.swapped[url,uuid]

The VMware virtual machine swapped memory size (bytes).  
Return value: *Integer*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier.

##### vmware.vm.memory.size.usage.guest[url,uuid]

The VMware virtual machine guest memory usage (bytes).  
Return value: *Integer*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier.

##### vmware.vm.memory.size.usage.host[url,uuid]

The VMware virtual machine host memory usage (bytes).  
Return value: *Integer*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier.

##### vmware.vm.memory.usage[url,uuid]

The percentage of host physical memory that has been consumed.  
Return value: *Float*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier.

##### vmware.vm.net.if.discovery[url,uuid]

The discovery of VMware virtual machine network interfaces.  
Return value: [JSON object](discovery_fields.md).

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier.

##### vmware.vm.net.if.in[url,uuid,instance,<mode>]

The VMware virtual machine network interface input statistics (bytes/packets per second).  
Return value: *Integer* **[2](vmware_keys.md#footnotes)**.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier;
- **instance** - the network interface instance;
- **mode** - *bps* (default) or *pps* - bytes or packets per second.

##### vmware.vm.net.if.out[url,uuid,instance,<mode>]

The VMware virtual machine network interface output statistics (bytes/packets per second).  
Return value: *Integer* **[2](vmware_keys.md#footnotes)**.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier;
- **instance** - the network interface instance;
- **mode** - *bps* (default) or *pps* - bytes or packets per second.

##### vmware.vm.net.if.usage[url,uuid,<instance>]

The VMware virtual machine network utilization (combined transmit-rates and receive-rates) during the interval (KBps).  
Return value: *Integer*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier;
- **instance** - the network interface instance.

##### vmware.vm.perfcounter[url,uuid,path,<instance>]

The VMware virtual machine performance counter value.  
Return value: *Integer* **[2](vmware_keys.md#footnotes)**.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier;
- **path** - the performance counter path **[1](vmware_keys.md#footnotes)**;
- **instance** - the performance counter instance. Use empty instance for aggregate values (default).

##### vmware.vm.powerstate[url,uuid]

The VMware virtual machine power state.  
Return value: *0* - poweredOff; *1* - poweredOn; *2* - suspended.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier.

##### vmware.vm.property[url,uuid,prop]

The VMware virtual machine property.  
Return value: *String*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier;
- **prop** - the property path.

##### vmware.vm.snapshot.get[url,uuid]

The VMware virtual machine snapshot state.  
Return value: [JSON object](vmware_json.md#vmware-vm-snapshot-get).

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier.

##### vmware.vm.state[url,uuid]

The VMware virtual machine state.  
Return value: *String*: *notRunning*, *resetting*, *running*, *shuttingDown*, *standby*, or *unknown*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier.

##### vmware.vm.storage.committed[url,uuid]

The VMware virtual machine committed storage space (bytes).  
Return value: *Integer*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier.

##### vmware.vm.storage.readoio[url,uuid,instance]

The average number of outstanding read requests to the virtual disk during the collection interval.  
Return value: *Integer*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier;
- **instance** - the disk device instance.

##### vmware.vm.storage.totalreadlatency[url,uuid,instance]

The average time a read from the virtual disk takes (milliseconds).  
Return value: *Integer*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier;
- **instance** - the disk device instance.

##### vmware.vm.storage.totalwritelatency[url,uuid,instance]

The average time a write to the virtual disk takes (milliseconds).  
Return value: *Integer*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier;
- **instance** - the disk device instance.

##### vmware.vm.storage.uncommitted[url,uuid]

The VMware virtual machine uncommitted storage space (bytes).  
Return value: *Integer*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier.

##### vmware.vm.storage.unshared[url,uuid]

The VMware virtual machine unshared storage space (bytes).  
Return value: *Integer*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier.

##### vmware.vm.storage.writeoio[url,uuid,instance]

The average number of outstanding write requests to the virtual disk during the collection interval.  
Return value: *Integer*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier;
- **instance** - the disk device instance.

##### vmware.vm.tags.get[url,uuid]

The VMware virtual machine tags array.  
Return value: [JSON object](vmware_json.md#vmware--tags-get).

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier.

This item works with vSphere 6.5 and newer.

##### vmware.vm.tools[url,uuid,<mode>]

The VMware virtual machine guest tools state.  
Return value: *String*.   
In *status* mode: *guestToolsExecutingScripts* - VMware Tools is starting; *guestToolsNotRunning* - VMware Tools is not running; *guestToolsRunning* - VMware Tools is running.  
In *version* mode: version.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier;
- **mode** - *version*, *status* (default).

##### vmware.vm.uptime[url,uuid]

The VMware virtual machine uptime (seconds).  
Return value: *Integer*.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier.

##### vmware.vm.vfs.dev.discovery[url,uuid]

The discovery of VMware virtual machine disk devices.  
Return value: [JSON object](discovery_fields.md).

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier.

##### vmware.vm.vfs.dev.read[url,uuid,instance,<mode>]

The VMware virtual machine disk device read statistics (bytes/operations per second).  
Return value: *Integer* **[2](vmware_keys.md#footnotes)**.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier;
- **instance** - the disk device instance;
- **mode** - *bps* (default) or *ops* - bytes or operations per second.

##### vmware.vm.vfs.dev.write[url,uuid,instance,<mode>]

The VMware virtual machine disk device write statistics (bytes/operations per second).  
Return value: *Integer* **[2](vmware_keys.md#footnotes)**.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier;
- **instance** - the disk device instance;
- **mode** - *bps* (default) or *ops* - bytes or operations per second.

##### vmware.vm.vfs.fs.discovery[url,uuid]

The discovery of VMware virtual machine file systems.  
Return value: [JSON object](discovery_fields.md).

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier.

VMware Tools must be installed on the guest virtual machine for this item to work.

##### vmware.vm.vfs.fs.size[url,uuid,fsname,<mode>]

The VMware virtual machine file system statistics (bytes/percentages).  
Return value: *Integer* - for bytes; *Float* - for percentage.

Parameters:

- **url** - the VMware service URL;
- **uuid** - the VMware virtual machine global unique identifier;
- **fsname** - the file system name;
- **mode** - *total*, *free*, *used*, *pfree*, or *pused*.

VMware Tools must be installed on the guest virtual machine for this item to work.

##### Footnotes

**1** See [Creating custom performance counter names for VMware](../appendix/items/perf_counters.md).

**2** The value of these items is obtained from VMware performance counters and the VMwarePerfFrequency [parameter](../concepts/server/server_params.md#vmwareperffrequency) is used to refresh their data in Zabbix VMware cache:

- vmware.cl.perfcounter
- vmware.hv.datastore.read
- vmware.hv.datastore.write
- vmware.hv.network.in
- vmware.hv.network.out
- vmware.hv.perfcounter
- vmware.vm.cpu.ready
- vmware.vm.net.if.in
- vmware.vm.net.if.out
- vmware.vm.perfcounter
- vmware.vm.vfs.dev.read
- vmware.vm.vfs.dev.write

#### More info

See [Virtual machine monitoring](../vm_monitoring.md) for detailed
information how to configure Zabbix to monitor VMware environments.
