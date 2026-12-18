<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/installation/upgrade/packages/debian_ubuntu | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/installation/upgrade/packages/debian_ubuntu> · Zabbix 8.0 · capturado em 2026-12-18

# Debian/Ubuntu

#### Overview

This section provides instructions on upgrading from Zabbix **7.4.x** to the latest version of Zabbix **8.0.x** using official Zabbix packages for Debian/Ubuntu.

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
# For Apache:
cp /etc/apache2/conf-enabled/zabbix.conf /opt/zabbix-backup/
# For Nginx:
cp /etc/nginx/conf.d/zabbix.conf /opt/zabbix-backup/
cp /etc/zabbix/nginx.conf /opt/zabbix-backup/
```

For PHP files and Zabbix binaries, run:

```
cp -R /usr/share/zabbix/ /opt/zabbix-backup/
cp -R /usr/share/zabbix-* /opt/zabbix-backup/
```

##### 4 Update repository configuration package

Before proceeding with the upgrade, uninstall your current Zabbix repository package:

```
rm -Rf /etc/apt/sources.list.d/zabbix.list
```

You may also need to manually remove any old Zabbix packages from your working directory (e.g., `rm zabbix-release_latest+debian12_all.deb`) before downloading the new one to prevent the package manager from reusing an outdated version during the upgrade process.

Then, install the latest repository configuration package to ensure compatibility with the newest packages and to include any recent security patches or bug fixes.

On **Debian 13**, run:

```
wget https://repo.zabbix.com/zabbix/8.0/release/debian/pool/main/z/zabbix-release/zabbix-release_latest+debian13_all.deb
dpkg -i zabbix-release_latest+debian13_all.deb
```

On **Debian 12**, run:

```
wget https://repo.zabbix.com/zabbix/8.0/release/debian/pool/main/z/zabbix-release/zabbix-release_latest+debian12_all.deb
dpkg -i zabbix-release_latest+debian12_all.deb
```

For older Debian versions, replace the link above with the correct one from the [Zabbix repository](https://repo.zabbix.com/zabbix/8.0/release/debian/pool/main/z/zabbix-release/).
Note, however, that packages for these versions may not include all Zabbix components, and to upgrade those components from packages, consider upgrading your OS.
For a list of components included, see [Zabbix packages](https://www.zabbix.com/download?zabbix=8.0&os_distribution=debian&os_version=11&components=agent&db=&ws=).

On **Ubuntu 26.04**, run:

```
wget https://repo.zabbix.com/zabbix/8.0/release/ubuntu/pool/main/z/zabbix-release/zabbix-release_latest+ubuntu26.04_all.deb
dpkg -i zabbix-release_latest+ubuntu26.04_all.deb
```

On **Ubuntu 24.04**, run:

```
wget https://repo.zabbix.com/zabbix/8.0/release/ubuntu/pool/main/z/zabbix-release/zabbix-release_latest+ubuntu24.04_all.deb
dpkg -i zabbix-release_latest+ubuntu24.04_all.deb
```

On **Ubuntu 22.04**, run:

```
wget https://repo.zabbix.com/zabbix/8.0/release/ubuntu/pool/main/z/zabbix-release/zabbix-release_latest+ubuntu22.04_all.deb
dpkg -i zabbix-release_latest+ubuntu22.04_all.deb
```

For older Ubuntu versions, replace the link above with the correct one from the [Zabbix repository](https://repo.zabbix.com/zabbix/8.0/release/ubuntu/pool/main/z/zabbix-release/).
Note, however, that packages for these versions may not include all Zabbix components, and to upgrade those components from packages, consider upgrading your OS.
For a list of components included, see [Zabbix packages](https://www.zabbix.com/download?zabbix=8.0&os_distribution=ubuntu&os_version=20.04&components=agent&db=&ws=).

You may see a prompt about the Zabbix repository configuration:

```
Configuration file '/etc/apt/sources.list.d/zabbix.list'
==> Deleted (by you or by a script) since installation.
==> Package distributor has shipped an updated version.
What would you like to do about it ?  Your options are:
Y or I  : install the package maintainer's version
N or O  : keep your currently-installed version
D       : show the differences between the versions
Z       : start a shell to examine the situation
The default action is to keep your current version.
*** zabbix.list (Y/I/N/O/D/Z) [default=N] ?
```

Enter `Y` (or `I`) to install the package maintainer's version of the Zabbix repository configuration.

Then, update the repository information:

```
apt update
```

##### 5 Upgrade Zabbix components

To upgrade Zabbix components, run:

```
apt install --only-upgrade zabbix-server-mysql zabbix-frontend-php zabbix-sql-scripts zabbix-agent
```

- If using PostgreSQL, replace `mysql` with `pgsql` in the command.
- If upgrading proxy, replace `server` with `proxy` in the command.
- If upgrading Zabbix agent 2, replace `zabbix-agent` with `zabbix-agent2 zabbix-agent2-plugin-*` in the command.
- Keep `zabbix-sql-scripts` in the command: it is not upgraded together with Zabbix server, and its database scripts (for example, `postgresql/timescaledb/schema.sql`) must match the new Zabbix version.

Upgrading Zabbix agent 2 with the `apt install zabbix-agent2` command could lead to an error.
For more information, see [*Known issues*](../../known_issues.md#upgrading-zabbix-agent-2-6-0-5-or-older).

You may see a prompt about the Zabbix server (or proxy) configuration:

```
Configuration file '/etc/zabbix/zabbix_server.conf'
==> Modified (by you or by a script) since installation.
==> Package distributor has shipped an updated version.
What would you like to do about it ?  Your options are:
Y or I  : install the package maintainer's version
N or O  : keep your currently-installed version
D       : show the differences between the versions
Z       : start a shell to examine the situation
The default action is to keep your current version.
*** zabbix_server.conf (Y/I/N/O/D/Z) [default=N] ?
```

Enter the option that best fits your situation.
For example, enter `D` to compare the current and new configuration, then decide if you want to install the package maintainer's version (`Y` or `I`).

Then, upgrade the Zabbix frontend and restart the web server.

For Apache, run:

```
apt install zabbix-apache-conf
systemctl restart apache2
```

For Nginx, run:

```
apt install zabbix-nginx-conf
systemctl restart nginx
```

For Nginx, you may see a prompt about the `nginx.conf` configuration file.
Enter the option that best fits your situation:

```
Configuration file '/etc/zabbix/nginx.conf'
 ==> Modified (by you or by a script) since installation.
 ==> Package distributor has shipped an updated version.
   What would you like to do about it ?  Your options are:
    Y or I  : install the package maintainer's version
    N or O  : keep your currently-installed version
      D     : show the differences between the versions
      Z     : start a shell to examine the situation
 The default action is to keep your current version.
