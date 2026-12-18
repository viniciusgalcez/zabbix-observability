<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/notifications/action | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/notifications/action> · Zabbix 8.0 · capturado em 2026-12-18

# Actions

#### Overview

If you want some operations taking place as a result of events (for example, notifications sent), you need to configure actions.

Actions can be defined in response to events of all supported types:

- Trigger actions - for events when trigger state changes between **`OK`** and **`Problem`**
- Service actions - for events when service state changes between **`OK`** and **`Problem`**
- Discovery actions - for events when network discovery takes place
- Autoregistration actions - for events when new active agents auto-register (or host metadata changes for registered ones)
- Internal actions - for events when items become unsupported or triggers go into an unknown state

The key differences of service actions are:

- User access to service actions depends on access rights to services granted by user's [role](../../web_interface/frontend_sections/users/user_roles.md)
- Service actions support different set of [conditions](action/conditions.md#service-actions)

#### Configuring an action

To configure an action, do the following:

1. Go to *Alerts* > *Actions* and select the required action type from the submenu (you can switch to another type later, using the title dropdown).
2. Click *Create action*.
3. Name the action.
4. Choose [conditions](action/conditions.md) upon which operations are carried out.
5. Choose the [operations](action/operation.md) to carry out.

General action attributes:

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/notifications/action.png)

All mandatory input fields are marked with a red asterisk.

| Parameter | Description |
| --- | --- |
| *Name* | Unique action name. |
| *Type of calculation* | Select the evaluation [option](action/conditions.md#type-of-calculation) for action conditions (with more than one condition): **And** - all conditions must be met. **Or** - enough if one condition is met. **And/Or** - combination of the two: AND with different condition types and OR with the same condition type. **Custom expression** - a user-defined calculation formula for evaluating action conditions. |
| *Conditions* | List of action conditions. Click *Add* to add a new [condition](action/conditions.md). If no conditions are configured, the action will run for every event that corresponds to the [action type](#overview) being configured. |
| *Enabled* | Mark the checkbox to enable the action. Otherwise, it will be disabled. |
