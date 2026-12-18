<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/data_collection/templates/web | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/data_collection/templates/web> · Zabbix 8.0 · capturado em 2026-12-18

# Web scenarios

#### Overview

The [web scenario](../../../../web_monitoring.md) list for a template can be accessed from *Data collection* > *Templates* by clicking *Web* for the respective template.

A list of existing web scenarios is displayed.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/template_web_scenarios.png)

Displayed data:

| Column | Description |
| --- | --- |
| *Name* | Name of the web scenario. Clicking the web scenario name opens the [web scenario configuration form](../../../../web_monitoring.md#configuring-a-web-scenario). If the web scenario is inherited from another template, the template name is displayed before the web scenario name as a gray link. Clicking the template link opens the web scenario list on that template level. |
| *Number of steps* | The number of steps the scenario contains. |
| *Update interval* | How often the scenario is performed. |
| *Attempts* | How many attempts for executing web scenario steps are performed. |
| *Authentication* | Authentication method is displayed - Basic, NTLM, Kerberos, Digest, or None. |
| *HTTP proxy* | Displays HTTP proxy or 'No' if not used. |
| *Status* | Web scenario status is displayed - *Enabled* or *Disabled*. By clicking the status you can change it. |
| *Tags* | Web scenario tags are displayed. Up to three tags (name:value pairs) can be displayed. If there are more tags, a "..." link is displayed that allows all tags to be viewed on mouseover. |

To configure a new web scenario, click the *Create web scenario*
button at the upper-right corner.

##### Mass editing options

Buttons below the list offer some mass-editing options:

- *Enable* - change the scenario status to *Enabled*
- *Disable* - change the scenario status to *Disabled*
- *Delete* - delete the web scenarios

To use these options, mark the checkboxes before the respective web
scenarios, then click the required button.

##### Using filter

You can use the filter to display only the scenarios you are interested
in. For better search performance, data is searched with macros
unresolved.

The *Filter* link is available above the list of web scenarios. If you
click it, a filter becomes available where you can filter scenarios
by template group, template, status and tags.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/template_web_scenario_filter.png)
