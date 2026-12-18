<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/notifications/action/operation/message | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/notifications/action/operation/message> · Zabbix 8.0 · capturado em 2026-12-18

# Sending message

#### Overview

Sending a message is one of the best ways of notifying people about a
problem. That is why it is one of the primary actions offered by Zabbix.

#### Configuration

To be able to send and receive notifications from Zabbix you have to:

- [Define the media](../../media.md) to send a message to.

If the operation takes place outside of the [When active](../../media.md#user-media) time period
defined for the selected media in the user configuration, the message will not be sent.

The default trigger severity ('Not classified') **must be** checked in the [user media configuration](../../media/email.md#user-media) if you want to receive notifications for non-trigger events such as discovery, active agent autoregistration or internal events.

- [Configure an action operation](../operation.md) that sends a message to one of the defined media.

Zabbix sends notifications only to those users that have at least 'read' permissions to the host that generated the event.
At least one host of a trigger expression must be accessible.

You can configure custom scenarios for sending messages using [escalations](../escalations.md).

To successfully receive and read emails from Zabbix, email
servers/clients must support standard 'SMTP/MIME email' format since
Zabbix sends UTF-8 data (If the subject contains ASCII characters only,
it is not UTF-8 encoded.). The subject and the body of the message are
base64-encoded to follow 'SMTP/MIME email' format standard.

Message limit after all macros expansion is the same as message limit
for [Remote
commands](remote_command.md).

#### Tracking messages

You can view the status of messages sent in *Monitoring* > *Problems*.

In the *Actions* column you can see summarized information about actions
taken. In there green numbers represent messages sent, red ones - failed
messages. *In progress* indicates that an action is initiated. *Failed*
informs that no action has executed successfully.

If you click the event time to view event details, you will be able to
see details of messages sent (or not sent) due to the event in the
*Actions* block.

In *Reports* > *Action log* you will see details of all actions taken for
those events that have an action configured.
