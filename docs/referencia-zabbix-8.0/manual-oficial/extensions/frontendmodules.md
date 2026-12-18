<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/extensions/frontendmodules | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/extensions/frontendmodules> · Zabbix 8.0 · capturado em 2026-12-18

# Frontend modules

#### Overview

It is possible to enhance Zabbix frontend functionality by adding third-party modules or by developing your own modules
without the need to change the source code of Zabbix.

Note that the module code will run with the same privileges as Zabbix
source code. This means:

- Third-party modules can be harmful. You must trust the modules you are installing.
- Errors in a third-party module code may crash the frontend.
  If this happens, just remove the module code from the frontend.
  As soon as you reload Zabbix frontend, you'll see a note saying that some modules are absent.
  Go to [Module administration](../web_interface/frontend_sections/administration/general.md#modules) (in *Administration* > *General* > *Modules*) and click *Scan directory* again to remove non-existent modules from the database.

#### Installation

Please always read the installation manual for a particular module.
It is recommended to install new modules one by one to catch failures easily.

Just before you install a module:

- Make sure you have downloaded the module from a trusted source.
  Installation of harmful code may lead to consequences, such as data loss.
- Different versions of the same module (same ID) can be installed in parallel, but only a single version can be enabled at once.

Steps to install a module:

- Unpack your module into its own folder in the `modules` directory of the Zabbix frontend installation (for example, `zabbix/ui/modules`).
- Ensure that your module folder contains at least the `manifest.json` file.
- Navigate to [Module administration](../web_interface/frontend_sections/administration/general.md#modules) and click the *Scan directory* button.
- New module will appear in the list along with its version, author, description and status.
- Enable module by clicking its status.

Troubleshooting:

| Problem | Solution |
| --- | --- |
| *Module did not appear in the list* | If your module didn't appear in the list, make sure `manifest.json` exists in `modules/your-module/`. If it doesn't, you might have unpacked the module to the wrong directory. If it does, the module might not be compatible with your Zabbix version. Also, check that the web server user has at least read and search access (`r-x`) to the module folder and all subdirectories, and read access (`r--`) to all files inside. |
| *Frontend crashed* | The module code is not compatible with the current Zabbix version or server configuration. Please delete module files and reload the frontend. You'll see a notice that some modules are absent. Go to [Module administration](../web_interface/frontend_sections/administration/general.md#modules) and click *Scan directory* again to remove non-existent modules from the database. |
| *Error message about identical namespace, ID or actions appears* | New module tried to register a namespace, ID or actions which are already registered by other enabled modules. Disable the conflicting module (mentioned in error message) prior to enabling the new one. |
| *Technical error messages appear* | Report errors to the developer of the module. |

#### Developing modules

For information about developing custom modules, see [Developer center](https://www.zabbix.com/documentation/current/en/devel/modules).
