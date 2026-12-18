<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/graph/object | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/graph/object> · Zabbix 8.0 · capturado em 2026-12-18

# Graph object

The following objects are directly related to the `graph` API.

### Graph

The graph object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| graphid | ID | ID of the graph.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* - *required* for update operations |
| height | integer | Height of the graph in pixels.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations |
| name | string | Name of the graph.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations |
| width | integer | Width of the graph in pixels.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations |
| flags | integer | [Origin](../../reference_commentary.md#entity-origin-flags) of the graph.  Possible values: 0 - *(default)* a plain graph; 4 - a graph converted from prototype.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| graphtype | integer | Graph's layout type.  Possible values: 0 - *(default)* normal; 1 - stacked; 2 - pie; 3 - exploded. |
| percent\_left | float | Left percentile.  Default: 0. |
| percent\_right | float | Right percentile.  Default: 0. |
| show\_3d | integer | Whether to show pie and exploded graphs in 3D.  Possible values: 0 - *(default)* show in 2D; 1 - show in 3D. |
| show\_legend | integer | Whether to show the legend on the graph.  Possible values: 0 - hide; 1 - *(default)* show. |
| show\_work\_period | integer | Whether to show the working time on the graph.  Possible values: 0 - hide; 1 - *(default)* show. |
| show\_triggers | integer | Whether to show the trigger line on the graph.  Possible values: 0 - hide; 1 - *(default)* show. |
| templateid | ID | ID of the parent template graph.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* |
| yaxismax | float | The fixed maximum value for the Y axis.  Default: 100. |
| yaxismin | float | The fixed minimum value for the Y axis.  Default: 0. |
| ymax\_itemid | ID | ID of the item that is used as the maximum value for the Y axis.  If a user has no access to the specified item, the graph is rendered as if `ymax_type` is set to "calculated". |
| ymax\_type | integer | Maximum value calculation method for the Y axis.  Possible values: 0 - *(default)* calculated; 1 - fixed; 2 - item. |
| ymin\_itemid | ID | ID of the item that is used as the minimum value for the Y axis.  If a user has no access to the specified item, the graph is rendered as if `ymin_type` is set to "calculated". |
| ymin\_type | integer | Minimum value calculation method for the Y axis.  Possible values: 0 - *(default)* calculated; 1 - fixed; 2 - item. |
| uuid | string | Universal unique identifier, used for linking imported graphs to already existing ones. Auto-generated, if not given.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if the graph belongs to a template |
