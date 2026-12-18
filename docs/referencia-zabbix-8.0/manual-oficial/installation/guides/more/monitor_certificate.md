<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/installation/guides/more/monitor_certificate | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/installation/guides/more/monitor_certificate> · Zabbix 8.0 · capturado em 2026-12-18

# Monitor website certificates with Zabbix agent 2 (passive)

#### Introduction

This guide provides a comprehensive overview of how to set up and monitor SSL/TLS certificates using the `web.certificate.get` key in Zabbix agent 2. It is designed to simplify certificate monitoring for single or multiple websites, ensuring administrators can quickly identify potential issues such as expired or invalid certificates.

**Who this guide is for**

This guide is designed for new Zabbix users and contains the minimum set of steps required to enable basic monitoring of
website certificates. If you are looking for deep customization options or require more advanced configuration,
see [Configuration](../../../config.md) section of Zabbix manual.

**Prerequisites**

Before proceeding with this guide, you need to [download and install](https://www.zabbix.com/download) Zabbix
server, Zabbix frontend, and Zabbix agent 2 according to the instructions for your OS. This tutorial assumes that both the Zabbix server and agent are installed on the same machine; therefore, `127.0.0.1` is used in the configuration.

#### Configure Zabbix agent 2

1. Open the Zabbix [agent configuration file](../../../concepts/agent2.md#configuration-file):

```
sudo vi /etc/zabbix/zabbix_agent2.conf
```

2. Set the Server parameter to 127.0.0.1, since the agent and server are running on the same machine:

```
Server=127.0.0.1
```

3. Save the file and restart the Zabbix agent 2 service:

```
sudo systemctl restart zabbix-agent2
```

4. After setup and configuring Zabbix agent 2, test its availability with:

```
zabbix_get -s 127.0.0.1 -k web.certificate.get[<website_DNS_name>]
```

Zabbix agent 2 includes the WebCertificate plugin by default, so no separate installation or configuration is required.

#### Configure Zabbix frontend

1. Log into Zabbix frontend.

2. Navigate to *Monitoring > Hosts*.

3. Click an existing host where you want to monitor website certificates, or [create a host](../../../config/hosts/host.md) if necessary:

- In the *Host name* field, enter a host name (e.g., "Certificate Monitoring").
- In the *Templates* field, type or select the template "Website certificate by Zabbix agent 2" that will be [linked](../../../config/templates/linking.md) to the host.
- In the *Host groups* field, type or select a host group (e.g., "SSL/TLS Monitoring").
- In the *Interfaces* field, add an interface of type "Agent" and specify an IP address.
  For this example, "127.0.0.1" is used.

![](https://www.zabbix.com/documentation/current/assets/en/manual/guides/certificate_host.png)

- In the *Macros* tab, switch to *Inherited and host macros*, look for the following macros and click *Change* next to the macro value to update it:
  - `{$CERT.WEBSITE.HOSTNAME}` - enter the desired website DNS name as the value.

![](https://www.zabbix.com/documentation/current/assets/en/manual/guides/certificate_macros.png)

4. Click *Add* to add the host.

To monitor multiple websites, you can specify a comma-separated list of their hostnames in the `{$CERT.WEBSITE.HOSTNAME}` macro. Optionally, you can also provide a comma-separated list of ports in the `{$CERT.WEBSITE.PORT}` macro, where each port corresponds to the respective hostname in order. For example, to monitor example.com and example.org on port 8443:

- `{$CERT.WEBSITE.HOSTNAME}`: example.com,example.org
- `{$CERT.WEBSITE.PORT}`: 443,8443

For each website specified in the `{$CERT.WEBSITE.HOSTNAME}` macro, Zabbix will create a corresponding set of items and triggers. This allows individual monitoring and alerting for each website's SSL certificate.

![](https://www.zabbix.com/documentation/current/assets/en/manual/guides/certificate_multiple_websites.png)

#### View collected metrics

Congratulations! At this point, Zabbix is already monitoring desired web certificate.

To view collected metrics, navigate to the [*Monitoring > Hosts*](../../../web_interface/frontend_sections/monitoring/hosts.md) menu section and click [*Latest data*](../../../web_interface/frontend_sections/monitoring/latest_data.md) next to the host to view all the latest collected metrics in a list, like expiration date, issuer, and subject.

![](https://www.zabbix.com/documentation/current/assets/en/manual/guides/certificate_latestdata.png)

#### Set up problem alerts

Zabbix can notify you about infrastructure issues.
This guide provides basic configuration steps for sending email alerts.

1. Navigate to [*User settings > Profile*](../../../web_interface/user_profile.md), switch to the *Media* tab and [add your email](../basic_config/login.md#adding-user).

![](https://www.zabbix.com/documentation/current/assets/en/manual/quickstart/new_media.png)

2. Follow the guide for [Receiving a problem notification](../basic_config/notification.md).

Next time, when Zabbix detects a problem, you should receive an alert via email.

#### Test your configuration

To test your configuration, we can simulate a real problem by updating the host configuration in Zabbix frontend.

1. Open your "Certificate Monitoring" host configuration in Zabbix.

2. Switch to the *Macros* tab and select *Inherited and host macros*.

3. Click *Change* next to the previously configured `{$CERT.EXPIRY.WARN}` macro value and set a very high number of days (greater than 365 days should be sufficient) to receive a warning before the certificate expires.

4. Click *Update* to update the host configuration.

5. In a few moments, Zabbix will detect the problem "SSL certificate expires soon", with the number of days until expiration.
The problem will appear in [*Monitoring > Problems*](../../../web_interface/frontend_sections/monitoring/problems.md).

![](https://www.zabbix.com/documentation/current/assets/en/manual/guides/certificate_problem.png)

If alerts are [configured](#set-up-problem-alerts), you will also receive the problem notification.

6. Change the macro value back to its previous value to resolve the problem and continue monitoring the certificate values.

#### See also

- [Zabbix agent 2](../../../config/items/itemtypes/zabbix_agent/zabbix_agent2.md) - lists item keys.
- Template [*Website certificate by Zabbix agent 2*](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/certificate_agent2) - additional information about the *Website certificate by Zabbix agent 2* template.
- Template [*Website certificate by Zabbix agent 2 active*](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/app/certificate_agent2_active) - additional information about the *Website certificate by Zabbix agent 2 active* template.
- [Monitor websites with Browser items](monitor_browser.md) - how to start basic monitoring of websites with Browser items.
