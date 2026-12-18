<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/notifications/media/webhook/webhook_examples | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/notifications/media/webhook/webhook_examples> · Zabbix 8.0 · capturado em 2026-12-18

# Webhook script examples

#### Overview

Though Zabbix offers a large number of webhook integrations available out-of-the-box, you may want to create your own webhooks instead.
This section provides examples of custom webhook scripts (used in the *Script* parameter).
See [webhook](../webhook.md) section for description of other webhook parameters.

Do not use undeclared assignments in preprocessing JavaScript, as they create implicit globals that may persist beyond the current execution.
Use `var` to declare local variables instead.
See also: [Known issues](../../../../installation/known_issues.md#preprocessing--global-variables-are-unsafe).

Recovery events (whether generated automatically or following a [manual close](../../../../events/manual_close.md)) include resolved event tags (including tags inherited from templates, hosts and triggers).
Webhook scripts are executed after the alert is created; tags returned by a webhook script are therefore applied after the initial alert creation and may not be present in the alert that triggered the webhook.
If an integration requires tags produced by a webhook to be present in the initial notification, fetch the event tags from the server (for example, using the [Event](../../../../api/reference/event.md) API) or store webhook-produced tags in an external persistent store and correlate there.

#### Jira webhook (custom)

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/notifications/media/media_webhook_jira.png)

This script will create a JIRA issue and return some info on the created issue.

```
try {
    Zabbix.log(4, '[ Jira webhook ] Started with params: ' + value);

    var result = {
            'tags': {
                'endpoint': 'jira'
            }
        },
        params = JSON.parse(value),
        req = new HttpRequest(),
        fields = {},
        resp;

    if (params.HTTPProxy) {
        req.setProxy(params.HTTPProxy);
    }

    req.addHeader('Content-Type: application/json');
    req.addHeader('Authorization: Basic ' + params.authentication);

    fields.summary = params.summary;
    fields.description = params.description;
    fields.project = {key: params.project_key};
    fields.issuetype = {id: params.issue_id};

    resp = req.post('https://jira.example.com/rest/api/2/issue/',
        JSON.stringify({"fields": fields})
    );

    if (req.getStatus() != 201) {
        throw 'Response code: ' + req.getStatus();
    }

    resp = JSON.parse(resp);
    result.tags.issue_id = resp.id;
    result.tags.issue_key = resp.key;

    return JSON.stringify(result);
}
catch (error) {
    Zabbix.log(4, '[ Jira webhook ] Issue creation failed json : ' + JSON.stringify({"fields": fields}));
    Zabbix.log(3, '[ Jira webhook ] issue creation failed : ' + error);

    throw 'Failed with error: ' + error;
}
```

#### Slack webhook (custom)

This webhook will forward notifications from Zabbix to a Slack channel.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/notifications/media/webhook_slack1.png)

```
try {
    var params = JSON.parse(value),
        req = new HttpRequest(),
        response;

    if (params.HTTPProxy) {
        req.setProxy(params.HTTPProxy);
    }

    req.addHeader('Content-Type: application/x-www-form-urlencoded');

    Zabbix.log(4, '[ Slack webhook ] Webhook request with value=' + value);

    response = req.post(params.URL, 'payload=' + encodeURIComponent(value));
    Zabbix.log(4, '[ Slack webhook ] Responded with code: ' + req.getStatus() + '. Response: ' + response);

    try {
        response = JSON.parse(response);
    }
    catch (error) {
        if (req.getStatus() < 200 || req.getStatus() >= 300) {
            throw 'Request failed with status code ' + req.getStatus();
        }
        else {
            throw 'Request success, but response parsing failed.';
        }
    }

    if (req.getStatus() !== 200 || !response.ok || response.ok === 'false') {
        throw response.error;
    }

    return 'OK';
}
catch (error) {
    Zabbix.log(3, '[ Slack webhook ] Sending failed. Error: ' + error);

    throw 'Failed with error: ' + error;
}
```
