<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/sla/create | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/sla/create> · Zabbix 8.0 · capturado em 2026-12-18

# sla.create

### Description

`object sla.create(object/array SLAs)`

This method allows you to create new SLA objects.

This method is only available to *Admin* and *Super admin* user types.
Permissions to call the method can be revoked in user role settings.
See [User roles](../../../web_interface/frontend_sections/users/user_roles.md) for more information.

### Parameters

`(object/array)` SLA objects to create.

Additionally to the [standard SLA properties](object.md#sla), the
method accepts the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| service\_tags | array | [SLA service tags](object.md#sla-service-tag) to be created for the SLA.  [Parameter behavior](../../reference_commentary.md#parameter-behavior): - *required* |
| schedule | array | [SLA schedule](object.md#sla-schedule) to be created for the SLA. Specifying an empty parameter will be interpreted as a 24x7 schedule. Default: 24x7 schedule. |
| excluded\_downtimes | array | [SLA excluded downtimes](object.md#sla-excluded-downtime) to be created for the SLA. |

### Return values

`(object)` Returns an object containing the IDs of the created SLAs
under the `slaids` property. The order of the returned IDs matches
the order of the passed SLAs.

### Examples

#### Creating an SLA

Instruct to create an SLA entry for:

- tracking uptime for SQL-engine related services;
- custom schedule of all weekdays excluding last hour on Saturday;
- an effective date of the last day of the year 2022;
- with 1 hour and 15 minutes long planned downtime starting at midnight on the 4th of July;
- SLA weekly report calculation will be on;
- the minimum acceptable SLO will be 99.9995%.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "sla.create",
    "params": [
        {
            "name": "Database Uptime",
            "slo": "99.9995",
            "period": "1",
            "timezone": "America/Toronto",
            "description": "Provide excellent uptime for main database engines.",
            "effective_date": 1672444800,
            "status": 1,
            "schedule": [
                {
                    "period_from": 0,
                    "period_to": 601200
                }
            ],
            "service_tags": [
                {
                    "tag": "database",
                    "operator": "0",
                    "value": "mysql"
                },
                {
                    "tag": "database",
                    "operator": "0",
                    "value": "postgresql"
                }
            ],
            "excluded_downtimes": [
                {
                    "name": "Software version upgrade rollout",
                    "period_from": "1648760400",
                    "period_to": "1648764900"
                }
            ]
        }
    ],
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "slaids": [
            "5"
        ]
    },
    "id": 1
}
```

### Source

CSla::create() in *ui/include/classes/api/services/CSla.php*.
