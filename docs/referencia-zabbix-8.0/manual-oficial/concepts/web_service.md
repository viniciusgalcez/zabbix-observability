<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/concepts/web_service | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/concepts/web_service> · Zabbix 8.0 · capturado em 2026-12-18

# Web service

### Overview

Zabbix web service is a process that is used for communication with external web services.
Currently, Zabbix web service is used for generating and sending [scheduled reports](../config/reports.md) with plans to add additional functionality in the future.

Zabbix server connects to the web service via HTTP(S).
Zabbix web service requires [Google Chrome](../installation/requirements.md#web-service) to be installed on the same host; on some distributions the service may also work with Chromium (see [known issues](../installation/known_issues.md#chromium-for-zabbix-web-service-on-ubuntu-20)).

### Installation

The official zabbix-web-service package is available in the [Zabbix repository](https://repo.zabbix.com/zabbix/).

To compile Zabbix web service [from sources](../installation/install/sources.md#installing-zabbix-web-service), specify the `--enable-webservice` configure option.

To configure Zabbix web service, update the [web service configuration file](web_service/web_service_params.md) parameters.

It is strongly recommended to set up encryption between Zabbix server and Zabbix web service [using certificates](../security/using_certificates.md).
By default, data transmitted between Zabbix server and Zabbix web service is not encrypted, which can lead to unauthorized access.
