<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/users/authentication/saml | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/frontend_sections/users/authentication/saml> · Zabbix 8.0 · capturado em 2026-12-18

# SAML

#### Overview

SAML 2.0 [authentication](../authentication.md) can be used to sign in to Zabbix.

If SAML sign-in is configured without JIT user provisioning, the user must already exist in Zabbix; the user's Zabbix password is not used for authentication.
After successful SAML authentication, Zabbix matches the username attribute received from SAML with an existing local Zabbix username.

#### User provisioning

It is possible to configure JIT (just-in-time) **user provisioning** for SAML users.
In this case, it is not required that a user already exists in Zabbix.
The user account can be created when the user logs into Zabbix for the first time.

If JIT provisioning is enabled, a user group for deprovisioned users must be specified in the *Authentication* tab.

On top of JIT provisioning it is also possible to enable and configure SCIM (System for Cross-domain Identity Management) provisioning - *continuous* user account management for those users that have been created by user provisioning.
SCIM provisioning requires a Zabbix [API token](../api_tokens.md) (with Super admin permissions) for authentication into Zabbix.

For example, if a user is moved from one SAML group to another, the user will also be moved from one group to another in Zabbix; if a user is removed from a SAML group, the user will also be removed from the group in Zabbix and, if not belonging to any other group, added to the user group for deprovisioned users.

If SCIM is enabled and configured, a SAML user will be provisioned at the moment the user logs into Zabbix and continuously updated based on changes in SAML.
Already existing SAML users will not be provisioned, and only provisioned users will be updated.
Note that only valid media will be added to a user when the user is provisioned or updated.

If SCIM is not enabled, a SAML user will be provisioned (and later updated) at the moment the user logs into Zabbix.

If SAML authentication is enabled, users will be able to choose between logging in locally or via SAML single sign-on.
If JIT provisioning is used, then only single sign-on is possible.

#### Setting up identity provider

