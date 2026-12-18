<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/notifications/media | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/notifications/media> · Zabbix 8.0 · capturado em 2026-12-18

# Media types

#### Overview

Media types are the delivery channels used for sending notifications and alerts from Zabbix.

Media types support the following delivery methods:

- [Email](media/email.md)
- [Push notification](media/push.md)
- [SMS](media/sms.md)
- [Custom script](media/script.md)
- [Webhook](media/webhook.md)

Media types are maintained in *Alerts* > *Media types*. Some media types come pre-defined in the default dataset.
You just need to fine-tune their parameters to get them working.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/notifications/media/media_type_list.png)

To see how media types fit within the alerting process, let's look at the three requirements to deliver notifications from Zabbix to end users:

1. An action [operation](action/operation.md#configuring-an-operation) must be defined that sends notifications.
2. A working [media type](#configuration) must be defined (such as *Email* that send alerts using SMTP).
3. User-level delivery details (such as e-mail addresses, phone numbers, etc) must be defined in [user media](#user-media).

###### Media type testing

To test if a configured media type works, click *Test* in the media type list.

The testing request will be sent to Zabbix server. Zabbix server will attempt to send an alert using the specified media type and will return the result to frontend. The frontend will wait for the server to return the results. Media type testing has a 65-second timeout by default (configurable in *Administration* > *General* > *[Timeouts](../../web_interface/frontend_sections/administration/general.md#timeouts)*).

See also testing details for:

- [Email](media/email.md#testing)
- [Push notification](media/push.md#testing)
- [Webhook](media/webhook.md#testing)
- [Script](media/script.md#testing)

#### Configuration

To create a media type in Zabbix frontend:

1. Go to *Alerts* > *Media types*.
2. Click *Create media type*.
3. Enter parameters of the media type in the form.

Some parameters are **common** for all delivery methods.

If one or more delivery methods are specified in the `$ZBX_FEATURE_FLAGS['media_type_denylist']` feature flag in the [frontend configuration file](../../installation/frontend.md#frontend-configuration-file) (`zabbix.conf.php`), those delivery methods are not available in the *Type* list.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/notifications/media/media_type_common.png)

| Parameter | Description |
| --- | --- |
| *Name* | Name of the media type. |
| *Type* | Select the delivery method for the media type. |
| *Description* | Enter a description for the media type. |
| *Enabled* | Mark the checkbox to enable the media type. |

For method-specific parameters, see [email](media/email.md#configuration), [push notification](media/push.md#configuration), [SMS](media/sms.md#configuration), [custom alertscript](media/script.md#configuration), or [webhook](media/webhook.md#configuration) pages.

###### Message templates

The **Message templates** tab contains default messages per event type (problem, problem recovery, discovery, etc).

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/notifications/media/media_type_messages.png)

Click **Add** to define a default message (or **Edit** to update an existing message):

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/notifications/media/media_type_message.png)

| Parameter | Description |
| --- | --- |
| *Message type* | Type of an event for which the default message should be used. Only one default message can be defined for each event type. |
| *Subject* | Subject of the default message. The subject may contain macros. It is limited to 255 characters. Subject is not available for SMS media type. |
| *Message* | The default message. It is limited to certain amount of characters depending on the database type (see [Sending messages](action/operation/message.md) for more information). The message may contain supported [macros](../../appendix/macros/supported_by_location.md). In problem and problem update messages, expression macros are supported (for example, `{?avg(/host/key,1h)}`). |

Note that default messages are overridden by custom messages, if defined in [action
operations](action/operation.md#operation-details).

Defining message templates is mandatory for all delivery methods,
including webhooks or custom alert scripts that do not use default messages for notifications.
For example, the action "Send message to Pushover webhook" will fail to send problem notifications,
if the problem message for the Pushover webhook is not defined.

###### Options

The **Options** tab contains alert processing settings.
The same set of options is configurable for each media type.

All media types are processed in parallel.
While the maximum number of concurrent sessions is configurable per media type,
the total number of alerter processes on the server can only be limited by the StartAlerters [parameter](../../concepts/server/server_params.md).
Alerts generated by one trigger are processed sequentially.
So multiple notifications may be processed simultaneously only if they are generated by multiple triggers.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/notifications/media/media_type_options.png)

| Parameter | Description |
| --- | --- |
| *Concurrent sessions* | Select the number of parallel alerter sessions for the media type: **One** - one session **Unlimited** - unlimited number of sessions **Custom** - select a custom number of sessions Unlimited/high values mean more parallel sessions and increased capacity for sending notifications. Unlimited/high values should be used in large environments where lots of notifications may need to be sent simultaneously. If more notifications need to be sent than there are concurrent sessions, the remaining notifications will be queued; they will not be lost. |
| *Attempts* | Number of attempts for trying to send a notification. Up to 100 attempts can be specified; the default value is '3'. If '1' is specified, Zabbix will send the notification only once and will not retry if the sending fails. |
| *Attempt interval* | Frequency of trying to resend a notification in case the sending failed, in seconds (0-3600). If '0' is specified, Zabbix will retry immediately. [Time suffixes](../../appendix/suffixes.md#time-suffixes) are supported (e.g., `30s`, `1m`, `1h`). |

#### User media

While media types define **how** a notification will be sent, user media define **where** the notification must be sent.

User media (e.g., email address, webhook user ID, etc.) must be defined in the user profile regardless of the delivery method. An action sending messages to *Admin* user using webhook *X* will fail to deliver if the webhook *X* delivery details are not defined in the Admin user profile.

To define user media:

1. Go to *Users* > *Users* and open the user properties form.
   Alternatively, go to *User settings* > *Notifications* of your own user profile.
2. Click *Add* in the *Media* tab.
3. Enter the user media parameters in the form.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/notifications/media/user_media2.png)

| Parameter | Description |
| --- | --- |
| *Type* | The drop-down list contains the names of enabled media types. Note that when editing a medium of a disabled media type, the type will be displayed in red. |
| *Send to* | Enter the contact information where messages should be sent. For the email media type, multiple addresses can be added by clicking the  button below the address field. In this case, notifications will be sent to all listed addresses. For address examples, see the *Email* parameter description for the [email](media/email.md#configuration) media type. For the push notification media type, you can select from the user's active mobile devices, or add one or more specific devices. |
| *When active* | You can limit the time when messages are sent, for example, set the working days only (1-5,09:00-18:00). Note that this limit is based on the user [time zone](../../web_interface/time_zone.md). If the user time zone is changed and is different from the system time zone this limit may need to be adjusted accordingly so as not to miss important messages. See the [Time period specification](../../appendix/time_period.md) page for description of the format. User macros are supported. |
| *Use if severity* | Mark the checkboxes of trigger severities that you want to receive notifications for. *Note* that the default severity ('Not classified') **must be** checked if you want to receive notifications for non-trigger [events](../../events.md). After saving, the selected trigger severities will be displayed in the corresponding severity colors, while unselected ones will be grayed out. |
| *Status* | Status of the user media. **Enabled** - is in use. **Disabled** - is not being used. |
