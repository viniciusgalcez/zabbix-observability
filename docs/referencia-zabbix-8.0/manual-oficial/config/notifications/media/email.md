<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/notifications/media/email | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/notifications/media/email> · Zabbix 8.0 · capturado em 2026-12-18

# Email

#### Overview

To configure email as the delivery channel for messages, you need to configure email as the media type and assign specific addresses to users.

Multiple notifications for single event will be grouped together on the same email thread.

#### Configuration

To configure email as the media type:

1. Go to *Alerts* > *Media types*.
2. Click *Create media type* (or click *Email* in the list of pre-defined media types).
3. Enter the email media type parameters in the form.

The **Media type** tab contains general media type attributes:

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/notifications/media/media_email.png)

All mandatory input fields are marked with a red asterisk.

Password is exported in clear text when exporting the email media type configuration.

The following parameters are specific for the email media type:

| Parameter | Description |
| --- | --- |
| *Email provider* | Select the email provider: *Generic SMTP*, *Gmail*, *Gmail relay*, *Office365*, or *Office365 relay*. If you select the Gmail/Office365-related options, you will only need to supply the sender email address and password; such options as *SMTP server*, *SMTP server port*, *SMTP helo*, and *Connection security* will be automatically filled by Zabbix. See also: [Automated Gmail/Office365 media types](email/gmail_office.md). |
| *SMTP server* | Set an SMTP server to handle outgoing messages. This field is available if *Generic SMTP* is selected as the email provider. |
| *SMTP server port* | Set the SMTP server port to handle outgoing messages. This field is available if *Generic SMTP* is selected as the email provider. |
| *Email* | The address entered here will be used as the **From** address for the messages sent. Adding a sender display name with the actual email address (for example, `Zabbix_info <[email protected]>`) is supported. There are some restrictions on display names in Zabbix emails compared with those allowed by RFC 5322, as illustrated by the following examples. Valid examples: `[email protected]` (only an email address; angle brackets are not required) `Zabbix_info <[email protected]>` (a display name followed by the email address in angle brackets) `âÎ©-monitoring <[email protected]>` (UTF-8 characters in the display name) Invalid examples: `Zabbix HQ [email protected]` (a display name present but no angle brackets around the email address) `"Zabbix@<H(comment)Q>" <[email protected]>` (although valid by RFC 5322, quoted pairs and comments are not supported in Zabbix emails). |
| *SMTP helo* | Set a correct SMTP helo value, normally a domain name. If empty, the domain name of the email will be sent (i.e., what comes after `@` in the *Email* field). If it is impossible to fetch the domain name, a debug-level warning will be logged and the server hostname will be sent as the domain for HELO command. This field is available if *Generic SMTP* is selected as the email provider. |
| *Connection security* | Select the level of connection security: **None** - do not use the [CURLOPT\_USE\_SSL](http://curl.haxx.se/libcurl/c/CURLOPT_USE_SSL.html) option **STARTTLS** - use the CURLOPT\_USE\_SSL option with CURLUSESSL\_ALL value **SSL/TLS** - use of CURLOPT\_USE\_SSL is optional. |
| *SSL verify peer* | Mark the checkbox to verify the SSL certificate of the SMTP server. The value of "SSLCALocation" server configuration directive should be put into [CURLOPT\_CAPATH](http://curl.haxx.se/libcurl/c/CURLOPT_CAPATH.html) for certificate validation. This sets cURL option [CURLOPT\_SSL\_VERIFYPEER](http://curl.haxx.se/libcurl/c/CURLOPT_SSL_VERIFYPEER.html). |
| *SSL verify host* | Mark the checkbox to verify that the *Common Name* field or the *Subject Alternate Name* field of the SMTP server certificate matches. This sets cURL option [CURLOPT\_SSL\_VERIFYHOST](http://curl.haxx.se/libcurl/c/CURLOPT_SSL_VERIFYHOST.html). |
| *Authentication* | Select the level of authentication: **None** - no cURL options are set **Username and password** - implies "AUTH=\*" leaving the choice of authentication mechanism to cURL **OAuth** - OAuth authentication OAuth authentication is not supported for the *Office365 relay* email provider. |
| *Username* | User name to use in authentication. This sets the value of [CURLOPT\_USERNAME](http://curl.haxx.se/libcurl/c/CURLOPT_USERNAME.html). [User macros](../../../appendix/macros/supported_by_location_user.md#other-locations) supported. |
| *Password* | Password to use in authentication. This sets the value of [CURLOPT\_PASSWORD](http://curl.haxx.se/libcurl/c/CURLOPT_PASSWORD.html). [User macros](../../../appendix/macros/supported_by_location_user.md#other-locations) supported. The value entered here is exported as is when media type configuration is exported. To avoid exposing sensitive credentials in exported files, use a user macro (for example, `{$EMAIL_SMTP_PASSWORD}`) instead of a literal passwordâthe macro reference will be exported while the secret value should be (re)configured on the destination system. |
| *OAuth tokens* | Click *Configure* to set up parameters for retrievieng [OAuth tokens](#oauth-tokens) in a new window. This field is only available if "OAuth" is selected in the *Authentication* field. |
| *Message format* | Select message format: **HTML** - send as HTML; **Plain text** - send as plain text. |

To enable SMTP authentication, Zabbix server must be compiled with the `--with-libcurl` [compilation](../../../installation/install/sources.md#4-configure-the-sources) option, which requires libcurl (see [server](../../../installation/requirements.md#serverproxy) requirements for version details).

For details on configuring default messages and alert processing options, see [media type configuration](../media.md#configuration).

#### OAuth tokens

The following parameters are required for retrieving OAuth tokens:

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/notifications/media/media_email_oauth.png)

Client secret is exported in clear text when exporting the email media type configuration.

| Parameter | Description |
| --- | --- |
| *Redirection endpoint* | Enter Zabbix frontend URL where the OAuth service will redirect back the OAuth authorization (using format `https://<zabbix-frontend-url>/zabbix.php?action=oauth.authorize`). It is set automatically for a new email media type when the [frontend URL](../../../web_interface/frontend_sections/administration/general.md#other) is defined. |
| *Client ID* | Enter unique identifier of the client app registered within the OAuth authorization server. |
| *Client secret* | Enter private secret of the client app registered within the OAuth authorization server. |
| *Authorization endpoint* | Enter the OAuth authorization server URL for requesting user authorization. |
| *Authorization parameters* | Enter parameters for the authorization endpoint. |
| *Authorization code* | Enter the authorization code: **Automatic** - the code will be retrieved automatically through a redirection page; **Manual** - enter the code manually if automatic retrieval fails. |
| *Token endpoint* | Enter the OAuth authorization server URL to exchange the authorization code for access and refresh tokens. |
| *Token parameters* | Enter parameters for the access token. |

The retrieval of OAuth tokens has [automated features](email/gmail_office.md#oauth-tokens) for **Gmail**, **Gmail relay** and **Office365** email providers.
It is only required to supply *Redirection endpoint*, *Client ID* and *Client secret* parameter values.
Zabbix will automatically fill the other required values (see [OAuth URL defaults by provider](email/gmail_office.md#oauth-url-defaults-by-provider)).

##### OAuth access and refresh token retrieval

After submitting OAuth parameters:

1. A browser popup is opened navigating user to the *Authorization endpoint*.
2. User authorizes Zabbix in the OAuth service.
3. The OAuth service redirects user to the Zabbix frontend action `oauth.authorize` with the authorization code and scope value.
4. In response, Zabbix will make a request to *Token endpoint* to exchange the authorization code for access and refresh tokens.

#### Testing

To test whether a configured email media type works correctly:

1. Locate the relevant email in the [list](../media.md#overview) of media types.
2. Click *Test* in the last column of the list (a testing window will open).
3. Enter a *Send to* recipient address, message body and, optionally, subject.
4. Click *Test* to send a test message.

Test success or failure message will be displayed in the same window:

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/notifications/media/test_email0.png)

#### User media

Once the email media type is configured, go to the *Users* > *Users* section and edit user profile to assign email media to the user.
Steps for setting up user media, being common for all media types, are described on the [Media types](../media.md#user-media) page.
