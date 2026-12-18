<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/mediatype/object | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/mediatype/object> · Zabbix 8.0 · capturado em 2026-12-18

# Media type object

The following objects are directly related to the `mediatype` API.

### Media type

The media type object has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| mediatypeid | ID | ID of the media type.  [Property behavior](../../reference_commentary.md#property-behavior): - *read-only* - *required* for update operations |
| name | string | Name of the media type.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations |
| type | integer | Transport used by the media type.  Possible values: 0 - Email; 1 - Script; 2 - SMS; 4 - Webhook; 5 - Push.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* for create operations |
| exec\_path | string | Name of the script file (e.g., notification.sh) that is located in the directory specified in the [AlertScriptsPath](../../../concepts/server/server_params.md#alertscriptspath) server configuration parameter.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "Script" |
| gsm\_modem | string | Serial device name of the GSM modem.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "SMS" |
| passwd | string | Authentication password.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `smtp_authentication` is set to "Normal password" |
| provider | integer | Email provider.  Possible values: 0 - *(default)* Generic SMTP; 1 - Gmail; 2 - Gmail relay; 3 - Office365; 4 - Office365 relay. |
| smtp\_email | string | Email address from which notifications will be sent.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "Email" |
| smtp\_helo | string | SMTP HELO.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "Email" |
| smtp\_server | string | SMTP server.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "Email" |
| smtp\_port | integer | SMTP server port to connect to.  Default: 25.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "Email" |
| smtp\_security | integer | SMTP connection security level to use.  Possible values: 0 - *(default)* None; 1 - STARTTLS; 2 - SSL/TLS.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "Email" |
| smtp\_verify\_host | integer | SSL verify host for SMTP.  Possible values: 0 - *(default)* No; 1 - Yes.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `smtp_security` is set to "STARTTLS" or "SSL/TLS" |
| smtp\_verify\_peer | integer | SSL verify peer for SMTP.  Possible values: 0 - *(default)* No; 1 - Yes.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `smtp_security` is set to "STARTTLS" or "SSL/TLS" |
| smtp\_authentication | integer | SMTP authentication method to use.  Possible values: 0 - *(default)* None; 1 - Normal password; 2 - OAuth token. OAuth authentication is not allowed for *Office365 relay* email provider.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "Email" |
| redirection\_url | string | Zabbix frontend URL to redirect back OAuth authorization.  Default: Value of API settings property `url` with part `zabbix.php?action=oauth.authorize`  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `smtp_authentication` is set to "OAuth token" |
| client\_id | string | The client identifier registered within the OAuth authorization server.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `smtp_authentication` is set to "OAuth token" |
| client\_secret | string | The client secret registered within the OAuth authorization server. Accessible only for user of type Super Admin.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `smtp_authentication` is set to "OAuth token" |
| authorization\_url | string | OAuth URL, with parameters, to get access and refresh tokens.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `smtp_authentication` is set to "OAuth token" |
| token\_url | string | OAuth URL to exchange authorization token to access and refresh tokens. This URL also is used by server to refresh invalid access token.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `smtp_authentication` is set to "OAuth token" |
| tokens\_status | integer | Bit mask on tokens' status.  Possible values: 0 - (default) Both tokens contain invalid value 1 - Access token contains valid value 2 - Refresh token contains valid value 3 - Both tokens contain valid value.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `smtp_authentication` is set to "OAuth token" |
| access\_token | string | OAuth access token value.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `smtp_authentication` is set to "OAuth token" |
| access\_token\_updated | timestamp | Timestamp of last modification of `access_token` done by server when refreshing with `refresh_token` or API on token changes.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `smtp_authentication` is set to "OAuth token" |
| access\_expires\_in | integer | Time in seconds when `access_token` will become outdated and will require to make request to `refresh_url`. Is set by Zabbix server on `access_token` refresh or by API on token changes.  Timestamp is calculated by adding value of `access_token_updated`.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `smtp_authentication` is set to "OAuth token" |
| refresh\_token | string | OAuth refresh token value.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `smtp_authentication` is set to "OAuth token" |
| status | integer | Whether the media type is enabled.  Possible values: 0 - *(default)* Enabled; 1 - Disabled. |
| username | string | User name.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `smtp_authentication` is set to "Normal password" |
| maxsessions | integer | The maximum number of alerts that can be processed in parallel.  Possible values if `type` is set to "SMS": 1.  Possible values if `type` is set to "Email", "Script", or "Webhook": 0-100.  Default: 1. |
| maxattempts | integer | The maximum number of attempts to send an alert.  Possible values: 1-100.  Default: 3. |
| attempt\_interval | string | The interval between retry attempts. Accepts a number of seconds (e.g., `1`, `30`, `60`), or a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`, `1h`).  Possible values: 0-1h.  Default: 10s. |
| message\_format | integer | Message format.  Possible values: 0 - Plain text; 1 - *(default)* HTML.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "Email" |
| script | text | Webhook script body (JavaScript).  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "Webhook" |
| timeout | string | Webhook script timeout. Accepts a number of seconds (e.g., `1`, `60`), or a value with a [time suffix](../../../appendix/suffixes.md#time-suffixes) (e.g., `30s`, `1m`)  Possible values: 1-60s.  Default: 30s.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "Webhook" |
| process\_tags | integer | Process JSON property values in Webhook script response as tags. These tags are added to any existing problem tags.  Possible values: 0 - *(default)* Ignore webhook script response; 1 - Process webhook script response as tags.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "Webhook" |
| show\_event\_menu | integer | Include an entry in the [event menu](../../../web_interface/menu/event_menu.md) that links to a custom URL. Also adds the `urls` property to the output of [problem.get](../problem/get.md) and [event.get](../event/get.md).  Possible values: 0 - *(default)* Do not include event menu entry or `urls` property; 1 - Include event menu entry and `urls` property.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "Webhook" |
| event\_menu\_url | string | URL used in the [event menu](../../../web_interface/menu/event_menu.md) entry and in the `urls` property returned by [problem.get](../problem/get.md) and [event.get](../event/get.md).  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `show_event_menu` is set to "Include event menu entry and `urls` property" |
| event\_menu\_name | string | Name used for the [event menu](../../../web_interface/menu/event_menu.md) entry and in the `urls` property returned by [problem.get](../problem/get.md) and [event.get](../event/get.md).  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `show_event_menu` is set to "Include event menu entry and `urls` property" |
| parameters | array | [Webhook](#webhook-parameters) or [script](#script-parameters) parameters.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "Webhook" or "Script" |
| description | text | Media type description. |

#### Webhook parameters

Webhook parameters have the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| name | string | Parameter name.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| value | string | Parameter value, supports macros. Supported macros are described on the [Supported macros](../../../appendix/macros/supported_by_location.md) page. |

#### Script parameters

Script parameters have the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| sortorder | integer | The order in which parameter values will be passed to the script as command-line arguments, starting with 0 as the first one.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| value | string | Parameter value, supports macros. Supported macros are described on the [Supported macros](../../../appendix/macros/supported_by_location.md) page. |

### Message template

The message template object defines a template that will be used as a
default message for action operations to send a notification. It has the
following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| eventsource | integer | Event source.  Possible values: 0 - Triggers; 1 - Discovery; 2 - Autoregistration; 3 - Internal; 4 - Services.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| recovery | integer | Operation mode.  Possible values: 0 - Operations; 1 - Recovery operations; 2 - Update operations.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| subject | string | Message subject. |
| message | string | Message text. |
