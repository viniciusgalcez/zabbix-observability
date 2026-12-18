<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/security/db_encrypt/postgres | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/security/db_encrypt/postgres> · Zabbix 8.0 · capturado em 2026-12-18

# PostgreSQL encryption configuration

### Overview

This section provides several encryption configuration examples for RHEL 9 and PostgreSQL 16.

Connection between Zabbix frontend and PostgreSQL cannot be encrypted (parameters in GUI are disabled), if the value of *Database host* field begins with a slash or the field is empty.

### Pre-requisites

Install the PostgreSQL database using the [official repository](https://www.postgresql.org/download/linux/redhat/).

PostgreSQL is not configured to accept TLS connections out-of-the-box.
Please follow instructions from PostgreSQL documentation for [certificate preparation with postgresql.conf](https://www.postgresql.org/docs/16/ssl-tcp.html) and also for [user access control](https://www.postgresql.org/docs/16/auth-pg-hba-conf.html) through `pg_hba.conf`.

By default, the PostgreSQL socket is bound to the localhost, for the network remote connections to allow listening on the real network interface.

PostgreSQL settings for all [modes](../db_encrypt.md#terminology) can look like this:

`/var/lib/pgsql/16/data/postgresql.conf`:

```default
...
ssl = on
ssl_ca_file = 'root.crt'
ssl_cert_file = 'server.crt'
ssl_key_file = 'server.key'
ssl_ciphers = 'HIGH:MEDIUM:+3DES:!aNULL'
ssl_prefer_server_ciphers = on
ssl_min_protocol_version = 'TLSv1.3'
...
```

For access control adjust `/var/lib/pgsql/16/data/pg_hba.conf`:

```default
...
### require, verify CA
hostssl all all 0.0.0.0/0 scram-sha-256

### verify full
hostssl all all 0.0.0.0/0 scram-sha-256 clientcert=verify-full
...
```

The `clientcert=verify-full` option makes PostgreSQL also require a client certificate whose Common Name (CN) matches the database user name.
If Zabbix server and Zabbix frontend connect as different users, each of them needs its own client certificate.

### Transport-only encryption

#### Frontend

To enable transport-only encryption for connections between Zabbix
frontend and the database:

- Check *Database TLS encryption*
- Leave *Verify database certificate* unchecked

![](https://www.zabbix.com/documentation/current/assets/en/manual/appendix/install/encrypt_db_transport2.png)

#### Server

To enable transport-only encryption for connections between server and the database, edit the [server configuration file](../../concepts/server.md#configuration-file):

```default
...
DBHost=10.211.55.9
DBName=zabbix
DBUser=zbx_srv
DBPassword=<strong_password>
DBTLSConnect=required
...
```

### Encryption with certificate authority verification

#### Frontend

To enable encryption with certificate authority verification for connections between Zabbix frontend and the database:

- Check *Database TLS encryption* and *Verify database certificate*
- Specify path to *Database TLS CA file*

![](https://www.zabbix.com/documentation/current/assets/en/manual/appendix/install/encrypt_db_verify_ca2.png)

Alternatively, this can be set in the [frontend configuration file](../../installation/frontend.md#frontend-configuration-file) (`zabbix.conf.php`):

```
...
$DB['ENCRYPTION'] = true;
$DB['KEY_FILE'] = '';
$DB['CERT_FILE'] = '';
$DB['CA_FILE'] = '/etc/ssl/pgsql/root.crt';
$DB['VERIFY_HOST'] = false;
$DB['CIPHER_LIST'] = '';
...
```

#### Server

To enable encryption with certificate verification for connections between Zabbix server and the database, edit the [server configuration file](../../concepts/server.md#configuration-file) (replace `<strong_password>` with a strong, unique password):

```default
...
DBHost=10.211.55.9
DBName=zabbix
DBUser=zbx_srv
DBPassword=<strong_password>
DBTLSConnect=verify_ca
DBTLSCAFile=/etc/ssl/pgsql/root.crt
...
```

### Encryption with full verification

#### Frontend

To enable encryption with certificate and database host identity verification for connections between Zabbix frontend and the database:

- Check *Database TLS encryption* and *Verify database certificate*
- Specify path to *Database TLS key file*
- Specify path to *Database TLS CA file*
- Specify path to *Database TLS certificate file*
- Check *Database host verification*

![](https://www.zabbix.com/documentation/current/assets/en/manual/appendix/install/encrypt_db_verify_full2.png)

Alternatively, this can be set in the [frontend configuration file](../../installation/frontend.md#frontend-configuration-file) (`zabbix.conf.php`):

```
$DB['ENCRYPTION'] = true;
$DB['KEY_FILE'] = '/etc/ssl/pgsql/client.key';
$DB['CERT_FILE'] = '/etc/ssl/pgsql/client.crt';
$DB['CA_FILE'] = '/etc/ssl/pgsql/root.crt';
$DB['VERIFY_HOST'] = true;
$DB['CIPHER_LIST'] = '';
...
```

#### Server

To enable encryption with certificate and database host identity verification for connections between Zabbix server and the database, edit the [server configuration file](../../concepts/server.md#configuration-file):

```default
...
DBHost=10.211.55.9
DBName=zabbix
DBUser=zbx_srv
DBPassword=<strong_password>
DBTLSConnect=verify_full
DBTLSCAFile=/etc/ssl/pgsql/root.crt
DBTLSCertFile=/etc/ssl/pgsql/client.crt
DBTLSKeyFile=/etc/ssl/pgsql/client.key
...
```
