<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/menu | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/menu> · Zabbix 8.0 · capturado em 2026-12-18

# Menu

#### Overview

A vertical menu in a sidebar provides access to various Zabbix frontend sections.

The menu is dark blue in the default theme.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/vertical_menu.png)

#### Working with the menu

A [global search](global_search.md) box is located below the Zabbix logo.

The menu can be collapsed or hidden completely:

- To collapse, click ![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/button_collapse.png) next to Zabbix logo.
  In the collapsed menu only the icons are visible.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/collapsed_menu.png)

- To hide, click ![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/button_hide.png) next to Zabbix logo.
  In the hidden menu everything is hidden.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/hidden_menu.png)

##### Collapsed menu

When the menu is collapsed to icons only, a full menu reappears as soon as the mouse cursor is placed upon it.
Note that it reappears over page content; to move page content to the right you have to click the expand button.
If the mouse cursor again is placed outside the full menu, the menu will collapse again after two seconds.

You can also make a collapsed menu reappear fully by hitting the `Tab` key.
Hitting the `Tab` key repeatedly allows you to focus on the next menu element.

##### Hidden menu

Even when the menu is hidden completely, a full menu is just one mouse click away, by clicking the burger icon ![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/burger_icon.png).
Note that it reappears over page content; to move page content to the right you have to unhide the menu by clicking the show sidebar button.

##### Menu levels

There are up to three levels in the menu.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/menu_levels.png)

##### Accessibility: Skip navigation

The *Skip to main content* link allows keyboard and screen reader users to skip repetitive sidebar navigation and move directly to the main content.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/button_skip_to_main.png)

It remains hidden during normal use and appears only when focused, such as when the `Tab` key is pressed after the page loads or when it is accessed using a screen reader.

In Safari, press `Option` + `Tab` to focus the next item.
To use the `Tab` key instead, enable *Press Tab to highlight each item on a webpage* in Safari settings (Safari > *Settings* > *Advanced*).

#### Context menus

In addition to the main menu, Zabbix provides context menus for [host](menu/host_menu.md), [item](menu/item_menu.md), and [event](menu/event_menu.md) for quick access to frequently used entities, such as the latest values, simple graph, configuration form, related scripts or external links.

The context menus are accessible by clicking the host, item or problem/trigger name in supported locations.
