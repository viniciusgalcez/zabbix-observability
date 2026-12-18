<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/dashboards/widgets/url | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/dashboards/widgets/url> · Zabbix 8.0 · capturado em 2026-12-18

# URL

#### Overview

The *URL* widget displays the content retrieved from a URL.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/dashboards/widgets/url_overview.png)

#### Configuration

To configure, select *URL* as type:

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/dashboards/widgets/url.png)

In addition to the parameters that are [common](../widgets.md#common-parameters)
for all widgets, you may set the following specific options:

|  |  |
| --- | --- |
| *URL* | Enter the URL to display (up to 2048 characters). External URLs must start with `http://` or `https://`. Internal URLs support relative paths (for example, `zabbix.php?action=report.status`). `{HOST.*}` macros are supported. |
| *Override host* | Select a compatible widget or the dashboard [host selector](../../../time_period_selector.md#host-selector) as the [data source](../widgets.md#dynamic-parameters) for hosts. This parameter is not available when configuring the widget on a [template dashboard](../../../../config/templates/template.md#adding-dashboards). |

Browsers might not load an HTTP page configured in the widget if Zabbix frontend is accessed over HTTPS.
Also, you may need to modify the [X-Frame-Options HTTP response header](../../../../security/web_server.md#set-xframeoptions-http-response-header) to display content external to Zabbix frontend.
