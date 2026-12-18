<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/settings/object | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/settings/object> · Zabbix 8.0 · capturado em 2026-12-18

# Settings object

The following objects are directly related to the `settings` API.

### Settings

The settings object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| default\_lang | string | System language by default.  Default: `en_US`. |
| default\_timezone | string | System time zone by default.  Default: `system` - system default.  For the full list of supported time zones please refer to [PHP documentation](https://www.php.net/manual/en/timezones.php). |
| default\_theme | string | Default theme.  Possible values: `blue-theme` - *(default)* Blue; `blue-classic-theme` - Blue (classic); `dark-theme` - Dark; `dark-blue-theme` - Dark blue; `dark-classic-theme` - Dark (classic); `hc-light` - High-contrast light; `hc-dark` - High-contrast dark. |
| search\_limit | integer | Limit for search and filter results.  Default: 1000. |
| max\_overview\_table\_size | integer | Max number of columns and rows in Data overview and Trigger overview dashboard widgets.  Default: 50. |
| max\_in\_table | integer | Max count of elements to show inside table cell.  Default: 50. |
| server\_check\_interval | integer | Show warning if Zabbix server is down.  Possible values: 0 - Do not show warning; 10 - *(default)* Show warning. |
| work\_period | string | Working time.  Default: 1-5,09:00-18:00. |
| show\_technical\_errors | integer | Show technical errors (PHP/SQL) to non-Super admin users and to users that are not part of user groups with debug mode enabled.  Possible values: 0 - *(default)* Do not technical errors; 1 - Show technical errors. |
| history\_period | string | Max period to display history data in Latest data, Web, and Data overview dashboard widgets. Accepts a number of seconds (e.g., `1`, `60`, `300`), or a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`, `2h`, `1d`).  Default: 24h. |
| period\_default | string | Time filter default period. Accepts a number of seconds (e.g., `1`, `60`, `300`), or a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`, `2h`, `1d`, `1M`, `1y`), including support for months and years.  Default: 1h. |
| max\_period | string | Max period for time filter. Accepts a number of seconds (e.g., `1`, `60`, `300`), or a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`, `2h`, `1d`, `1M`, `1y`), including support for months and years.  Default: 2y. |
| severity\_color\_0 | string | Color for "Not classified" severity as a hexadecimal color code.  Default: 97AAB3. |
| severity\_color\_1 | string | Color for "Information" severity as a hexadecimal color code.  Default: 7499FF. |
| severity\_color\_2 | string | Color for "Warning" severity as a hexadecimal color code.  Default: FFC859. |
| severity\_color\_3 | string | Color for "Average" severity as a hexadecimal color code.  Default: FFA059. |
| severity\_color\_4 | string | Color for "High" severity as a hexadecimal color code.  Default: E97659. |
| severity\_color\_5 | string | Color for "Disaster" severity as a hexadecimal color code.  Default: E45959. |
| severity\_name\_0 | string | Name for "Not classified" severity.  Default: Not classified. |
| severity\_name\_1 | string | Name for "Information" severity.  Default: Information. |
| severity\_name\_2 | string | Name for "Warning" severity.  Default: Warning. |
| severity\_name\_3 | string | Name for "Average" severity.  Default: Average. |
| severity\_name\_4 | string | Name for "High" severity.  Default: High. |
| severity\_name\_5 | string | Name for "Disaster" severity.  Default: Disaster. |
| custom\_color | integer | Use custom event status colors.  Possible values: 0 - *(default)* Do not use custom event status colors; 1 - Use custom event status colors. |
| ok\_period | string | Display OK triggers period. Accepts a number of seconds (e.g., `1`, `60`, `300`), or a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`, `2h`).  Default: 5m. |
| blink\_period | string | Blink period on change of trigger state. Accepts a number of seconds (e.g., `1`, `60`, `300`), or a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`, `2h`).  Default: 2m. |
| problem\_unack\_color | string | Color for unacknowledged PROBLEM events as a hexadecimal color code.  Default: CC0000. |
| problem\_ack\_color | string | Color for acknowledged PROBLEM events as a hexadecimal color code.  Default: CC0000. |
| ok\_unack\_color | string | Color for unacknowledged RESOLVED events as a hexadecimal color code.  Default: 009900. |
| ok\_ack\_color | string | Color for acknowledged RESOLVED events as a hexadecimal color code.  Default: 009900. |
| problem\_unack\_style | integer | Blinking for unacknowledged PROBLEM events.  Possible values: 0 - Do not show blinking; 1 - *(default)* Show blinking. |
| problem\_ack\_style | integer | Blinking for acknowledged PROBLEM events.  Possible values: 0 - Do not show blinking; 1 - *(default)* Show blinking. |
| ok\_unack\_style | integer | Blinking for unacknowledged RESOLVED events.  Possible values: 0 - Do not show blinking; 1 - *(default)* Show blinking. |
| ok\_ack\_style | integer | Blinking for acknowledged RESOLVED events.  Possible values: 0 - Do not show blinking; 1 - *(default)* Show blinking. |
| url | string | Frontend URL. |
| discovery\_groupid | ID | ID of the host group to which will be automatically placed discovered hosts. |
| default\_inventory\_mode | integer | Default host inventory mode.  Possible values: -1 - *(default)* Disabled; 0 - Manual; 1 - Automatic. |
| alert\_usrgrpid | ID | ID of the user group to which the database down alarm message will be sent.  If set to "0", the alarm message will not be sent. |
| snmptrap\_logging | integer | Log unmatched SNMP traps.  Possible values: 0 - Do not log unmatched SNMP traps; 1 - *(default)* Log unmatched SNMP traps. |
| login\_attempts | integer | Number of failed login attempts after which login form will be blocked.  Default: 5. |
| login\_block | string | Time interval during which login form will be blocked if number of failed login attempts exceeds defined in login\_attempts field. Accepts a number of seconds (e.g., `1`, `60`), or a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`).  Default: 30s. |
| validate\_uri\_schemes | integer | Validate URI schemes.  Possible values: 0 - Do not validate; 1 - *(default)* Validate. |
| uri\_valid\_schemes | string | Valid URI schemes.  Default: http,https,ftp,file,mailto,tel,ssh. |
| x\_frame\_options | string | X-Frame-Options HTTP header.  Default: SAMEORIGIN. |
| iframe\_sandboxing\_enabled | integer | Use iframe sandboxing.  Possible values: 0 - Do not use; 1 - *(default)* Use. |
| iframe\_sandboxing\_exceptions | string | Iframe sandboxing exceptions. |
| connect\_timeout | string | Connection timeout with Zabbix server.  Possible values range: 1-30s.  Default: 3s.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| socket\_timeout | string | Network default timeout.  Possible values range: 1-300s.  Default: 3s.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| media\_type\_test\_timeout | string | Network timeout for media type test.  Possible values range: 1-300s.  Default: 65s.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| item\_test\_timeout | string | Network timeout for item tests.  Possible value range: 1-600s.  Default: 60s.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| script\_timeout | string | Network timeout for script execution.  Possible values range: 1-300s.  Default: 60s.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| report\_test\_timeout | string | Network timeout for scheduled report test.  Possible values range: 1-300s.  Default: 60s.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| device\_link\_timeout | string | Timeout for adding a mobile device for use with [Zabbix mobile app](https://www.zabbix.com/documentation/current/en/app); applies to communication between the Zabbix API and bridge adapter.  Possible values range: 1-300s.  Default: 60s.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| auditlog\_enabled | integer | Whether to enable audit logging.  Possible values: 0 - Disable; 1 - *(default)* Enable. |
| auditlog\_mode | integer | Whether to enable audit logging of low-level discovery, network discovery and autoregistration activities performed by the server (System user).  Possible values: 0 - Disable; 1 - *(default)* Enable. |
| ha\_failover\_delay | string | Failover delay in seconds.  Default: 1m.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| geomaps\_tile\_provider | string | Geomap tile provider.  Possible values: `OpenStreetMap.Mapnik` - *(default)* OpenStreetMap Mapnik; `OpenTopoMap` - OpenTopoMap; `Stamen.TonerLite` - Stamen Toner Lite; `Stamen.Terrain` - Stamen Terrain; `USGS.USTopo` - USGS US Topo; `USGS.USImagery` - USGS US Imagery.  Supports empty string to specify custom values of `geomaps_tile_url`, `geomaps_max_zoom` and `geomaps_attribution`. |
| geomaps\_tile\_url | string | Geomap tile URL.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `geomaps_tile_provider` is set to empty string |
| geomaps\_max\_zoom | integer | Geomap max zoom level.  Possible values: 0-30.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `geomaps_tile_provider` is set to empty string |
| geomaps\_attribution | string | Geomap attribution text.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `geomaps_tile_provider` is set to empty string |
| vault\_provider | integer | Vault provider.  Possible values: 0 - *(default)* HashiCorp Vault; 1 - CyberArk Vault. |
| proxy\_secrets\_provider | integer | Resolve secret macro values by:  Possible values: 0 - *(default)* server only; 1 - server and proxies independently. |
| timeout\_zabbix\_agent | string | Spend no more than `timeout_*` seconds on processing. Accepts a number of seconds (e.g., `1`, `60`, `300`), or a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`). Also accepts user macros.  Possible values range: 1-600s.  Default: 3s. Default for `timeout_browser`: 60s.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| timeout\_simple\_check |
| timeout\_snmp\_agent |
| timeout\_external\_check |
| timeout\_db\_monitor |
| timeout\_http\_agent |
| timeout\_ssh\_agent |
| timeout\_telnet\_agent |
| timeout\_script |
| timeout\_browser |
| timeout\_telemetry\_query |
| apm\_global\_db | object | [Global data source](#global-data-source) configuration. |

#### Global data source

The global data source object has the following properties:

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| status | integer | Global data source status.  Possible values: `0` - *(default)* not configured; `1` - configured. |
| url | string | URL used to connect to the data source.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if user updates `status` to `1` (configured) |
| authentication\_type | integer | Type of authentication.  Possible values: `0` - *(default)* using a username and password; `1` - no authentication used. |
| username | string | Username used to log in to the data source.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `status` is set to `1` (configured) and `authentication_type` is set to `0` (username and password) - *required* if user updates `status` to `1` (configured) or `authentication_type` to `0` (username and password) |
| password | string | Password used to log in to the data source.  The value of this parameter can be empty.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `status` is set to `1` (configured) and `authentication_type` is set to `0` (username and password) - *required* if user updates `status` to `1` (configured) or `status` is set to `1` and user updates `authentication_type` to `0` (username and password), or `authentication_type` is set to `0` and user updates `url` |
| db | string | Database name.  The value of this parameter can be empty.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `status` is set to `1` (configured) |
| ssl\_verify\_peer | integer | Verify server certificate.  Possible values: `0` - *(default)* disabled; `1` - enabled.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `status` is set to `1` (configured) and `url` uses the `https://` scheme |
| ssl\_verify\_host | integer | Verify host.  Possible values: `0` - disabled; `1` - *(default)* enabled.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `status` is set to `1` (configured), `url` uses the `https://` scheme, and `ssl_verify_peer` is set to `1` (enabled) |
