<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/whatsnew | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/whatsnew> · Zabbix 8.0 · capturado em 2026-12-18

# What's new and upgrade notes: 8.0

Zabbix 8.0.0 continues from Zabbix 7.4.0, adding new features and enhancements.

Also on this page:

- [What's new in templates](whatsnew.md#templates), including new templates and changes to existing templates.
- [Upgrade notes](whatsnew.md#upgrade-notes), including breaking changes.

See also: [API changes](api/changes.md).

#### Application performance monitoring

Zabbix now supports application performance monitoring (APM) based on [OpenTelemetry](https://opentelemetry.io/docs/what-is-opentelemetry/), an open standard for collecting telemetry data from applications and services.
This data helps you see how requests flow through your applications and services, measure their performance, and find the cause of slow or failed operations.

With APM, you can:

- Collect telemetry data with Zabbix proxy, which can now receive data from applications or OpenTelemetry collectors over the OpenTelemetry protocol (OTLP/gRPC) and write it to the data source; see the new *APM* tab in [proxy configuration](concepts/proxy/distributed_monitoring.md#adding-proxies).
- Specify a [telemetry data source](web_interface/frontend_sections/administration/general.md#apm) (ClickHouse) and view the data in the new [*APM*](web_interface/frontend_sections/apm.md) menu.
- Use telemetry data in triggers and graphs with the new [telemetry query](config/items/itemtypes/telemetry_query.md) item type, which is also available for low-level discovery rules.

For a step-by-step example, see [Monitor application performance using OpenTelemetry](installation/guides/more/monitor_opentelemetry.md).

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/apm/traces_whatsnew.png)

The following parameters and items have also been added:

- Zabbix server parameters: [`TelemetryProvider`](concepts/server/server_params.md#telemetryprovider) and [`StartTelemetryQueryPollers`](concepts/server/server_params.md#starttelemetryquerypollers).
- Zabbix proxy parameters: [`TelemetryProvider`](concepts/proxy/proxy_params.md#telemetryprovider), [`StartTelemetryQueryPollers`](concepts/proxy/proxy_params.md#starttelemetryquerypollers), [`StartAPMCollector`](concepts/proxy/proxy_params.md#startapmcollector), [`APMListenIP`](concepts/proxy/proxy_params.md#apmlistenip), [`APMListenPort`](concepts/proxy/proxy_params.md#apmlistenport), [`APMTLSCAFile`](concepts/proxy/proxy_params.md#apmtlscafile), [`APMTLSCertFile`](concepts/proxy/proxy_params.md#apmtlscertfile), and [`APMTLSKeyFile`](concepts/proxy/proxy_params.md#apmtlskeyfile).
- Zabbix frontend parameter: [`$TELEMETRY_PROVIDERS[]`](web_interface/frontend_conf_params.md#telemetryproviders).
- Zabbix proxy compilation option: [`--with-apm`](installation/install/sources.md); for APM support in official Zabbix proxy packages, see [Package installation notes](installation/install/packages.md#package-installation-notes).
- Internal item for monitoring telemetry data collection: [`zabbix[apm,export]`](config/items/itemtypes/internal.md#apm.export).

Access to APM telemetry data (traces, metrics, and logs) can be restricted:

- [User roles](web_interface/frontend_sections/users/user_roles.md#configuration) control access to the *APM* section of the frontend.
- [User groups](config/users_and_usergroups/usergroup.md#configuration) control which telemetry data users can access, based on resource attributes specified in the new *APM filter* tab.

If you're upgrading Zabbix proxy and want to use APM, see [Upgrade notes](#apm-support-in-zabbix-proxy-packages).

#### ClickHouse support

You can now use ClickHouse as a Zabbix backend database to store item value history, and as a telemetry data source for [application performance monitoring](#application-performance-monitoring).

For history storage setup details and requirements, see [ClickHouse setup](appendix/install/clickhouse_setup.md).
If you want to migrate your history data from an existing Zabbix database (MySQL or PostgreSQL) to ClickHouse, see the ClickHouse schema and history [migration scripts](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/database/clickhouse/README).

This feature also changes how you set history storage providers in Zabbix configuration files.
This change affects both ClickHouse and Elasticsearch setups.
For details, see [Upgrade notes](whatsnew.md#deprecated-parameters-for-history-storage-providers).

#### Complex event processing

Complex event processing (CEP) performs rule-based processing for Zabbix events.

For example, you might want to:

- Group related events and mark first event in a series as cause (the following as symptoms).
- Specify a time-to-live period for events.
- Specify a maximum number for certain events.
- Be notified about similar events by location.
- Be notified if some event happens too often (or not at all) within a time period.

In addition to single event processing, you may define **time windows** for event analysis.
Within a time window, all matching events form a single context and can be analyzed as a whole.

A sliding time window moves forward with the time.
Older events leave the window (are "evicted"), while new events may enter.

A tumbling time window does not move forward.
When the window expires, a new window with the same duration is started.
*Cause and symptom grouping* windows are a tumbling time window.

The time window concept presents logical points for executing operations.
For example, an event can be transformed or "enriched" when it enters the window - severity can be raised or lowered, tags can be added or adjusted, suppression can be activated, etc.

Similar operations can be executed when the event leaves the window or when a pattern is found.

Event stream analysis is defined by CEP rules.
A CEP rule consists of a time window (optional), conditions and operations.
Operations are tied to an execution point.

For more details, see [Complex event processing](events/complex_event_processing.md).

#### Mobile app

[Zabbix mobile app](https://www.zabbix.com/documentation/current/en/app/app_overview) makes it possible to monitor your Zabbix environment from your mobile device.
View problems, check their details, update problems, and get push notifications when something needs attention.

With the app, the following features are new in Zabbix 8.0:

- Web interface sections for managing mobile devices: *Users* > [*Devices*](web_interface/frontend_sections/users/devices.md) and *User settings* > [*Devices*](web_interface/user_profile.md#devices).
- Media type for sending problem notifications from Zabbix server to the mobile app: [Push notification](config/notifications/media/push.md).
- Component that allows your Zabbix server to communicate with the mobile app: [Bridge adapter](concepts/bridge_adapter.md).
- Zabbix server configuration parameters: [BridgeAdapterURL](concepts/server/server_params.md#bridgeadapterurl), [EnableMobileDevices](concepts/server/server_params.md#enablemobiledevices).

For details on how to set up Zabbix for use with the mobile app, see the [Mobile app](https://www.zabbix.com/documentation/current/en/app) section.

![](https://www.zabbix.com/documentation/current/assets/en/app/problems.png) ![](https://www.zabbix.com/documentation/current/assets/en/app/problem_list.png) ![](https://www.zabbix.com/documentation/current/assets/en/app/problem_details.png)

#### MCP server

The new [Zabbix MCP server](concepts/mcp_server.md) connects AI agents to Zabbix through the [Model Context Protocol](https://modelcontextprotocol.io/) (MCP).
You can now ask an AI assistant about your monitoring in plain language, for example:

- *Which problems on database servers are not acknowledged yet?*
- *Why has web-01 been reporting problems since this morning?*
- *Put all hosts of the Linux servers group into maintenance tonight from 22:00 to 02:00.*

![](https://www.zabbix.com/documentation/current/assets/en/manual/introduction/mcp_server.png)

The agent connects with a Zabbix API token, so it can access only what the token owner is allowed to access, and all changes are recorded in the audit log under that user.
For the list of available operations, see [Tools and resources](concepts/mcp_server/tools.md).

#### Dark blue theme

The Zabbix web interface now offers a new dark blue theme.
It is available in the [user profile](web_interface/user_profile.md#user-profile) and as the [default theme](web_interface/frontend_sections/administration/general.md#gui):

![](https://www.zabbix.com/documentation/current/assets/en/manual/introduction/dark_blue_theme2.png)

#### Custom layout for tables

In a number of frontend tables you can now hide/show, reorder, and resize columns.
It is also possible to add a *Custom text* column with custom text, macro values, or both.

Custom layouts are available in these locations:

- *Monitoring > [Hosts](web_interface/frontend_sections/monitoring/hosts.md)*, *[Latest data](web_interface/frontend_sections/monitoring/latest_data.md)*, and *[Problems](web_interface/frontend_sections/monitoring/problems.md)*
- *Data collection > [Templates](web_interface/frontend_sections/data_collection/templates.md)* and *[Hosts](web_interface/frontend_sections/data_collection/hosts.md)*

For example, the default table layout in *Monitoring > Latest data*:

![](https://www.zabbix.com/documentation/current/assets/en/manual/customizable_table_columns_default.png)

Example of a custom layout:

![](https://www.zabbix.com/documentation/current/assets/en/manual/customizable_table_columns_custom.png)

Some columns also have the ![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/configuration/button_options.png) *Options* button that provides additional controls over how that column displays data.
Because of this, some filter parameters have been moved from the filter tab to column options.
If you're using [tabs for favorite filters](web_interface/frontend_sections/monitoring/problems.md#tabs-for-favorite-filters), please see [Upgrade notes](whatsnew.md#moved-filter-parameters).

#### Dashboard export and import

[Dashboards](web_interface/frontend_sections/dashboards.md) now can be [exported and imported](config/xml_export_import/dashboards.md), making it easier to migrate dashboards between Zabbix instances or reuse them in different environments.

A new [*Export*](config/xml_export_import/dashboards.md#exporting) option allows saving selected dashboards to YAML, JSON, or XML files.
These files can later be imported through the [*Import*](config/xml_export_import/dashboards.md#importing) functionality to recreate the dashboards with their pages, widgets, and configuration.

#### Dashboards out-of-the-box

New importable dashboards are available in the [Dashboards repository](https://git.zabbix.com/projects/ZT/repos/dashboards/browse):

- [Multicloud Cost Dashboard](https://git.zabbix.com/projects/ZT/repos/dashboards/browse/multicloud_cost/README.md) - a dashboard for monitoring cloud costs across AWS, Azure, Google Cloud, and Oracle Cloud.
- [Multicloud Virtual Machines Dashboard](https://git.zabbix.com/projects/ZT/repos/dashboards/browse/multicloud_vm/README.md) - a dashboard for monitoring virtual machines running in AWS, Google Cloud, Oracle Cloud, and Azure.

These dashboards are designed to work with existing Zabbix integrations by combining data from multiple hosts and monitoring targets into a unified global dashboard.

#### Scatter plot widget

The [Scatter plot](web_interface/frontend_sections/dashboards/widgets/scatter_plot.md) widget has been added to dashboard widgets.
It displays the relationship between two metrics by plotting individual data points along an X and Y axis.
This helps reveal patterns, clusters, correlations, and outliers in the data set.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/dashboards/widgets/scatter_plot_overview.png)

#### On-demand maintenance for triggers

[Maintenance periods](events/maintenance.md#configuration) now can be defined for triggers or event names.

A maintenance period can also be created on-demand from the [event menu](web_interface/menu/event_menu.md).
On-demand maintenance can be started for host, trigger, event name, or tags.

Another way of creating a maintenance for trigger is from the [problem update](events/acknowledgment.md#updating-problems) form.

#### Global regular expressions

Several usability improvements have been added to [global regular expressions](config/regular_expressions.md):

- The global regular [expression configuration form](config/regular_expressions.md#configuration) now opens in a modal window:
  - Expression types have been [renamed](#global-regular-expressions-upnotes).
  - The form now includes a *Description* field.
  - Testing is no longer in a separate tab.
- The global regular expression list now can be filtered by name and description.
- Global regular expressions can now be [exported and imported](config/xml_export_import/regular_expressions.md).

## Templates

New templates have been added, and many templates have been [updated](#updated-templates).

Templates that connect to HTTPS endpoints now verify the endpoint TLS certificate by default.
This affects all cloud and API monitoring templates, such as *Claude API by HTTP*, *Cloudflare by HTTP*, *Kubernetes Cluster by HTTP*, etc.
See [upgrade notes](#tls-verification-for-httpbased-templates-and-media-types) before upgrading any HTTP-based templates.

When upgrading Zabbix, existing templates are not updated automatically to avoid overwriting custom modifications.
To upgrade templates or add new ones, see [Template upgrade](config/templates_out_of_the_box.md#template-upgrade).

Please be informed that since Zabbix 6.0, all templates follow an updated format, which may impact the import of pre-6.0 templates.
For more information, see [Template changes in 6.0](https://www.zabbix.com/documentation/6.0/en/manual/installation/template_changes#updated-template-format).

#### New templates

**AI usage monitoring**

- [Claude API by HTTP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/claude_api_http?at=refs%2Fheads%2Frelease%2F8.0), a template for monitoring Claude API usage and costs.
- [OpenAI Platform by HTTP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/openai_platform_http?at=refs%2Fheads%2Frelease%2F8.0), a template for monitoring OpenAI's developer platform.

**Cloud**

- The [AWS by HTTP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/cloud/AWS/aws_http?at=refs%2Fheads%2Frelease%2F8.0) template set has been supplemented with the template *AWS Backup Vault by HTTP*.
- The [Azure by HTTP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/cloud/azure_http?at=refs%2Fheads%2Frelease%2F8.0) template set has been supplemented with the templates *Azure Sentinel by HTTP* and *Azure Container Apps by HTTP*.
- The [GCP by HTTP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/cloud/gcp?at=refs%2Fheads%2Frelease%2F8.0) template set has been supplemented with the templates *GCP Cloud Run Service by HTTP*, *GCP Cloud Storage Bucket by HTTP*, *GCP Application Load Balancer by HTTP*, and *GCP Cost Monitoring by HTTP*.
- The [Oracle Cloud by HTTP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/cloud/oracle_cloud?at=refs%2Fheads%2Frelease%2F8.0) template set has been supplemented with the templates *Oracle Cloud Load Balancer by HTTP* and *Oracle Cloud Costs by HTTP*.

**Virtualization and containers**

- [Kubernetes Cluster by HTTP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/kubernetes_cluster_http?at=refs%2Fheads%2Frelease%2F8.0) and [Kubernetes Node by HTTP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/kubernetes_cluster_http?at=refs%2Fheads%2Frelease%2F8.0), templates for monitoring Kubernetes clusters, with nodes automatically discovered and monitored through dedicated hosts using the Kubernetes Node by HTTP template; the templates [replace](#deprecated-kubernetes-templates) the previous Kubernetes templates.
- [Microsoft Hyper-V Failover Cluster by SSH](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/hyper_v/hyper_v_cluster?at=refs%2Fheads%2Frelease%2F8.0) and [Microsoft Hyper-V Standalone by SSH](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/hyper_v/hyper_v_standalone?at=refs%2Fheads%2Frelease%2F8.0), templates for monitoring Microsoft Hyper-V clusters and standalone hosts via SSH.
- Podman [by Zabbix agent](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/podman/podman_agent?at=refs%2Fheads%2Frelease%2F8.0), [by Zabbix agent active](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/podman/podman_agent_active?at=refs%2Fheads%2Frelease%2F8.0), and [by HTTP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/podman/podman_http?at=refs%2Fheads%2Frelease%2F8.0): templates for monitoring Podman containers and service health via the Podman API.
  Note that the Podman API does not support authorization methods.

**Databases**

- [MariaDB by ODBC](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/mariadb_odbc?at=refs%2Fheads%2Frelease%2F8.0), a template for monitoring MariaDB databases via ODBC.
- [MariaDB by Zabbix agent](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/mariadb_agent?at=refs%2Fheads%2Frelease%2F8.0) and [MariaDB by Zabbix agent active](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/mariadb_agent_active?at=refs%2Fheads%2Frelease%2F8.0), templates for monitoring MariaDB databases via Zabbix agent and Zabbix agent active.
- [Percona by ODBC](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/percona_odbc?at=refs%2Fheads%2Frelease%2F8.0), a template for monitoring Percona databases via ODBC.
- [Percona by Zabbix agent](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/percona_agent?at=refs%2Fheads%2Frelease%2F8.0) and [Percona by Zabbix agent active](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/percona_agent_active?at=refs%2Fheads%2Frelease%2F8.0), templates for monitoring Percona databases via Zabbix agent and Zabbix agent active.

**Network, security, and telecommunications**

- [Aruba CX 8300s by SNMP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/net/aruba/aruba_cx8300s_snmp?at=refs%2Fheads%2Frelease%2F8.0), a template providing SNMP-based monitoring for the Aruba CX 8300 switch series.
- [Ciena 3906 by SNMP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/net/ciena?at=refs%2Fheads%2Frelease%2F8.0), a template for monitoring Ciena 3906 devices, including filesystem and CPU load.
- [Cisco Secure Firewall Threat Defense by HTTP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/net/cisco/cisco_secure_ftd_http?at=refs%2Fheads%2Frelease%2F8.0), a template providing monitoring capabilities for Cisco Secure Firewall Threat Defense devices using REST API.
- [Cradlepoint NCM v2 by HTTP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/net/cradlepoint/ncm_v2_http?at=refs%2Fheads%2Frelease%2F8.0), a template set for monitoring Cradlepoint NCM v2 and its devices via HTTP.
- [Huawei AR600 by SNMP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/net/huawei_ar600_snmp?at=refs%2Fheads%2Frelease%2F8.0), a template for monitoring Huawei AR600 routers, including CoS and NQA metrics.
- [Ribbon SBC Edge by HTTP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/net/ribbon/ribbon_sbc_edge?at=refs%2Fheads%2Frelease%2F8.0), a template for monitoring Ribbon SBC Edge (formerly SWe Lite) devices via HTTP.
- [Ribbon SBC SWe Core by HTTP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/net/ribbon/ribbon_sbc_swe_core?at=refs%2Fheads%2Frelease%2F8.0), a template for monitoring SBC SWe Core devices via HTTP, and [Ribbon SBC SWe CE by HTTP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/net/ribbon/ribbon_sbc_swe_core?at=refs%2Fheads%2Frelease%2F8.0), a template for monitoring Ribbon SBC SWe Call Engine (CE) instances via HTTP.
- [Stormshield SNS by SNMP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/net/stormshield_sns?at=refs%2Fheads%2Frelease%2F8.0), a template for monitoring Stormshield Network Security (SNS) devices via SNMP.
- [VeloCloud SD-WAN Edge by HTTP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/net/velocloud_http?at=refs%2Fheads%2Frelease%2F8.0), a template for monitoring VeloCloud SD-WAN Edge devices via HTTP.
- [Vyatta Virtual Router by SNMP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/net/vyatta_virtual_router?at=refs%2Fheads%2Frelease%2F8.0), a template for monitoring the Vyatta 1908e virtual router.

**Applications and services**

- [Domain RDAP by HTTP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/rdap?at=refs%2Fheads%2Frelease%2F8.0), a template for monitoring domain registration data via the RDAP protocol.
- [Envoy Proxy by OTLP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/envoy_proxy_otlp?at=refs%2Fheads%2Frelease%2F8.0), a template for collecting Envoy Proxy's OpenTelemetry traces and logs via *Telemetry query* items.
- [Generic OpenTelemetry by OTLP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/otlp?at=refs%2Fheads%2Frelease%2F8.0), a template for collecting OpenTelemetry traces, metrics, and logs via *Telemetry query* items.
- [GLPI by HTTP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/glpi_http?at=refs%2Fheads%2Frelease%2F8.0), a template for monitoring GLPI via HTTP using the REST API v2 with OAuth2 authentication.
- [OpenRouter traces by OTLP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/openrouter/otlp?at=refs%2Fheads%2Frelease%2F8.0), a template for collecting OpenRouter trace data.
- [Proxmox VE by OTLP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/proxmox/otlp?at=refs%2Fheads%2Frelease%2F8.0), a template for monitoring a Proxmox VE node using its OpenTelemetry metric stream via *Telemetry query* items.

#### Updated templates

- Improved device uptime trigger in SNMP templates to handle SNMP uptime counter resets and prevent false restart alerts.

**Operating systems**

- In the AIX, FreeBSD, HP-UX, Linux, macOS, OpenBSD, Solaris, and Windows templates, filesystem monitoring now uses the new `vfs.fs.get` parameters (see [Lightweight filesystem discovery](#lightweight-filesystem-discovery)).
  For details, see [Template changes](whatsnew.md#filesystem-monitoring-in-os-templates).
- [Linux by Zabbix agent](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/os/linux?at=refs%2Fheads%2Frelease%2F8.0) and [Linux by Zabbix agent active](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/os/linux_active?at=refs%2Fheads%2Frelease%2F8.0) have been updated with improved dashboards and enhanced monitoring of network interfaces and block devices.
- [Linux by Prom](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/os/linux_prom?at=refs%2Fheads%2Frelease%2F8.0) and [Linux by SNMP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/os/linux_snmp?at=refs%2Fheads%2Frelease%2F8.0) have been updated with improved dashboards.
- [Windows by Zabbix agent](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/os/windows_agent?at=refs%2Fheads%2Frelease%2F8.0) and [Windows by Zabbix agent active](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/os/windows_agent_active?at=refs%2Fheads%2Frelease%2F8.0) templates have been enhanced with new metrics, discovery rules, prototypes, user macros, and dashboard widgets, including support for Windows scheduled tasks, Windows Firewall profiles, and BitLocker encryptable volumes.

**AI usage monitoring**

- [GitHub organization by HTTP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/github_http?at=refs%2Fheads%2Frelease%2F8.0) has been updated to include items for monitoring Microsoft Copilot.
- [Microsoft 365 reports by HTTP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/ms365_http?at=refs%2Fheads%2Frelease%2F8.0) has been updated to include items for monitoring Microsoft Copilot.

**Cloud**

- *AWS Cost Explorer by HTTP* of the [AWS by HTTP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/cloud/AWS/aws_http?at=refs%2Fheads%2Frelease%2F8.0) template set and *Azure Cost Management by HTTP* of the [Azure by HTTP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/cloud/azure_http?at=refs%2Fheads%2Frelease%2F8.0) template set have been updated with improved dashboards.

**Virtualization**

- [Proxmox VE by HTTP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/proxmox?at=refs%2Fheads%2Frelease%2F8.0) has been updated with the nested LLD functionality.
  In addition, the unit format for items displaying percentages has been adjusted for clarity.
- In the [VMware](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/vmware?at=refs%2Fheads%2Frelease%2F8.0) and [VMware FQDN](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/vmware_fqdn?at=refs%2Fheads%2Frelease%2F8.0) template sets, the item and trigger prototype names for VMware alarm discovery have been updated to include the alarm entity name.

**Databases**

- [MySQL by Zabbix agent](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/mysql_agent?at=refs%2Fheads%2Frelease%2F8.0), [MySQL by Zabbix agent 2](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/mysql_agent2?at=refs%2Fheads%2Frelease%2F8.0), [MySQL by Zabbix agent active](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/mysql_agent_active?at=refs%2Fheads%2Frelease%2F8.0), [MySQL by Zabbix agent 2 active](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/mysql_agent2_active?at=refs%2Fheads%2Frelease%2F8.0), and [MySQL by ODBC](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/mysql_odbc?at=refs%2Fheads%2Frelease%2F8.0) have been updated to support both `SHOW SLAVE STATUS` (old syntax) and `SHOW REPLICA STATUS` (new syntax).
  Additionally, [MySQL by Zabbix agent](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/mysql_agent?at=refs%2Fheads%2Frelease%2F8.0), [MySQL by Zabbix agent active](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/mysql_agent_active?at=refs%2Fheads%2Frelease%2F8.0), and [MySQL by ODBC](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/mysql_odbc?at=refs%2Fheads%2Frelease%2F8.0) have been updated with new metrics, an improved dashboard, and expanded discovery rules for tables (as well as replicas for *MySQL by ODBC*).
- [PostgreSQL by ODBC](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/postgresql_odbc?at=refs%2Fheads%2Frelease%2F8.0) has been updated with new metrics, discovery rules, and dashboards, along with general improvements to performance and observability.
- [PostgreSQL by Zabbix agent](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/postgresql_agent?at=refs%2Fheads%2Frelease%2F8.0) and [PostgreSQL by Zabbix agent active](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/postgresql_agent_active?at=refs%2Fheads%2Frelease%2F8.0) have been updated with additional metrics, discovery rules, item and trigger prototypes, and enhanced monitoring capabilities.
- [Redis by Zabbix agent 2](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/redis?at=refs%2Fheads%2Frelease%2F8.0) has been updated with authentication via user and password macros and improved item descriptions.

**Network, security, and telecommunications**

- [VeloCloud SD-WAN by HTTP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/net/velocloud_http?at=refs%2Fheads%2Frelease%2F8.0), previously *VMWare SD-WAN VeloCloud by HTTP*, has been renamed and updated to align with the latest VeloCloud SD-WAN platform.
  **Storage and backup**
- [Ceph by Zabbix agent 2](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/ceph_agent2?at=refs%2Fheads%2Frelease%2F8.0) now supports native connection mode.
  See [Ceph plugin](#ceph-plugin) for details.
- [Veeam Backup & Replication by HTTP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/veeam/backup_replication_http?at=refs%2Fheads%2Frelease%2F8.0) and [Veeam Backup Enterprise Manager by HTTP](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/veeam/enterprise_manager_http?at=refs%2Fheads%2Frelease%2F8.0) have been updated with new monitoring capabilities and support for Veeam Backup & Replication v13.1.1.18, including REST API revision 1.3-rev2 and updated license expiration monitoring.

#### Filesystem monitoring in OS templates

In the AIX, FreeBSD, HP-UX, Linux, macOS, OpenBSD, Solaris, and Windows templates (including the active-check variants of the Linux and Windows templates), filesystem monitoring now uses the new `vfs.fs.get` parameters:

- The *Get filesystems* item (`vfs.fs.get`) has been removed.
- The *Mounted filesystem discovery* rule is now a Zabbix agent item with the key `vfs.fs.get[short]` (update interval: 1h), instead of a dependent discovery rule.
- The *FS [{#FSNAME}]: Get data* item prototype (*FS [{#FSLABEL}({#FSNAME})]: Get data* in the Windows templates) is now a Zabbix agent item with the key `vfs.fs.get[full,{#FSNAME}]`, which collects statistics for one filesystem only.
  The other filesystem item prototypes use it as the master item.

As a result, statistics are collected by a separate agent check per filesystem, and newly mounted filesystems are discovered within the discovery update interval (1h by default).

Filesystem monitoring in these templates requires Zabbix agent 8.0 or later.

## Media types

This media type has been added:

- The [IBM Maximo Service Request webhook media type](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media/maximo_service_request) enables linking Zabbix to IBM Maximo.

These media types have been updated:

- The [GLPI webhook media type](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media/glpi) has been updated to support the RESTful API v2 with OAuth2 authorization (enabled by default), optional legacy REST API v1 support via configuration flag, ticket creation for problem events, and user-configurable urgency mapping.
- The [MS Teams Workflow webhook media type](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media/msteams-workflow) is now the recommended integration for Microsoft Teams.
  The MS Teams webhook media type, based on the Office 365 Connector (Incoming Webhook) feature that Microsoft retired as of May 22, 2026, is no longer functional.
  Existing MS Teams webhook configurations need to be migrated to the MS Teams Workflow webhook media type.

Also, media types that connect to HTTPS endpoints now verify the endpoint's TLS certificate by default.
This affects all webhook media types, such as *Slack*, *Jira*, *Telegram*, etc.
See [upgrade notes](#tls-verification-for-httpbased-templates-and-media-types) before upgrading any webhook media types.

## Triggers

#### Increased character limit for operational data

The maximum length of the [Operational data](config/triggers/trigger.md) field for triggers and trigger prototypes has been increased from 255 to 2048 characters, leaving room for longer strings with multiple macros and macro functions.
The new limit also applies to the `opdata` property of the [`trigger`](api/reference/trigger/object.md) and [`trigger prototype`](api/reference/triggerprototype/object.md) API objects.

#### Trigger tags inherited after manual closing

Recovery events created after a [manual close](events/manual_close.md) inherit trigger tags in addition to item and host tags.
These tags are present in the event tags array and are available to notification macros such as [`{EVENT.RECOVERY.TAGS}`](appendix/macros/supported_by_location.md#eventrectags) and [`{EVENT.RECOVERY.TAGSJSON}`](appendix/macros/supported_by_location.md#eventrectagsjson).

## Items

#### JSON data type

Zabbix now supports JSON as a [data type](config/items/item.md#configuration) for item values.

Previously, JSON values were collected by text items and stored as strings with a limit of 64KB.
Now, Zabbix can store JSON values natively with a limit of 128MiB, and also reject invalid JSON values (e.g., containing unquoted keys, trailing commas, mismatched brackets).

The JSON data type is supported by all item and item prototype types, except *Calculated*, and is available in [real-time data export](config/export/files.md) and [connectors](config/export/streaming.md).
JSON values can be stored in all [supported databases](installation/requirements.md#thirdparty-external-surrounding-software) and [Elasticsearch](appendix/install/elastic_search_setup.md).
If you're using TimescaleDB, please see [upgrade notes](whatsnew.md#upgrade-notes).

Note that items with the JSON data type cannot be used in triggers; however, you can extract JSON fields with [dependent items](config/items/itemtypes/dependent_items.md) that have a non-JSON data type and use them in triggers.

Items that return a JSON string (`net.if.discovery`, `vfs.file.get`, etc.) are still text items; however, you can change them to JSON if needed.

For more details and JSON data limits, see [item configuration](config/items/item.md#configuration).

#### Configurable SNMP retries and macro support

The number of retries after a timeout can now be configured for `walk[]` and `get[]` SNMP items using the new *Retries* field in the [SNMP interface configuration](config/items/itemtypes/snmp.md#configuring-snmp-monitoring).

[LLD macros](config/macros/lld_macros.md) and [user macros](config/macros/user_macros.md) are supported now for the *Max repetition count* and *Retries* fields.

#### Trend function cache utilization monitoring

The `paccessed` parameter has been added to the [`zabbix[tcache,cache,<parameter>]`](config/items/itemtypes/internal.md#tcache) internal item.
It returns the percentage of trend function cache entries accessed within the last 24 hours.

#### Redirects in web.page.\* items

The [web.page.get](config/items/itemtypes/zabbix_agent.md#web.page.get), [web.page.perf](config/items/itemtypes/zabbix_agent.md#web.page.perf), and [web.page.regexp](config/items/itemtypes/zabbix_agent.md#web.page.regexp) items of Zabbix agent and Zabbix agent 2 can now follow redirects.
The maximum number of redirects is set in the new optional `redirect_limit` parameter; by default, redirects are not followed.

#### Default value for trapper item allowed hosts

The *Allowed hosts* field for [Zabbix trapper](config/items/itemtypes/trapper.md) items and for [HTTP agent](config/items/itemtypes/http.md) items with *Enable trapping* enabled, now uses the [user macro](config/macros/user_macros.md) `{$TRAPPER.ALLOWED_HOSTS}` by default.
If this value is empty, incoming connections are denied from all hosts.
To allow data submission, specify one or more IP addresses or DNS names.

## Plugins

#### Ceph plugin

The Zabbix agent 2 [Ceph plugin](concepts/agent2/agent2_params_plugin/ceph_plugin.md) now operates in two modes:

- **native** - this mode uses the go-ceph library to communicate directly with the Ceph cluster using the native Ceph API (msgr2 protocol).
  This is the recommended mode for modern Ceph installations, but is only supported **on Linux** and starting with Ceph 16.
- **restful** (deprecated) - this mode uses the Ceph RESTful API for communication.
  It is the default mode for backward compatibility but will not work with Ceph version 20 (Tentacle) or newer due to the removal of the `mgr/restful` module.

**Important**: When monitoring Ceph 20 (Tentacle) and newer versions with the Ceph plugin for Zabbix agent 2, use native mode, as the restful mode is no longer supported.

Which mode to use is determined by the value of the mode parameter (native/restful):

- `Plugins.Ceph.Default.Mode=native` - set the native mode for the plugin;
- `Plugins.Ceph.Sessions.<SessionName>.Mode=native` - set the native mode for the named session.

Note that the user credential set differs for each mode and they are not compatible with each other.
The `Plugins.Ceph.InsecureSkipVerify` parameter is ignored in native mode because connection security is defined on the Ceph cluster side by msgr2 protocol (secure by default).

Note that the Ceph plugin for Zabbix agent 2 is now a [loadable plugin](concepts/agent2/loadable_plugins.md) and requires additional installation steps.
This is due to the librados package requirement (for the native mode).
See the Ceph plugin [readme](https://git.zabbix.com/projects/AP/repos/ceph/browse/README.md?at=refs%2Fheads%2Frelease%2F8.0) for details.

#### MongoDB plugin

The Zabbix agent 2 [MongoDB plugin](concepts/agent2/agent2_params_plugin/mongodb_plugin.md) offers multiple enhancements:

- Full support for conventional MongoDB URI parsing, with support for both `mongodb://` and `mongodb+srv://` schemes.
- Automatic discovery of MongoDB replica set nodes, enhancing the ability to monitor MongoDB clusters.
- Support for x509 authentication, enabling secure connections to MongoDB using client certificates.

#### Oracle plugin

The Zabbix agent 2 [Oracle plugin](concepts/agent2/agent2_params_plugin/oracle_plugin.md) now supports encrypted connections to Oracle databases using the TCPS (TLS) protocol.
This adds the ability to monitor Oracle instances over TLS-secured sockets, improving security for remote monitoring.

#### Redis plugin â TLS support and startup-time validation

TLS support has been added to the Zabbix agent 2 [Redis plugin](concepts/agent2/agent2_params_plugin/redis_plugin.md).

Startup-time validation of the plugin TLS configuration was implemented and validation/error messages improved.
An invalid configuration logic (for example: using connection type `verify_full` without specifying `TLSCAFile`) can prevent Zabbix agent 2 from starting.

#### Test execution mode for loadable plugins

[Loadable plugins](concepts/agent2/loadable_plugins.md) can now be launched in test mode using the `-t` (`--test`) flag, passing an item key as argument.
In this mode, the plugin runs for debugging and development purposes, and plugin configuration files are ignored.

## Discovery and autoregistration

#### Proxy group condition

A proxy group condition is now supported in discovery and autoregistration actions.

## Low-level discovery

#### Network interface discovery on Linux

The new [`net.if.get`](config/items/itemtypes/zabbix_agent.md#net.if.get) item key has been added to Zabbix agent and Zabbix agent 2 on Linux.
It can be used in [low-level discovery of network interfaces](discovery/low_level_discovery/examples/network_interfaces.md) to return a list of network interfaces with detailed information.
The [`net.if.discovery`](config/items/itemtypes/zabbix_agent.md#net.if.discovery) item key remains available for compatibility.

#### Lightweight filesystem discovery

The `vfs.fs.get` item of Zabbix agent and Zabbix agent 2 now supports two optional parameters that make filesystem discovery lighter and more reliable:

- **mode** - in the `short` mode, the item returns only the list of mounted filesystems with their basic properties, without disk space and inode statistics.
  As the filesystems themselves are not queried, discovery does not trigger automounting and is not affected by unresponsive network filesystems.
  The `full` mode (default) returns the same data as before.
- **mountpoint** - returns data for the specified mount point only, so that statistics can be collected separately for each discovered filesystem (for example, with `vfs.fs.get[full,{#FSNAME}]`).

The OS templates now use this approach; see [Template changes](whatsnew.md#filesystem-monitoring-in-os-templates).

For more information, see [vfs.fs.get](config/items/itemtypes/zabbix_agent.md#vfs.fs.get) and [Discovery of mounted filesystems](discovery/low_level_discovery/examples/mounted_filesystems.md#discovery-in-the-short-mode).

#### Block device discovery on Linux and AIX

The new [`vfs.dev.get`](config/items/itemtypes/zabbix_agent.md#vfs.dev.get) item key was added for block device discovery on Linux and AIX.
It can be used in [low-level discovery for block devices](discovery/low_level_discovery/examples/devices.md).
The [`vfs.dev.discovery`](config/items/itemtypes/zabbix_agent.md#vfs.dev.discovery) item key remains available for compatibility.

#### Editable tags for triggers created by low-level discovery

Triggers created from trigger prototypes can now have tags added manually.
Tags inherited from trigger prototypes are still applied automatically.
Tags added manually may be modified on discovered triggers and will be included in event tag arrays and available to tag-aware features such as filters, dashboard widgets, and notification macros.

#### Convert to JSON option

A *Convert to JSON* checkbox has been added to [low-level discovery rule](discovery/low_level_discovery.md#discovery-rule) and [discovery prototype](discovery/low_level_discovery/discovery_prototypes.md) forms.
This option allows you to mark retrieved data for automatic conversion to JSON before further processing.
This option is available if "[HTTP agent](config/items/itemtypes/http.md)" is selected in the *Type* dropdown.

#### Macro support for nested low-level discovery

Low-level discovery macros are now supported in nested low-level discovery rules, in:

- JSONPath preprocessing [parameters](discovery/low_level_discovery.md#preprocessing)
- JSONPath field for [custom LLD macros](discovery/low_level_discovery.md#custom-macros)

## Databases

#### Support for multiple PostgreSQL database hosts

Zabbix now supports specifying multiple PostgreSQL database hosts as a comma-separated list of `host:port` values, leveraging PostgreSQL connection failover support.
The hosts are tried in order until a read-write connection is established.
This behavior is available during [frontend installation](installation/frontend.md) in the *Database host* field and in [`DBHost`](concepts/server/server_params.md#dbhost) in `zabbix_server.conf` and `zabbix_proxy.conf`.

#### Optimized Zabbix server startup

Zabbix server now starts up significantly faster.
It does so by loading history data from the database for multiple items at once instead of one at a time.
This improvement applies to all database types supported by Zabbix server.

#### Optimized Elasticsearch performance

Zabbix server now works better with [Elasticsearch](appendix/install/elastic_search_setup.md).
The server retrieves data more efficiently without using Elasticsearch's *scroll* feature, and reuses existing connections to Elasticsearch instead of opening a new one for every request.
The server also no longer hangs when sending multiple requests to Elasticsearch at the same time (using cURL's *multi-handle*).

#### Elasticsearch 8.x and 9.x support

Zabbix now supports Elasticsearch 8.x and 9.x for storing history data, and the support of Elasticsearch is no longer experimental.
For supported versions, see [Requirements](installation/requirements.md#thirdparty-external-surrounding-software).

The minimum required Elasticsearch version has been raised to 8.0.0; see [Upgrade notes](whatsnew.md#database-versions).

## Processes

#### Optimized housekeeping

[Housekeeping](web_interface/frontend_sections/administration/housekeeping.md) has been optimized by moving the creation of housekeeper tasks to database triggers.
When items (including low-level discovery rules), triggers, services, or network discovery rules are deleted, database triggers (instead of explicit application-level calls) now populate the `housekeeper` table with cleanup tasks.
For details, see the [housekeeping procedure](concepts/server.md#housekeeping-procedure).

The housekeeper now also removes network discovery events generated from discovered hosts or services that have since been deleted, as well as all events associated with problems of triggers that have since been deleted (previously, only the problems themselves were removed; associated events were only removed after the housekeeper *Trigger data storage period* expired).

#### DNS query caching for Zabbix daemons

Zabbix server, Zabbix proxy, and Zabbix agent received support for using the c-ares resolver for all DNS requests, providing DNS query caching and improved resolver failover when Zabbix is built with `--with-ares`.
Full functionality, including DNS query caching and failover, requires c-ares 1.27.0 or later.

#### Build support for c-ares on Windows

Zabbix agent can now [be built](installation/install/win_agent.md) with the c-ares resolver on Microsoft Windows.
c-ares may be installed via vcpkg, and the agent build supports either `ARES=<vcpkg prefix>` or separate `ARESINCDIR`/`ARESLIBDIR` paths for include and library directories.

#### Performance of count-based trigger functions

The operation of count-based functions ([count()](config/triggers/expression/aggregate.md#count), [item\_count()](config/triggers/expression/aggregate.md#item-count), [changecount()](config/triggers/expression/history.md#changecount), etc.) in trigger expressions has been improved, allowing more values to be processed faster.

#### Runtime control targets

The list of available [runtime control](concepts/server.md#runtime-control) targets in Zabbix server and proxy help messages and [manpages](https://www.zabbix.com/documentation/current/en/manpages) has been updated to match the supported [process types](concepts/server.md#server-process-types-and-threads).

The `supervisor` target has been added, while the unsupported `discovery worker` and `preprocessing worker` targets have been removed.

#### Maximum timeout for zabbix\_get and zabbix\_js

The maximum value for the `timeout` parameter of the [zabbix\_get](concepts/get.md) and [zabbix\_js](concepts/js.md) command-line utilities has been increased to 600 seconds.

#### SNMPv3 EngineID caching and reuse

Zabbix now caches SNMPv3 EngineID â IP mappings and will attempt to reuse cached EngineIDs for subsequent SNMPv3 checks, reducing probe traffic and improving poller performance.
If a reused EngineID does not respond, the poller falls back to an EngineID probe and may remove stale entries after interface changes or persistent failures.

#### Proxy throttling logic

Proxy [throttling logic](concepts/proxy/distributed_monitoring.md#protection-from-overloading) has been refined to improve server stability during history cache recovery.
When history cache usage reaches the throttling threshold, the server continues to stop accepting proxy data as before.
When cache usage falls to 60%, the server begins processing the throttling list but may still defer individual proxies whose uploads are truncated because of upload limits, until cache pressure decreases further.
This change reduces the risk of repeated cache overloads while the server recovers.

## Security

#### User access to proxy/server

*Proxy access list* has been implemented in the [user group configuration](config/users_and_usergroups/usergroup.md#configuration) as a new tab.
It allows you to grant user group access to proxies, either individually or through proxy groups.

Selecting server for monitoring or discovery now can be restricted per [user role](web_interface/frontend_sections/users/user_roles.md#configuration) (see *Select "server" for monitoring and discovery*).
Users can be restricted from creating hosts monitored by the server and network discovery rules executed by the server, as well as from testing of items with the server.

#### Frontend configuration

A `$ZBX_FEATURE_FLAGS[]` variable has been implemented in the frontend configuration to [control access](security/access_control.md#hardening-security-of-zabbix-components) to user HTTP authentication, modules, and media types configurations.
The following feature flags have been added to the `zabbix.conf.php` configuration file:

- `$ZBX_FEATURE_FLAGS['http_auth_enabled'] = false` disables access to the configuration of user HTTP authentication (replaces the `$ALLOW_HTTP_AUTH` variable).
- `$ZBX_FEATURE_FLAGS['modules_config_enabled'] = false` disables access to the modules configuration.
- `$ZBX_FEATURE_FLAGS['media_type_denylist'] = [<value1>, <value2>, ...]` restricts editing of media types that use the specified delivery methods (`'email'`, `'script'`, `'sms'`, or `'webhook'`; one or more values can be specified).

Access to `setup.php` is restricted if the `zabbix.conf.php` configuration file exists.

#### Restricting agent checks

The new `AllowKeyRegexp` and `DenyKeyRegexp` parameters have been added to the [Zabbix agent](concepts/agent/agentd_params.md) and [Zabbix agent 2](concepts/agent2/agent2_params.md) configuration.
These parameters allow you to define regular expression-based patterns for more precise and flexible matching of keys and their parameters.

#### TLS certificate verification for HttpRequest

The JavaScript `HttpRequest` object can now verify the TLS certificate of the web server.
To enable verification, pass the `SSLVerifyPeer` and `SSLVerifyHost` options to the object constructor:

```
var request = new HttpRequest({SSLVerifyPeer: true, SSLVerifyHost: true});
```

Verification remains disabled by default, so existing scripts are not affected.
It is, however, strongly recommended to enable both options in scripts that connect to HTTPS endpoints; without certificate verification, the connection is exposed to man-in-the-middle attacks.

Error messages of failed requests now include more details from the cURL library, such as the reason why certificate verification failed.

For more information, see [Additional JavaScript objects](config/items/preprocessing/javascript/javascript_objects.md#httprequest).

See also: [TLS verification for HTTP-based templates and media types](#tls-verification-for-httpbased-templates-and-media-types).

## Authentication

#### Importable SAML certificates for single sign-on

Super admin users can now import certificates and private keys directly in the frontend for [SAML](web_interface/frontend_sections/users/authentication/saml.md) configuration.
Three new fields were added to *Users > Authentication > SAML settings*:

- *IdP certificate* - X.509 certificate presented by the identity provider;
- *SP certificate* - service provider certificate used for SAML exchanges;
- *SP private key* - private key corresponding to the SP certificate.

These controls allow adding new values or modifying existing ones from the SAML settings tab.
Certificates and private keys are validated before being saved to the chosen storage backend; invalid or malformed values are rejected with an explanatory error.

#### Post-login URL per user role

It is now possible to enforce a specific URL after login based on the user role.
This is handy for enforcing a specific page after login for provisioned users.

For more details, see [User profile settings](web_interface/frontend_sections/users/user_roles.md#configuration) in user role configuration.

#### HashiCorp vault authentication with AppRole method

HashiCorp vault authentication now supports the AppRole method:

- In server/proxy configuration, using the new `VaultAppRoleID` and `VaultAppSecretID` parameters (see [example](security/secrets/hashicorp.md#serverproxy)).
- In [frontend](security/secrets/hashicorp.md#frontend) configuration, by supplying authentication role ID and secret ID values.

## Widgets

### Graph widget

##### Y-axis inversion

[Graphs](web_interface/frontend_sections/dashboards/widgets/graph.md) now can be displayed with inverted Y-axis values.

The *Invert values* setting allows you to flip a graph, by multiplying Y-axis values by â1, without altering the original data.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/graph_inverted.png)

##### Unsigned values on inverted Y-axis

A new *Unsigned* option is now available for [graphs](web_interface/frontend_sections/dashboards/widgets/graph.md) in the Y-axis settings to display inverted scale values without minus signs.

##### Other enhancements

The [Graph](web_interface/frontend_sections/dashboards/widgets/graph.md) widget offers multiple usability enhancements:

- Items in the graph data tool,tip that appears when hovering over the graph are sorted by value in descending order.
- Hovering over an item in the tooltip highlights its graph while dimming others.
- Selecting an item in the tooltip [broadcasts](web_interface/frontend_sections/dashboards/widgets.md#widget-compatibility) its data to other widgets that support listening to it.
- The limit on the number of items displayed in the tooltip has been removed.
- A new *Host names in labels* setting allows you to choose whether host names are displayed in the tooltip and graph legend.
- A new *Item tags* setting has been added (also in [Pie chart](web_interface/frontend_sections/dashboards/widgets/pie_chart.md#configuration) widget).

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/dashboards/widget_behavior_selected_graph.png)

#### Host clustering in Geomaps

The [Geomap](web_interface/frontend_sections/dashboards/widgets/geomap.md) widget now supports a *Clustering* parameter to control how nearby host markers are combined into a single marker with a count.
By setting the map zoom level for clustering, you can keep large maps readable and maintain precise visibility when zoomed in.

#### Aggregation in Top items

The [Top items](web_interface/frontend_sections/dashboards/widgets/top_items.md) widget can now group item patterns into a single aggregated column or row, making it easy to present combined metrics (for example: total incoming traffic across all network interfaces of a host).
Three new options were added when configuring item columns: *Aggregate columns*, *Column aggregation function*, and *Combined column name*.

#### Widget descriptions

The character limit for the *Description* field in the [Gauge](web_interface/frontend_sections/dashboards/widgets/gauge.md#advanced-configuration) and [Item value](web_interface/frontend_sections/dashboards/widgets/item_value.md#description) widgets has been increased from 2048 to 65535 characters.

#### Overriding time zone in Clock widget

The *Time zone* option in the [clock widget configuration form](web_interface/frontend_sections/dashboards/widgets/clock.md#configuration) has been moved from the *Advanced configuration* section to the main widget configuration section and renamed to *Override time zone*.

This option is available for the *Local time* and *Server time* time types.

## Frontend

#### New and embedded fonts

Zabbix now includes new and embedded fonts that improve readability, load faster, and render additional frontend languages with minimal layout impact.
Being embedded, these fonts also ensure a consistent appearance across systems.

|  |
| --- |
| New fonts: |
| Legacy fonts: |

The new fonts are used in almost all [themes](web_interface/user_profile.md).
If needed, the newly added *Blue (classic)* and *Dark (classic)* themes are available with legacy fonts.

The font family for monospace content and graphs remains unchanged.

#### Zabbix UI enhancements

The Zabbix user interface has been modernized to improve accessibility and usability.
Notably, entry fields now have round edges.

#### Accessibility enhancement

The [*Skip to main content*](web_interface/menu.md#accessibility-skip-navigation) link has been added to improve keyboard navigation and accessibility.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/button_skip_to_main.png)

The link allows keyboard and screen reader users to skip repetitive sidebar navigation and move directly to the main content.
It remains hidden during normal use and appears only when focused, such as when the `Tab` key is pressed after the page loads or when it is accessed using a screen reader.

#### Inline validation

The following forms in the frontend have been added to the set of forms that support inline validation:

- [API token](web_interface/frontend_sections/users/api_tokens.md)
- [Audit log](web_interface/frontend_sections/administration/audit_log.md)
- [Authentication](web_interface/frontend_sections/users/authentication.md)
- [Autoregistration](discovery/auto_registration.md#configuration)
- [Connector](config/export/streaming.md#configuration)
- [Discovery prototype](discovery/low_level_discovery/discovery_prototypes.md#configuration)
- Low-level [discovery rule](discovery/low_level_discovery.md#discovery-rule)
- Network [discovery rule](discovery/network_discovery/rule.md)
- [Event correlation](events/event_correlation/global.md#configuration)
- [Geographical maps](web_interface/frontend_sections/administration/general.md#geographical-maps)
- [Graph prototypes](discovery/low_level_discovery/graph_prototypes.md)
- Custom [graphs](config/visualization/graphs/custom.md#configuring-custom-graphs)
- [GUI](web_interface/frontend_sections/administration/general.md#gui)
- [Host group](config/hosts/host_groups.md#configuration)
- [Host prototypes](discovery/low_level_discovery/host_prototypes.md#configuration)
- [Housekeeping](web_interface/frontend_sections/administration/housekeeping.md)
- [Icon mapping](web_interface/frontend_sections/administration/general.md#icon-mapping)
- [Images](web_interface/frontend_sections/administration/general.md#images)
- [Maintenance](events/maintenance.md#configuration)
- [Media type](config/notifications/media.md#configuration)
- [Notifications](web_interface/user_profile.md#notifications)
- [Other configuration parameters](web_interface/frontend_sections/administration/general.md#other)
- [Profile](web_interface/user_profile.md#user-profile)
- [Proxy](concepts/proxy/distributed_monitoring.md#configuration)
- [Proxy group](concepts/proxy/ha.md#configuring-a-proxy-group)
- [Regular expressions](config/regular_expressions.md#global-regular-expressions)
- [Scheduled reports](config/reports.md#configuration)
- [Script](web_interface/frontend_sections/alerts/scripts.md#configuring-a-global-script)
- [Service](it_services/service_tree.md#service-configuration)
- [SLA](it_services/sla.md#configuration)
- [Template group](config/templates/template_groups.md#configuration)
- [Test item](config/items/item.md#item-testing)
- [Test media type](config/notifications/media.md#media-type-testing)
- [Timeouts](web_interface/frontend_sections/administration/general.md#timeouts)
- [Trigger displaying options](web_interface/frontend_sections/administration/general.md#trigger-displaying-options)
- [Trigger expression constructor](config/triggers/trigger.md#configuration)
- [Update problem](events/acknowledgment.md#updating-problems)
- [User groups](config/users_and_usergroups/usergroup.md#configuration)
- Global [user macros](config/macros/user_macros.md#configuration)
- [User roles](web_interface/frontend_sections/users/user_roles.md#configuration)
- [Users](config/users_and_usergroups/user.md)

Input errors are displayed immediately after filling in the fields, improving usability and reducing configuration mistakes.

#### Modal forms

The following forms are now opened in a modal window:

- [Discovery prototype](discovery/low_level_discovery/discovery_prototypes.md#configuration) configuration form
- Low-level [discovery rule](discovery/low_level_discovery.md#discovery-rule) configuration form
- [Host prototype](discovery/low_level_discovery/host_prototypes.md#configuration) configuration form
- Global [regular expression](config/regular_expressions.md#configuration) configuration form

#### Inherited tags visible in hosts, templates, items, and triggers

Inherited tags are now displayed and returned consistently across templates, hosts, items, web scenarios, and triggers.
Tags inherited from template/host chains are visible in [*Monitoring* > *Latest data*](web_interface/frontend_sections/monitoring/latest_data.md).
Filtering by inherited tags is available wherever tag filtering is supportedâincluding the *Monitoring* > *Latest data* and [*Data collection*](web_interface/frontend_sections/data_collection.md) sections, and all [dashboard widgets](web_interface/frontend_sections/dashboards/widgets_overview.md) that allow filtering by host, item, trigger, or web scenario tagsâso tag-based selection and subfiltering behave the same regardless of where a tag was defined.

The *Tags* tab on template, host and host prototype configuration forms now exposes a radio element to choose how tags are presented: [templates](config/templates/template.md#creating-a-template) show *Template tags* / *Inherited and template tags*, and [hosts](config/hosts/host.md#configuration) and host prototypes show *Host tags* / *Inherited and host tags*.
Inherited tags are visually distinguished by a new outlined document icon next to the tag label.

[Graph](web_interface/frontend_sections/dashboards/widgets/graph.md#configuration) and [Pie chart](web_interface/frontend_sections/dashboards/widgets/pie_chart.md#configuration) widgets include a new *Item tags* setting.

#### Tooltip positioning

Tooltips can now be repositioned by dragging them to a new location.
This applies, for example, to the [Graph](web_interface/frontend_sections/dashboards/widgets/graph.md) tooltip, as well as to tooltips with descriptions in the [Latest Data](web_interface/frontend_sections/monitoring/latest_data.md) or [Problems](web_interface/frontend_sections/monitoring/problems.md) sections.

#### Event details show suppression reason

The [event details](web_interface/frontend_sections/monitoring/problems.md#viewing-details) page, opened from *Monitoring* > *Problems*, now shows whether an event was suppressed because of host maintenance or suppressed manually by a user.

Orange icons ![icon_suppression_maintenance.png](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/icon_suppression_maintenance.png) and ![icon_unsuppressed_maintenance.png](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/icon_unsuppressed_maintenance.png) indicate maintenance-related suppression/unsuppression, while grey icons ![icon_suppression.png](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/icon_suppression.png)
and ![icon_unsuppressed.png](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/monitoring/icon_unsuppressed.png) indicate manual suppression/unsuppression.

In [problem](web_interface/frontend_sections/monitoring/problems.md) and [event](events.md) histories, actions performed by deleted users are now shown as *Inaccessible user*.

#### System information report enhancements

The [System information](web_interface/frontend_sections/reports/status_of_zabbix.md) report now displays the server ID (UUIDv7).  
The system information report is now also available to Zabbix *Admin* users.

#### Changes to the Zabbix SELinux policy package

For version 10 of AlmaLinux, CentOS Stream, RHEL, Rocky Linux, and Oracle Linux, the SELinux policy is provided by the new `zabbix-selinux-policy-main` package, which contains the SELinux policy from the upstream SELinux repository.

The existing `zabbix-selinux-policy` package now has a dependency on either `zabbix-selinux-policy-main` or `selinux-policy-targeted-extra`.
The `zabbix-selinux-policy-main` package conflicts with `selinux-policy-targeted-extra`; therefore, both packages cannot be installed at the same time.

If you have existing `zabbix-selinux-policy` installation, no manual changes are required.
During package upgrade, `zabbix-selinux-policy-main` will be installed automatically.
If `selinux-policy-targeted-extra` is already installed, no additional package will be installed.

#### Dashboard slideshow setting

When creating a dashboard, the [*Start slideshow*](web_interface/frontend_sections/dashboards.md#create-dashboard) checkbox is disabled by default and must be enabled explicitly.
A `slideshow` [URL parameter](web_interface/page_parameters.md#slideshow) supports the values `on` or `off` allowing the [dashboard slideshow](web_interface/frontend_sections/dashboards.md#slideshow) setting to be overridden quickly.
The `slideshow=1` parameter is [deprecated](whatsnew.md#deprecated-dashboard-slideshow-parameter) and will no longer be supported.

#### Link to Zabbix Cloud proxies

The [proxy list](web_interface/frontend_sections/administration/proxies.md) in *Administration* > *Proxies* now includes a *Create proxy in Cloud* button.
Clicking it opens Zabbix Cloud in a new browser tab, where you can deploy a proxy without installing it on your own infrastructure.
For more information, see [Set up a Zabbix Cloud proxy](https://www.zabbix.com/documentation/current/en/cloud/proxy_configuration).

## Documentation

#### Consolidated documentation pages for minor releases

Release documentation for minor versions of a major Zabbix release will now be collected in a single documentation page for both [new features](whatsnew/whatsnew_minor.md) and upgrade notes.

# Upgrade notes

These notes are for upgrading from Zabbix 7.4.x to Zabbix 8.0.0.

All notes are grouped into:

- **Breaking changes** - changes that may break existing installations and other critical information related to the upgrade process;
- **Other** - all remaining information describing the changes in Zabbix functionality.

See also:

- [Upgrade procedure](installation/upgrade.md) for all relevant information about upgrading from versions before Zabbix 8.0.0.
- [Upgrading HA cluster](concepts/server/ha.md#upgrading-ha-cluster) for instructions on upgrading servers in a **high-availability** (HA) cluster.

## Breaking changes

#### Support of pre-1.6 Zabbix agents discontinued

Due to the removal of support for legacy plain-text and XML protocols from Zabbix server/proxy trapper, pre-1.6 Zabbix agents are no longer supported.

#### Minimum required PHP version

The minimum required PHP version has been raised from 8.0.0 to 8.2.0.

#### Custom theme/media type naming

Three new pre-defined frontend [themes](web_interface/user_profile.md) have been added: *Blue (classic)*, *Dark (classic)*, and *Dark blue*, as well as a new [Push notification](config/notifications/media/push.md) media type.
If you have a [custom theme](web_interface/theming.md) with one of these names (`blue-classic-theme`, `dark-classic-theme`, `dark-blue-theme`), or a media type named `Push notification`, rename the theme or media type before upgrading.

Otherwise, after the upgrade:

- The predefined theme will replace your custom theme's stylesheet, while your custom graph colors will remain in use, resulting in a mix of both themes.
- Your existing media type will remain unchanged, but the new media type will not be created.

Custom themes and media types with other names are not affected by the upgrade.

#### Host interface API methods removed

Host interface [API methods](api/changes.md#hostinterface-breaking) have been removed.
After upgrading Zabbix, these methods will be removed from the *Access to API* lists of existing [user roles](web_interface/frontend_sections/users/user_roles.md).

#### Internal proxy items restricted to server-monitored hosts

The `zabbix[proxy,*]` and `zabbix[proxy group,*]` internal items are no longer supported on hosts monitored by a proxy or proxy group.

#### Logback library version

The minimum [Logback library](installation/requirements.md#java-gateway) version has been raised from 1.5.16 to 1.5.25.

#### Database versions

The minimum [required database versions](installation/requirements.md#thirdparty-external-surrounding-software) have been raised:

- MySQL/Percona: 8.0.30 â 8.4.0
- MariaDB: 10.5.00 â 10.11.00
- PostgreSQL: 13.0 â 15.0
- TimescaleDB: 2.13.0 â 2.20.0
- Elasticsearch: 7.0.0 â 8.0.0

Zabbix server does not start if the Elasticsearch version is older than 8.0.0; this cannot be overridden with the [`AllowUnsupportedDBVersions`](concepts/server/server_params.md#allowunsupporteddbversions) parameter.
Upgrade Elasticsearch to a [supported version](installation/requirements.md#thirdparty-external-surrounding-software) before starting the upgraded Zabbix server.
For the upgrade procedure, see [Elasticsearch documentation](https://www.elastic.co/docs/deploy-manage/upgrade).

#### Plugins

The Ceph plugin for Zabbix agent 2 is now a [loadable plugin](concepts/agent2/loadable_plugins.md) and requires additional installation steps.
See the Ceph plugin [readme](https://git.zabbix.com/projects/AP/repos/ceph/browse/README.md?at=refs%2Fheads%2Frelease%2F8.0) for details.

The `tcp://` scheme is deprecated in the [MongoDB plugin](concepts/agent2/agent2_params_plugin/mongodb_plugin.md) but is kept for backward compatibility with existing configurations.

The `Plugins.Oracle.CallTimeout` parameter in the Oracle plugin [configuration file](concepts/agent2/agent2_params_plugin/oracle_plugin.md#plugins.oracle.calltimeout) no longer has any effect.
The maximum wait time is now determined by the [item timeout](config/items/item.md#item-timeout).

#### MongoDB plugin version support

This plugin version no longer supports MongoDB 2.6â4.0.
It uses [MongoDB Go Driver v2](https://github.com/mongodb/mongo-go-driver), which requires MongoDB 4.2 or later.

To monitor MongoDB 2.6â4.0, use an earlier version of the plugin.
Earlier versions support MongoDB 2.6â5.3 and can be used with Zabbix agent 2 version 6.0.0 or later.

#### Extended UnsafeUserParameters list

The `%` character has been added to the `UnsafeUserParameters` list for [Zabbix agent](concepts/agent/agentd_params_win.md#unsafeuserparameters) and [Zabbix agent 2](concepts/agent2/agent2_params_win.md#unsafeuserparameters).

#### Moved filter parameters

As part of the [customizable tables](whatsnew.md#custom-layout-for-tables) feature, some filter parameters have been moved from the filter tab to column options.
If you have saved [tabs for favorite filters](web_interface/frontend_sections/monitoring/problems.md#tabs-for-favorite-filters) that use any of the following filter parameters, they will be reset and must be reconfigured manually after the upgrade:

- *Monitoring > [Hosts](web_interface/frontend_sections/monitoring/hosts.md)*: *Show suppressed problems*
- *Monitoring > [Latest data](web_interface/frontend_sections/monitoring/latest_data.md)*: *Show tags*, *Tag name*, *Tag display priority*, *Show details*
- *Monitoring > [Problems](web_interface/frontend_sections/monitoring/problems.md)*: *Show tags*, *Tag name*, *Tag display priority*, *Show operational data*, *Compact view*, *Show details*, *Show timeline*, *Highlight whole row*

#### Built-in object methods read-only in JavaScript preprocessing

Built-in JavaScript object methods in [preprocessing](config/items/preprocessing/javascript.md) scripts are now read-only.
If you have already modified built-in methods on JavaScript prototypes in item preprocessing scripts, you may encounter issues, as modifying built-in prototype methods is no longer allowed.

#### MySQL database character set and collation

If the Zabbix MySQL database was created with the utf8mb3 character set and utf8mb3\_bin collation, it is strongly recommended to convert it to utf8mb4 character set and utf8mb4\_bin collation before upgrading Zabbix, as described in [Repairing Zabbix database character set and collation](appendix/install/db_charset_coll.md).

## Other

#### APM support in Zabbix proxy packages

To use [application performance monitoring](#application-performance-monitoring) for Zabbix proxy, choose the upgrade option for your operating system:

- RHEL 10 and its derivatives - install the EPEL repository, enable the CRB repository, and install the Zabbix proxy APM package (see [details](installation/upgrade/packages/rhel.md#4-update-repository-configuration-package)).
- Debian 12 or later, Raspberry Pi OS (Raspbian) 12 or later, Ubuntu 24.04 or later - upgrade Zabbix proxy packages as usual; APM is included.
- Other systems - upgrade Zabbix proxy [from sources](installation/upgrade/sources.md) with the `--with-apm` option.

#### Default access to API

For new installations, access to the API is disabled by default for all roles, including newly created roles and [default user roles](web_interface/frontend_sections/users/user_roles.md#default-user-roles).

For existing installations, access to the API is disabled by default only for newly created roles.

#### Empty API allow list

In user roles, an *Allow list* with no API methods specified now denies access to all API methods.
Previously, the empty list was ignored, and all API methods were allowed.

To preserve existing access, the upgrade adds the `*` wildcard (any method) to all user roles that have *Allow list* selected but no methods specified.
After the upgrade, review these roles in *Users > User roles*: replace `*` with the methods the role actually needs, or clear the *Enabled* checkbox in the *Access to API* section if the role does not need API access.

#### Recovery expression evaluation

After implementing [complex event processing](events/complex_event_processing.md), recovery expression is now also evaluated for non-problem events.

#### SAML signing enabled by default

For improved security, all SAML signing options (*Messages*, *Assertions*, *AuthN requests*, *Logout requests*, and *Logout responses*) are now enabled by default when configuring [SAML authentication](web_interface/frontend_sections/users/authentication/saml.md) in *Users* > *Authentication*.
As a result, SP private key and SP certificate are now required for new SAML configurations unless the signing options are cleared.

Existing SAML configurations are not affected by the upgrade.

#### TLS verification for HTTP-based templates and media types

Templates and media types that connect to HTTPS endpoints now verify the endpoint's TLS certificate by default.

This change affects all cloud and API monitoring templates (e.g., *Claude API by HTTP*, *Cloudflare by HTTP*, *Kubernetes Cluster by HTTP*) and all webhook media types (e.g., *Slack*, *Jira*, *Telegram*).
You can change this behavior with the new `{$HTTP.TLS.VERIFY}` user macro that has been added to these templates and media types.
Set the macro value to `none` to disable verification, `peer` to verify only the certificate chain and expiration, or `full` for full verification.
For details, see the README file of each [HTTP template](config/templates_out_of_the_box/http.md) or [webhook](config/notifications/media/webhook.md).

When you upgrade Zabbix, templates and media types are not upgraded automatically.
This avoids overwriting any custom changes you have made.
To upgrade or add templates and media types manually, see the [template upgrade](config/templates_out_of_the_box.md#template-upgrade) instructions.

#### Template compatibility with Host Wizard

All out-of-the-box templates are now compatible with the [Host Wizard](config/hosts/host_wizard.md).
To upgrade them, see [Template upgrade](config/templates_out_of_the_box.md#template-upgrade).

#### Zabbix SELinux policy package

For version 10 of AlmaLinux, CentOS Stream, RHEL, Rocky Linux, and Oracle Linux, the existing `zabbix-selinux-policy` package now has a dependency on either `zabbix-selinux-policy-main` or `selinux-policy-targeted-extra`.
If you have existing `zabbix-selinux-policy` installation, no manual changes are required.
During package upgrade, `zabbix-selinux-policy-main` will be installed automatically.
If `selinux-policy-targeted-extra` is already installed, no additional package will be installed.

#### Concurrent processing of SNMPv1 and SNMPv2 checks

SNMPv1 and SNMPv2 asynchronous service checks are now processed concurrently by available discovery workers.

#### Deprecated macros dropped

The support for the following [built-in macros](appendix/macros/supported_by_location.md) has now been dropped:

| Dropped | Use instead |
| --- | --- |
| `{ACK.DATE}` | `{EVENT.UPDATE.DATE}` |
| `{ACK.MESSAGE}` | `{EVENT.UPDATE.MESSAGE}` |
| `{ACK.TIME}` | `{EVENT.UPDATE.TIME}` |
| `{EVENT.ACK.HISTORY}` | `{EVENT.UPDATE.HISTORY}` |
| `{HOSTNAME<1-9>}` | `{HOST.HOST}` |
| `{IPADDRESS<1-9>}` | `{HOST.IP}` |
| `{PROFILE.*}` | `{INVENTORY.*}` |
| `{TRIGGER.COMMENT}` | `{TRIGGER.DESCRIPTION}` |
| `{TRIGGER.KEY}` | `{ITEM.KEY}` |
| `{STATUS}` | `{TRIGGER.STATUS}` |
| `{USER.ALIAS}` | `{USER.USERNAME}` |

#### Deprecated Kubernetes templates

The Kubernetes [templates](config/templates_out_of_the_box/http.md) are deprecated and have been replaced by the *Kubernetes Cluster by HTTP* template.
The old templates are retained for backward compatibility with existing configurations.

#### Deprecated parameters for history storage providers

The following parameters have now been deprecated:

- Zabbix server configuration file: `HistoryStorageDateIndex`, `HistoryStorageURL`, and `HistoryStorageTypes`.
  Please use the new [`HistoryProvider`](concepts/server/server_params.md#historyprovider) parameter instead.
- Zabbix frontend configuration file: `$HISTORY`.
  Please use the new [`$HISTORY_PROVIDERS`](appendix/install/elastic_search_setup.md#configuring-zabbix-frontend) parameter instead.

Both new parameters let you choose the history storage provider: [Elasticsearch](appendix/install/elastic_search_setup.md#configuring-zabbix-server), [ClickHouse](appendix/install/clickhouse_setup.md#configuring-zabbix-server), or SQL (default).
Note that you cannot use these new and deprecated parameters together.

#### Removed JSON and XML validation from HTTP agent items

JSON and XML validation has been removed from the *Request body* field in [HTTP agent](config/items/itemtypes/http.md#configuration) items.
The field no longer checks whether the value is valid XML or JSON, and selecting *XML data* as the *Request body type* no longer requires the libxml2 library.

#### Disabled links hidden in monitored hosts

Disabled *Graphs*, *Dashboards*, and *Web* links are no longer displayed in the list of [monitored hosts](web_interface/frontend_sections/monitoring/hosts.md).

#### JSON data type

Zabbix now supports JSON as a [data type](config/items/item.md#configuration) for item values.
If you are using TimescaleDB, the new `history_json` hypertable (used to store JSON values) must be [configured manually](appendix/install/timescaledb.md#upgrading-timescaledb-schema).
Make sure to use the `postgresql/timescaledb/schema.sql` script of Zabbix 8.0: the script of Zabbix 7.4 completes without errors but does not configure the `history_json` hypertable.
If you are using Elasticsearch, the default value of the deprecated [`HistoryStorageTypes`](concepts/server/server_params.md#historystoragetypes) Zabbix server configuration parameter now includes `json`.

#### Removed radio button in the New tag filter form

The radio button that required choosing between *All tags* and *Tag list* when [creating a new tag filter](config/users_and_usergroups/usergroup.md#configuration) has been removed.

#### Item values displayed as HTML using iframes

Item data in the [Item history](web_interface/frontend_sections/dashboards/widgets/item_history.md) widget, when displayed as HTML-formatted text, is now isolated in iframes.

#### Autoresizing for configuration fields

Most configuration fields in the UI now automatically resize to fit their content.

#### Replaced frontend configuration variable

The `$ALLOW_HTTP_AUTH` variable has been replaced by the `$ZBX_FEATURE_FLAGS['http_auth_enabled']` feature flag in the [frontend configuration file](installation/frontend.md#install) (`zabbix.conf.php`).

#### Renamed maintenance period state

The [maintenance](web_interface/frontend_sections/data_collection/maintenance.md) period state has been renamed from *Approaching* to *Upcoming*.

#### Deprecated dashboard slideshow parameter

Support for the `slideshow=1` parameter will be removed.
New values for the `slideshow` parameter have been introduced to start and stop the slideshow:

- `slideshow=on` - start the slideshow;
- `slideshow=off` - stop the slideshow.

#### Global regular expressions

*Expression type* options have been renamed:

| Before | Now |
| --- | --- |
| *Character string included* | *Contains string* |
| *Any character string included* | *Contains any substring from list* |
| *Character string not included* | *Does not contain string* |
| *Result is TRUE* | *Matches regular expression* |
| *Result is FALSE* | *Does not match regular expression* |

#### Changed plugins for some Zabbix agent 2 items

Zabbix agent 2 now collects the following items using native built-in plugins instead of the ZabbixAsync plugin:

- `net.udp.listen` - UDP plugin;
- `system.boottime` - Boottime plugin;
- `system.localtime` - Localtime plugin.

As a result, the `Plugins.ZabbixAsync.System.Capacity` and `Plugins.ZabbixAsync.System.ForceActiveChecksOnStart` parameters no longer apply to these items.
Instead, they use the parameters of their new plugins or, if those are not set, the default plugin capacity and the global `ForceActiveChecksOnStart` value.
To keep a custom value, set it for the new plugin, for example:

```
Plugins.Boottime.System.ForceActiveChecksOnStart=1
```

See also: [Built-in plugins](concepts/agent2/builtin_plugins.md).
