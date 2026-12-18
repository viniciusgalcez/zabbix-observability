<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/web_interface/locales | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/web_interface/locales> · Zabbix 8.0 · capturado em 2026-12-18

# Additional frontend languages

### Overview

In order to use any other language than English in Zabbix web interface, its locale should be installed on the web server.
Additionally, the PHP gettext extension is required for the translations to work.

### Installing locales

To list all installed languages, run:

```
locale -a
```

If some languages that are needed are not listed, open the `/etc/locale.gen` file and uncomment the required locales.
As Zabbix uses UTF-8 encoding, you need to select locales with UTF-8 charset.

Now run:

```
locale-gen 
```

Restart the web server.
Note that if PHP-FPM is installed and used by the web server, it also needs to be restarted along with the web server.

The locales should now be installed.
It may be required to reload Zabbix frontend page in browser using `Ctrl` + `F5` for new languages to appear.

### Installing Zabbix

If installing Zabbix directly from [Zabbix git repository](https://git.zabbix.com/projects/ZBX/repos/zabbix/browse), translation files should be generated manually.
To generate translation files, run:

```
make gettext
locale/make_mo.sh
```

This step is not needed when installing Zabbix from packages or source `tar.gz` files.

### Selecting a language

There are several ways to select a language in Zabbix web interface:

- When installing web interface - in the frontend [installation wizard](../installation/frontend.md#welcome-screen).
  Selected language will be set as system default.
- After the installation, system default language can be changed in the *Administration > General >* [*GUI*](frontend_sections/administration/general.md#gui).
- Language for a particular user can be changed in the [user profile](user_profile.md#user-profile).

If a locale for a language is not installed on the machine, this language will be greyed out in Zabbix language selector.
An orange icon is displayed next to the language selector if at least one locale is missing.
Upon clicking this icon the following message will be displayed:
"You are not able to choose some of the languages, because locales for them are not installed on the web server."

![locale\_warning.png](https://www.zabbix.com/documentation/current/assets/en/manual/appendix/install/locale_warning.png)
