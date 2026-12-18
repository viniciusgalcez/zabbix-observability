<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/concepts/sender/sender_dll_windows | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/concepts/sender/sender_dll_windows> · Zabbix 8.0 · capturado em 2026-12-18

# Zabbix sender dynamic link library for Windows

In a Windows environment applications can send data to Zabbix
server/proxy by using the Zabbix sender dynamic link library
(`zabbix_sender.dll`) instead of having to launch an external process
(`zabbix_sender.exe`).

zabbix\_sender.h and zabbix\_sender.lib are required for compiling user applications with zabbix\_sender.dll.

### Getting it

There are two ways of getting zabbix\_sender.dll.

**1.** [Download](https://www.zabbix.com/download_agents) zabbix\_sender.h, zabbix\_sender.lib and zabbix\_sender.dll files as a ZIP archive.

When choosing download options make sure to select "No encryption" under *Encryption* and "Archive" under *Packaging*. Then download Zabbix agent (not Zabbix agent 2).

The zabbix\_sender.h, zabbix\_sender.lib and zabbix\_sender.dll files will be inside the downloaded ZIP archive in the `bin\dev` directory. Unzip the files where you need it.

**2.** Build zabbix\_sender.dll from source (see [instructions](../../installation/install/win_agent.md#overview)).

The dynamic link library with the development files will be located in
the `bin\winXX\dev` directory. To use it, include the zabbix\_sender.h header
file and link with the zabbix\_sender.lib library.

### See also

- [example](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/build/win32/examples/zabbix_sender/sender.c) of a simple Zabbix sender utility implemented with Zabbix sender dynamic link library to illustrate the library usage;
- [zabbix\_sender.h](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/src/zabbix_sender/win32/zabbix_sender.h) file for the interface functions of the Zabbix sender dynamic link library. This file contains documentation explaining the purpose of each interface function, its arguments, and return value.
