<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/user_profile/global_notifications | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/user_profile/global_notifications> · Zabbix 8.0 · capturado em 2026-12-18

# Frontend notifications

#### Overview

Frontend notifications provide a way to display real-time issues directly on your current screen within Zabbix frontend.

Without frontend notifications, when working outside the *Problems* or *Dashboard* sections, you would not receive any information about current issues.
Frontend notifications ensure that this information is displayed, regardless of your current location within the Zabbix frontend.

Frontend notifications include both [displaying a message](#frontend-messages-displayed) and [playing a sound](sound.md).

The autoplay of sounds might be disabled (by default) in recent browser versions.
In such cases, you need to enable this setting manually.

#### Configuration

Frontend notifications can be enabled per user in the **Frontend notifications** tab of [Notifications](../user_profile.md#notifications) section.

![profile\_c.png](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/profile_c.png)

| Parameter | Description |
| --- | --- |
| *Frontend notifications* | Mark the checkbox to enable frontend notifications. |
| *Message timeout* | Set the duration for which the message will be displayed. By default, messages remain on the screen for 60 seconds. [Time suffixes](../../appendix/suffixes.md) are supported, for example: 30s, 5m, 2h, 1d. |
| *Play sound* | Set the duration for which the sound will be played. **Once** - sound is played once and fully; **10 seconds** - sound is repeated for 10 seconds; **Message timeout** - sound is repeated while the message is visible. |
| *Trigger severity* | Set the trigger severities for which frontend notifications and sounds will be activated. You can also select sounds appropriate for various severities. If no severity is marked, no messages will be displayed. Additionally, recovery messages will only be displayed for marked severities. For instance, if *Recovery* and *Disaster* are marked, frontend notifications will be displayed for problems and recoveries of *Disaster* severity triggers. |
| *Show suppressed problems* | Mark the checkbox to display notifications for problems that would otherwise be suppressed (not shown) due to host maintenance. |

##### Frontend messages displayed

As messages arrive, they are displayed in a floating section on the right-hand side.
You can freely reposition this section by dragging the section header.

![global\_messages.png](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/global_messages.png)

For this section, several controls are available:

- ![](https://www.zabbix.com/documentation/current/assets/en/manual/about/message_button_snooze.png) **Snooze** button silences the currently active alarm sound;
- ![](https://www.zabbix.com/documentation/current/assets/en/manual/about/message_button_mute.png) **Mute/Unmute** button switches between playing and not playing the alarm sounds at all.
