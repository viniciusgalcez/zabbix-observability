<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/dcheck/object | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/dcheck/object> · Zabbix 8.0 · capturado em 2026-12-18

# Discovery check object

The following objects are directly related to the `dcheck` API.

### Discovery check

The discovery check object defines a specific check performed by a
network discovery rule. It has the following properties.

| Property | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| dcheckid | ID | ID of the discovery check. |
| druleid | ID | ID of the discovery rule that the check belongs to. |
| key\_ | string | Item key (if `type` is set to "Zabbix agent") or SNMP OID (if `type` is set to "SNMPv1 agent", "SNMPv2 agent", or "SNMPv3 agent").  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "Zabbix agent", "SNMPv1 agent", "SNMPv2 agent", or "SNMPv3 agent" |
| ports | string | One or several port ranges to check, separated by commas.  Default: 0.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "SSH" (0), "LDAP" (1), "SMTP" (2), "FTP" (3), "HTTP" (4), "POP" (5), "NNTP" (6), "IMAP" (7), "TCP" (8), "Zabbix agent" (9), "SNMPv1 agent" (10), "SNMPv2 agent" (11), "SNMPv3 agent" (13), "HTTPS" (14), or "Telnet" (15) |
| snmp\_community | string | SNMP community.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* if `type` is set to "SNMPv1 agent" or "SNMPv2 agent" |
| snmpv3\_authpassphrase | string | Authentication passphrase.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "SNMPv3 agent" and `snmpv3_securitylevel` is set to "authNoPriv" or "authPriv" |
| snmpv3\_authprotocol | integer | Authentication protocol.  Possible values: 0 - *(default)* MD5; 1 - SHA1; 2 - SHA224; 3 - SHA256; 4 - SHA384; 5 - SHA512.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "SNMPv3 agent" and `snmpv3_securitylevel` is set to "authNoPriv" or "authPriv" |
| snmpv3\_contextname | string | SNMPv3 context name.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "SNMPv3 agent" |
| snmpv3\_privpassphrase | string | Privacy passphrase.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "SNMPv3 agent" and `snmpv3_securitylevel` is set to "authPriv" |
| snmpv3\_privprotocol | integer | Privacy protocol.  Possible values: 0 - *(default)* DES; 1 - AES128; 2 - AES192; 3 - AES256; 4 - AES192C; 5 - AES256C.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "SNMPv3 agent" and `snmpv3_securitylevel` is set to "authPriv" |
| snmpv3\_securitylevel | string | Security level.  Possible values: 0 - noAuthNoPriv; 1 - authNoPriv; 2 - authPriv.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "SNMPv3 agent" |
| snmpv3\_securityname | string | Security name.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "SNMPv3 agent" |
| type | integer | Type of check.  Possible values: 0 - SSH; 1 - LDAP; 2 - SMTP; 3 - FTP; 4 - HTTP; 5 - POP; 6 - NNTP; 7 - IMAP; 8 - TCP; 9 - Zabbix agent; 10 - SNMPv1 agent; 11 - SNMPv2 agent; 12 - ICMP ping; 13 - SNMPv3 agent; 14 - HTTPS; 15 - Telnet.  [Property behavior](../../reference_commentary.md#property-behavior): - *required* |
| uniq | integer | Whether to use this check as a device uniqueness criteria. Only a single unique check can be configured for a discovery rule.  Possible values: 0 - *(default)* do not use this check as a uniqueness criteria; 1 - use this check as a uniqueness criteria.  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "Zabbix agent", "SNMPv1 agent", "SNMPv2 agent", or "SNMPv3 agent" |
| host\_source | integer | Source for host name.  Possible values: 1 - *(default)* DNS; 2 - IP; 3 - discovery value of this check. |
| name\_source | integer | Source for visible name.  Possible values: 0 - *(default)* not specified; 1 - DNS; 2 - IP; 3 - discovery value of this check. |
| allow\_redirect | integer | Allow situation where the target being ICMP pinged responds from a different IP address.  Possible values: 0 - *(default)* treat redirected responses as if the target host is down (fail); 1 - treat redirected responses as if the target host is up (success).  [Property behavior](../../reference_commentary.md#property-behavior): - *supported* if `type` is set to "ICMP ping" |
