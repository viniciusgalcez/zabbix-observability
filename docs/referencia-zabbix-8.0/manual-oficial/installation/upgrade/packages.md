<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/installation/upgrade/packages | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/installation/upgrade/packages> · Zabbix 8.0 · capturado em 2026-12-18

# Upgrade from packages

#### Overview

This section provides the steps required for a successful [upgrade](../upgrade.md) using official RPM and DEB packages provided by Zabbix for:

- [Red Hat Enterprise Linux](packages/rhel.md)
- [Debian/Ubuntu](packages/debian_ubuntu.md)

##### Zabbix packages from OS repositories

Some OS distributions (in particular, Debian-based distributions) provide their own Zabbix packages.
These packages **are not supported by Zabbix** and may be outdated or missing the latest features and bug fixes.
It is recommended to use only official packages from the [Zabbix Official Repository](https://repo.zabbix.com/).

If you are upgrading from packages provided by OS distributions (or had them installed at some point), follow this procedure to switch to official Zabbix packages:

1. Uninstall the old packages.
2. Check for and remove any leftover files from the old installation.
3. Install the official Zabbix packages following [installation instructions](https://www.zabbix.com/download) provided by Zabbix.

Do not perform a direct upgrade, as this may result in a broken installation.
