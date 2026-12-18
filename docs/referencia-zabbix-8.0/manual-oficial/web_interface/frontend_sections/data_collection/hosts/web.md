<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/data_collection/hosts/web | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/data_collection/hosts/web> · Zabbix 8.0 · capturado em 2026-12-18

# Web scenarios

#### Overview

The [web scenario](../../../../web_monitoring.md) list for a host can be accessed from *Data collection* > *Hosts*
by clicking *Web* for the respective host.

A list of existing web scenarios is displayed.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/web_scenarios.png)

Displayed data:

| Column | Description |
| --- | --- |
| *Name* | Name of the web scenario. Clicking the web scenario name opens the [web scenario configuration form](../../../../web_monitoring.md#configuring-a-web-scenario). If the host web scenario belongs to a template, the template name is displayed before the web scenario name as a gray link. Clicking the template link will open the web scenario list on the template level. |
| *Number of steps* | The number of steps the scenario contains. |
| *Update interval* | How often the scenario is performed. |
| *Attempts* | How many attempts for executing web scenario steps are performed. |
| *Authentication* | Authentication method is displayed - Basic, NTLM, Kerberos, Digest, or None. |
| *HTTP proxy* | Displays HTTP proxy or 'No' if not used. |
| *Status* | Web scenario status is displayed - *Enabled* or *Disabled*. By clicking the status you can change it. |
| *Tags* | Web scenario tags are displayed. Up to three tags (name:value pairs) can be displayed. If there are more tags, a "..." link is displayed that allows all tags to be viewed on mouseover. |
| *Info* | If everything is working correctly, no icon is displayed in this column. In case of errors, a square icon with the letter "i" is displayed. Hover over the icon to see a tooltip with the error description. |

To configure a new web scenario, click the *Create web scenario* button at the upper-right corner.

##### Mass editing options

Buttons below the list offer some mass-editing options:

- *Enable* - change the scenario status to *Enabled*
- *Disable* - change the scenario status to *Disabled*
- *Clear history and trends* - clear history and trend data for the scenarios
- *Delete* - delete the web scenarios

To use these options, mark the checkboxes before the respective web
scenarios, then click the required button.

##### Using filter

You can use the filter to display only the scenarios you are interested
in. For better search performance, data is searched with macros
unresolved.

The *Filter* link is available above the list of web scenarios.
Clicking it will open a filter where you can specify the desired filtering criteria.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/web_scenario_filter.png)

| Parameter | Description |
| --- | --- |
| *Host groups* | Filter by one or more host groups. Specifying a parent host group implicitly selects all nested host groups. |
| *Hosts* | Filter by one or more hosts. If host groups are already selected above, host selection is limited to those groups. |
| *Status* | Filter by web scenario status. |
| *Tags* | Filter by web scenario tag name and value. It is possible to include as well as exclude specific tags and tag values. Several conditions can be set. Tag name matching is always case-sensitive.  There are several operators available for each condition: **Exists** - include the specified tag names; **Equals** - include the specified tag names and values (case-sensitive); **Contains** - include the specified tag names where the tag values contain the entered string (substring match, case-insensitive); **Does not exist** - exclude the specified tag names; **Does not equal** - exclude the specified tag names and values (case-sensitive); **Does not contain** - exclude the specified tag names where the tag values contain the entered string (substring match, case-insensitive).  There are two calculation types for conditions: **And/Or** - all conditions must be met, conditions having the same tag name will be grouped by the Or condition; **Or** - enough if one condition is met. |
