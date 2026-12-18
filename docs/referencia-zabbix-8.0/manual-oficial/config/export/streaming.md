<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/export/streaming | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/export/streaming> · Zabbix 8.0 · capturado em 2026-12-18

# Streaming to external systems

#### Overview

It is possible to stream item values and events from Zabbix to external systems over HTTP (see [protocol details](#protocol)).

The tag filter can be used to stream subsets of item values or events.

Two Zabbix server process types are responsible for data streaming: `connector manager` and `connector worker`.
A Zabbix internal item `zabbix[connector_queue]` allows you to monitor the count of values enqueued in the connector queue.

#### Configuration

The following steps are required to configure data streaming to an external system:

1. Have a remote system set up for receiving data from Zabbix.
For this purpose, the following tools are available:

- An example of a simple [receiver](https://git.zabbix.com/projects/ZT/repos/receiver/browse) that logs the received information in `events.ndjson` and `history.ndjson` files.
- [Kafka connector for Zabbix server](https://git.zabbix.com/projects/ZT/repos/kafka-connector/browse) - a lightweight server written in Go, designed to forward item values and events from a Zabbix server to a Kafka broker.

2. Set the required number of connector workers in Zabbix by adjusting the [`StartConnectors`](../../concepts/server/server_params.md#startconnectors) parameter in `zabbix_server.conf`.
The number of connector workers should match (or exceed if concurrent sessions are more than 1) the configured connector count in Zabbix frontend.
Then, restart Zabbix server.

3. Configure a new connector in Zabbix frontend (*Administration* > *General* > *Connectors*) and reload the server cache with the `zabbix_server -R config_cache_reload` command.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/connector.png)

Mandatory fields are marked by an asterisk.

| Parameter | Description |
| --- | --- |
| *Name* | Enter the connector name. |
| *Data type* | Select the data type to stream: **Item values** - stream item values from Zabbix to external systems; **Events** - stream events from Zabbix to external systems. |
| *URL* | Enter the receiver URL. User macros are supported. |
| *Tag filter* | Export only item values or events matching the tag filter. If not set, then export everything. It is possible to include as well as exclude specific tags and tag values. Several conditions can be set. Tag name matching is always case-sensitive.  There are several operators available for each condition: **Exists** - include the specified tag names; **Equals** - include the specified tag names and values (case-sensitive); **Contains** - include the specified tag names where the tag values contain the entered string (substring match, case-insensitive); **Does not exist** - exclude the specified tag names; **Does not equal** - exclude the specified tag names and values (case-sensitive); **Does not contain** - exclude the specified tag names where the tag values contain the entered string (substring match, case-insensitive).  There are two calculation types for conditions: **And/Or** - all conditions must be met, conditions having the same tag name will be grouped by the Or condition; **Or** - enough if one condition is met. |
| *Type of information* | Select the type of information (numeric (unsigned), numeric (float), character, etc.), by which to filter the item values that the connector should stream. This field is available if *Data type* is set to "Item values". |
| *HTTP authentication* | Select the authentication option: **None** - no authentication used; **Basic** - basic authentication is used; **NTLM** - NTLM ([Windows NT LAN Manager](http://en.wikipedia.org/wiki/NTLM)) authentication is used; **Kerberos** - Kerberos authentication is used (see also: [Configuring Kerberos with Zabbix](../../appendix/items/kerberos.md)); **Digest** - Digest authentication is used; **Bearer** - Bearer authentication is used. |
| *Username* | Enter the user name (up to 255 characters). User macros are supported. This field is available if *HTTP authentication* is set to "Basic", "NTLM", "Kerberos", or "Digest". |
| *Password* | Enter the user password (up to 255 characters). User macros are supported. This field is available if *HTTP authentication* is set to "Basic", "NTLM", "Kerberos", or "Digest". |
| *Bearer token* | Enter the Bearer token. User macros are supported. This field is available and required if *HTTP authentication* is set to "Bearer". |
| *Advanced configuration* | Click the *Advanced configuration* header to display advanced configuration options (see below). |
| *Max records per message* | Specify the maximum number of values or events that can be streamed within one message. |
| *Concurrent sessions* | Select the number of sender processes to run for this connector. Up to 100 sessions can be specified; the default value is "1". |
| *Attempts* | Number of attempts for streaming data. Up to 5 attempts can be specified; the default value is "1". |
| *Attempt interval* | Specify how long the connector should wait after an unsuccessful attempt to stream data. Up to 10s can be specified; the default value is "5s". This field is available if *Attempts* is set to "2" or more. Unsuccessful attempts are those where establishing a connection has failed, or where the HTTP response code is not 200, 201, 202, 203, 204. Retries are **triggered** in case of communication errors or when the HTTP response code is not 200, 201, 202, 203, 204, 400, 401, 403, 404, 405, 415, 422. Redirects are followed, so 302 -> 200 is a positive response; whereas 302 -> 503 will trigger a retry. |
| *Timeout* | Specify the message timeout (1-60 seconds, default - 5 seconds). [Time suffixes](../../appendix/suffixes.md#time-suffixes) are supported (e.g., `30s`, `1m`). User macros are supported. |
| *HTTP proxy* | You can specify an HTTP proxy to use in the following format: `[protocol://][username[:password]@]proxy.example.com[:port]` User macros are supported.  The optional `protocol://` prefix may be used to specify alternative proxy protocols (the protocol prefix support was added in cURL 7.21.7). With no protocol specified, the proxy will be treated as an HTTP proxy. By default, 1080 port will be used.  If *HTTP proxy* is specified, the proxy will overwrite proxy related environment variables like `http_proxy`, `HTTPS_PROXY`. If not specified, the proxy will not overwrite proxy-related environment variables. The entered value is passed on as is, no sanity checking takes place. You may also enter a SOCKS proxy address. If you specify the wrong protocol, the connector will fail to stream item values or events from Zabbix.  Note that only simple authentication is supported with HTTP proxy. |
| *SSL verify peer* | Mark the checkbox to verify the SSL certificate of the web server. The server certificate is verified against the trusted certificate authority (CA) certificates from the system-wide CA location. You can override the location of CA files using Zabbix server or proxy configuration parameter [`SSLCALocation`](../../concepts/server/server_params.md#sslcalocation). |
| *SSL verify host* | Mark the checkbox to verify that the *Common Name* field or the *Subject Alternate Name* field of the web server certificate matches. This sets the [`CURLOPT_SSL_VERIFYHOST`](http://curl.haxx.se/libcurl/c/CURLOPT_SSL_VERIFYHOST.html) cURL option. |
| *SSL certificate file* | Name of the SSL certificate file used for client authentication. The certificate file must be in PEM1 format. User macros are supported. If the certificate file also contains the private key, leave the *SSL key file* field empty. If the key is encrypted, specify the password in the *SSL key password* field. The directory containing this file is specified by Zabbix server or proxy configuration parameter [`SSLCertLocation`](../../concepts/server/server_params.md#sslcertlocation). |
| *SSL key file* | Name of the SSL private key file used for client authentication. The private key file must be in PEM1 format. User macros are supported. The directory containing this file is specified by Zabbix server or proxy configuration parameter [`SSLKeyLocation`](../../concepts/server/server_params.md#sslkeylocation). |
| *SSL key password* | SSL private key file password. User macros are supported. |
| *Description* | Enter the connector description. |
| *Enabled* | Mark the checkbox to enable the connector. |

When the Kafka connector is configured with a comma-separated list of bootstrap broker addresses (for example, `Kafka.URL=kafka1.example.com:9093,kafka2.example.com:9093`), the Kafka client connects to the broker(s) that respond first and uses their cluster metadata.
If the list contains addresses from different Kafka clusters, only the fastest-responding cluster will be used and other addresses will be logged as unavailable; as a result, startup warnings such as the following may appear even though the connector is connected:

```default
kafka cluster connected, but broker(s) "kafka1.example.com:9093, kafka2.example.com:9093" unavailable; will retry on message send if active brokers fail 
```

In some environments (private networks, container networks or non-standard DNS/hosts setups) hostnames or IPs may resolve to loopback addresses (for example, `127.0.0.1`/`localhost`) or be normalized by the client, which can make such warnings misleading.
To reduce confusion, ensure all `Kafka.URL` addresses belong to the same Kafka cluster, verify DNS resolution from the connector host and the brokers' `advertised.listeners`, and prefer addresses that resolve to the broker's advertised address.

#### Protocol

Communication between the server and the receiver is done over HTTP using REST API, NDJSON, "Content-Type: application/x-ndjson".

For more details, see [Newline-delimited JSON export protocol](files.md#newlinedelimited-json-export-protocol).

##### Server request

Example of streaming item values:

```
POST /v1/history HTTP/1.1
Host: localhost:8080
Accept: */*
Accept-Encoding: deflate, gzip, br, zstd
Content-Length: 628
Content-Type: application/x-ndjson

{"host":{"host":"Zabbix server","name":"Zabbix server"},"groups":["Zabbix servers"],"item_tags":[{"tag":"foo","value":"test"}],"itemid":44457,"name":"foo","clock":1673454303,"ns":800155804,"value":0,"type":3}
{"host":{"host":"Zabbix server","name":"Zabbix server"},"groups":["Zabbix servers"],"item_tags":[{"tag":"foo","value":"test"}],"itemid":44457,"name":"foo","clock":1673454303,"ns":832290669,"value":1,"type":3}
{"host":{"host":"Zabbix server","name":"Zabbix server"},"groups":["Zabbix servers"],"item_tags":[{"tag":"bar","value":"test"}],"itemid":44458,"name":"bar","clock":1673454303,"ns":867770366,"value":123,"type":3}
```

Example of streaming events:

```
POST /v1/events HTTP/1.1
Host: localhost:8080
Accept: */*
Accept-Encoding: deflate, gzip, br, zstd
Content-Length: 333
Content-Type: application/x-ndjson

{"clock":1673454303,"ns":800155804,"value":1,"eventid":5,"name":"trigger for foo being 0","severity":0,"hosts":[{"host":"Zabbix server","name":"Zabbix server"}],"groups":["Zabbix servers"],"tags":[{"tag":"foo_trig","value":"test"},{"tag":"foo","value":"test"}]}
{"clock":1673454303,"ns":832290669,"value":0,"eventid":6,"p_eventid":5}
```

##### Receiver response

The response consists of the HTTP response status code and the JSON payload.
The HTTP response status code must be "200", "201", "202", "203", or "204" for requests that were handled successfully, other for failed requests.

Example of success:

```
HTTP/1.1 200 OK
Content-Type: application/json
X-Content-Type-Options: nosniff
Date: Tue, 21 Apr 2026 10:13:04 GMT
Content-Length: 23

{"response":"success"}
```

Example with errors:

```
HTTP/1.1 422 Unprocessable Entity
Content-Type: application/json
X-Content-Type-Options: nosniff
Date: Tue, 21 Apr 2026 12:15:01 GMT
Content-Length: 55

{"error":"invalid character '{' after top-level value"}
```
