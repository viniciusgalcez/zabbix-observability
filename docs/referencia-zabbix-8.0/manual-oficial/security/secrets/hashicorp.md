<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/security/secrets/hashicorp | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/security/secrets/hashicorp> · Zabbix 8.0 · capturado em 2026-12-18

# HashiCorp configuration

### Overview

This section explains how to configure Zabbix for retrieving secrets from HashiCorp Vault KV Secrets Engine - Version 2.

The vault should be deployed and configured as described in the official [HashiCorp documentation](https://www.vaultproject.io/docs/secrets/kv/kv-v2).

To learn about configuring TLS in Zabbix, see [*Storage of secrets*](../secrets.md#tls-configuration).

### Retrieving database credentials

To retrieve a secret with database credentials successfully, it is required to configure both:

- Zabbix server/proxy
- Zabbix frontend

#### Server/proxy

To configure Zabbix [server](../../concepts/server/server_params.md) or [proxy](../../concepts/proxy/proxy_params.md),
specify the following configuration parameters in the configuration file:

- `Vault` - which vault provider should be used.
- `VaultToken` - vault authentication token (see Zabbix server/proxy configuration file for details); cannot be used with `VaultAppRoleID`.
- `VaultAppRoleID` and `VaultAppSecretID` - vault authentication role ID and secret ID (see Zabbix server/proxy configuration file for details); cannot be used with `VaultToken`.
- `VaultURL` - vault server HTTP(S) URL.
- `VaultDBPath` - path to the vault secret containing database credentials (this option can only be used if DBUser and DBPassword are not specified).
  Zabbix server or proxy will retrieve the credentials by keys "password" and "username".
- `VaultPrefix` - custom prefix for the vault path or query, depending on the vault; if not specified, the most suitable default will be used.
  Note that the prefix must start and end with `/`.

`Vault`, `VaultToken` (or `VaultAppRoleID`/`VaultAppSecretID`), `VaultURL`, and `VaultPrefix` configuration parameters are also used for vault authentication when processing secret vault macros by Zabbix server (and Zabbix proxy, if [configured](../../web_interface/frontend_sections/administration/general.md#other)). Zabbix server and proxies will not resolve vault secret macros that point to the secret set in `VaultDBPath` or in the `vault_path` option of `TelemetryProvider`.  
  
Using different tokens for different proxies is strongly recommended.

Zabbix server and Zabbix proxy read the vault-related configuration parameters from `zabbix_server.conf` and `zabbix_proxy.conf` upon startup.
Additionally, Zabbix server and Zabbix proxy will read the `VAULT_TOKEN` environment variable once during startup and will unset it so that it would not be available through forked scripts; it is an error if both `VaultToken` and `VAULT_TOKEN` parameters contain a value.

##### Example

1. Configure the Zabbix server parameters.

Do not use the example token, role ID, or secret ID values from the documentation in production environments.

- If using `VAULT_TOKEN` environment variable, specify the following parameters in Zabbix [server configuration file](../../concepts/server.md#configuration-file) (`zabbix_server.conf`) and set the variable:

```
Vault=HashiCorp
VaultURL=https://127.0.0.1:8200
VaultDBPath=database
VaultPrefix=/v1/secret/data/zabbix/
```

Set the `VAULT_TOKEN` environment variable for the Zabbix server before it starts:

```
export VAULT_TOKEN=hvs.<TOKEN_DE_EXEMPLO_REMOVIDO>
zabbix_server -c /etc/zabbix/zabbix_server.conf
```

- If using `VaultToken` parameter, specify the following parameters in Zabbix server configuration file:

If you use the `VaultToken` parameter, the token is stored in plain text in the configuration file.
Set the file permissions to `0600` so that only the user running Zabbix server or proxy can read it.

```
Vault=HashiCorp
VaultToken=hvs.<TOKEN_DE_EXEMPLO_REMOVIDO>
VaultURL=https://127.0.0.1:8200
VaultDBPath=database
VaultPrefix=/v1/secret/data/zabbix/
```

- If using `VaultAppRoleID` parameter, specify the following parameters in Zabbix server configuration file:

If you use the `VaultAppSecretID` parameter, the secret ID is stored in plain text in the configuration file.
Set the file permissions to `0600` so that only the user running Zabbix server or proxy can read it.

```
Vault=HashiCorp
VaultAppRoleID=6f1567f1-538d-7d70-e8e4-5d3e59471b2e
VaultAppSecretID=89dac8b1-f7d6-96a7-2ecf-f94d2de3d6f1
VaultURL=https://127.0.0.1:8200
VaultDBPath=database
VaultPrefix=/v1/secret/data/zabbix/
```

2. Run the following CLI commands to create the required secret in the vault:

```
# Enable "secret/" mount point if not already enabled; note that "kv-v2" must be used.
vault secrets enable -path=secret/ kv-v2

# Put new secrets with keys username and password under mount point "secret/" and path "zabbix/database".
vault kv put -mount=secret zabbix/database username=zabbix password=<password>

# Test that secret is successfully added.
vault kv get secret/zabbix/database

# Finally test with Curl; note that "data" need to be manually added after mount point and "/v1" before the mount point, also see --capath parameter.
curl --header "X-Vault-Token: <VaultToken>" https://127.0.0.1:8200/v1/secret/data/zabbix/database
```

3. As a result, Zabbix server will retrieve the following credentials for database authentication:

- Username: zabbix
- Password: <password>

#### Frontend

Zabbix frontend can be configured to retrieve database credentials from the vault either during frontend [installation](../../installation/frontend.md) or by updating the frontend configuration file (`zabbix.conf.php`).

If the vault credentials have changed since the previous frontend installation, [update existing configuration](#updating-existing-configuration).

During **frontend installation** the connection parameters must be specified at the [*Configure DB Connection*](../../installation/frontend.md#configure-db-connection) step.

Configuration example using token authentication:

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/hashicorp_setup.png)

Configuration example using AppRole authentication:

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/hashicorp_setup2.png)

| Parameter | Mandatory | Default value | Description |
| --- | --- | --- | --- |
| *Store credentials in* | no |  | Select **HashiCorp Vault**. |
| *Vault API endpoint* | yes | <https://localhost:8200> | Specify the URL for connecting to the vault in the format `scheme://host:port` |
| *Vault prefix* | no | /v1/secret/data/ | Provide a custom prefix for the vault path or query. If not specified, the default is used. Example: `/v1/secret/data/zabbix/` |
| *Vault secret path* | yes |  | A path to the secret from where credentials for the database shall be retrieved by the keys "password" and "username". Example: `database` |
| *Vault authentication type* | no |  | Select vault authentication type: **Token** - use token authentication; **AppRole** - use AppRole authentication method. |
| *Vault authentication token* | yes |  | Provide an authentication token for read-only access to the secret path. See [HashiCorp documentation](https://learn.hashicorp.com/tutorials/vault/tokens) for information about creating tokens and vault policies. This field is only available if *Token* is selected as the vault authentication type. |
| *Vault authentication role ID* | yes |  | Provide the role ID of the AppRole. See [HashiCorp documentation](https://developer.hashicorp.com/vault/docs/auth/approle) for information about AppRoles. This field is only available if *AppRole* is selected as the vault authentication type. |
| *Vault authentication secret ID* | yes |  | Provide the secret ID issued against the AppRole. See [HashiCorp documentation](https://developer.hashicorp.com/vault/docs/auth/approle) for information about AppRoles. This field is only available if *AppRole* is selected as the vault authentication type. |

### Retrieving user macro values

To use HashiCorp Vault for storing *Vault secret* user macro values, make sure that:

- Zabbix server/proxy is [configured](hashicorp.md#serverproxy) to work with HashiCorp Vault.
- The *Vault provider* parameter in [*Administration* > *General* > *Other*](../../web_interface/frontend_sections/administration/general.md#other) is set to "HashiCorp Vault" (default).

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/provider_hashicorp.png)

Zabbix server (and Zabbix proxy, if [configured](../../web_interface/frontend_sections/administration/general.md#other)) require access to *Vault secret* macro values from the vault.
Zabbix frontend does not need such access.

The macro value should contain a reference path (as `path:key`, for example, `macros:password`).
The authentication token specified during Zabbix server/proxy configuration (by the `VaultToken` parameter) must provide read-only access to this path.

See [*Vault secret macros*](../../config/macros/secret_macros.md#vault-secret) for detailed information on macro value processing by Zabbix.

**Path syntax**

The symbols forward slash ("/") and colon (":") are reserved.

A forward slash can only be used to separate a mount point from a path (e.g., *secret/zabbix* where the mount point is "secret" and the path is "zabbix"). In the case of Vault macros, a colon can only be used to separate a path/query from a key.

It is possible to URL-encode the forward slash and colon symbols if there is a need to create a mount point with the name that is separated by a forward slash (e.g., *foo/bar/zabbix*, where the mount point is "foo/bar" and the path is "zabbix", can be encoded as "foo%2Fbar/zabbix") and if a mount point name or path need to contain a colon.

**Example**

1. In Zabbix, add a user macro {$PASSWORD} of type "Vault secret" and with the value `macros:password`

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/hashi_macro.png)

2. Run the following CLI commands to create required secret in the vault:

```
# Enable "secret/" mount point if not already enabled; note that "kv-v2" must be used.
vault secrets enable -path=secret/ kv-v2

# Put new secret with key "password" under mount point "secret/" and path "zabbix/macros".
vault kv put -mount=secret zabbix/macros password=<password>

# Test that secret is successfully added.
vault kv get secret/zabbix/macros

# Finally test with Curl; note that "data" need to be manually added after mount point and "/v1" before the mount point, also see --capath parameter.
curl --header "X-Vault-Token: <VaultToken>" https://127.0.0.1:8200/v1/secret/data/zabbix/macros
```

3. As a result, Zabbix will resolve the macro {$PASSWORD} to the value: <password>

### Updating existing configuration

To update an existing configuration for retrieving secrets from a HashiCorp Vault:

1. Update the Zabbix server or proxy configuration file parameters as described in the [*Database credentials*](#retrieving-database-credentials) section.
2. Update the Zabbix [frontend configuration file](../../installation/frontend.md#frontend-configuration-file) parameters:

Using Vault token:

```
$DB['VAULT']                    = 'HashiCorp';
$DB['VAULT_URL']                = 'https://localhost:8200';
$DB['VAULT_DB_PATH']            = 'database';
$DB['VAULT_TOKEN']              = 'hvs.<TOKEN_DE_EXEMPLO_REMOVIDO>';
$DB['VAULT_PREFIX']             = '/v1/secret/data/zabbix/';
```

Or, using Vault AppRole method:

```
$DB['VAULT']                    = 'HashiCorp';
$DB['VAULT_URL']                = 'https://localhost:8200';
$DB['VAULT_DB_PATH']            = 'database';
$DB['VAULT_APP_ROLE_ID']        = '6f1567f1-538d-7d70-e8e4-5d3e59471b2e';
$DB['VAULT_APP_SECRET_ID']      = '89dac8b1-f7d6-96a7-2ecf-f94d2de3d6f1';
$DB['VAULT_PREFIX']             = '/v1/secret/data/zabbix/';
```

3. Configure user macros as described in the [*User macro values*](#frontend) section, if necessary.

To update an existing configuration for retrieving secrets from a CyberArk Vault, see [*CyberArk configuration*](cyberark.md#update-existing-configuration).

### Troubleshooting

1. In Zabbix server/proxy log file:

```default
237839:20260729:130916.425 Vault token renew started to fail: cannot login into HashiCorp vault with AppRole method: unsuccessful response code "503"
```

Probable cause: HashiCorp Vault has been (re)started, but has not been unsealed (required in default configuration, not required if Auto Unseal is configured).

2. In Zabbix server/proxy log file:

```default
235545:20260729:125617.944 Vault token renew started to fail: cannot login into HashiCorp vault with AppRole method: unsuccessful response code "400"
```

or

```default
235545:20260729:125718.537 Vault token renew failed: cannot login into HashiCorp vault with AppRole method: unsuccessful response code "400"
```

Probable cause: VaultAppSecretID has expired or reached its usage limit in HashiCorp vault.
