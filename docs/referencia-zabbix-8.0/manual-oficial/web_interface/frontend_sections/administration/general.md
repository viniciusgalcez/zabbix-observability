<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/administration/general | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/administration/general> · Zabbix 8.0 · capturado em 2026-12-18

# General

#### Overview

The *Administration > General* section contains a number of subsections for setting frontend-related defaults and customizing Zabbix.

The list of available subsections appears upon clicking *General* in the *Administration* menu section.
It is also possible to switch between subsections by using the title dropdown in the upper-left corner.

#### GUI

This section provides customization of several frontend-related defaults.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/administration/general_gui.png)

Configuration parameters:

| Parameter | Description |
| --- | --- |
| *Default language* | Default language for users who have not specified a language in their profiles and guest users. For more information, see [Installation of additional frontend languages](../../locales.md). |
| *Default time zone* | Default [time zone](../../time_zone.md#overview) for users who have not specified a time zone in their profiles and guest users. |
| *Default theme* | Default theme for users who have not specified a theme in their profiles and guest users. |
| *Limit for search and filter results* | Maximum amount of elements (rows) that will be displayed in a web-interface list, for example, in *Data collection > Hosts*. *Note*: If set to, for example, '50', only the first 50 elements will be displayed in all affected frontend lists. If some list contains more than fifty elements, the indication of that will be the '+' sign in *"Displaying 1 to 50 of **50+** found"*. Also, if filtering is used and still there are more than 50 matches, only the first 50 will be displayed. Note that increasing the value of this parameter may lead to decreased performance and increased memory consumption on the web server side. |
| *Max number of columns and rows in overview tables* | Maximum number of columns and rows to display in the *Trigger overview* dashboard widget. The same limit applies to both columns and rows. If more rows and/or columns than shown exist, the system will display a warning at the bottom of the table: "Not all results are displayed. Please provide more specific search criteria." |
| *Max count of elements to show inside table cell* | For entries that are displayed in a single table cell, no more than configured here will be shown. |
| *Show warning if Zabbix server is down* | This parameter enables a warning message to be displayed in a browser window if the Zabbix server cannot be reached (possibly down). The message remains visible even if the user scrolls down the page. When hovered over, the message is temporarily hidden to reveal the contents underneath it. |
| *Working time* | This system-wide parameter defines working hours. In graphs, working time is displayed as a white background and non-working time is displayed as gray. See [Time period specification](../../../appendix/time_period.md) page for description of the time format. [User macros](../../../config/macros/user_macros.md) are supported. |
| *Show technical errors* | If checked, all registered users will be able to see technical errors (PHP/SQL). If unchecked, the information is only available to [Zabbix Super Admins](../users/user_list.md#users) and users belonging to the user groups with enabled [debug mode](../../debug_mode.md). |
| *Max history display period* | Maximum time period for which to display historical data in *Monitoring > Latest data*, host [web scenario](../monitoring/hosts/web.md) information in *Monitoring > Hosts*, and in the *Top items* dashboard widget. Allowed range: 24 hours (default) - 1 week. [Time suffixes](../../../appendix/suffixes.md), e.g., 1w (one week), 36h (36 hours), are supported. |
| *Time filter default period* | Time period to be used in graphs and dashboards by default. Allowed range: 1 minute - 10 years (default: 1 hour). [Time suffixes](../../../appendix/suffixes.md), e.g., 10m (ten minutes), 5w (five weeks), are supported. Note: when a user changes the time period while viewing a graph, this time period is stored as user preference, replacing the global default or a previous user selection. |
| *Max period for time selector* | Maximum available time period for graphs and dashboards. Users will not be able to visualize older data. Allowed range: 1 year - 10 years (default: 2 years). [Time suffixes](../../../appendix/suffixes.md), e.g., 1y (one year), 365w (365 weeks), are supported. |

#### Autoregistration

In this section, you can configure the encryption level for active agent autoregistration.

![adm\_autoreg2.png](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/administration/adm_autoreg2.png)

Parameters marked with an asterisk are mandatory.

Configuration parameters:

| Parameter | Description |
| --- | --- |
| *Encryption level* | Select one or both options for encryption level: **No encryption** - unencrypted connections are allowed **PSK** - TLS encrypted connections with a pre-shared key are allowed |
| *PSK identity* | Enter the pre-shared key identity string. This field is only available if 'PSK' is selected as *Encryption level*. Do not put sensitive information in the PSK identity, it is transmitted unencrypted over the network to inform a receiver which PSK to use. |
| *PSK* | Enter the pre-shared key (an even number of hexadecimal characters). Maximum length: 512 hex-digits (256-byte PSK) if Zabbix uses GnuTLS or OpenSSL library, 64 hex-digits (32-byte PSK) if Zabbix uses mbed TLS (PolarSSL) library. Example: 1f87b595725ac58dd977beef14b97461a7c1045b9a1c963065002c5473194952 This field is only available if 'PSK' is selected as *Encryption level*. |

See also: [Secure autoregistration](../../../discovery/auto_registration.md#secure-autoregistration)

#### Timeouts

In this section, it is possible to set global item-type timeouts and network timeouts.
All fields in this form are mandatory.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/administration/global_timeout.png)

| Parameter | | Description |
| --- | --- | --- |
| *Timeouts for item types* | | How many seconds Zabbix should wait before aborting the check (based on its type). For additional details and limitations, see [item timeout](../../../config/items/item.md#item-timeout). Allowed range: 1 - 600s (default: 3s; default for [browser](../../../config/items/itemtypes/browser.md) items: 60s). [Time suffixes](../../../appendix/suffixes.md#time-suffixes), e.g., 30s, 1m, and [user macros](../../../config/macros/user_macros.md) are supported.  Note that proxy-level [timeouts](../../../concepts/proxy/distributed_monitoring.md#adding-proxies), if configured, override these global settings. Furthermore, if timeouts for specific [items](../../../config/items/item.md#configuration) are configured, they override both global and proxy settings. |
| *Network timeouts for UI* | | |
|  | *Communication* | How many seconds to wait before closing an idle socket (if a connection to Zabbix server has been established earlier, but frontend cannot finish data reading/sending operation during this time, the connection will be dropped). Allowed range: 1 - 300s (default: 3s). |
| *Connection* | How many seconds to wait before stopping an attempt to connect to Zabbix server. Allowed range: 1 - 30s (default: 3s). |
| *Media type test* | How many seconds to wait for a response when testing a media type. Allowed range: 1 - 300s (default: 65s). |
| *Script execution* | How many seconds to wait for a response when executing a script. Allowed range: 1 - 300s (default: 60s). This timeout is for the entire script execution chain, which can be of various length. For example, if the script is executed on the agent, it is a roundtrip through server (possibly also proxy) to the agent and back. For scripts that are executed on the agent, the [server](../../../concepts/server/server_params.md#timeout) or [proxy](../../../concepts/proxy/proxy_params.md#timeout) timeout applies. For scripts that are executed on an active agent only, it is likely that the default server/proxy timeout must be raised. The server/proxy timeout must be higher than the active check refresh frequency; otherwise, the server/proxy timeout may be exceeded before the active agent even receives the script. See also: [Script timeout](../alerts/scripts.md#script-timeout-on-zabbix-serverproxy). |
| *Item test* | How many seconds to wait for returned data when testing an item. Allowed range: 1 - 600s (default: 60s). |
| *Scheduled report test* | How many seconds to wait for returned data when testing a scheduled report. Allowed range: 1 - 300s (default: 60s). |

#### Images

The Images section displays all the images available in Zabbix.
Images are stored in the database.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/administration/general_images.png)

The *Type* dropdown allows you to switch between icon and background images:

- Icons are used to display [network map](../../../config/visualization/maps/map.md) elements.
- Backgrounds are used as background images of network maps.

**Adding image**

You can add your own image by clicking the *Create icon* or *Create background* button in the upper-right corner.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/administration/general_img_upload.png)

Image attributes:

| Parameter | Description |
| --- | --- |
| *Name* | Unique name of an image. |
| *Upload* | Select the file (PNG, JPEG, GIF, or WebP) from a local system to be uploaded to Zabbix. *Note* that it may be possible to upload other formats that will be converted to PNG during upload. GD library is used for image processing, therefore formats that are supported depend on the library version used (2.0.28 or higher is required by Zabbix). |

Maximum size of the upload file is limited by the value of `ZBX_MAX_IMAGE_SIZE` that is 1024x1024 bytes or 1 MB.

The upload of an image may fail if the image size is close to 1 MB and the `max_allowed_packet` MySQL configuration parameter is at a default of 1MB.
In this case, increase the [`max_allowed_packet`](http://dev.mysql.com/doc/refman/5.5/en/server-system-variables.html#sysvar-max-allowed-packet) parameter.

#### Icon mapping

This section allows creating the mapping of certain hosts with certain icons.
Host inventory field information is used to create the mapping.

The mappings can then be used in [network map configuration](../../../config/visualization/maps/map.md) to assign appropriate icons to matching hosts automatically.

To create a new icon map, click *Create icon map* in the upper-right corner.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/administration/general_icon_map.png)

Configuration parameters:

| Parameter | Description |
| --- | --- |
| *Name* | Unique name of icon map. |
| *Mappings* | A list of mappings. The order of mappings determines which one will have priority. You can move mappings up and down the list with drag-and-drop. |
| *Inventory field* | Host inventory field that will be looked into to seek a match. |
| *Expression* | Regular expression describing the match. Using a [global regular expression](../../../config/regular_expressions.md#global-regular-expressions) in icon mapping has been deprecated since Zabbix 8.0.2. |
| *Icon* | Icon to use if a match for the expression is found. |
| *Default* | Default icon to use. |

#### Regular expressions

This section allows creating global regular expressions that can be used in several places in the frontend.
See [Regular expressions](../../../config/regular_expressions.md) section for details.

#### Trigger displaying options

This section allows customizing how trigger state is displayed in the frontend and [trigger severity](../../../config/triggers/best_practices/severity.md) names and colors.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/administration/general_triggers.png)

| Parameter | Description |
| --- | --- |
| *Use custom event status colors* | Checking this parameter turns on the customization of colors for acknowledged/unacknowledged problems. |
| *Unacknowledged PROBLEM events*, *Acknowledged PROBLEM events*, *Unacknowledged RESOLVED events*, *Acknowledged RESOLVED events* | Enter new color code or click the color to select a new one from the provided palette. If *blinking* checkbox is marked, triggers will blink for some time upon the change of state to become more visible. |
| *Display OK triggers for* | Time period for displaying OK triggers. Allowed range: 0 - 24 hours. [Time suffixes](../../../appendix/suffixes.md), e.g., 5m, 2h, 1d, are supported. |
| *On status change triggers blink for* | Length of trigger blinking. Allowed range: 0 - 24 hours. [Time suffixes](../../../appendix/suffixes.md), e.g., 5m, 2h, 1d, are supported. |
| *Not classified*, *Information*, *Warning*, *Average*, *High*, *Disaster* | Custom severity names and/or colors to display instead of system default. Enter new color code or click the color to select a new one from the provided palette.  Note that custom severity names entered here will be used in all locales. If you need to translate them to other languages for certain users, see [Customizing trigger severities](../../../config/triggers/best_practices/severity.md#overview) page. |

#### Geographical maps

This section allows selecting geographical map tile service provider and configuring service provider settings for the Geomap [dashboard widget](../dashboards/widgets/geomap.md).
To provide visualization using the geographical maps, Zabbix uses open-source JavaScript interactive maps library Leaflet.
Please note that Zabbix has no control over the quality of images provided by third-party tile providers, including the predefined tile providers.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/administration/geo_maps.png)

| Parameter | Description |
| --- | --- |
| Tile provider | Select one of the available tile service providers or select *Other* to add another tile provider or self-hosted tiles (see [Using a custom tile service provider](#using-a-custom-tile-service-provider)). |
| Tile URL | The URL template (up to 2048 characters) for loading and displaying the tile layer on geographical maps. This field is editable only if *Tile provider* is set to *Other*.  The following placeholders are supported: *{s}* represents one of the available subdomains; *{z}* represents zoom level parameter in the URL; *{x}* and *{y}* represent tile coordinates; *{r}* can be used to add "@2x" to the URL to load retina tiles.  Example: `https://{s}.example.com/{z}/{x}/{y}{r}.png` |
| Attribution text | Tile provider attribution text to be displayed in a small text box on the map. This field is visible only if *Tile provider* is set to *Other*. |
| Max zoom level | Maximum zoom level of the map. This field is editable only if *Tile provider* is set to *Other*. |

##### Using a custom tile service provider

The Geomap widget is capable to load raster tile images from a custom self-hosted or a third-party tile provider service.
To use a custom third-party tile provider service or a self-hosted tile folder or server, select *Other* in the *Tile provider* field and specify the custom URL in the *Tile URL* field using proper placeholders.

#### Modules

This section allows you to administer custom, as well as built-in [frontend modules](../../../extensions/frontendmodules.md).

If the `$ZBX_FEATURE_FLAGS['modules_config_enabled']` feature flag is set to `false` in the [frontend configuration file](../../../installation/frontend.md#frontend-configuration-file), access to this section is disabled.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/administration/general_modules.png)

Click *Scan directory* to register/unregister any custom modules.
Registered modules will appear in the list; unregistered modules will be removed from the list.

Click the module status in the list to enable/disable a module.
You may also mass enable/disable modules by selecting them in the list and then clicking the *Enable/Disable* buttons below the list.

Click the module name in the list to view its [details](https://www.zabbix.com/documentation/current/en/devel/modules/file_structure/manifest) in a pop-up window.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/administration/general_modules_details.png)

Module status can also be updated in the module details pop-up window; to do this, mark/unmark the *Enabled* checkbox and then click *Update*.

You may filter modules by name or status (enabled/disabled).

#### Connectors

This section allows you to configure connectors for Zabbix data [streaming to external systems](../../../config/export/streaming.md) over HTTP.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/administration/general_connectors.png)

Click *Create connector* to configure a new [connector](../../../config/export/streaming.md#configuration).

You may filter connectors by name or status (enabled/disabled).
Click the connector status in the list to enable/disable a connector.
You may also mass enable/disable connectors by selecting them in the list and then clicking the *Enable/Disable* buttons below the list.

#### APM

This section lets you specify the telemetry data source, that is, the database that holds telemetry data (traces, metrics, and logs).
Telemetry data is used for application performance monitoring ([APM](../apm.md)), which helps you see how requests flow through your applications and services, measure their performance, and find the cause of slow or failed operations.

The telemetry data source must support [OpenTelemetry](https://opentelemetry.io/docs/what-is-opentelemetry/).

The telemetry data source specified in this section (before Zabbix 8.0.1, in the *Administration* > *Data Source* section) is called the global data source, because it is shared by Zabbix server, proxy, and frontend.
However, you can override it for any of these components by specifying a different telemetry data source in the [server](../../../concepts/server/server_params.md#telemetryprovider), [proxy](../../../concepts/proxy/proxy_params.md#telemetryprovider), or [frontend](../../frontend_conf_params.md#telemetryproviders) configuration.

The [telemetry query](../../../config/items/itemtypes/telemetry_query.md) item queries this data source, unless a different one is specified in the component configuration.

For an example of setting up the telemetry data source, see [Monitor application performance using OpenTelemetry](../../../installation/guides/more/monitor_opentelemetry.md#step-1-set-up-clickhouse).

To specify the global data source, mark the *Enable global data source* checkbox and fill in the parameters described below.
Before saving, you can click *Test* to check the connection to this data source (requires the [php-curl](../../../installation/requirements.md#frontend) extension).

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/administration/apm.png)

| Parameter | Description |
| --- | --- |
| *Database type* | The database type is hardcoded to *ClickHouse* and cannot be changed. See also: [Requirements](../../../installation/requirements.md#thirdparty-external-surrounding-software) and [ClickHouse setup](../../../appendix/install/clickhouse_setup.md). |
| *URL* | Enter the HTTP or HTTPS URL used to connect to the database. |
| *Authentication* | Select the authentication method used to log in to the database: *Username and password* or *None*. |
| *Username* | Specify the username used to log in to the database. This parameter is available if *Authentication* is set to *Username and password*. |
| *Password* | Specify the password used to log in to the database, or leave empty if the database user has no password. The password is reset when you change the URL. This parameter is available if *Authentication* is set to *Username and password*. |
| *Database* | Enter the name of the database that holds the telemetry data. If left empty, Zabbix uses the default database configured in ClickHouse for the user. |
| *Verify server certificate* | Mark the checkbox to verify the server certificate. If marked, the related TLS options must be set in the [server](../../../concepts/server/server_params.md#telemetryprovider), [proxy](../../../concepts/proxy/proxy_params.md#telemetryprovider), or [frontend](../../frontend_conf_params.md#telemetryproviders) configuration. This parameter is available if *URL* contains an HTTPS URL. |
| *Verify hostname* | Mark the checkbox to verify that the hostname in *URL* matches the hostname in the server certificate. If marked, the related TLS options must be set in the [server](../../../concepts/server/server_params.md#telemetryprovider), [proxy](../../../concepts/proxy/proxy_params.md#telemetryprovider), or [frontend](../../frontend_conf_params.md#telemetryproviders) configuration. This parameter is available if *URL* contains an HTTPS URL. |

#### Other

This section allows configuring miscellaneous other frontend parameters.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/administration/general_other.png)

| Parameter | Description |
| --- | --- |
| *Frontend URL* | URL (up to 2048 characters) to Zabbix web interface. This parameter is used by Zabbix web service for communication with frontend and should be specified to enable scheduled reports. |
| *Group for discovered hosts* | Hosts discovered by [network discovery](../../../discovery/network_discovery.md) and [agent autoregistration](../../../discovery/auto_registration.md) will be automatically placed in the host group, selected here. |
| *Default host inventory mode* | Default [mode](../../../config/hosts/inventory.md) for host inventory. It will be followed whenever a new host or host prototype is created by server or frontend unless overridden during host discovery/autoregistration by the *Set host inventory mode* operation. |
| *User group for database down message* | User group for sending the database down alarm message. Zabbix server depends on the availability of the backend database. It cannot work without a database. If the database is down, selected users can be notified by Zabbix. Notifications will be sent to the user group set here using the enabled user media entries. Notifications are transmitted using the following [media types](../../../config/notifications/media.md) (when enabled): email; SMS; custom alert scripts. Even if a webhook media entry is configured and enabled, it will not trigger notifications.  Zabbix server will not stop; it will wait until the database is back again to continue processing. Notification consists of the following content: `[MySQL|PostgreSQL] database <DB Name> [on <DB Host>:<DB Port>] is not available: <error message depending on the type of DBMS (database)>` <DB Host> is not added to the message if it is defined as an empty value and <DB Port> is not added if it is the default value ("0"). The alert manager (a special Zabbix server process) tries to establish a new connection to the database every 10 seconds. If the database is still down the alert manager repeats sending alerts, but not more often than every 15 minutes. |
| *Log unmatched SNMP traps* | Log [SNMP traps](../../../config/items/itemtypes/snmptrap.md) that were not assigned as a value to any item. Unmatched traps are written to the log file of the Zabbix server or proxy that processed them. Changes to the parameter take effect after the next configuration cache update. |

##### Authorization

| Parameter | Description |
| --- | --- |
| *Login attempts* | Number of unsuccessful login attempts before the possibility to log in gets blocked. |
| *Login blocking interval* | Period of time for which logging in will be prohibited when *Login attempts* limit is exceeded. Allowed range: 30 - 3600 seconds. [Time suffixes](../../../appendix/suffixes.md), e.g., 90s, 5m, 1h, are supported. |

##### Storage of secrets

| Parameter | Description |
| --- | --- |
| *Vault provider* | Select the secret management software for storing [user macro](../../../config/macros/user_macros.md#configuration) values - *HashiCorp Vault* (default) or *CyberArk Vault*. |
| *Resolve secret vault macros by* | Resolve secret vault macros by: **Zabbix server** - secrets are retrieved by Zabbix server and forwarded to proxies when needed (default); **Zabbix server and proxy** - secrets are retrieved by both Zabbix server and proxies, allowing them to resolve macros independently. |

See also: [Storage of secrets](../../../security/secrets.md).

##### Security

| Parameter | Description |
| --- | --- |
| *Validate URI schemes* | Unmark this checkbox to disable URI scheme validation (enabled by default). If marked, you can specify a comma-separated list of allowed URI schemes (default: http,https,ftp,file,mailto,tel,ssh). Applies to all fields in the frontend where URIs are used (for example, map element URLs). |
| *Use X-Frame-Options HTTP header* | Unmark this checkbox to disable the HTTP X-Frame-options header (not recommended). If marked, you can specify the value of the HTTP X-Frame-options header. Supported values: **SAMEORIGIN** (default) or **'self'** (must be single-quoted) - the page can only be displayed in a frame on the same origin as the page itself; **DENY** or **'none'** (must be single-quoted) - the page cannot be displayed in a frame, regardless of the site attempting to do so; **a string of space-separated hostnames**; adding **'self'** (must be single-quoted) to the list allows the page to be displayed in a frame on the same origin as the page itself. Note that using **'self'** or **'none'** without single quotes will result in them being regarded as hostnames. |
| *Use iframe sandboxing* | Unmark this checkbox to disable putting the retrieved URL content into sandbox (not recommended). If marked, you can specify the iframe sandboxing exceptions; unspecified restrictions will still be applied. If this field is empty, all sandbox attribute restrictions apply. For more information, see the description of the [`sandbox`](https://www.w3.org/TR/2010/WD-html5-20100624/the-iframe-element.html#attr-iframe-sandbox) attribute. |
