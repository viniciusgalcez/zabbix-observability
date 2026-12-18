<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/appendix/items/large_file_support | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/appendix/items/large_file_support> · Zabbix 8.0 · capturado em 2026-12-18

# Large file support

Large file support, often abbreviated to LFS, is the term applied to the
ability to work with files larger than 2 GB on 32-bit operating systems.
Support for large files affects at least [log file
monitoring](../../config/items/itemtypes/zabbix_agent/log_items.md) and all
[vfs.file.\*
items](../../config/items/itemtypes/zabbix_agent.md#supported-item-keys).
Large file support depends on the capabilities of a system at Zabbix
compilation time, but is completely disabled on a 32-bit Solaris due to
its incompatibility with procfs and swapctl.
