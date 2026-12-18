<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/concepts/bridge_adapter | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/concepts/bridge_adapter> · Zabbix 8.0 · capturado em 2026-12-18

# Bridge adapter

Zabbix bridge adapter lets your Zabbix server communicate with [Zabbix mobile app](https://www.zabbix.com/documentation/current/en/app).

Zabbix mobile app doesn't connect to your Zabbix server directly.
Instead, two components pass data between them:

- Zabbix Bridge - a centrally hosted service that exchanges data with Zabbix mobile app on your mobile device.
- Zabbix bridge adapter - a component that you install and run.
  It connects your Zabbix server to Zabbix Bridge.

### Installation

The bridge adapter can be installed on the same system as your Zabbix server, or on a different system.
For installation instructions, see [packages](https://www.zabbix.com/download?components=bridge_adapter) or [containers](../installation/install/containers.md).

Make sure that the system clock on the system where Zabbix bridge adapter is installed is [synchronized](../installation/requirements.md#time-synchronization).
Otherwise, Zabbix Bridge may reject access token requests from the bridge adapter.
In this case, the bridge adapter logs a `Failed to request Bridge Server access token` error.

To configure Zabbix bridge adapter, update its [configuration file](bridge_adapter/bridge_adapter_params.md) (default path: `/etc/zabbix/zabbix_bridge_adapter.conf`).

To keep Zabbix bridge adapter secure, see [Secure mobile access](https://www.zabbix.com/documentation/current/en/app/secure_mobile_access#protect-zabbix-bridge-adapter).

Do not lose the files in [`DataDir`](bridge_adapter/bridge_adapter_params.md#datadir) when reinstalling or upgrading Zabbix bridge adapter: they store the enrollment state of your Zabbix server and encryption keys, and without them, enrolling the same Zabbix server again will fail.

- For packages, back up all files in `DataDir` before reinstalling or upgrading, and restore them unchanged before starting the bridge adapter.
- For containers, store `/var/lib/zabbix/bridge-adapter` on a persistent volume, back it up before upgrading, replacing or recreating the container, and restore it unchanged before starting the bridge adapter.

For help with failed enrollment, contact [[email protected]](https://www.zabbix.com/cdn-cgi/l/email-protection).

### Network connections

Zabbix bridge adapter initiates all connections to Zabbix Bridge, so you do not need to allow incoming internet connections.

The following connections stay within your network:

- Zabbix server â Bridge adapter (HTTP(S): [`ListenPort`](bridge_adapter/bridge_adapter_params.md#listenport)) - sends push notifications and device management requests.
- Bridge adapter â Zabbix API (HTTP(S): [`ZabbixAPIURL`](bridge_adapter/bridge_adapter_params.md#zabbixapiurl) port) - forwards requests from the mobile app, if [`AllowedAPIMethods`](bridge_adapter/bridge_adapter_params.md#allowedapimethods) allows it.
- Health-check client â Bridge adapter (HTTP: [`ListenHealthPort`](bridge_adapter/bridge_adapter_params.md#listenhealthport)) - checks the `/health` and `/ready` endpoints (e.g., from a load balancer or container orchestrator), if `ListenHealthPort` is set.

If Zabbix server, Zabbix bridge adapter, and Zabbix API are installed on separate systems, it is recommended to [encrypt the connections](https://www.zabbix.com/documentation/current/en/app/secure_mobile_access#encrypt-connections-between-components) between them.

The following connections go over the internet (always encrypted, TLS 1.2/1.3):

- Bridge adapter â Bridge (HTTPS: 443):
  - When started, retrieves a list of service endpoints from [`ZabbixBridgeURL`](bridge_adapter/bridge_adapter_params.md#zabbixbridgeurl).
  - Gets an access token from the Zabbix Bridge identity provider (OAuth 2.0) at `https://auth.mobilebridge.zabbix.com/oauth2/token`.
- Bridge adapter â Bridge (gRPC: 443):
  - When started, enrolls (only once) Zabbix server through `enroll.mobilebridge.zabbix.com:443`.
  - Keeps an open connection to `api.mobilebridge.zabbix.com:443` for queries from the mobile app.
  - Sends device management requests to `register.mobilebridge.zabbix.com:443`.
  - Sends push notifications to `api.mobilebridge.zabbix.com:443`.
- Mobile app â Bridge (HTTPS: 443):
  - Retrieves a list of service endpoints from `https://config.mobilebridge.zabbix.com/.well-known/bridge-configuration`.
  - Gets an access token from the Zabbix Bridge identity provider (OAuth 2.0) at `https://auth.mobilebridge.zabbix.com/oauth2/token`.
- Mobile app â Bridge (gRPC: 443):
  - When you [add your device](https://www.zabbix.com/documentation/current/en/app/set_up_zabbix#add-devices) and scan the QR code, enrolls the mobile device through `enroll.mobilebridge.zabbix.com:443`.
  - Sends queries to `api.mobilebridge.zabbix.com:443` (e.g., when you [update problems](https://www.zabbix.com/documentation/current/en/app/app_overview#update-problem)).

### Push notification limit

Zabbix bridge adapter can send up to 500 [push notifications](../config/notifications/media/push.md) per day.
Each notification sent to a device counts toward this limit (e.g., 50 notifications sent to 10 devices use the whole limit).

After the limit is reached, further push notifications are not delivered until the limit resets.
To stay within the limit, consider reducing the number of push notifications:

- Update [actions](../config/notifications/action.md) (e.g., set more specific [conditions](../config/notifications/action/conditions.md)).
- Limit [user media](../config/notifications/media.md#user-media) with *When active* and *Use if severity* parameters.
- Remove [devices](../web_interface/frontend_sections/users/devices.md) that no longer need to receive push notifications.
