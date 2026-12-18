<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/security/best_practices | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/security/best_practices> · Zabbix 8.0 · capturado em 2026-12-18

# Security best practices

### Overview

This section contains best practices for setting up Zabbix in a secure way.

The practices in this section are not required for the functioning of Zabbix but are recommended for better system security.

For best practices on keeping Zabbix mobile app and Zabbix bridge adapter secure, see [Secure mobile access](https://www.zabbix.com/documentation/current/en/app/secure_mobile_access).

### UTF-8 encoding

UTF-8 is the only encoding supported by Zabbix.
It is known to work without any security flaws.
Users should be aware that there are known security issues if using some of the other encodings.

### Windows installer paths

When using Windows installers, it is recommended to use the default paths provided by the installer.
Using custom paths without proper permissions could compromise the security of the installation.

### Macros in user-defined global scripts

To enhance security, it is recommended to use [macro functions](../config/macros/macro_functions.md) instead of plain macros in user-defined global [scripts](../web_interface/frontend_sections/alerts/scripts.md), as macros are not automatically escaped.

### Zabbix Security Advisories and CVE database

See [*Zabbix Security Advisories and CVE database*](https://www.zabbix.com/security_advisories).

### HTML email templates

When creating or editing [message templates](../config/notifications/media.md#message-templates) used for HTML emails, always wrap every macro with the `htmlencode()` macro function.
For example:

```default
<b>Problem started</b> at {{EVENT.TIME}.htmlencode()} on {{EVENT.DATE}.htmlencode()}<br><b>Problem name:</b>
{{EVENT.NAME}.htmlencode()}<br><b>Host:</b> {{HOST.NAME}.htmlencode()}
<br><b>Severity:</b>
{{EVENT.SEVERITY}.htmlencode()}<br><b>Operational
data:</b> {{EVENT.OPDATA}.htmlencode()}<br><b>Original problem ID:</b> {{EVENT.ID}.htmlencode()}<br>{{TRIGGER.URL}.htmlencode()}
```

Using `htmlencode()` ensures that any HTML characters in macro values are escaped and prevents injection of HTML into notifications (for example, an attacker inserting a malicious/phishing link into a notification).

Note: the default HTML email messages provided by Zabbix already apply `htmlencode()` to macros.
This guidance applies when editing existing templates or creating new onesâverify that macros are encoded before using a template to send HTML email.

### Frontend connections to Zabbix server

To enhance security, it is recommended to allow frontend connections to Zabbix server only from known addresses.
To do so, in the [`FrontendAllowedIP`](../concepts/server/server_params.md#frontendallowedip) parameter of the server configuration file (`zabbix_server.conf`), list the IP addresses, CIDR ranges, or DNS names from which Zabbix frontend is allowed to connect, then restart Zabbix server.
By default, this parameter is not set, and frontend connections are accepted from any address.

It is also recommended to encrypt these connections; see [Secure connection between frontend and server](frontend_encrypt.md).