*** nginx.conf (Y/I/N/O/D/Z) [default=N] ?
```

If, after the upgrade, you need to install an additional Zabbix package from the same repository, `apt` may select upgrades for already installed Zabbix packages during dependency resolution.
To avoid upgrading an installed Zabbix server or proxy package, temporarily hold that package before installation and unhold it afterwards:

```
apt-mark hold zabbix-server-mysql
apt install zabbix-sender
apt-mark unhold zabbix-server-mysql
```

##### 6 Review component configuration parameters

Review the relevant [upgrade notes](../../../whatsnew.md#upgrade-notes) to check if any changes in the configuration parameters are necessary.

For new optional parameters, see the [What's new](../../../whatsnew.md) page.

If using Nginx as the web server and the `/etc/zabbix/nginx.conf` configuration file was reinstalled during the upgrade, review the file and update the `listen` and `server_name` directives to match your Zabbix frontend configuration.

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

First, update the repository information:

```
apt update
```

Put the frontend into [maintenance mode](../../../web_interface/maintenance_mode.md) to prevent user-initiated changes to the database during the upgrade.

Then, to upgrade all Zabbix components, run:

```
apt install --only-upgrade 'zabbix*'
```

- To upgrade Zabbix server only, replace `'zabbix*'` with `'zabbix-server*'` in the command.
- To upgrade Zabbix proxy only, replace `'zabbix*'` with `'zabbix-proxy*'` in the command.
- To upgrade Zabbix agent only, replace `'zabbix*'` with `'zabbix-agent*'` in the command.
- To upgrade Zabbix agent 2 only, replace `'zabbix*'` with `'zabbix-agent2*'` in the command.

After the upgrade, disable the frontend maintenance mode.
