<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/installation/install/packages | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/installation/install/packages> · Zabbix 8.0 · capturado em 2026-12-18

# Notes on installation from packages

#### Overview

Official Zabbix 8.0 packages are available on the [Zabbix website](https://www.zabbix.com/download?zabbix=8.0&os_distribution=alma_linux&os_version=10&components=server_frontend_agent&db=mysql&ws=apache), where you can select your operating system and Zabbix component to generate installation instructions and commands.

Along with the [package installation notes](#package-installation-notes) below, please also consult the [Installation and setup](../../appendix/install.md) page.

Packages are available for the following Linux distributions:

- Red Hat Enterprise Linux and its derivatives: AlmaLinux, Amazon Linux 2023, CentOS Stream, CentOS 7, Oracle Linux, Rocky Linux
- Debian, Ubuntu, Raspberry Pi OS, Raspbian
- SUSE Linux Enterprise Server, openSUSE Leap

Some OS distributions (in particular, Debian-based distributions) provide their own Zabbix packages.
These packages are **not** supported by Zabbix and may be outdated or missing the latest features and bug fixes.
It is recommended to use only official packages from the [Zabbix Official Repository](https://repo.zabbix.com/).
If you previously installed Zabbix from your operating system's repository, see the steps for [upgrading Zabbix packages from OS repositories](../upgrade/packages.md#zabbix-packages-from-os-repositories).

Packages support MySQL/PostgreSQL database and Apache/Nginx web server.
Note that Zabbix server and proxy cannot share the same database; use different database names if both are installed on the same host.

If necessary, separate packages for Zabbix agent/agent 2, Zabbix get, and Zabbix sender are available at the [Zabbix Official Repository](https://repo.zabbix.com/zabbix/8.0/).

On Debian- or Ubuntu-based systems, installing an additional Zabbix package with `apt` may also select upgrades for already installed Zabbix packages from the same repository.
To install a package without upgrading an installed Zabbix server or proxy package, temporarily hold that package before installation and unhold it afterwards:

```
apt-mark hold zabbix-server-mysql
apt install zabbix-sender
apt-mark unhold zabbix-server-mysql
```

Zabbix also provides Zabbix agent pre-compiled binaries for non-Linux operating systems; see:

- [Windows agent installation from MSI](win_msi.md)
- [macOS agent installation from PKG](mac_pkg.md)
- [Zabbix agent on IBM AIX](../../concepts/agent/aix_agent.md)
- [Legacy binaries](https://www.zabbix.com/download_agents?version=2.4&os=HPUX&show_legacy=1) (for older/less common systems, such as HP-UX, NetBSD, Tru64, and older versions of SLES)

#### Package installation notes

The following notes apply to all systems:

- If using PostgreSQL, `DBHost=localhost` (or an IP address) in Zabbix [server](../../concepts/server/server_params.md)/[proxy](../../concepts/proxy/proxy_params.md#dbhost) configuration makes PostgreSQL use a network socket instead of a local UNIX socket; see [SELinux configuration](#selinux-configuration) for related setup instructions.
- If using TimescaleDB, see additional [TimescaleDB setup](../../appendix/install/timescaledb.md).
- If installing Zabbix [Java gateway](../../concepts/java.md) (for monitoring JMX applications), see additional setup instructions for [RHEL-based systems](../../concepts/java/from_rhel.md) and [Debian-based systems](../../concepts/java/from_debian_ubuntu.md).
- If installing Zabbix [MCP server](../../concepts/mcp_server.md), install the `zabbix-mcp-server` package and update the [configuration file](../../concepts/mcp_server/mcp_server_params.md) (at least `FrontendURL` and `AllowedIP`) before starting the service.
- For running Zabbix agent as root, see [Running agent as root](../../concepts/agent/run_agent_as_root.md).
- Application performance monitoring ([APM](../../concepts/proxy/distributed_monitoring.md#adding-proxies)) on Zabbix proxy is supported by these packages:
  - RHEL 10 and its derivatives - install the Zabbix proxy APM package (e.g., `zabbix-proxy-mysql-apm` instead of `zabbix-proxy-mysql`); it also requires you to install the EPEL repository and enable the CRB dependency package repositories.
  - Debian 12 or later, Raspberry Pi OS (Raspbian) 12 or later, Ubuntu 24.04 or later - APM is included in Zabbix proxy packages.
  - On other systems, you can install Zabbix proxy [from sources](sources.md) with the `--with-apm` option.

The following notes apply to RHEL and its derivatives:

- If you've enabled the EPEL repository (e.g., for the Zabbix proxy APM package), which also provides Zabbix packages, it must be excluded from package resolution before installing official Zabbix packages; see [Accidental installation of EPEL Zabbix packages](../known_issues.md#accidental-installation-of-epel-zabbix-packages).
- For installing Zabbix packages on Red Hat UBI environments, see [Zabbix packages for RHEL on Red Hat UBI environments](../known_issues.md#zabbix-packages-for-rhel-on-red-hat-ubi-environments).
- For using [ICMP ping items](../../config/items/itemtypes/simple_checks.md), packages for `fping` are also available at the [Zabbix Official Repository](https://repo.zabbix.com/third-party).

#### SELinux configuration

Zabbix uses socket-based inter-process communication.
On systems where Security-Enhanced Linux (SELinux) is enabled, you may need to add SELinux rules to allow Zabbix create/use UNIX domain sockets in the SocketDir directory.
Socket files are used by Zabbix server (alerter, preprocessing, IPMI) and Zabbix proxy (IPMI), and they're present while the process is running.

Having SELinux enabled in enforcing mode, execute the following commands to enable communication between Zabbix frontend and server:

For RHEL 7 (and later), AlmaLinux, CentOS Stream, Oracle Linux, Rocky Linux 8 (and later):

```
setsebool -P httpd_can_connect_zabbix on
```

If the database is accessed over the network (including `localhost` for PostgreSQL), also allow Zabbix frontend to connect to the database:

```
setsebool -P httpd_can_network_connect_db on
```

For RHEL prior to 7:

```
setsebool -P httpd_can_network_connect on
setsebool -P zabbix_can_network on
```

After applying SELinux settings, restart Apache:

```
systemctl restart httpd
```

Optionally, you can install a pre-defined `zabbix-selinux-policy` package from the [Zabbix Official Repository](https://repo.zabbix.com/zabbix/8.0/).
This package is provided for all supported OS versions to simplify Zabbix deployment and prevent users from turning off SELinux because of the configuration complexity.  
For version 10 of AlmaLinux, CentOS Stream, RHEL, Rocky Linux, and Oracle Linux, the SELinux policy is provided by the `zabbix-selinux-policy-main` package; the `zabbix-selinux-policy` package has a dependency on either `zabbix-selinux-policy-main` or `selinux-policy-targeted-extra`.
The `zabbix-selinux-policy-main` package conflicts with `selinux-policy-targeted-extra`; therefore, both packages cannot be installed at the same time.

For maximum security, it is recommended to set custom SELinux settings.

The `zabbix-selinux-policy` (`zabbix-selinux-policy-main` for version 10 of AlmaLinux, CentOS Stream, RHEL, Rocky Linux, and Oracle Linux) package contains a basic SELinux policy that allows Zabbix to create and use sockets and enables HTTPd connection to PostgreSQL (used by frontend).

The source `zabbix_policy.te` file contains the following rules:

```
module zabbix_policy 1.2;

require {
    type zabbix_t;
    type zabbix_port_t;
    type zabbix_var_run_t;
    type postgresql_port_t;
    type httpd_t;
    class tcp_socket name_connect;
    class sock_file { create unlink };
    class unix_stream_socket connectto;
}

#============= zabbix_t ==============
allow zabbix_t self:unix_stream_socket connectto;
allow zabbix_t zabbix_port_t:tcp_socket name_connect;
allow zabbix_t zabbix_var_run_t:sock_file create;
allow zabbix_t zabbix_var_run_t:sock_file unlink;
allow httpd_t zabbix_port_t:tcp_socket name_connect;

#============= httpd_t ==============
allow httpd_t postgresql_port_t:tcp_socket name_connect;
```

#### Debuginfo packages

`Debuginfo` packages contain debugging symbols for Zabbix binaries.
They are not required for normal installation or operation but are useful for advanced troubleshooting.

Please note that `Debuginfo` packages are available for the following versions: Red Hat Enterprise Linux 7 and earlier (including derivatives), and SUSE Linux Enterprise Server 15 and earlier (including derivatives).

To enable the `zabbix-debuginfo` repository:

- On RHEL 7, edit `/etc/yum.repos.d/zabbix.repo` and set `enabled=1` for the `zabbix-debuginfo` section:

```
[zabbix-debuginfo]
name=Zabbix Official Repository debuginfo - $basearch
baseurl=http://repo.zabbix.com/zabbix/8.0/stable/rhel/7/$basearch/debuginfo/
enabled=1
gpgkey=file:///etc/pki/rpm-gpg/RPM-GPG-KEY-ZABBIX-A14FE591
gpgcheck=1
```

- On SUSE, edit `/etc/zypp/repos.d/zabbix.repo` and set `enabled=1` for the `zabbix-debuginfo` section:

```
[zabbix-debuginfo]
name=Zabbix Official Repository debuginfo
type=rpm-md
baseurl=https://repo.zabbix.com/zabbix/8.0/stable/sles/15/$basearch/debuginfo/
gpgcheck=1
gpgkey=https://repo.zabbix.com/zabbix/8.0/stable/sles/15/$basearch/debuginfo/repodata/repomd.xml.key
enabled=0
update=1
```

Once enabled, install the packages:

- On RHEL, install a single package with debug information for all Zabbix components:

```
dnf install zabbix-debuginfo
```

- On SUSE, install component-specific debuginfo packages:

```
zypper install zabbix-<component>-debuginfo
```

#### Enabling unstable release repositories

The instructions below are for enabling unstable Zabbix release repositories (disabled by default) used for minor Zabbix version release candidates.

First, install or update to the latest zabbix-release package.
To enable rc packages on your system do the following:

##### Red Hat Enterprise Linux

Open the `/etc/yum.repos.d/zabbix.repo` file and set enabled=1 for the `zabbix-unstable` repo.

```
[zabbix-unstable]
name=Zabbix Official Repository (unstable) - $basearch
baseurl=https://repo.zabbix.com/zabbix/8.0/unstable/rhel/8/$basearch/
enabled=1
gpgcheck=1
gpgkey=file:///etc/pki/rpm-gpg/RPM-GPG-KEY-ZABBIX-A14FE591
```

##### Debian/Ubuntu

Open the `/etc/apt/sources.list.d/zabbix.list` and uncomment "Zabbix unstable repository".

```
# Zabbix unstable repository
deb https://repo.zabbix.com/zabbix/8.0/unstable/debian bullseye main
deb-src https://repo.zabbix.com/zabbix/8.0/unstable/debian bullseye main
```

##### SUSE

Open the `/etc/zypp/repos.d/zabbix.repo` file and set enable=1 for the `zabbix-unstable` repo.

```
[zabbix-unstable]
name=Zabbix Official Repository
type=rpm-md
baseurl=https://repo.zabbix.com/zabbix/8.0/unstable/sles/15/x86_64/
gpgcheck=1
gpgkey=https://repo.zabbix.com/zabbix/8.0/unstable/sles/15/x86_64/repodata/repomd.xml.key
enabled=1
update=1
```
