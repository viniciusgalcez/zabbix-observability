<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/concepts/proxy/server_proxy_protocol | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/concepts/proxy/server_proxy_protocol> · Zabbix 8.0 · capturado em 2026-12-18

# Server-proxy data exchange protocol

Server - proxy data exchange is based on JSON format.

Request and response messages must begin with [header and data
length](../../concepts.md#header).

### Passive proxy

##### Configuration request

The server will first send an empty `proxy config` request.
This request is sent every `ProxyConfigFrequency` (server configuration parameter) seconds.

The proxy responds with the current proxy version, session token and configuration revision.
The server responds with the configuration data that need to be updated.

| name | | | | | value type | description |
| --- | --- | --- | --- | --- | --- | --- |
| serverâproxy: | | | | | | |
| **request** | | | | | *string* | 'proxy config' |
|  | | | | | | |
| proxyâserver: | | | | | | |
| **version** | | | | | *string* | Proxy version (<major>.<minor>.<build>). |
| **session** | | | | | *string* | Proxy configuration session token. |
| **config\_revision** | | | | | *number* | Proxy configuration revision. |
|  | | | | | | |
| serverâproxy: | | | | | | |
| **full\_sync** | | | | | *number* | 1 - if full configuration data is sent; absent otherwise (optional). |
| **data** | | | | | *array* | Object of table data. Absent if configuration has not been changed (optional). |
|  | **<table>** | | | | *object* | One or more objects with <table> data (optional, depending on changes). |
|  | **fields** | | | *array* | Array of field names. |
|  | - | | *string* | Field name. |
| **data** | | | *array* | Array of rows. |
|  | - | | *array* | Array of columns. |
|  | - | *string*,*number* | Column value with type depending on column type in database schema. |
|  | | | | | | |
| **macro.secrets** | | | | | *object* | Secret macro information, absent if there are no changes in vault macros (optional). |
| **config\_revision** | | | | | *number* | Configuration cache revision - sent with configuration data (optional). |
| **del\_hostids** | | | | | *array* | Array of removed hostids (optional). |
|  | - | | | | *number* | Host identifier. |
| **del\_macro\_hostids** | | | | | *array* | Array of hostids with all macros removed (optional). |
|  | - | | | | *number* | Host identifier. |
|  | | | | | | |
| proxyâserver: | | | | | | |
| **response** | | | | | *string* | Request success information ('success' or 'failed'). |
| **version** | | | | | *string* | Proxy version (<major>.<minor>.<build>). |

Example:

serverâproxy:

```
{
  "request":"proxy config"
} 
```

proxyâserver:

```
{
  "version": "8.0.0",
  "session": "0033124949800811e5686dbfd9bcea98",
  "config_revision": 0
}
```

serverâproxy:

```
{
    "full_sync": 1,
    "data": {
        "hosts": {
            "fields": ["hostid", "host", "status", "ipmi_authtype", "ipmi_privilege", "ipmi_username", "ipmi_password", "name", "tls_connect", "tls_accept", "tls_issuer", "tls_subject", "tls_psk_identity", "tls_psk"],
            "data": [
                [10084, "Zabbix server", 0, -1, 2, "", "", "Zabbix server", 1, 1, "", "", "", ""]
            ]
        },
        "interface": {
            "fields": ["interfaceid", "hostid", "main", "type", "useip", "ip", "dns", "port", "available"],
            "data": [
                [1, 10084, 1, 1, 1, "127.0.0.1", "", "10053", 1]
            ]
        },
        "interface_snmp": {
            "fields": ["interfaceid", "version", "bulk", "community", "securityname", "securitylevel", "authpassphrase", "privpassphrase", "authprotocol", "privprotocol", "contextname", "max_repetitions", "retries"],
            "data": []
        },
        "host_inventory": {
            "fields": ["hostid", "type", "type_full", "name", "alias", "os", "os_full", "os_short", "serialno_a", "serialno_b", "tag", "asset_tag", "macaddress_a", "macaddress_b", "hardware", "hardware_full", "software", "software_full", "software_app_a", "software_app_b", "software_app_c", "software_app_d", "software_app_e", "contact", "location", "location_lat", "location_lon", "notes", "chassis", "model", "hw_arch", "vendor", "contract_number", "installer_name", "deployment_status", "url_a", "url_b", "url_c", "host_networks", "host_netmask", "host_router", "oob_ip", "oob_netmask", "oob_router", "date_hw_purchase", "date_hw_install", "date_hw_expiry", "date_hw_decomm", "site_address_a", "site_address_b", "site_address_c", "site_city", "site_state", "site_country", "site_zip", "site_rack", "site_notes", "poc_1_name", "poc_1_email", "poc_1_phone_a", "poc_1_phone_b", "poc_1_cell", "poc_1_screen", "poc_1_notes", "poc_2_name", "poc_2_email", "poc_2_phone_a", "poc_2_phone_b", "poc_2_cell", "poc_2_screen", "poc_2_notes"],
            "data": [
                [10084, "", "", ..., "56.95387", "24.22067", ..., ""]
            ]
        },
        "items": {
            "fields": ["itemid", "type", "snmp_oid", "hostid", "key_", "delay", "history", "status", "value_type", "trapper_hosts", "logtimefmt", "params", "ipmi_sensor", "authtype", "username", "password", "publickey", "privatekey", "flags", "interfaceid", "inventory_link", "jmx_endpoint", "master_itemid", "timeout", "url", "query_fields", "posts", "status_codes", "follow_redirects", "post_type", "http_proxy", "headers", "retrieve_mode", "request_method", "output_format", "ssl_cert_file", "ssl_key_file", "ssl_key_password", "verify_peer", "verify_host", "allow_traps"],
            "data": [
                [44161, 7, "", 10084, "agent.hostmetadata", "10s", "90d", 0, 1, "", "", "", "", 0, "", "", "", "", 0, null, 0, "", null, "3s", "", "", "", "200", 1, 0, "", "", 0, 0, 0, "", "", "", 0, 0, 0],
                [44162, 0, "", 10084, "agent.ping", "10s", "90d", 0, 3, "", "", "", "", 0, "", "", "", "", 0, 1, 0, "", null, "3s", "", "", "", "200", 1, 0, "", "", 0, 0, 0, "", "", "", 0, 0, 0]
            ]
        },
        "item_rtdata": {
            "fields": ["itemid", "lastlogsize", "mtime"],
            "data": [
                [44161, 0, 0],
                [44162, 0, 0]
            ]
        },
        "item_preproc": {
            "fields": ["item_preprocid", "itemid", "step", "type", "params", "error_handler", "error_handler_params"],
            "data": []
        },
        "item_parameter": {
            "fields": ["item_parameterid", "itemid", "name", "value"],
            "data": []
        },
        "globalmacro": {
            "fields": ["globalmacroid", "macro", "value", "type"],
            "data": [
                [2, "{$SNMP_COMMUNITY}", "public", 0]
            ]
        },
        "hosts_templates": {
            "fields": ["hosttemplateid", "hostid", "templateid", "link_type"],
            "data": []
        },
        "hostmacro": {
            "fields": ["hostmacroid", "hostid", "macro", "value", "type", "automatic"],
            "data": [
                [5676, 10084, "{$M}", "AppID=zabbix_server&Query=Safe=passwordSafe;Object=zabbix:Content", 2, 0]
            ]
        },
        "drules": {
            "fields": ["druleid", "name", "iprange", "delay"],
            "data": [
                [2, "Local network", "127.0.0.1", "10s"]
            ]
        },
        "dchecks": {
            "fields": ["dcheckid", "druleid", "type", "key_", "snmp_community", "ports", "snmpv3_securityname", "snmpv3_securitylevel", "snmpv3_authpassphrase", "snmpv3_privpassphrase", "uniq", "snmpv3_authprotocol", "snmpv3_privprotocol", "snmpv3_contextname", "host_source", "name_source"],
            "data": [
                [2, 2, 9, "system.uname", "", "10052", "", 0, "", "", 0, 0, 0, "", 1, 0]
            ]
        },
        "regexps": {
            "fields": ["regexpid", "name"],
            "data": [
                [1, "File systems for discovery"],
                [2, "Network interfaces for discovery"],
                [3, "Storage devices for SNMP discovery"],
                [4, "Windows service names for discovery"],
                [5, "Windows service startup states for discovery"]
            ]
        },
        "expressions": {
            "fields": ["expressionid", "regexpid", "expression", "expression_type", "exp_delimiter", "case_sensitive"],
            "data": [
                [1, 1, "^(btrfs|ext2|ext3|ext4|reiser|xfs|ffs|ufs|jfs|jfs2|vxfs|hfs|apfs|refs|ntfs|fat32|zfs)$", 3, ",", 0],
                [3, 3, "^(Physical memory|Virtual memory|Memory buffers|Cached memory|Swap space)$", 4, ",", 1],
                [5, 4, "^(MMCSS|gupdate|SysmonLog|clr_optimization_v2.0.50727_32|clr_optimization_v4.0.30319_32)$", 4, ",", 1],
                [6, 5, "^(automatic|automatic delayed)$", 3, ",", 1],
                [7, 2, "^Software Loopback Interface", 4, ",", 1],
                [8, 2, "^(In)?[Ll]oop[Bb]ack[0-9._]*$", 4, ",", 1],
                [9, 2, "^NULL[0-9.]*$", 4, ",", 1],
                [10, 2, "^[Ll]o[0-9.]*$", 4, ",", 1],
                [11, 2, "^[Ss]ystem$", 4, ",", 1],
                [12, 2, "^Nu[0-9.]*$", 4, ",", 1]
            ]
        },
        "settings": {
            "fields": ["name", "type", "value_str", "value_int"],
            "data": [
                ["autoreg_tls_accept", 2, "", 1],
                ["hk_history_global", 2, "", 0],
                ["snmptrap_logging", 2, "", 1],
                ["proxy_secrets_provider", 2, "", 0],
                ["hk_history", 1, "31d", 0],
                ["timeout_db_monitor", 1, "3s", 0],
                ["timeout_external_check", 1, "3s", 0],
                ["timeout_http_agent", 1, "3s", 0],
                ["timeout_simple_check", 1, "3s", 0],
                ["timeout_snmp_agent", 1, "3s", 0],
                ["timeout_ssh_agent", 1, "3s", 0],
                ["timeout_telnet_agent", 1, "3s", 0],
                ["timeout_zabbix_agent", 1, "3s", 0],
                ["timeout_browser", 1, "30s", 0]
            ]
        },
        "httptest": {
            "fields": ["httptestid", "name", "delay", "agent", "authentication", "http_user", "http_password", "hostid", "http_proxy", "retries", "ssl_cert_file", "ssl_key_file", "ssl_key_password", "verify_peer", "verify_host"],
            "data": []
        },
        "httptestitem": {
            "fields": ["httptestitemid", "httptestid", "itemid", "type"],
            "data": []
        },
        "httptest_field": {
            "fields": ["httptest_fieldid", "httptestid", "type", "name", "value"],
            "data": []
        },
        "httpstep": {
            "fields": ["httpstepid", "httptestid", "name", "no", "url", "timeout", "posts", "required", "status_codes", "follow_redirects", "retrieve_mode", "post_type"],
            "data": []
        },
        "httpstepitem": {
            "fields": ["httpstepitemid", "httpstepid", "itemid", "type"],
            "data": []
        },
        "httpstep_field": {
            "fields": ["httpstep_fieldid", "httpstepid", "type", "name", "value"],
            "data": []
        },
        "config_autoreg_tls": {
            "fields": ["autoreg_tlsid", "tls_psk_identity", "tls_psk"],
            "data": [
                [1, "", ""]
            ]
        }
    },
    "macro.secrets": {
        "AppID=zabbix_server&Query=Safe=passwordSafe;Object=zabbix": {
            "Content": "738"
        }
    },
    "config_revision": 2
}
```

proxyâserver:

```
{
  "response": "success",
  "version": "8.0.0"
}
```

##### Data request

The `proxy data` request is used to obtain host interface availability,
historical, discovery and autoregistration data from proxy. This request
is sent every `ProxyDataFrequency` (server configuration parameter)
seconds.

| name | | value type | description |
| --- | --- | --- | --- |
| serverâproxy: | | | |
| **request** | | *string* | 'proxy data' |
| proxyâserver: | | | |
| **session** | | *string* | Data session token. |
| **interface availability** | | *array* | *(optional)* Array of interface availability data objects. |
|  | **interfaceid** | *number* | Interface identifier. |
| **available** | *number* | Interface availability:  **0**, *INTERFACE\_AVAILABLE\_UNKNOWN* - unknown **1**, *INTERFACE\_AVAILABLE\_TRUE* - available **2**, *INTERFACE\_AVAILABLE\_FALSE* - unavailable |
| **error** | *string* | Interface error message or empty string. |
| **history data** | | *array* | *(optional)* Array of history data objects. |
|  | **itemid** | *number* | Item identifier. |
| **clock** | *number* | Item value timestamp (seconds). |
| **ns** | *number* | Item value timestamp (nanoseconds). |
| **value** | *string* | *(optional)* Item value. |
| **id** | *number* | Value identifier (ascending counter, unique within one data session). |
| **timestamp** | *number* | *(optional)* Timestamp of log type items. |
| **source** | *string* | *(optional)* Eventlog item source value. |
| **severity** | *number* | *(optional)* Eventlog item severity value. |
| **eventid** | *number* | *(optional)* Eventlog item eventid value. |
| **state** | *string* | *(optional)* Item state: **0**, *ITEM\_STATE\_NORMAL* **1**, *ITEM\_STATE\_NOTSUPPORTED* |
| **lastlogsize** | *number* | *(optional)* Last log size of log type items. |
| **mtime** | *number* | *(optional)* Modification time of log type items. |
| **discovery data** | | *array* | *(optional)* Array of discovery data objects. |
|  | **clock** | *number* | Discovery data timestamp. |
| **druleid** | *number* | Discovery rule identifier. |
| **dcheckid** | *number* | Discovery check identifier or null for discovery rule data. |
| **type** | *number* | Discovery check type:  **-1** discovery rule data **0**, *SVC\_SSH* - SSH service check **1**, *SVC\_LDAP* - LDAP service check **2**, *SVC\_SMTP* - SMTP service check **3**, *SVC\_FTP* - FTP service check **4**, *SVC\_HTTP* - HTTP service check **5**, *SVC\_POP* - POP service check **6**, *SVC\_NNTP* - NNTP service check **7**, *SVC\_IMAP* - IMAP service check **8**, *SVC\_TCP* - TCP port availability check **9**, *SVC\_AGENT* - Zabbix agent **10**, *SVC\_SNMPv1* - SNMPv1 agent **11**, *SVC\_SNMPv2* - SNMPv2 agent **12**, *SVC\_ICMPPING* - ICMP ping **13**, *SVC\_SNMPv3* - SNMPv3 agent **14**, *SVC\_HTTPS* - HTTPS service check **15**, *SVC\_TELNET* - Telnet availability check |
| **ip** | *string* | Host IP address. |
| **dns** | *string* | Host DNS name. |
| **port** | *number* | *(optional)* Service port number. |
| **key\_** | *string* | *(optional)* Item key for discovery check of type **9** *SVC\_AGENT* |
| **value** | *string* | *(optional)* Value received from the service, can be empty for most of services. |
| **status** | *number* | *(optional)* Service status:  **0**, *DOBJECT\_STATUS\_UP* - Service UP **1**, *DOBJECT\_STATUS\_DOWN* - Service DOWN |
| **auto registration** | | *array* | *(optional)* Array of autoregistration data objects. |
|  | **clock** | *number* | Autoregistration data timestamp. |
| **host** | *string* | Host name. |
| **ip** | *string* | *(optional)* Host IP address. |
| **dns** | *string* | *(optional)* Resolved DNS name from IP address. |
| **port** | *string* | *(optional)* Host port. |
| **host\_metadata** | *string* | *(optional)* Host metadata sent by agent (based on HostMetadata or HostMetadataItem agent configuration parameter). |
| **tasks** | | *array* | *(optional)* Array of tasks. |
|  | **type** | *number* | Task type:  **0**, *ZBX\_TM\_TASK\_PROCESS\_REMOTE\_COMMAND\_RESULT* - remote command result |
| **status** | *number* | Remote-command execution status:  **0**, *ZBX\_TM\_REMOTE\_COMMAND\_COMPLETED* - remote command completed successfully **1**, *ZBX\_TM\_REMOTE\_COMMAND\_FAILED* - remote command failed |
| **error** | *string* | *(optional)* Error message. |
| **parent\_taskid** | *number* | Parent task ID. |
| **more** | | *number* | *(optional)* 1 - there are more history data to send. |
| **clock** | | *number* | *(optional)* Data transfer timestamp (seconds). |
| **ns** | | *number* | *(optional)* Data transfer timestamp (nanoseconds). |
| **version** | | *string* | Proxy version (<major>.<minor>.<build>). |
| serverâproxy: | | | |
| **response** | | *string* | Request success information ('success' or 'failed'). |
| **tasks** | | *array* | *(optional)* Array of tasks. |
|  | **type** | *number* | Task type:  **1**, *ZBX\_TM\_TASK\_PROCESS\_REMOTE\_COMMAND* - remote command |
| **clock** | *number* | Task creation time. |
| **ttl** | *number* | Time in seconds after which the task expires. |
| **commandtype** | *number* | Remote-command type:  **0**, *ZBX\_SCRIPT\_TYPE\_CUSTOM\_SCRIPT* - use custom script **1**, *ZBX\_SCRIPT\_TYPE\_IPMI* - use IPMI **2**, *ZBX\_SCRIPT\_TYPE\_SSH* - use SSH **3**, *ZBX\_SCRIPT\_TYPE\_TELNET* - use Telnet **4**, *ZBX\_SCRIPT\_TYPE\_GLOBAL\_SCRIPT* - use global script (currently functionally equivalent to custom script) |
| **command** | *string* | Remote command to execute. |
| **execute\_on** | *number* | Execution target for custom scripts:  **0**, *ZBX\_SCRIPT\_EXECUTE\_ON\_AGENT* - execute script on agent **1**, *ZBX\_SCRIPT\_EXECUTE\_ON\_SERVER* - execute script on server **2**, *ZBX\_SCRIPT\_EXECUTE\_ON\_PROXY* - execute script on proxy |
| **port** | *number* | *(optional)* Port for Telnet and SSH commands. |
| **authtype** | *number* | *(optional)* Authentication type for SSH commands. |
| **username** | *string* | *(optional)* User name for Telnet and SSH commands. |
| **password** | *string* | *(optional)* Password for Telnet and SSH commands. |
| **publickey** | *string* | *(optional)* Public key for SSH commands. |
| **privatekey** | *string* | *(optional)* Private key for SSH commands. |
| **parent\_taskid** | *number* | Parent task ID. |
| **hostid** | *number* | Target host ID. |

Example:

serverâproxy:

```
{
  "request": "proxy data"
}
```

proxyâserver:

```
{
    "session": "12345678901234567890123456789012"
    "interface availability": [
        {
            "interfaceid": 1,
            "available": 1,
            "error": ""
    },
        {
            "interfaceid": 2,
            "available": 2,
            "error": "Get value from agent failed: cannot connect to [[127.0.0.1]:10049]: [111] Connection refused"
    },
        {
            "interfaceid": 3,
            "available": 1,
            "error": ""
    },
        {
            "interfaceid": 4,
            "available": 1,
            "error": ""
    }
    ],
    "history data":[
        {
            "itemid":"12345",
            "clock":1478609647,
            "ns":332510044,
            "value":"52956612",
            "id": 1
        },
        {
            "itemid":"12346",
            "clock":1478609647,
            "ns":330690279,
            "state":1,
            "value":"Cannot find information for this network interface in /proc/net/dev.",
            "id": 2
        }
    ],
    "discovery data":[
        {
            "clock":1478608764,
            "drule":2,
            "dcheck":3,
            "type":12,
            "ip":"10.3.0.10",
            "dns":"vdebian",
            "status":1
        },
        {
            "clock":1478608764,
            "drule":2,
            "dcheck":null,
            "type":-1,
            "ip":"10.3.0.10",
            "dns":"vdebian",
            "status":1
        }
    ],
    "auto registration":[
        {
            "clock":1478608371,
            "host":"Logger1",
            "ip":"10.3.0.1",
            "dns":"localhost",
            "port":"10050"
        },
        {
            "clock":1478608381,
            "host":"Logger2",
            "ip":"10.3.0.2",
            "dns":"localhost",
            "port":"10050"
        }
    ],
    "tasks":[
        {
            "type": 0,
            "status": 0,
            "parent_taskid": 10
        },
        {
            "type": 0,
            "status": 1,
            "error": "No permissions to execute task.",
            "parent_taskid": 20
        }
    ],
    "version":"8.0.0"
}
```

serverâproxy:

```
{
  "response": "success",
  "tasks":[
      {
         "type": 1,
         "clock": 1478608371,
         "ttl": 600,
         "commandtype": 2,
         "command": "restart_service1.sh",
         "execute_on": 2,
         "port": 80,
         "authtype": 0,
         "username": "userA",
         "password": "password1",
         "publickey": "MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCqGKukO1De7zhZj6+H0qtjTkVxwTCpvKe",
         "privatekey": "lsuusFncCzWBQ7RKNUSesmQRMSGkVb1/3j+skZ6UtW+5u09lHNsj6tQ5QCqGKukO1De7zhd",
         "parent_taskid": 10,
         "hostid": 10070
      },
      {
         "type": 1,
         "clock": 1478608381,
         "ttl": 600,
         "commandtype": 1,
         "command": "restart_service2.sh",
         "execute_on": 0,
         "authtype": 0,
         "username": "",
         "password": "",
         "publickey": "",
         "privatekey": "",
         "parent_taskid": 20,
         "hostid": 10084
      }
  ]
}
```

##### Tasks request

The `proxy tasks` request is used to exchange tasks and task results with a passive proxy between data requests, so that tasks (for example, remote commands or [Execute now](../../config/items/check_now.md) requests) do not have to wait for the next `proxy data` request.

The server sends an empty `proxy tasks` request every second, except when it sends a `proxy data` request instead (tasks are also exchanged as part of the `proxy data` request). Therefore, if `ProxyDataFrequency` (server configuration parameter) is set to the default of 1 second, this request is normally not sent.

The proxy responds with pending task results (if any), the proxy version and the data transfer timestamp. The server responds with the request status and, if there are any, new tasks for the proxy to execute.

| name | | value type | description |
| --- | --- | --- | --- |
| serverâproxy: | | | |
| **request** | | *string* | 'proxy tasks' |
| proxyâserver: | | | |
| **tasks** | | *array* | *(optional)* Array of task results (for example, remote command results). |
|  | - | *object* | Task result object. Same format as the task objects of the `proxy data` request. |
| **version** | | *string* | Proxy version (<major>.<minor>.<build>). |
| **clock** | | *number* | Data transfer timestamp (seconds). |
| **ns** | | *number* | Data transfer timestamp (nanoseconds). |
| serverâproxy: | | | |
| **response** | | *string* | Request success information ('success' or 'failed'). |
| **tasks** | | *array* | *(optional)* Array of tasks for the proxy to execute (for example, remote commands). |
|  | - | *object* | Task object. Same format as the task objects of the `proxy data` request. |

Example:

serverâproxy:

```
{
  "request":"proxy tasks"
}
```

proxyâserver:

```
{
  "version":"8.0.0",
  "clock":1721059872,
  "ns":848141522
}
```

serverâproxy:

```
{
  "response":"success"
}
```

### Active proxy

##### Configuration request

The `proxy config` request is sent by active proxy to obtain proxy
configuration data. This request is sent every `ProxyConfigFrequency` (proxy
configuration parameter) seconds.

| name | | | | | value type | description |
| --- | --- | --- | --- | --- | --- | --- |
| proxyâserver: | | | | | | |
| **request** | | | | | *string* | 'proxy config' |
| **host** | | | | | *string* | Proxy name. |
| **version** | | | | | *string* | Proxy version (<major>.<minor>.<build>). |
| **session** | | | | | *string* | Proxy configuration session token. |
| **config\_revision** | | | | | *number* | Proxy configuration revision. |
| **proxy\_secrets\_provider** | | | | | *number* | Vault secrets provider: 0 - Zabbix server retrieves vault secrets and sends them in `macro.secrets`; 1 - Zabbix proxy retrieves vault secrets itself. |
| **hostmap\_revision** | | | | | *number* | Host-to-proxy mapping revision; sent only if the proxy is a member of a proxy group (optional). |
|  | | | | | | |
| serverâproxy: | | | | | | |
| **full\_sync** | | | | | *number* | 1 - if full configuration data is sent, absent otherwise (optional). |
| **data** | | | | | *array* | Object of table data. Absent if configuration has not been changed (optional). |
|  | **<table>** | | | | *object* | One or more objects with <table> data (optional, depending on changes). |
|  | **fields** | | | *array* | Array of field names. |
|  | - | | *string* | Field name. |
| **data** | | | *array* | Array of rows. |
|  | - | | *array* | Array of columns. |
|  | - | *string*,*number* | Column value with type depending on column type in database schema. |
|  | | | | | | |
| **macro.secrets** | | | | | *object* | Secret macro information, absent if there are no changes in vault macros (optional). |
| **proxy\_group** | | | | | *object* | Proxy group data; sent only if the proxy is a member of a proxy group (optional). |
|  | **full\_sync** | | | | *number* | 1 - if the full host-to-proxy mapping is sent; absent otherwise (optional). |
| **hostmap\_revision** | | | | *number* | Host-to-proxy mapping revision. |
| **failover\_delay** | | | | *string* | Proxy group failover period. |
| **del\_hostproxyids** | | | | *array* | Array of removed host-to-proxy mapping record IDs (optional). |
|  | - | | | *number* | Host-to-proxy mapping record identifier. |
| **config\_revision** | | | | | *number* | Configuration cache revision - sent with configuration data (optional). |
| **del\_hostids** | | | | | *array* | Array of removed hostids (optional). |
|  | - | | | | *number* | Host identifier. |
| **del\_macro\_hostids** | | | | | *array* | Array of hostids with all macros removed (optional). |
|  | - | | | | *number* | Host identifier. |

Example:

proxyâserver:

```
{
  "request": "proxy config",
  "host": "Zabbix proxy",
  "version":"8.0.0",
  "session": "fd59a09ff4e9d1fb447de1f04599bcf6",
  "config_revision": 0,
  "proxy_secrets_provider": 0
}
```

serverâproxy:

```
{
    "full_sync": 1,
    "data": {
        "hosts": {
            "fields": ["hostid", "host", "status", "ipmi_authtype", "ipmi_privilege", "ipmi_username", "ipmi_password", "name", "tls_connect", "tls_accept", "tls_issuer", "tls_subject", "tls_psk_identity", "tls_psk"],
            "data": [
                [10084, "Zabbix server", 0, -1, 2, "", "", "Zabbix server", 1, 1, "", "", "", ""]
            ]
        },
        "interface": {
            "fields": ["interfaceid", "hostid", "main", "type", "useip", "ip", "dns", "port", "available"],
            "data": [
                [1, 10084, 1, 1, 1, "127.0.0.1", "", "10053", 1]
            ]
        },
        "interface_snmp": {
            "fields": ["interfaceid", "version", "bulk", "community", "securityname", "securitylevel", "authpassphrase", "privpassphrase", "authprotocol", "privprotocol", "contextname", "max_repetitions", "retries"],
            "data": []
        },
        "host_inventory": {
            "fields": ["hostid", "type", "type_full", "name", "alias", "os", "os_full", "os_short", "serialno_a", "serialno_b", "tag", "asset_tag", "macaddress_a", "macaddress_b", "hardware", "hardware_full", "software", "software_full", "software_app_a", "software_app_b", "software_app_c", "software_app_d", "software_app_e", "contact", "location", "location_lat", "location_lon", "notes", "chassis", "model", "hw_arch", "vendor", "contract_number", "installer_name", "deployment_status", "url_a", "url_b", "url_c", "host_networks", "host_netmask", "host_router", "oob_ip", "oob_netmask", "oob_router", "date_hw_purchase", "date_hw_install", "date_hw_expiry", "date_hw_decomm", "site_address_a", "site_address_b", "site_address_c", "site_city", "site_state", "site_country", "site_zip", "site_rack", "site_notes", "poc_1_name", "poc_1_email", "poc_1_phone_a", "poc_1_phone_b", "poc_1_cell", "poc_1_screen", "poc_1_notes", "poc_2_name", "poc_2_email", "poc_2_phone_a", "poc_2_phone_b", "poc_2_cell", "poc_2_screen", "poc_2_notes"],
            "data": [
                [10084, "", "", ..., "56.95387", "24.22067", ..., ""]
            ]
        },
        "items": {
            "fields": ["itemid", "type", "snmp_oid", "hostid", "key_", "delay", "history", "status", "value_type", "trapper_hosts", "logtimefmt", "params", "ipmi_sensor", "authtype", "username", "password", "publickey", "privatekey", "flags", "interfaceid", "inventory_link", "jmx_endpoint", "master_itemid", "timeout", "url", "query_fields", "posts", "status_codes", "follow_redirects", "post_type", "http_proxy", "headers", "retrieve_mode", "request_method", "output_format", "ssl_cert_file", "ssl_key_file", "ssl_key_password", "verify_peer", "verify_host", "allow_traps"],
            "data": [
                [44161, 7, "", 10084, "agent.hostmetadata", "10s", "90d", 0, 1, "", "", "", "", 0, "", "", "", "", 0, null, 0, "", null, "3s", "", "", "", "200", 1, 0, "", "", 0, 0, 0, "", "", "", 0, 0, 0],
                [44162, 0, "", 10084, "agent.ping", "10s", "90d", 0, 3, "", "", "", "", 0, "", "", "", "", 0, 1, 0, "", null, "3s", "", "", "", "200", 1, 0, "", "", 0, 0, 0, "", "", "", 0, 0, 0]
            ]
        },
        "item_rtdata": {
            "fields": ["itemid", "lastlogsize", "mtime"],
            "data": [
                [44161, 0, 0],
                [44162, 0, 0]
            ]
        },
        "item_preproc": {
            "fields": ["item_preprocid", "itemid", "step", "type", "params", "error_handler", "error_handler_params"],
            "data": []
        },
        "item_parameter": {
            "fields": ["item_parameterid", "itemid", "name", "value"],
            "data": []
        },
        "globalmacro": {
            "fields": ["globalmacroid", "macro", "value", "type"],
            "data": [
                [2, "{$SNMP_COMMUNITY}", "public", 0]
            ]
        },
        "hosts_templates": {
            "fields": ["hosttemplateid", "hostid", "templateid", "link_type"],
            "data": []
        },
        "hostmacro": {
            "fields": ["hostmacroid", "hostid", "macro", "value", "type", "automatic"],
            "data": [
                [5676, 10084, "{$M}", "AppID=zabbix_server&Query=Safe=passwordSafe;Object=zabbix:Content", 2, 0]
            ]
        },
        "drules": {
            "fields": ["druleid", "name", "iprange", "delay"],
            "data": [
                [2, "Local network", "127.0.0.1", "10s"]
            ]
        },
        "dchecks": {
            "fields": ["dcheckid", "druleid", "type", "key_", "snmp_community", "ports", "snmpv3_securityname", "snmpv3_securitylevel", "snmpv3_authpassphrase", "snmpv3_privpassphrase", "uniq", "snmpv3_authprotocol", "snmpv3_privprotocol", "snmpv3_contextname", "host_source", "name_source"],
            "data": [
                [2, 2, 9, "system.uname", "", "10052", "", 0, "", "", 0, 0, 0, "", 1, 0]
            ]
        },
        "regexps": {
            "fields": ["regexpid", "name"],
            "data": [
                [1, "File systems for discovery"],
                [2, "Network interfaces for discovery"],
                [3, "Storage devices for SNMP discovery"],
                [4, "Windows service names for discovery"],
                [5, "Windows service startup states for discovery"]
            ]
        },
        "expressions": {
            "fields": ["expressionid", "regexpid", "expression", "expression_type", "exp_delimiter", "case_sensitive"],
            "data": [
                [1, 1, "^(btrfs|ext2|ext3|ext4|reiser|xfs|ffs|ufs|jfs|jfs2|vxfs|hfs|apfs|refs|ntfs|fat32|zfs)$", 3, ",", 0],
                [3, 3, "^(Physical memory|Virtual memory|Memory buffers|Cached memory|Swap space)$", 4, ",", 1],
                [5, 4, "^(MMCSS|gupdate|SysmonLog|clr_optimization_v2.0.50727_32|clr_optimization_v4.0.30319_32)$", 4, ",", 1],
                [6, 5, "^(automatic|automatic delayed)$", 3, ",", 1],
                [7, 2, "^Software Loopback Interface", 4, ",", 1],
                [8, 2, "^(In)?[Ll]oop[Bb]ack[0-9._]*$", 4, ",", 1],
                [9, 2, "^NULL[0-9.]*$", 4, ",", 1],
                [10, 2, "^[Ll]o[0-9.]*$", 4, ",", 1],
                [11, 2, "^[Ss]ystem$", 4, ",", 1],
                [12, 2, "^Nu[0-9.]*$", 4, ",", 1]
            ]
        },
        "settings": {
            "fields": ["name", "type", "value_str", "value_int"],
            "data": [
                ["autoreg_tls_accept", 2, "", 1],
                ["hk_history_global", 2, "", 0],
                ["snmptrap_logging", 2, "", 1],
                ["proxy_secrets_provider", 2, "", 0],
                ["hk_history", 1, "31d", 0],
                ["timeout_db_monitor", 1, "3s", 0],
                ["timeout_external_check", 1, "3s", 0],
                ["timeout_http_agent", 1, "3s", 0],
                ["timeout_simple_check", 1, "3s", 0],
                ["timeout_snmp_agent", 1, "3s", 0],
                ["timeout_ssh_agent", 1, "3s", 0],
                ["timeout_telnet_agent", 1, "3s", 0],
                ["timeout_zabbix_agent", 1, "3s", 0],
                ["timeout_browser", 1, "30s", 0]
            ]
        },
        "httptest": {
            "fields": ["httptestid", "name", "delay", "agent", "authentication", "http_user", "http_password", "hostid", "http_proxy", "retries", "ssl_cert_file", "ssl_key_file", "ssl_key_password", "verify_peer", "verify_host"],
            "data": []
        },
        "httptestitem": {
            "fields": ["httptestitemid", "httptestid", "itemid", "type"],
            "data": []
        },
        "httptest_field": {
            "fields": ["httptest_fieldid", "httptestid", "type", "name", "value"],
            "data": []
        },
        "httpstep": {
            "fields": ["httpstepid", "httptestid", "name", "no", "url", "timeout", "posts", "required", "status_codes", "follow_redirects", "retrieve_mode", "post_type"],
            "data": []
        },
        "httpstepitem": {
            "fields": ["httpstepitemid", "httpstepid", "itemid", "type"],
            "data": []
        },
        "httpstep_field": {
            "fields": ["httpstep_fieldid", "httpstepid", "type", "name", "value"],
            "data": []
        },
        "config_autoreg_tls": {
            "fields": ["autoreg_tlsid", "tls_psk_identity", "tls_psk"],
            "data": [
                [1, "", ""]
            ]
        }
    },
    "macro.secrets": {
        "AppID=zabbix_server&Query=Safe=passwordSafe;Object=zabbix": {
            "Content": "738"
        }
    },
    "config_revision": 2
}
```

##### Data request

The `proxy data` request is sent by proxy to provide host interface availability, history, discovery and autoregistration data.
This request is sent every `DataSenderFrequency` (proxy configuration parameter) seconds.
Note that active proxy will still poll Zabbix server every second for remote command tasks (with an empty `proxy data` request).

| name | | value type | description |
| --- | --- | --- | --- |
| proxyâserver: | | | |
| **request** | | *string* | 'proxy data' |
| **host** | | *string* | Proxy name. |
| **session** | | *string* | Data session token. |
| **interface availability** | | *array* | *(optional)* Array of interface availability data objects. |
|  | **interfaceid** | *number* | Interface identifier. |
| **available** | *number* | Interface availability:  **0**, *INTERFACE\_AVAILABLE\_UNKNOWN* - unknown **1**, *INTERFACE\_AVAILABLE\_TRUE* - available **2**, *INTERFACE\_AVAILABLE\_FALSE* - unavailable |
| **error** | *string* | Interface error message or empty string. |
| **history data** | | *array* | *(optional)* Array of history data objects. |
|  | **itemid** | *number* | Item identifier. |
| **clock** | *number* | Item value timestamp (seconds). |
| **ns** | *number* | Item value timestamp (nanoseconds). |
| **value** | *string* | *(optional)* Item value. |
| **id** | *number* | Value identifier (ascending counter, unique within one data session). |
| **timestamp** | *number* | *(optional)* Timestamp of log type items. |
| **source** | *string* | *(optional)* Eventlog item source value. |
| **severity** | *number* | *(optional)* Eventlog item severity value. |
| **eventid** | *number* | *(optional)* Eventlog item eventid value. |
| **state** | *string* | *(optional)* Item state: **0**, *ITEM\_STATE\_NORMAL* **1**, *ITEM\_STATE\_NOTSUPPORTED* |
| **lastlogsize** | *number* | *(optional)* Last log size of log type items. |
| **mtime** | *number* | *(optional)* Modification time of log type items. |
| **discovery data** | | *array* | *(optional)* Array of discovery data objects. |
|  | **clock** | *number* | Discovery data timestamp. |
| **druleid** | *number* | Discovery rule identifier. |
| **dcheckid** | *number* | Discovery check identifier or null for discovery rule data. |
| **type** | *number* | Discovery check type:  **-1** discovery rule data **0**, *SVC\_SSH* - SSH service check **1**, *SVC\_LDAP* - LDAP service check **2**, *SVC\_SMTP* - SMTP service check **3**, *SVC\_FTP* - FTP service check **4**, *SVC\_HTTP* - HTTP service check **5**, *SVC\_POP* - POP service check **6**, *SVC\_NNTP* - NNTP service check **7**, *SVC\_IMAP* - IMAP service check **8**, *SVC\_TCP* - TCP port availability check **9**, *SVC\_AGENT* - Zabbix agent **10**, *SVC\_SNMPv1* - SNMPv1 agent **11**, *SVC\_SNMPv2* - SNMPv2 agent **12**, *SVC\_ICMPPING* - ICMP ping **13**, *SVC\_SNMPv3* - SNMPv3 agent **14**, *SVC\_HTTPS* - HTTPS service check **15**, *SVC\_TELNET* - Telnet availability check |
| **ip** | *string* | Host IP address. |
| **dns** | *string* | Host DNS name. |
| **port** | *number* | *(optional)* Service port number. |
| **key\_** | *string* | *(optional)* Item key for discovery check of type **9** *SVC\_AGENT* |
| **value** | *string* | *(optional)* Value received from the service, can be empty for most services. |
| **status** | *number* | *(optional)* Service status:  **0**, *DOBJECT\_STATUS\_UP* - Service UP **1**, *DOBJECT\_STATUS\_DOWN* - Service DOWN |
| **autoregistration** | | *array* | *(optional)* Array of autoregistration data objects. |
|  | **clock** | *number* | Autoregistration data timestamp. |
| **host** | *string* | Host name. |
| **ip** | *string* | *(optional)* Host IP address. |
| **dns** | *string* | *(optional)* Resolved DNS name from IP address. |
| **port** | *string* | *(optional)* Host port. |
| **host\_metadata** | *string* | *(optional)* Host metadata sent by agent (based on HostMetadata or HostMetadataItem agent configuration parameter). |
| **tasks** | | *array* | *(optional)* Array of tasks. |
|  | **type** | *number* | Task type:  **0**, *ZBX\_TM\_TASK\_PROCESS\_REMOTE\_COMMAND\_RESULT* - remote command result |
| **status** | *number* | Remote-command execution status:  **0**, *ZBX\_TM\_REMOTE\_COMMAND\_COMPLETED* - remote command completed successfully **1**, *ZBX\_TM\_REMOTE\_COMMAND\_FAILED* - remote command failed |
| **error** | *string* | *(optional)* Error message. |
| **parent\_taskid** | *number* | Parent task ID. |
| **more** | | *number* | *(optional)* 1 - there are more history data to send |
| **clock** | | *number* | *(optional)* Data transfer timestamp (seconds). |
| **ns** | | *number* | *(optional)* Data transfer timestamp (nanoseconds). |
| **version** | | *string* | Proxy version (<major>.<minor>.<build>). |
| serverâproxy: | | | |
| **response** | | *string* | Request success information ('success' or 'failed'). |
| **upload** | | *string* | Upload control for historical data (history, autoregistration, host availability, network discovery).  Possible values: **enabled** - normal operation **disabled** - server is not accepting data (possibly due to internal cache over limit) |
| **tasks** | | *array* | *(optional)* Array of tasks. |
|  | **type** | *number* | Task type:  **1**, *ZBX\_TM\_TASK\_PROCESS\_REMOTE\_COMMAND* - remote command |
| **clock** | *number* | Task creation time. |
| **ttl** | *number* | Time in seconds after which the task expires. |
| **commandtype** | *number* | Remote-command type:  **0**, *ZBX\_SCRIPT\_TYPE\_CUSTOM\_SCRIPT* - use custom script **1**, *ZBX\_SCRIPT\_TYPE\_IPMI* - use IPMI **2**, *ZBX\_SCRIPT\_TYPE\_SSH* - use SSH **3**, *ZBX\_SCRIPT\_TYPE\_TELNET* - use Telnet **4**, *ZBX\_SCRIPT\_TYPE\_GLOBAL\_SCRIPT* - use global script (currently functionally equivalent to custom script) |
| **command** | *string* | Remote command to execute. |
| **execute\_on** | *number* | Execution target for custom scripts:  **0**, *ZBX\_SCRIPT\_EXECUTE\_ON\_AGENT* - execute script on agent **1**, *ZBX\_SCRIPT\_EXECUTE\_ON\_SERVER* - execute script on server **2**, *ZBX\_SCRIPT\_EXECUTE\_ON\_PROXY* - execute script on proxy |
| **port** | *number* | *(optional)* Port for Telnet and SSH commands. |
| **authtype** | *number* | *(optional)* Authentication type for SSH commands. |
| **username** | *string* | *(optional)* User name for Telnet and SSH commands. |
| **password** | *string* | *(optional)* Password for Telnet and SSH commands. |
| **publickey** | *string* | *(optional)* Public key for SSH commands. |
| **privatekey** | *string* | *(optional)* Private key for SSH commands. |
| **parent\_taskid** | *number* | Parent task ID. |
| **hostid** | *number* | Target host ID. |

Example:

proxyâserver:

```
{
    "request": "proxy data",
    "host": "Zabbix proxy",
    "session": "818cdd1b537bdc5e50c09ed4969235b6",
    "interface availability": [{
        "interfaceid": 1,
        "available": 1,
        "error": ""
    }],
    "history data": [{
        "id": 1114,
        "itemid": 44162,
        "clock": 1665730632,
        "ns": 798953105,
        "value": "1"
    }, {
        "id": 1115,
        "itemid": 44161,
        "clock": 1665730633,
        "ns": 811684663,
        "value": "58"
    }],
    "auto registration": [{
        "clock": 1665730633,
        "host": "Zabbix server",
        "ip": "127.0.0.1",
        "dns": "localhost",
        "port": "10053",
        "host_metadata": "58",
        "tls_accepted": 1
    }],
    "discovery data": [{
        "clock": 1665732232,
        "drule": 2,
        "dcheck": 2,
        "ip": "127.0.0.1",
        "dns": "localhost",
        "port": 10052,
        "status": 1
    }, {
        "clock": 1665732232,
        "drule": 2,
        "dcheck": null,
        "ip": "127.0.0.1",
        "dns": "localhost",
        "status": 1
    }],
    "host data": [{
        "hostid": 10084,
        "active_status": 1
    }],
    "tasks": [{
        "type": 3,
        "clock": 1665730985,
        "ttl": 0,
        "status": -1,
        "info": "Remote commands are not enabled",
        "parent_taskid": 3
    }],
    "version": "8.0.0",
    "clock": 1665730643,
    "ns": 65389964
}
```

serverâproxy:

```
{
    "upload": "enabled",
    "response": "success",
    "tasks": [{
        "type": 2,
        "clock": 1665730986,
        "ttl": 600,
        "commandtype": 0,
        "command": "ping -c 3 127.0.0.1; case $? in [01]) true;; *) false;; esac",
        "execute_on": 2,
        "port": 0,
        "authtype": 0,
        "username": "",
        "password": "",
        "publickey": "",
        "privatekey": "",
        "alertid": 0,
        "parent_taskid": 4,
        "hostid": 10084
    }]
}
```
