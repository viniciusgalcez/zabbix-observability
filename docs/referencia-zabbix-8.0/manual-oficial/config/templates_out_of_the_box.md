<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/templates_out_of_the_box | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/templates_out_of_the_box> · Zabbix 8.0 · capturado em 2026-12-18

# Templates out of the box

#### Overview

Zabbix provides a growing set of pre-configured [templates](templates.md) to simplify and speed up the setup of monitoring targets.

All out-of-the-box templates are available in *Data collection* > [*Templates*](../web_interface/frontend_sections/data_collection/templates.md).

When you upgrade Zabbix, templates are not upgraded automatically.
This avoids overwriting any custom changes you have made.
To upgrade or add templates manually, see the *Template upgrade* section below.

Please use the sidebar to access information about specific template types and operation requirements.

Global dashboards designed to work with existing Zabbix templates can be downloaded from the [Dashboards repository](https://git.zabbix.com/projects/ZT/repos/dashboards/browse) and [imported](xml_export_import/dashboards.md#importing) into your Zabbix environment.
A detailed description of each dashboard, including prerequisites, is available in the dashboard's `README` file.

See also:

- [Linking a template](templates/linking.md#linking-a-template)
- [Known issues for templates](../installation/known_issues.md#templates)

Have feedback or ideas for improving Zabbix templates? Share them with Zabbix developers using our [suggestion form](#report-example).

#### Template upgrade

To upgrade or add a **single template**:

1. Open the [`templates`](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates?at=refs%2Fheads%2Frelease%2F8.0) directory in Zabbix Git repository.

2. Choose the branch (under the *Source* label) that matches your Zabbix version (e.g., *release/8.0*).

3. Find the template you want to add or upgrade (e.g., [MySQL by Zabbix agent](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/db/mysql_agent?at=refs%2Fheads%2Frelease%2F8.0)).

4. Copy the contents of the template file (e.g., `template_db_mysql_agent.yaml`) and save them to a local file.

5. In the Zabbix user interface, go to *Data collection* > *Templates* and [import](xml_export_import/templates.md#importing) the local file.

[Webhook](notifications/media/webhook.md) media types can be upgraded similarly: get them from the [`media`](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse/templates/media?at=refs%2Fheads%2Frelease%2F8.0) directory and [import](xml_export_import/media.md#importing) in *Alerts* > *Media types*.

To upgrade or add **multiple templates**:

1. Download the template bundles archive depending on your web server:

- Nginx - [`templates_bundles-8.0-nginx.zip`](https://www.zabbix.com/documentation/8.0/assets/en/template_bundles/templates_bundles-8.0-nginx.zip)
- Apache - [`templates_bundles-8.0-apache.zip`](https://www.zabbix.com/documentation/8.0/assets/en/template_bundles/templates_bundles-8.0-apache.zip)

2. Extract the archive.
It has YAML files, each with multiple templates, and an index file listing which templates are in each YAML file.

3. In the Zabbix user interface, go to *Data collection* > *Templates* and [import](xml_export_import/templates.md#importing) the YAML files one by one.

[Webhook](notifications/media/webhook.md) media types can be upgraded similarly: take the `media_bundle-8.0-000.yaml` file from the template bundles archive and [import](xml_export_import/media.md#importing) in *Alerts* > *Media types*.

To upgrade or add **all templates** at once, you can use the `import_templates.sh` script included in the template bundles archive.
The script requires [`curl`](https://curl.se/) and [`jq`](https://jqlang.org/) utilities, and uses the [`configuration.import`](../api/reference/configuration/import.md) Zabbix API method.
When running the script, provide the directory containing the YAML files and your Zabbix API [URL](../api.md#performing-requests) and [authentication token](../api.md#authentication).

The `import_templates.sh` script overwrites all existing templates, with no option to [review](xml_export_import/templates.md#importing) or undo template changes.

Example:

```
/tmp/templates_bundles-8.0-apache/import_templates.sh \
  /tmp/templates_bundles-8.0-apache \
  https://example.com/zabbix/api_jsonrpc.php \
  d8d6b5c78ee2a8333db11bfcd3e448c49c239d8ce00702759e2b56f42e24dbe4
```

Please be informed that since Zabbix 6.0, all templates follow an updated format, which may impact the import of pre-6.0 templates.
For more information, see [Template changes in 6.0](https://www.zabbix.com/documentation/6.0/en/manual/installation/template_changes#updated-template-format).

#### Template compatibility with Host Wizard

The [Host Wizard](hosts/host_wizard.md) is compatible with all out-of-the-box templates.

You can also make your custom templates compatible with the Host Wizard:

1. In Zabbix frontend, go to *Data collection* > *Templates* and [export](xml_export_import/templates.md#exporting) the custom template.

2. Edit the exported file:

- Add the `wizard_ready` [template element](xml_export_import/templates.md#templates-element) to indicate compatibility with the Host Wizard.
- Optionally, add the `readme` or `config` [template element](xml_export_import/templates.md#templates-element) as needed.

3. In Zabbix frontend, go to *Data collection* > *Templates* and [import](xml_export_import/templates.md#importing) the updated template file.
