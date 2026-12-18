<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/appendix/items/proc_get | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/appendix/items/proc_get> · Zabbix 8.0 · capturado em 2026-12-18

# proc.get parameters

#### Overview

The item [**proc.get**[<name>,<user>,<cmdline>,<mode>]](../../config/items/itemtypes/zabbix_agent.md#proc.get) is supported on Linux, Windows, FreeBSD, OpenBSD, and NetBSD.

List of process parameters returned by the item varies depending on the operating system and 'mode' argument value.

#### Linux

The following process parameters are returned on Linux for each mode:

| mode=process | mode=thread | mode=summary |
| --- | --- | --- |
| pid: PID | pid: PID | name: process name |
| ppid: parent PID | ppid: parent PID | processes: number of processes |
| name: process name | name: process name | vsize: virtual memory size |
| cmdline: command with arguments | user: user (real) the process runs under | pmem: percentage of real memory |
| user: user (real) the process runs under | group: group (real) the process runs under | rss: resident set size |
| group: group (real) the process runs under | uid: user ID | data: size of data segment |
| uid: user ID | gid: ID of the group the process runs under | exe: size of code segment |
| gid: ID of the group the process runs under | tid: thread ID | lib: size of shared libraries |
| vsize: virtual memory size | tname: thread name | lck: size of locked memory |
| pmem: percentage of real memory | cputime\_user: total CPU time spent in user mode (value expressed in clock ticksâdivide by `getconf CLK_TCK` or `sysconf(_SC_CLK_TCK)` to obtain seconds) | pin: size of pinned pages |
| rss: resident set size | cputime\_system: total CPU time spent in system mode (value expressed in clock ticksâdivide by `getconf CLK_TCK` or `sysconf(_SC_CLK_TCK)` to obtain seconds) | pte: size of page table entries |
| data: size of data segment | state: thread state | size: size of process code + data + stack segments |
| exe: size of code segment | ctx\_switches: number of context switches | stk: size of stack segment |
| hwm: peak resident set size | page\_faults: number of page faults | swap: size of swap space used |
| lck: size of locked memory |  | cputime\_user: total CPU time spent in user mode (value expressed in clock ticksâdivide by `getconf CLK_TCK` or `sysconf(_SC_CLK_TCK)` to obtain seconds) |
| lib: size of shared libraries |  | cputime\_system: total CPU time spent in system mode (value expressed in clock ticksâdivide by `getconf CLK_TCK` or `sysconf(_SC_CLK_TCK)` to obtain seconds) |
| peak: peak virtual memory size |  | ctx\_switches: number of context switches |
| pin: size of pinned pages |  | threads: number of threads |
| pte: size of page table entries |  | page\_faults: number of page faults |
| size: size of process code + data + stack segments |  | pss: proportional set size memory |
| stk: size of stack segment |  |  |
| swap: size of swap space used |  |  |
| cputime\_user: total CPU time spent in user mode (value expressed in clock ticksâdivide by `getconf CLK_TCK` or `sysconf(_SC_CLK_TCK)` to obtain seconds) |  |  |
| cputime\_system: total CPU time spent in system mode (value expressed in clock ticksâdivide by `getconf CLK_TCK` or `sysconf(_SC_CLK_TCK)` to obtain seconds) |  |  |
| state: process state (transparently retrieved from procfs, long form) |  |  |
| ctx\_switches: number of context switches |  |  |
| threads: number of threads |  |  |
| page\_faults: number of page faults |  |  |
| pss: proportional set size memory |  |  |

#### BSD-based OS

The following process parameters are returned on FreeBSD, OpenBSD, and NetBSD for each mode:

| mode=process | mode=thread | mode=summary |
| --- | --- | --- |
| pid: PID | pid: PID | name: process name |
| ppid: parent PID | ppid: parent PID | processes: number of processes |
| jid: ID of jail (FreeBSD only) | jid: ID of jail (FreeBSD only) | vsize: virtual memory size |
| jname: name of jail (FreeBSD only) | jname: name of jail (FreeBSD only) | pmem: percentage of real memory (FreeBSD only) |
| name: process name | name: process name | rss: resident set size |
| cmdline: command with arguments | user: user (real) the process runs under | size: size of process (code + data + stack) |
| user: user (real) the process runs under | group: group (real) the process runs under | tsize: text (code) size |
| group: group (real) the process runs under | uid: user ID | dsize: data size |
| uid: user ID | gid: ID of the group the process runs under | ssize: stack size |
| gid: ID of the group the process runs under | tid: thread ID | cputime\_user: total CPU time spent in user mode (reported in seconds) |
| vsize: virtual memory size | tname: thread name | cputime\_system: total CPU time spent in system mode (reported in seconds) |
| pmem: percentage of real memory (FreeBSD only) | cputime\_user: total CPU time spent in user mode (reported in seconds) | ctx\_switches: number of context switches |
| rss: resident set size | cputime\_system: total CPU time spent in system mode (reported in seconds) | threads: number of threads (not supported for NetBSD) |
| size: size of process (code + data + stack) | state: thread state | stk: size of stack segment |
| tsize: text (code) size | ctx\_switches: number of context switches | page\_faults: number of page faults |
| dsize: data size | io\_read\_op: number of times the system had to perform input | fds: number of file descriptors (OpenBSD only) |
| ssize: stack size | io\_write\_op: number of times the system had to perform output | swap: size of swap space used |
| cputime\_user: total CPU time spent in user mode (reported in seconds) |  | io\_read\_op: number of times the system had to perform input |
| cputime\_system: total CPU time spent in system mode (reported in seconds) |  | io\_write\_op: number of times the system had to perform output |
| state: process state (disk sleep/running/sleeping/tracing stop/zombie/other) |  |  |
| ctx\_switches: number of context switches |  |  |
| threads: number of threads (not supported for NetBSD) |  |  |
| page\_faults: number of page faults |  |  |
| fds: number of file descriptors (OpenBSD only) |  |  |
| swap: size of swap space used |  |  |
| io\_read\_op: number of times the system had to perform input |  |  |
| io\_write\_op: number of times the system had to perform output |  |  |

#### Windows

The following process parameters are returned on Windows for each mode:

| mode=process | mode=thread | mode=summary |
| --- | --- | --- |
| pid: PID | pid: PID | name: process name |
| ppid: parent PID | ppid: parent PID | processes: number of processes |
| name: process name | name: process name | vmsize: virtual memory size |
| user: user the process runs under | user: user the process runs under | wkset: size of process working set |
| sid: user SID | sid: user SID | cputime\_user: total CPU time spent in user mode (reported in milliseconds) |
| vmsize: virtual memory size | tid: thread ID | cputime\_system: total CPU time spent in system mode (reported in milliseconds) |
| wkset: size of process working set |  | threads: number of threads |
| cputime\_user: total CPU time spent in user mode (reported in milliseconds) |  | page\_faults: number of page faults |
| cputime\_system: total CPU time spent in system mode (reported in milliseconds) |  | handles: number of handles |
| threads: number of threads |  | io\_read\_b: IO bytes read |
| page\_faults: number of page faults |  | io\_write\_b: IO bytes written |
| handles: number of handles |  | io\_read\_op: IO read operations |
| io\_read\_b: IO bytes read |  | io\_write\_op: IO write operations |
| io\_write\_b: IO bytes written |  | io\_other\_b: IO bytes transferred, other than read and write operations |
| io\_read\_op: IO read operations |  | io\_other\_op: IO operations, other than read and write operations |
| io\_write\_op: IO write operations |  |  |
| io\_other\_b: IO bytes transferred, other than read and write operations |  |  |
| io\_other\_op: IO operations, other than read and write operations |  |  |
