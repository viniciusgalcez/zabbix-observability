<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/notifications/media/webhook | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/notifications/media/webhook> · Zabbix 8.0 · capturado em 2026-12-18

# Webhook

### Overview

The webhook media type is useful for making HTTP calls using custom JavaScript code for straightforward integration with external software such as helpdesk systems, chats, or messengers.
You may choose to import an integration provided by Zabbix or create a custom integration from scratch.

#### Integrations

The following integrations are available, allowing Zabbix notifications to be sent using predefined webhook media types:

- [Brevis.one webhook](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media/brevis.one/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Discord webhook](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media/discord/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Event-Driven Ansible webhook](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media/event_driven_ansible/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Express.ms webhook](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media/express.ms/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [GitHub webhook](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media/github/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [GLPI webhook](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media/glpi/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [IBM Maximo Service Request webhook](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media/maximo_service_request/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [iLert webhook](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media/ilert/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [iTop webhook](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media/itop/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Jira webhook](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media/jira/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Jira Service Management webhook](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media/jira_service_management/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Line webhook](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media/line/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [ManageEngine ServiceDesk webhook](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media/manageengine_servicedesk/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [MantisBT webhook](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media/mantisbt/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Mattermost webhook](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media/mattermost/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [MS Teams Workflow webhook](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media/msteams-workflow/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Opsgenie webhook](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media/opsgenie/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [OTRS CE webhook](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media/otrs_ce/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [PagerDuty webhook](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media/pagerduty/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Pushover webhook](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media/pushover/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Redmine webhook](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media/redmine/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Rocket.Chat webhook](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media/rocketchat/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [ServiceNow webhook](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media/servicenow/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [SIGNL4 webhook](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media/signl4/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Slack webhook](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media/slack/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [SolarWinds Service Desk webhook](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media/solarwinds/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [SysAid webhook](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media/sysaid/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Telegram webhook](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media/telegram/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [TOPdesk webhook](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media/topdesk/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [VictorOps webhook](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media/victorops/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Zammad webhook](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media/zammad/README.md?at=refs%2Fheads%2Frelease%2F8.0)
- [Zendesk webhook](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media/zendesk/README.md?at=refs%2Fheads%2Frelease%2F8.0)

In addition to the services listed here, Zabbix can be integrated with **Spiceworks** (no webhook is required).
To convert Zabbix notifications into Spiceworks tickets, create an [email media type](email.md) and enter Spiceworks helpdesk email address (e.g., [[email protected]](https://www.zabbix.com/cdn-cgi/l/email-protection)) in the profile settings of a designated Zabbix user.

#### Configuration

To start using a webhook integration:

1. Locate the required `.yaml` file in the `templates/media` directory of the downloaded Zabbix version or download it from Zabbix [git repository](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media?at=refs%2Fheads%2Frelease%2F8.0).
2. [Import](../../xml_export_import/media.md#importing) the file into your Zabbix installation.
   The webhook will appear in the list of media types.
3. Configure the webhook according to instructions in the `Readme.md` file (you may click a webhook's name above to quickly access `Readme.md`).

To create a custom webhook from scratch:

1. Go to *Alerts* > *Media types*.
2. Click *Create media type*.
3. Enter the webhook media type parameters in the form.

The **Media type** tab contains various attributes specific for this media type:

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/notifications/media/media_webhook_express.png)

All mandatory input fields are marked with a red asterisk.

The following parameters are specific for the webhook media type:

| Parameter | Description |
| --- | --- |
| *Parameters* | Specify the webhook variables as the attribute and value pairs. For preconfigured webhooks, a list of parameters varies, depending on the service. Check the webhook's *Readme.md* file for parameter description. For new webhooks, several common variables are included by default (URL:<empty>, HTTPProxy:<empty>, To:{ALERT.SENDTO}, Subject:{ALERT.SUBJECT}, Message:{ALERT.MESSAGE}), feel free to keep or remove them.  Webhook parameters support [user macros](../../../appendix/macros/supported_by_location_user.md), all [macros](../../../appendix/macros/supported_by_location.md) that are supported in problem notifications and, additionally, {ALERT.SENDTO}, {ALERT.SUBJECT}, and {ALERT.MESSAGE} macros.  If you specify an HTTP proxy, the field supports the same functionality as in the item configuration [HTTP proxy](../../items/itemtypes/http.md#configuration) field. The proxy string may be prefixed with `[scheme]://` to specify which kind of proxy is used (e.g., https, socks4, socks5; see [documentation](https://curl.haxx.se/libcurl/c/CURLOPT_PROXY.html)). |
| *Script* | Enter JavaScript code in the modal editor that opens when clicking in the parameter field or on the pencil icon next to it. This code will perform the webhook operation. The script is a function code that accepts parameter - value pairs. The values should be converted into JSON objects using JSON.parse() method, for example: `var params = JSON.parse(value);`.  The code has access to all parameters, it may perform HTTP GET, POST, PUT and DELETE requests, support additional methods such as CONNECT, PATCH, HEAD, OPTIONS and TRACE, and has control over HTTP headers and request body. The script must contain a return operator; otherwise, it will not be valid. It may return OK status along with an optional list of tags and tag values (see *Process tags* option) or an error string.  Recovery events (whether generated automatically or as a result of a manual close) are created by the server and include resolved event tags (including tags inherited from templates, hosts and triggers). Webhook scripts are executed after the alert is created; therefore tags returned by a webhook script are added only after the initial alert creation and will not be present in the [{EVENT.TAGS}](../../../appendix/macros/supported_by_location.md#eventtags) and [`{EVENT.RECOVERY.TAGS}`](../../../appendix/macros/supported_by_location.md#eventrectags) macros of the initial problem message or the immediate recovery message. *Note*: Using local variables (e.g., `var local = 1`) instead of a global one (e.g., `global = 1`) is recommended to ensure each script operates on its own data and to avoid collisions between simultaneous calls (see [known issues](../../../installation/known_issues.md#preprocessing--global-variables-are-unsafe)).  See also: [Webhook development guidelines](https://www.zabbix.com/documentation/guidelines/en/webhooks), [Webhook script examples](webhook/webhook_examples.md), [Additional JavaScript objects](../../items/preprocessing/javascript/javascript_objects.md). |
| *Timeout* | JavaScript execution timeout (1-60s, default 30s). [Time suffixes](../../../appendix/suffixes.md#time-suffixes) are supported (e.g., `30s`, `1m`). |
| *Process tags* | Mark the checkbox to process returned JSON property values as tags. These tags are added to any existing problem tags. Note that when using [webhook tags](https://www.zabbix.com/documentation/guidelines/en/webhooks#webhook-tags), the webhook must return a JSON object containing at least an empty tags object: `var result = {tags: {}};` Examples of tags that can be returned: *jira-id:prod-1234*, *responsible:John Smith*, *processed:<no value>* |
| *Include event menu entry* | Mark the checkbox to include an entry in the [event menu](../../../web_interface/menu/event_menu.md) linking to a created external ticket. An entry will be included for each webhook that is enabled and has this checkbox marked. Note that if the *Menu entry name* and *Menu entry URL* parameters contain any [{EVENT.TAGS.<tag name>}](../../../appendix/macros/supported_by_location.md#eventtagstagname) macros, an entry will be included only if these macros can be resolved (that is, the event has these tags defined). If marked, the webhook should not be used for sending notifications to different users (consider creating a [dedicated user](webhook.md#user-media) instead) and should not be used in multiple alert actions [for a single problem event](webhook.md#configuring-alert-actions). |
| *Menu entry name* | Specify the menu entry name. [{EVENT.TAGS.<tag name>}](../../../appendix/macros/supported_by_location.md#eventtagstagname) macro is supported. This field is only mandatory if *Include event menu entry* is marked. |
| *Menu entry URL* | Specify the underlying URL of the menu entry. [{EVENT.TAGS.<tag name>}](../../../appendix/macros/supported_by_location.md#eventtagstagname) macro is supported. This field is only mandatory if *Include event menu entry* is marked. |

For details on configuring default messages and alert processing options, see [media type configuration](../media.md#configuration).

Even if a webhook doesn't use default messages, message templates for operation types used by this webhook must still be defined.

#### Testing

To test a configured webhook media type:

1. Locate the relevant webhook in the [list](../media.md#overview) of media types.
2. Click *Test* in the last column of the list (a testing window will open).
3. Edit the webhook parameter values as needed.
   Replace macros with example values; otherwise, macros will not resolve, and the test will fail.
4. Click *Test*.

Replacing or deleting values in the testing window affects the test procedure only, the actual webhook attribute values will remain unchanged.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/webhook_test1.png)

To view media type test log entries without leaving the test window, click *Open log* (a new pop-up window will open).

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/mediatype_test2.png)

**If the webhook test is successful:**

- *"Media type test successful."* message is displayed.
- Server response appears in the gray *Response* field.
- Response type (JSON or String) is specified below the *Response* field.

**If the webhook test fails:**

- *"Media type test failed."* message is displayed, followed by additional failure details.

#### User media

Once the media type is configured, go to the *Users* > *Users* section and assign the webhook media to an existing user or create a new user to represent the webhook.
Steps for setting up user media for an existing user, being common for all media types, are described on the [Media types](../media.md#user-media) page.

If a webhook uses tags to store ticket\message ID, avoid assigning the same webhook as a media to different users as doing so may cause webhook errors (applies to the majority of webhooks that utilize *Include event menu entry* option).
In this case, the best practice is to create a dedicated user to represent the webhook:

1. After configuring the webhook media type, go to the *Users* > *Users* section and create a dedicated Zabbix user to represent the webhook - for example, with a username *Slack* for the Slack webhook.
   All settings, except media, can be left at their defaults as this user will not be logging into Zabbix.
2. In the user profile, go to a tab *Media* and [add a webhook](../media.md#user-media) with the required contact information.
   If the webhook does not use a *Send to* field, enter any combination of supported characters to bypass validation requirements.
3. Grant this user at least read [permissions](../../users_and_usergroups/permissions.md#access-to-hosts) to all hosts for which it should send the alerts.

When configuring alert action, add this user in the *Send to users* field in Operation details - this will tell Zabbix to use the webhook for notifications from this action.

#### Configuring alert actions

Actions determine which notifications should be sent via the webhook.
Steps for [configuring actions](../action.md) involving webhooks are the same as for all other media types with these exceptions:

- If a webhook uses [webhook tags](https://www.zabbix.com/documentation/guidelines/en/webhooks#webhook-tags) to store ticket\message ID and handle update\resolve operations, avoid using the same webhook in multiple alert actions for a single problem event.
  If {EVENT.TAGS.<tag name>} exists and gets updated in the webhook, its resulting value will be undefined.
  To avoid this, use a new tag name in the webhook for storing updated values.
  This applies to Jira, Jira Service Desk, Mattermost, Opsgenie, OTRS, Redmine, ServiceNow, Slack, Zammad, and Zendesk webhooks provided by Zabbix and to most webhooks utilizing the *Include event menu entry* option.
  Note, however, that a single webhook can be used in multiple operations or escalation steps of the same action, as well as in different actions that will not be triggered by the same problem event due to different [conditions](../action/conditions.md).
- When using a webhook in actions for [internal events](../../../events.md#internal-events), ensure to mark the *Custom message* checkbox and define a custom message in the action operation configuration.
  Otherwise, a notification will not be sent.
