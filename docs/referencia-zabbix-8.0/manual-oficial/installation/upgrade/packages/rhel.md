<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/installation/upgrade/packages/rhel | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/installation/upgrade/packages/rhel> · Zabbix 8.0 · capturado em 2026-12-18

# Red Hat Enterprise Linux

#### Overview

This section provides instructions on upgrading from Zabbix **7.4.x** to the latest version of Zabbix **8.0.x** using official Zabbix packages for Red Hat Enterprise Linux or its derivatives - AlmaLinux, CentOS Stream, Oracle Linux, and Rocky Linux.

Before upgrading, please review the relevant [upgrade notes](../../upgrade.md) and ensure that your system meets the [requirements](../../requirements.md) for Zabbix 8.0.

Consider running two parallel SSH sessions during the upgrade: one for executing the upgrade steps and another for monitoring server/proxy logs.
For example, run `tail -f zabbix_server.log` or `tail -f zabbix_proxy.log` in the second session to view the latest log entries and possible errors in real time.
This can be critical for production instances.

For instructions on upgrading between Zabbix 8.0.x minor versions (for example, from 8.0.1 to 8.0.3), see [Upgrade between minor versions](#upgrade-between-minor-versions).

#### Upgrade procedure

##### 1 Stop Zabbix processes

Put the frontend into [maintenance mode](../../../web_interface/maintenance_mode.md).
This blocks access to the frontend and the API, so users cannot change the database while you back it up and upgrade it.

Stop Zabbix server to make sure that no new data is inserted into database:

```
systemctl stop zabbix-server
```

If upgrading Zabbix proxy, agent, or agent 2, stop these components too:

```
systemctl stop zabbix-proxy
systemctl stop zabbix-agent
systemctl stop zabbix-agent2
```

##### 2 Back up Zabbix database

Back up your existing Zabbix database to safeguard against upgrade failures (for example, disk space issues, power loss, or unexpected problems).

##### 3 Back up Zabbix configuration files, PHP files, and Zabbix binaries

Back up existing Zabbix configuration files, PHP files, and Zabbix binaries.

For configuration files, run:

```
mkdir /opt/zabbix-backup/
cp /etc/zabbix/zabbix_server.conf /opt/zabbix-backup/
cp /etc/httpd/conf.d/zabbix.conf  /opt/zabbix-backup/
```

For PHP files and Zabbix binaries, run:

```
cp -R /usr/share/zabbix/ /opt/zabbix-backup/
cp -R /usr/share/zabbix-* /opt/zabbix-backup/
```

##### 4 Update repository configuration package

Before proceeding with the upgrade, update your current repository package to the latest version to ensure compatibility with the newest packages and to include any recent security patches or bug fixes.

On **RHEL 10**, run:

```
rpm -Uvh https://repo.zabbix.com/zabbix/8.0/release/rhel/10/noarch/zabbix-release-latest.el10.noarch.rpm
```

If you are upgrading Zabbix proxy on RHEL 10 and you want to use [APM](../../../concepts/proxy/distributed_monitoring.md#adding-proxies), also install the EPEL repository and enable the CRB repository, both of which provide dependencies for the Zabbix proxy APM package:

```
dnf -y install epel-release || dnf -y install https://dl.fedoraproject.org/pub/epel/epel-release-latest-$(rpm -E %rhel).noarch.rpm
crb enable
```

On **RHEL 9**, run:

```
rpm -Uvh https://repo.zabbix.com/zabbix/8.0/release/rhel/9/noarch/zabbix-release-latest.el9.noarch.rpm
```

For older RHEL versions or its derivatives, replace the link above with the correct one from the [Zabbix repository](https://repo.zabbix.com/zabbix/8.0/release/).
Note, however, that packages for these versions may not include all Zabbix components, and to upgrade those components from packages, consider upgrading your OS.
For a list of components included, see [Zabbix packages](https://www.zabbix.com/download?zabbix=8.0&os_distribution=red_hat_enterprise_linux&os_version=7&components=agent&db=&ws=).

Then, clean up the `dnf` package manager's cache (including headers, metadata, and package files downloaded during previous installations or updates):

```
dnf clean all
```

On the next `dnf` operation, `dnf` will download fresh metadata from the repositories since the old metadata is cleared.

See also: [Known issues](../../known_issues.md#expired-signing-key-for-rhel-packages) for updating the repository configuration package on RHEL.

##### 5 Upgrade Zabbix components

To upgrade Zabbix components, run:

```
dnf install zabbix-server-mysql zabbix-web-mysql zabbix-sql-scripts zabbix-selinux-policy zabbix-agent
```

- If using PostgreSQL, replace `mysql` with `pgsql` in the command.
- If upgrading the proxy, replace `server` with `proxy` in the command.
- If you have RHEL 10 and want to use [APM](../../../concepts/proxy/distributed_monitoring.md#adding-proxies), add `-apm` to the proxy package name (e.g., `zabbix-proxy-mysql-apm`).
- If upgrading the agent 2, replace `zabbix-agent` with `zabbix-agent2 zabbix-agent2-plugin-*` in the command.
- If you have other Zabbix packages installed, consider upgrading them as well by including them in the command.
- Keep `zabbix-sql-scripts` in the command: it is not upgraded together with Zabbix server, and its database scripts (for example, `postgresql/timescaledb/schema.sql`) must match the new Zabbix version.

Upgrading Zabbix agent 2 with the `dnf install zabbix-agent2` command could lead to an error.
For more information, see [*Known issues*](../../known_issues.md#upgrading-zabbix-agent-2-6-0-5-or-older).

Then, to upgrade Zabbix frontend with Apache and restart Apache, run:

```
dnf install zabbix-apache-conf
systemctl restart httpd
```

##### 6 Review component configuration parameters

Review the relevant [upgrade notes](../../../whatsnew.md#upgrade-notes) to check if any changes in the configuration parameters are necessary.

For new optional parameters, see the [What's new](../../../whatsnew.md) page.

##### 7 Start Zabbix processes

If you use TimescaleDB, after the database upgrade, complete the steps in [Upgrading TimescaleDB schema](../../../appendix/install/timescaledb.md#upgrading-timescaledb-schema) to configure the new `history_json` hypertable.

Start the upgraded Zabbix components:

```
systemctl start zabbix-server
systemctl start zabbix-proxy
systemctl start zabbix-agent
systemctl start zabbix-agent2
```

When the database upgrade is complete (Zabbix server logs `database upgrade fully completed`), disable the frontend [maintenance mode](../../../web_interface/maintenance_mode.md).

##### 8 Clear web browser cookies and cache

After the upgrade, you may need to clear web browser cookies and web browser cache for the Zabbix web interface to work properly.

#### Upgrade between minor versions

It is possible to upgrade between Zabbix 8.0.x minor versions (for example, from 8.0.1 to 8.0.3).

Put the frontend into [maintenance mode](../../../web_interface/maintenance_mode.md) to prevent user-initiated changes to the database during the upgrade.

To upgrade all Zabbix components, run:

```
dnf upgrade 'zabbix-*'
```

- To upgrade Zabbix server only, replace `'zabbix-*'` with `'zabbix-server-*'` in the command.
- To upgrade Zabbix proxy only, replace `'zabbix-*'` with `'zabbix-proxy-*'` in the command.
- To upgrade Zabbix agent only, replace `'zabbix-*'` with `'zabbix-agent-*'` in the command.
- To upgrade Zabbix agent 2 only, replace `'zabbix-*'` with `'zabbix-agent2-*'` in the command.

After the upgrade, disable the frontend maintenance mode.
