<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/templatedashboard/object | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/templatedashboard/object> · Zabbix 8.0 · capturado em 2026-12-18

# Template dashboard object

The following objects are directly related to the `templatedashboard`
API.

### Template dashboard

The template dashboard object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| dashboardid | ID | ID of the template dashboard.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* - *required* for update operations |
| name | string | Name of the template dashboard.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations |
| templateid | ID | ID of the template the dashboard belongs to.  [Property behavior](../../reference_commentary.md#property-behavior): - *constant* - *required* for create operations |
| display\_period | integer | Default slideshow interval (in seconds).  Possible values: 10, 30, 60, 120, 600, 1800, 3600.  Default: 30. |
| auto\_start | integer | Auto start slideshow.  Possible values: 0 - do not auto start slideshow; 1 - *(default)* auto start slideshow. |
| uuid | string | Universal unique identifier, used for linking imported template dashboards to already existing ones. Auto-generated, if not given. |

### Template dashboard page

The template dashboard page object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| dashboard\_pageid | ID | ID of the dashboard page.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| name | string | Dashboard page name.  Default: empty string. |
| display\_period | integer | Dashboard slideshow interval (in seconds).  Possible values: 0, 10, 30, 60, 120, 600, 1800, 3600.  Default: 0 (will use the default slideshow interval). |
| widgets | array | Array of the [template dashboard widget](object.md#template-dashboard-widget) objects. |

#### Template dashboard widget

The template dashboard widget object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| widgetid | ID | ID of the dashboard widget.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| type | string | Type of the dashboard widget.  Possible values: actionlog - Action log; clock - Clock; discovery - Discovery status; favgraphs - Favorite graphs; favmaps - Favorite maps; gauge - Gauge; graph - Graph (classic); graphprototype - Graph prototype; honeycomb - Honeycomb; hostavail - Host availability; hostcard - Host card; hostnavigator - Host navigator; itemcard - Item card; itemnavigator - Item navigator; item - Item value; map - Map; navtree - Map Navigation Tree; piechart - Pie chart; plaintext - Plain text; problemhosts - Problem hosts; problems - Problems; problemsbysv - Problems by severity; scatterplot - Scatter plot; slareport - SLA report; svggraph - Graph; systeminfo - System information; tophosts - Top hosts; topitems - Top items; toptriggers - Top triggers; trigover - Trigger overview; url - URL; web - Web monitoring.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| name | string | Custom widget name. |
| x | integer | A horizontal position from the left side of the dashboard.  Possible values range from 0 to 71. |
| y | integer | A vertical position from the top of the dashboard.  Possible values range from 0 to 63. |
| width | integer | The widget width.  Possible values range from 1 to 72. |
| height | integer | The widget height.  Possible values range from 1 to 64. |
| view\_mode | integer | The widget view mode.  Possible values: 0 - *(default)* default widget view; 1 - with hidden header; |
| fields | array | Array of the [template dashboard widget field](object.md#template-dashboard-widget-field) objects. |

##### Template dashboard widget field

The template dashboard widget field object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| type | integer | Type of the widget field.  Possible values: 0 - Integer; 1 - String; 4 - Item; 5 - Item prototype; 6 - Graph; 7 - Graph prototype; 8 - Map; 9 - Service; 10 - SLA; 11 - User; 12 - Action; 13 - Media type.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| name | string | Widget field name.  Possible values: see [Dashboard widget fields](../dashboard/widget_fields.md). Note that some host-related parameters (e.g., *Host groups*, *Exclude host groups* and *Hosts* in the [*Problems*](../dashboard/widget_fields/problems.md#parameters) widget, *Host groups* in the [*Host availability*](../dashboard/widget_fields/host_availability.md#parameters) widget, etc.) are not available when configuring the widget on a template dashboard. This is because template dashboards display data only from the host that the template is linked to.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| value | mixed | Widget field value depending on the type.  Possible values: see [Dashboard widget fields](../dashboard/widget_fields.md). Note that some host-related parameters (e.g., *Host groups*, *Exclude host groups* and *Hosts* in the [*Problems*](../dashboard/widget_fields/problems.md#parameters) widget, *Host groups* in the [*Host availability*](../dashboard/widget_fields/host_availability.md#parameters) widget, etc.) are not available when configuring the widget on a template dashboard. This is because template dashboards display data only from the host that the template is linked to.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
