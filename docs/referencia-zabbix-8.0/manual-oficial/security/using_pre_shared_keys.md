<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/security/using_pre_shared_keys | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/security/using_pre_shared_keys> · Zabbix 8.0 · capturado em 2026-12-18

# Encryption using pre-shared keys

### Overview

Each pre-shared key (PSK) in Zabbix actually is a pair of:

- non-secret PSK identity string,
- secret PSK string value.

PSK identity string is a non-empty UTF-8 string. For example, "PSK ID
001 Zabbix agentd". It is a unique name by which this specific PSK is
referred to by Zabbix components. Do not put sensitive information in
PSK identity string - it is transmitted over the network unencrypted.

PSK value is a hard to guess string of hexadecimal digits, for example, `e560cb0d918d26d31b4f642181f5f570ad89a390931102e5391d08327ba434e9`.

Never use the example PSK values provided in the documentation in production environments.
Instead, generate a unique, cryptographically secure PSK.

### Size limits

There are size limits for PSK identity and value in Zabbix, in some
cases a crypto library can have lower limit:

| Component | PSK identity max size | PSK value min size | PSK value max size |
| --- | --- | --- | --- |
| *Zabbix* | 128 UTF-8 characters | 128-bit (16-byte PSK, entered as 32 hexadecimal digits) | 2048-bit (256-byte PSK, entered as 512 hexadecimal digits) |
| *GnuTLS* | 128 bytes (may include UTF-8 characters) | - | 2048-bit (256-byte PSK, entered as 512 hexadecimal digits) |
| *OpenSSL 1.0.x, 1.1.0* | 127 bytes (may include UTF-8 characters) | - | 2048-bit (256-byte PSK, entered as 512 hexadecimal digits) |
| *OpenSSL 1.1.1* | 127 bytes (may include UTF-8 characters) | - | 512-bit (64-byte PSK, entered as 128 hexadecimal digits) |
| *OpenSSL 1.1.1a and later* | 127 bytes (may include UTF-8 characters) | - | 2048-bit (256-byte PSK, entered as 512 hexadecimal digits) |

Zabbix frontend allows configuring up to 128-character long PSK identity string and 2048-bit long PSK regardless of crypto libraries used.  
If some Zabbix components support lower limits, it is the user's responsibility to configure PSK identity and value with allowed length for these components.  
Exceeding length limits results in communication failures between Zabbix
components.