In order to work with Zabbix, a SAML identity provider ([onelogin.com](https://onelogin.com), [auth0.com](https://auth0.com), [okta.com](https://okta.com), etc.) needs to be configured in the following way:

- *Assertion Consumer URL* should be set to `<path_to_zabbix_ui>/index_sso.php?acs`
- *Single Logout URL* should be set to `<path_to_zabbix_ui>/index_sso.php?sls`

`<path_to_zabbix_ui>` examples: `https://example.com/zabbix/ui`,
`http://another.example.com/zabbix`, `http://<any_public_ip_address>/zabbix`

#### Setting up Zabbix

It is required to install php-openssl if you want to use SAML authentication in the frontend.

To use SAML authentication Zabbix should be configured in the following way:

1. Provide the SP private key and certificates.
An IdP certificate must be provided (paste or choose file) to activate SAML via the frontend.
An SP certificate and SP private key must be provided if *Sign* or *Encrypt* options are selected.

If `$SSO['CERT_STORAGE'] = 'database'` is set in the [frontend configuration file](../../../../installation/frontend.md#frontend-configuration-file) (`zabbix.conf.php`), you can paste the certificate text or upload the certificate file in the frontend during SAML configurationâno files are required on the filesystem.

If `$SSO['CERT_STORAGE'] = 'file'` is set in the configuration file, the certificate must be made available on the filesystem (by default in `ui/conf/certs` or the path configured in the configuration file) and the frontend will not store certificates in the database.
Note that if `$SSO['CERT_STORAGE']` is not set or is commented out, file storage is assumed.

By default, Zabbix will look in the following locations:

- ui/conf/certs/sp.key - SP private key file
- ui/conf/certs/sp.crt - SP cert file
- ui/conf/certs/idp.crt - IDP cert file

Certificate material may be imported via the frontend by pasting text or uploading files.
Although unencrypted imports are allowed for convenience in some environments, using [encrypted](../../../../security.md) transport is strongly recommended (for example, enable HTTPS/TLS for the Zabbix frontend).
When SAML certificates/keys are stored in the database, [enable TLS/SSL](../../../../security/db_encrypt.md) for database connections to protect traffic between the application and the database.  
Encrypt database backups that may contain SAML certificates or private keys, and limit access to backup files and to the database tables that store SAML material.
Restrict database user privileges to the minimum necessary.

2. All of the most important settings can be configured in the Zabbix frontend.
However, it is possible to specify [additional settings](#advanced-settings) in the configuration file.

![](https://www.zabbix.com/documentation/current/assets/en/manual/web_interface/frontend_sections/users/auth_saml.png)

Configuration parameters, available in the Zabbix frontend:

| Parameter | Description |
| --- | --- |
| *Enable SAML authentication* | Mark the checkbox to enable SAML authentication. |
| *Enable JIT provisioning* | Mark the checkbox to enable JIT user provisioning. |
| *IDP entity ID* | The unique entity identifier within the SAML identity provider. |
| *SSO service URL* | The URL users will be redirected to when logging in. |
| *SLO service URL* | The URL users will be redirected to when logging out. If left empty, the SLO service will not be used. |
| *Username attribute* | SAML attribute to be used as a username when logging into Zabbix. The list of supported values is determined by the identity provider.  Examples: uid userprincipalname samaccountname username userusername urn:oid:0.9.2342.19200300.100.1.1 urn:oid:1.3.6.1.4.1.5923.1.1.1.13 urn:oid:0.9.2342.19200300.100.1.44 |
| *SP entity ID* | The unique service provider identifier (if not matching, the operation will be rejected). It is possible to specify a URL or any string of data. |
| *SP name ID format* | Request a particular name ID format in the response.  Examples: urn:oasis:names:tc:SAML:2.0:nameid-format:persistent urn:oasis:names:tc:SAML:2.0:nameid-format:unspecified urn:oasis:names:tc:SAML:2.0:nameid-format:transient |
| *IdP certificate* | Contents of the service provider (SP) certificate for SAML single sign-on (SSO) service setup. |
| *SP private key* | Contents of the service provider (SP) Private Key for SAML single sign-on (SSO) service setup. Provides secure authentication and data exchange with the Identity Provider (IdP). |
| *SP certificate* | Contents of the service provider (SP) certificate for SAML single sign-on (SSO) service setup. |
| *Sign* | Unmark the checkboxes to disable SAML signatures for the corresponding entities: *Messages* *Assertions* *AuthN requests* *Logout requests* *Logout responses* |
| *Encrypt* | Mark the checkboxes to select entities for which SAML encryption should be enabled: *Name ID* *Assertions* |
| *Case-sensitive login* | Unmark the checkbox to disable case-sensitive login for usernames (enabled by default). Disabling case-sensitive login allows, for example, logging in as "admin" even if the Zabbix user is "Admin" or "ADMIN". Please note that if case-sensitive login is disabled and there are multiple Zabbix users with similar usernames (e.g., Admin and admin), the login for those users will always be denied with the following error message: "Authentication failed: supplied credentials are not unique." |
| *Configure JIT provisioning* | Mark this checkbox to show options related to JIT user provisioning. |
| *Group name attribute* | Specify the group name attribute for JIT user provisioning. |
| *User name attribute* | Specify the user name attribute for JIT user provisioning. |
| *User last name attribute* | Specify the user last name attribute for JIT user provisioning. |
| *User group mapping* | Map a SAML user group pattern to Zabbix user group and user role. This is required to determine what user group/role the provisioned user will get in Zabbix. Click *Add* to add a mapping. The *SAML group pattern* field supports wildcards (see a note below). The group name must match an existing group. If a SAML user matches several Zabbix user groups, the user becomes a member of all of them. If a user matches several Zabbix user roles, the role of the highest user type (Super admin, Admin, or User) is assigned to the user. If there are multiple roles with the same user type, the first role (sorted in alphabetical order) is assigned to the user. |
| *Media type mapping* | Map the user's SAML media attributes (e.g., email) to Zabbix user media for sending notifications. |
| *Enable SCIM provisioning* | Mark this checkbox to enable SCIM 2.0 provisioning. |

In the *SAML group pattern* field, the `*` wildcard behaves as `.*` in regular expressions, matching zero or more characters.
For example, the pattern `*Demo*Admin` matches both `WebDemoSuperAdmin` and `WebDemoAdmin` SAML groups.
The pattern must match the entire group name, so `Demo*Admin` (without the leading `*`) matches neither of these groups.

See examples of configuring SAML identity providers for sign-in and user provisioning into Zabbix with:

- [Microsoft Azure AD](../../../../appendix/install/azure_ad.md)
- [Okta](../../../../appendix/install/okta.md)
- [Onelogin](../../../../appendix/install/onelogin.md)

#### Notes on SCIM provisioning

For SCIM provisioning specify the path to the Zabbix frontend and append `api_scim.php` to it, on the identity provider side, i.e.:

```
https://<path-to-zabbix-ui>/api_scim.php
```

User attributes that are used in Zabbix (username, user name, user lastname and media attributes) need to be added as custom attributes and, if necessary, external namespace should be the same as user schema: `urn:ietf:params:scim:schemas:core:2.0:User`.

#### Advanced settings

Additional SAML parameters can be configured in the Zabbix [frontend configuration file](../../../../installation/frontend.md#frontend-configuration-file) (`zabbix.conf.php`):

- [`$SSO['SP_KEY']`](../../../frontend_conf_params.md#ssospkey)
- [`$SSO['SP_CERT']`](../../../frontend_conf_params.md#ssospcert)
- [`$SSO['IDP_CERT']`](../../../frontend_conf_params.md#ssoidpcert)
- [`$SSO['SETTINGS']`](../../../frontend_conf_params.md#ssosettings)

##### Configuration examples

Example 1: Connecting to a Zabbix instance with a load balancer using TLS/SSL

If a load balancer is used to connect to a Zabbix instance, and the load balancer uses TLS/SSL while Zabbix does not, specify the `baseurl`, `strict`, and `use_proxy_headers` parameters as follows:

```
$SSO['SETTINGS'] = [
    'strict' => false,
    'baseurl' => 'https://zabbix.example.com/zabbix/',
    'use_proxy_headers' => true
];
```

Example 2: Configuring custom SAML signature and digest algorithms

```
$SSO['SETTINGS'] = [
    'security' => [
        'signatureAlgorithm' => 'http://www.w3.org/2001/04/xmldsig-more#rsa-sha384'
        'digestAlgorithm' => 'http://www.w3.org/2001/04/xmldsig-more#sha384',
        // ...
    ],
    // ...
];
```

Example 3: Configuring SSO with Kerberos authentication using ADFS

```
$SSO['SETTINGS'] = [
    'security' => [
        'requestedAuthnContext' => [
            'urn:oasis:names:tc:SAML:2.0:ac:classes:Kerberos',
        ],
        'requestedAuthnContextComparison' => 'exact'
    ]
]; 
```

In this case, in the SAML configuration *SP name ID* field set:

```default
urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified
```
