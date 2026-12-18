<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/appendix/install/azure_ad | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/appendix/install/azure_ad> · Zabbix 8.0 · capturado em 2026-12-18

# SAML setup with Microsoft Entra ID

#### Overview

This section provides guidelines for configuring single sign-on and user provisioning into Zabbix
from Microsoft Entra ID (formerly Microsoft Azure Active Directory) using SAML 2.0 authentication.

#### Microsoft Entra ID configuration

##### Creating application

1. Log into Microsoft Entra admin center at [Microsoft Entra ID](https://entra.microsoft.com).
For testing purposes, you may create a free trial account in Microsoft Entra ID.

2. In Microsoft Entra admin center select *Applications* > *Enterprise applications* > *New application* > *Create your own application*.

3. Add the name of your app and select the *Integrate any other application...* option.
After that, click *Create*.

![](https://www.zabbix.com/documentation/current/assets/en/manual/appendix/install/entra_create_app.png)

##### Setting up single sign-on

1. In your application page, go to *Set up single sign on* and click *Get started*.
Then select *SAML*.

2. Edit *Basic SAML Configuration*:

- In *Identifier (Entity ID)* set a unique name to identify your app to Microsoft Entra ID, for example, `zabbix`;
- In *Reply URL (Assertion Consumer Service URL)* set the Zabbix single sign-on endpoint: `https://<path-to-zabbix-ui>/index_sso.php?acs`:

![](https://www.zabbix.com/documentation/current/assets/en/manual/appendix/install/entra_basic_saml.png)

Note that `https` is required.
To use this with Zabbix, add the following line to the [frontend configuration file](../../installation/frontend.md#frontend-configuration-file):

```
$SSO['SETTINGS'] = ['use_proxy_headers' => true];
```

3. Edit *Attributes & Claims*.
You must add all attributes that you want to pass to Zabbix (user\_name, user\_lastname, user\_email, user\_mobile, groups).

The attribute names are arbitrary.
Different attribute names may be used, however, it is required that they match the respective field value in Zabbix SAML settings.

- Click *Add new claim* to add an attribute:

![](https://www.zabbix.com/documentation/current/assets/en/manual/appendix/install/azure_claim.png)

- Click *Add a group claim* to add an attribute for passing groups to Zabbix:

![](https://www.zabbix.com/documentation/current/assets/en/manual/appendix/install/entra_claim_group.png)

It is important in this claim that the group names (rather than group IDs) are passed to Zabbix by the selected *Source attribute*.
Otherwise, JIT user provisioning will not work properly.

4. In *SAML Certificates* download the Base64 certificate provided by Entra ID and place it into `conf/certs` of the Zabbix frontend installation (the location may differ based on OS/source of your Zabbix installation).

Set 644 permissions to it by running:

```
chmod 644 entra.cer
```

5. Use the values from *Set up <your app name>* in Entra ID to configure Zabbix SAML authentication (see next section):

![](https://www.zabbix.com/documentation/current/assets/en/manual/appendix/install/entra_sso_settings.png)

#### Zabbix configuration

1. In Zabbix, go to the [SAML settings](../../web_interface/frontend_sections/users/authentication/saml.md#setting-up-zabbix) and fill the configuration options based on the Entra ID configuration:

![](https://www.zabbix.com/documentation/current/assets/en/manual/appendix/install/entra_zabbix_conf.png)

| Zabbix field | Setup field in Entra ID | Sample value |
| --- | --- | --- |
| *IdP entity ID* | Microsoft Entra identifier |  |
| *SSO service URL* | Login URL |  |
| *SLO service URL* | Logout URL |  |
| *SP entity ID* | Identifier (Entity ID) |  |
| *Username attribute* | Custom attribute (claim) | `user_email` |
| *Group name attribute* | Custom attribute (claim) | `groups` |
| *User name attribute* | Custom attribute (claim) | `user_name` |
| *User last name attribute* | Custom attribute (claim) | `user_lastname` |

2.Add the Base64 certificate provided by Entra ID.

If `$SSO['CERT_STORAGE'] = 'database'` is set in the [frontend configuration file](../../installation/frontend.md#frontend-configuration-file) (`zabbix.conf.php`), you can paste the certificate text or upload the certificate file in the frontend during SAML configurationâno files are required on the filesystem.

If `$SSO['CERT_STORAGE'] = 'file'` is set in the configuration file, the certificate must be made available on the filesystem (by default in `ui/conf/certs` or the path configured in the configuration file) and the frontend will not store certificates in the database.
Note that if `$SSO['CERT_STORAGE']` is not set or is commented out, file storage is assumed and certificates are read from `ui/conf/certs`.

It is also required to configure user group mapping.
Media mapping is optional.

3. Click the *Update* button to save these settings.

#### SCIM user provisioning

1. In your Entra ID application page, from the main menu open the Provisioning page.
Click *Get started* and then select Automatic provisioning mode:

- In *Tenant URL*, set the following value: `https://<path-to-zabbix-ui>/api_scim.php`
- In *Secret token*, enter a Zabbix API token with Super admin permissions.
- Click *Test connection* to see if the connection is established.

![](https://www.zabbix.com/documentation/current/assets/en/manual/appendix/install/entra_api_connection.png)

2. Now you can add all the attributes that will be passed with SCIM to Zabbix.
To do that, click *Mappings* and then on *Provision Microsoft Entra ID Users*.

![](https://www.zabbix.com/documentation/current/assets/en/manual/appendix/install/entra_scim_mappings_add.png)

At the bottom of the Attribute Mapping list, enable *Show advanced options*, and then click *Edit attribute list for customappsso*.

At the bottom of the attribute list, add your own attributes with type 'String':

![](https://www.zabbix.com/documentation/current/assets/en/manual/appendix/install/azure_scim_attrib.png)

Save the list.

3. Now you can add mappings for the added attributes.
At the bottom of the Attribute Mapping list, click *Add New Mapping* and create mappings as shown below:

![](https://www.zabbix.com/documentation/current/assets/en/manual/appendix/install/azure_scim_mapping.png)

When all mappings are added, save the list of mappings.

![](https://www.zabbix.com/documentation/current/assets/en/manual/appendix/install/azure_scim_mappings.png)

4. As a prerequisite of user provisioning into Zabbix, you must have users and groups configured in Entra ID.

To do that, go to *Microsoft Entra admin center* and then add users/groups in the respective Users and Groups pages.

5. When users and groups have been created in Entra ID, you can go to the *Users and groups* menu of your application and add them to the app.

6. Go to the *Provisioning* menu of your app, and click *Start provisioning* to have users provisioned to Zabbix.

Note that the Users PATCH request in Entra ID does not support changes in media.

#### Authentication request signing

It is possible to configure Entra ID to [validate the signature](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/howto-enforce-signed-saml-authentication) of signed authentication requests.

To make this work, create public/private keys:

```
openssl req -x509 -newkey rsa:4096 -keyout /usr/share/zabbix/conf/certs/request-sign.key -out /usr/share/zabbix/conf/certs/request-sign.pem -sha256 -days 1825 -nodes
```

Assign permissions:

```
chown apache /usr/share/zabbix/conf/certs/request-sign.key 
chmod 400 /usr/share/zabbix/conf/certs/request-sign.key
```

Update the Zabbix [frontend configuration](../../installation/frontend.md#frontend-configuration-file) by adding:

```
$SSO['SP_KEY'] = 'conf/certs/request-sign.key';
$SSO['SP_CERT'] = 'conf/certs/request-sign.crt';
```

#### Troubleshooting

Authentication issues may occur with MicroSoft Edge browsers when a user, trying to login to Zabbix via SAML, is already logged in with the MicroSoft Edge profile.
As a sign of such issue the user may be able to log in to Zabbix using MicroSoft Edge in private mode.

To avoid authentication issues in this case it may be necessary to set `requestedAuthnContext` to `false` in the Zabbix [frontend configuration file](../../installation/frontend.md#frontend-configuration-file).

```
$SSO['SETTINGS'] = [
    'security' => [
        'requestedAuthnContext' => false
    ]
]; 
```
