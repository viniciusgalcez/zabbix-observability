<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/installation/upgrade/containers | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/installation/upgrade/containers> · Zabbix 8.0 · capturado em 2026-12-18

# Upgrade from containers

### Overview

This section describes the steps required for a successful [upgrade](../upgrade.md) to Zabbix **8.0**.x containers.

Separate sets of instructions are available for:

- [Zabbix component image upgrade](#zabbix-component-image-upgrade)
- [Docker Compose file upgrade](#docker-compose-file-upgrade)

Before the upgrade make sure to read the relevant [**upgrade notes**](../upgrade.md)!

Before starting the upgrade, verify that users have the necessary permissions to the database for upgrading purposes.
  
  
For upgrades from Zabbix 6.0 or older, deterministic triggers will need to be created during the upgrade.
If binary logging is enabled for MySQL/MariaDB, this requires superuser privileges or setting the variable/configuration parameter `log_bin_trust_function_creators = 1`.
See [Database creation scripts](../../appendix/install/db_scripts.md#mysqlmariadb) for instructions how to set the variable.
  
  
Note that if executing from a console, the variable will only be set temporarily and will be dropped when a Docker is restarted.
In this case, keep your SQL service running, only stop `zabbix-server` service by running `docker compose down zabbix-server` and then `docker compose up -d zabbix-server`.
  
  
Alternatively, you can set this variable in the configuration file.

Depending on the database size, the database upgrade to version 8.0 may take a long time.

### Zabbix component image upgrade

These instructions upgrade your Docker images used as a base for your Zabbix component containers.

The steps below use a Zabbix proxy as an example.
Replace `zabbix-proxy-sqlite3` with your component's container name.

1. Check all containers to identify their names and current image versions:

```
docker ps -a

# CONTAINER ID   IMAGE                                           (...) NAMES
# 5a0c2e3d02b4   zabbix/zabbix-proxy-sqlite3:alpine-7.4-latest   (...) zabbix-proxy-sqlite3
```

2. Pull the new image version:

```
docker pull zabbix/zabbix-proxy-sqlite3:alpine-8.0-latest
```

3. Stop the Zabbix component container:

```
docker stop zabbix-proxy-sqlite3
```

4. Remove the Zabbix component container:

Make sure you have noted all configuration flags and volume mounts used in the original `docker run` command before proceeding, as they will be needed to recreate the container.

```
docker rm zabbix-proxy-sqlite3
```

5. Start a new container using the updated image:

```
docker run --name zabbix-proxy-sqlite3 \
  -e ZBX_SERVER_HOST=192.0.2.1 \
  -e ZBX_PROXYMODE=0 \
  -e ZBX_HOSTNAME=zabbix-proxy-sqlite3 \
  -v zabbix-proxy-data:/var/lib/zabbix/db_data \
  --init \
  -d \
  zabbix/zabbix-proxy-sqlite3:alpine-8.0-latest
```

For more information on running Zabbix containers, see [Docker (manual deployment)](../install/containers.md#docker-manual-deployment).

6. Verify that the upgrade was successful by checking the container logs:

```
docker logs -f zabbix-proxy-sqlite3
```

### Docker Compose file upgrade

These instructions upgrade the Docker Compose files used for deploying Zabbix components.
Follow these instructions if you installed Zabbix using [Docker Compose](../install/containers.md#docker-compose).

1. Check all containers to identify their names and current image versions:

```
docker ps -a

# CONTAINER ID   IMAGE                                             (...) NAMES
# d095f486deef   zabbix/zabbix-server-mysql:alpine-7.4-latest      (...) zabbix-docker-zabbix-server-1
# 70627d833da0   zabbix/zabbix-web-nginx-mysql:alpine-7.4-latest   (...) zabbix-docker-zabbix-web-nginx-mysql-1
# aaaa664cc185   zabbix/zabbix-server-mysql:alpine-7.4-latest      (...) zabbix-docker-server-db-init-1
# 9ab3e77492ff   mysql:8.0-oracle                                  (...) zabbix-docker-mysql-server-1
```

2. Navigate to the Zabbix Docker repository you previously cloned, pull the latest updates, and switch to the 8.0 branch:

If you have modified `.env`, `compose.yaml`, or other files in your local repository, a `git pull` may overwrite them.
Back up any local changes before running this step.

```
cd zabbix-docker
git pull
git checkout 8.0
```

3. Deploy Zabbix components using the updated Docker Compose file:

```
# With MySQL as the database:
docker compose -f ./compose.yaml up -d

# With PostgreSQL as the database:
docker compose -f ./compose_pgsql.yaml up -d
```

After all containers are recreated and started, it may take 1â3 minutes before data collection resumes.
For more information on running Zabbix containers, see [Docker Compose](../install/containers.md#docker-compose).

4. Verify that the upgrade was successful by checking the container logs (replace `zabbix-docker-zabbix-server-1` with the name of your component's container):

```
docker logs -f zabbix-docker-zabbix-server-1
```