Before Zabbix server connects to agent using PSK, the server looks up the PSK identity and PSK value configured for that agent in database (actually in configuration cache).
Upon receiving a connection the agent uses PSK identity and PSK value from its [configuration file](../concepts/agent.md#configuration-file).
If both parties have the same PSK identity string and PSK value the connection may succeed.

Each PSK identity must be paired with only one value.
It is the user's responsibility to ensure that there are no two PSKs with the same identity string but different values.
Failing to do so may lead to unpredictable errors or disruptions of communication between Zabbix components using PSKs with this PSK identity string.

### Generating PSK

For example, a 256-bit (32 bytes) PSK can be generated using the following commands:

- with *OpenSSL*:

```
$ openssl rand -hex 32
af8ced32dfe8714e548694e2d29e1a14ba6fa13f216cb35c19d0feb1084b0429
```

- with *GnuTLS*:

```
$ psktool -u psk_identity -p database.psk -s 32
Generating a random key for user 'psk_identity'
Key stored to database.psk

$ cat database.psk 
psk_identity:9b8eafedfaae00cece62e85d5f4792c7d9c9bcc851b23216a1d300311cc4f7cb
```

Note that "psktool" above generates a database file with a PSK identity
and its associated PSK. Zabbix expects just a PSK in the PSK file, so
the identity string and colon (':') should be removed from the file.

### Configuring PSK for server-agent communication (example)

On the agent host, write the PSK value generated above into a file, for example, `/home/zabbix/zabbix_agentd.psk`.
The file must contain the PSK value on the first line.

Set access rights to PSK file - it must be readable only by Zabbix user.

Edit TLS parameters in the Zabbix [agent configuration file](../concepts/agent.md#configuration-file) (`zabbix_agentd.conf`). For example, set:

```
TLSConnect=psk
TLSAccept=psk
TLSPSKFile=/home/zabbix/zabbix_agentd.psk
TLSPSKIdentity=PSK 001
```

The agent will connect to server (active checks) and accept from server
and `zabbix_get` only connections using PSK. PSK identity will be "PSK
001".

Restart the agent. Now you can test the connection using `zabbix_get`,
for example:

```
zabbix_get -s 127.0.0.1 -k "system.cpu.load[all,avg1]" --tls-connect=psk --tls-psk-identity="PSK 001" --tls-psk-file=/home/zabbix/zabbix_agentd.psk
```

(To minimize downtime see how to change connection type in [Connection
encryption
management](../security.md#connection-encryption-management)).

Configure PSK encryption for this agent in Zabbix frontend:

1. Go to: *Data collection* > *Hosts*.
2. Select the host and click the *Encryption* tab.
3. Configure the PSK encryption details.

Example:

![psk\_config.png](https://www.zabbix.com/documentation/current/assets/en/manual/encryption/psk_config.png)

All mandatory input fields are marked with a red asterisk.

When configuration cache is synchronized with database the new
connections will use PSK. Check server and agent logfiles for error
messages.

### Configuring PSK for server - active proxy communication (example)

On the proxy, write the PSK value into a file, for example,
`/home/zabbix/zabbix_proxy.psk`. The file must contain PSK in the first
text string, for example:

```
e560cb0d918d26d31b4f642181f5f570ad89a390931102e5391d08327ba434e9
```

Set access rights to PSK file - it must be readable only by Zabbix user.

Edit TLS parameters in the Zabbix [proxy configuration file](../concepts/proxy.md#configuration-file) (`zabbix_proxy.conf`). For example, set:

```
TLSConnect=psk
TLSPSKFile=/home/zabbix/zabbix_proxy.psk
TLSPSKIdentity=PSK 002
```

The proxy will connect to server using PSK. PSK identity will be "PSK
002".

(To minimize downtime see how to change connection type in [Connection
encryption
management](../security.md#connection-encryption-management)).

Configure PSK for this proxy in Zabbix frontend. Go to
*Administration* > *Proxies*, select the proxy, go to *Encryption* tab. In
"Connections from proxy" mark `PSK`. Paste into "PSK identity" field
"PSK 002" and
"e560cb0d918d26d31b4f642181f5f570ad89a390931102e5391d08327ba434e9" into
"PSK" field. Click "Update".

Restart proxy. It will start using PSK-based encrypted connections to
server. Check server and proxy logfiles for error messages.

For a passive proxy the procedure is very similar.
The only difference - set `TLSAccept=psk` in the Zabbix [proxy configuration file](../concepts/proxy.md#configuration-file) and set *Connections to proxy* in Zabbix frontend to `PSK`.

### Troubleshooting PSK problems

##### PSK contains an odd number of hex-digits

Proxy or agent does not start, message in the proxy or agent log:

```
invalid PSK in file "/home/zabbix/zabbix_proxy.psk"
```

##### PSK identity string longer than 128 bytes is passed to GnuTLS

In TLS client side log:

```
gnutls_handshake() failed: -110 The TLS connection was non-properly terminated.
```

In TLS server side log.

```
gnutls_handshake() failed: -90 The SRP username supplied is illegal.
```

##### Too long PSK value used with OpenSSL 1.1.1

In connecting-side log:

```
...OpenSSL library (version OpenSSL 1.1.1  11 Sep 2018) initialized
...
...In zbx_tls_connect(): psk_identity:"PSK 1"
...zbx_psk_client_cb() requested PSK identity "PSK 1"
...End of zbx_tls_connect():FAIL error:'SSL_connect() set result code to SSL_ERROR_SSL: file ssl\statem\extensions_clnt.c line 801: error:14212044:SSL routines:tls_construct_ctos_early_data:internal error: TLS write fatal alert "internal error"'
```

In accepting-side log:

```
...Message from 123.123.123.123 is missing header. Message ignored.
```

This problem typically arises when upgrading OpenSSL from 1.0.x or 1.1.0
to 1.1.1 and if the PSK value is longer than 512-bit (64-byte PSK,
entered as 128 hexadecimal digits).

See also: [Value size
limits](using_pre_shared_keys.md#size-limits)
