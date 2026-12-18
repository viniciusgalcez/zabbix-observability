# Zabbix 8.0 - Guia de Troubleshooting (diagnóstico)

Guia de diagnóstico para a equipe de monitoramento da Capricórnio Têxtil (Zabbix 8.0.0, server + 3 proxies, PostgreSQL remoto, muitos itens SNMPv3, agentes Windows/Linux, notificações Teams por webhook).

**Fonte única:** espelho local do manual oficial 8.0 em `manual-oficial/`. Nada aqui foi escrito de memória: parâmetro, chave interna, valor padrão, opção de linha de comando e caminho de menu foram conferidos no espelho. O que não foi encontrado está marcado **"não confirmado no manual"**.

**Convenções**

- **[8.0]** = novo ou alterado no 8.0 (ver [whatsnew](manual-oficial/whatsnew.md)).
- *inferência* = conclusão minha a partir do manual, não texto do manual. Valide antes de agir.
- Termos de interface em inglês e itálico (*Administration > Queue*).
- Este guia apoia a decisão; mudanças de configuração em produção (server, proxies, banco) exigem validação humana do responsável.
- Nenhum exemplo contém credenciais. Use sempre variáveis/arquivos protegidos para PSK, senhas SNMPv3 e tokens.

**Atenção à versão em uso (8.0.0):** `StartInternalPollers` e o comando `permissions_rebuild` aparecem no manual apenas a partir da **8.0.1** ([whatsnew_minor](manual-oficial/whatsnew/whatsnew_minor.md)). Não os use no 8.0.0.

---

## Índice

1. [Cola de uma página](#cola-de-uma-página)
2. [A. Método de triagem em 6 passos](#a-método-de-triagem-em-6-passos)
3. [B. Ferramentas e como usar](#b-ferramentas-e-como-usar)
   - [B.1 zabbix_get](#b1-zabbix_get)
   - [B.2 zabbix_sender](#b2-zabbix_sender)
   - [B.3 Runtime control do server e do proxy](#b3-runtime-control-do-server-e-do-proxy)
   - [B.4 DebugLevel e log](#b4-debuglevel-e-log)
   - [B.5 Debug mode do frontend](#b5-debug-mode-do-frontend)
   - [B.6 Queue (overview e details)](#b6-queue-overview-e-details)
   - [B.7 Botão Test de item e de media type](#b7-botão-test-de-item-e-de-media-type)
   - [B.8 Action log](#b8-action-log)
   - [B.9 Zabbix server health e itens internos](#b9-zabbix-server-health-e-itens-internos)
   - [B.10 Teste de chave no agente (-t)](#b10-teste-de-chave-no-agente--t)
   - [B.11 Testes de TLS e PSK](#b11-testes-de-tls-e-psk)
4. [C. Matriz de sintomas](#c-matriz-de-sintomas)
   - [C.1 Host indisponível, agente ativo vs passivo](#c1-host-indisponível-agente-ativo-vs-passivo)
   - [C.2 Item Not supported, No data, nodata()](#c2-item-not-supported-no-data-nodata)
   - [C.3 Fila e pollers](#c3-fila-e-pollers)
   - [C.4 Caches e memória](#c4-caches-e-memória)
   - [C.5 Banco de dados](#c5-banco-de-dados)
   - [C.6 Proxy](#c6-proxy)
   - [C.7 SNMP](#c7-snmp)
   - [C.8 ICMP](#c8-icmp)
   - [C.9 Web scenarios e certificados TLS](#c9-web-scenarios-e-certificados-tls)
   - [C.10 Notificações não chegam](#c10-notificações-não-chegam)
   - [C.11 Triggers](#c11-triggers)
   - [C.12 LLD](#c12-lld)
   - [C.13 Frontend](#c13-frontend)
   - [C.14 Pós-upgrade para 8.0](#c14-pós-upgrade-para-80)
   - [C.15 Agent 2, plugins, UserParameters e Windows](#c15-agent-2-plugins-userparameters-e-windows)
5. [D. Playbooks](#d-playbooks)
6. [E. Itens internos de saúde e níveis de DebugLevel](#e-itens-internos-de-saúde-e-níveis-de-debuglevel)
7. [Divergências e itens não confirmados](#divergências-e-itens-não-confirmados)

---

## Cola de uma página

Comandos mais usados. Cada bloco cita a página do manual que o documenta. Ajuste caminhos do `-c` ao seu ambiente (caminho do arquivo de configuração: não confirmado no manual para a instalação da Capricórnio).

**Teste de uma chave direto no agente a partir do server/proxy** (fonte: [zabbix_get](manual-oficial/concepts/get.md))

```bash
zabbix_get -s <ip-do-host> -p 10050 -k system.hostname
zabbix_get -s <ip-do-host> -k agent.ping -t 30
```

**Teste local no agente, incluindo UserParameters** (fonte: [agent](manual-oficial/concepts/agent.md), [agent2](manual-oficial/concepts/agent2.md))

```bash
zabbix_agentd -c <arquivo.conf> -t <chave>
zabbix_agent2 -c <arquivo.conf> -t <chave>
zabbix_agentd -c <arquivo.conf> -T     # testa a configuração
```

**Enviar valor para item trapper** (fonte: [sender](manual-oficial/concepts/sender.md))

```bash
zabbix_sender -z <server> -s "<Host name>" -k <chave> -o <valor>
```

**Runtime control do server** (fonte: [server](manual-oficial/concepts/server.md))

```bash
zabbix_server -R config_cache_reload
zabbix_server -R diaginfo                # saída vai para o log do server
zabbix_server -R diaginfo=historycache
zabbix_server -R log_level_increase=poller
zabbix_server -R log_level_decrease=poller
zabbix_server -R snmp_cache_reload       # só se SNMPv3 falha após mudança de credencial/engine
zabbix_server -R proxy_config_cache_reload=<Proxy1,Proxy2>
zabbix_server -R housekeeper_execute
```

**Runtime control do proxy** (fonte: [proxy](manual-oficial/concepts/proxy.md))

```bash
zabbix_proxy -R config_cache_reload
zabbix_proxy -R diaginfo
zabbix_proxy -R log_level_increase=poller
```

**Ferramentas SNMP do net-snmp (fora do Zabbix)** (fonte: [snmp](manual-oficial/config/items/itemtypes/snmp.md))

```bash
snmpwalk -v 2c -c <community> <host> .
snmpget -On -v 2c -c <community> <host> <oid>
```

**Itens internos mais úteis** (fonte: [internal](manual-oficial/config/items/itemtypes/internal.md))

```text
zabbix[queue,10m]                    # ver seção E para forma completa [queue,<from>,<to>]
zabbix[process,poller,avg,busy]
zabbix[wcache,history,pused]
zabbix[vcache,cache,mode]
zabbix[preprocessing_queue]
```

**Onde olhar no frontend**

- *Administration > Queue* (atraso por tipo de item/proxy/detalhe)
- *Reports > System information* (precisa de server rodando e `StartTrappers` > 0)
- *Reports > Action log* (status de cada notificação)
- *Administration > Proxies* (last seen, botão *Refresh configuration*)
- *Administration > Housekeeping* (compressão/partição)

---

## A. Método de triagem em 6 passos

Do sintoma ao diagnóstico, sempre nesta ordem. A ordem importa: ela separa "o dado não chega" de "o dado chega e a decisão sobre ele está errada".

### Passo 1. Delimitar o escopo

Pergunte: um host, um tipo de item, um proxy, um site, todos? Desde quando? Houve upgrade, mudança de credencial, manutenção, mudança de template?

- Um host: problema de agente/rede/credencial do host.
- Todos os hosts de um proxy: problema do proxy ou do link até ele (ver [C.6](#c6-proxy)).
- Um tipo de item em todos os hosts: pollers do tipo, timeouts, template (ver [C.3](#c3-fila-e-pollers)).
- Tudo: server, banco ou cache (ver [C.4](#c4-caches-e-memória), [C.5](#c5-banco-de-dados)).
- *inferência:* correlacionar com a data do upgrade 8.0 é o primeiro filtro quando o problema surgiu "do nada" (ver [C.14](#c14-pós-upgrade-para-80)).

### Passo 2. Confirmar se o server está vivo e saudável

- *Reports > System information* indica se o server está rodando. A página exige server em execução e ao menos um trapper (`StartTrappers` > 0) ([status_of_zabbix](manual-oficial/web_interface/frontend_sections/reports/status_of_zabbix.md)).
- Se o *Queue* acusa "Cannot display item queue. Permission denied", o frontend aponta para um server que usa outro banco (`$ZBX_SERVER`/`$ZBX_SERVER_PORT`) ([queue](manual-oficial/web_interface/frontend_sections/administration/queue.md)).
- Veja a fila e os itens `zabbix[process,...]` e `zabbix[wcache,...]` (seção [E](#e-itens-internos-de-saúde-e-níveis-de-debuglevel)).

### Passo 3. Verificar a coleta na origem (independente do Zabbix server)

- Agente: `zabbix_get` do server/proxy para o host ([B.1](#b1-zabbix_get)) e `-t` local ([B.10](#b10-teste-de-chave-no-agente--t)).
- SNMP: `snmpwalk`/`snmpget` (net-snmp) do mesmo servidor que coleta (server ou proxy).
- ICMP: executar o `fping` a partir do server/proxy responsável.
- Se funciona manualmente e falha no Zabbix, o problema é de configuração/pollers/timeouts; se falha também manualmente, é rede/credencial/dispositivo.

### Passo 4. Aumentar a visibilidade temporariamente

- Use o botão *Test* do item (tipos passivos) ([B.7](#b7-botão-test-de-item-e-de-media-type)).
- Aumente o log só do processo envolvido (`-R log_level_increase=<processo>`) e **volte ao normal depois** ([B.3](#b3-runtime-control-do-server-e-do-proxy), [B.4](#b4-debuglevel-e-log)). DebugLevel alto gera muito log e pesa.
- Use `-R diaginfo` para ver onde há acúmulo (history cache, value cache, preprocessing, alerting, lld, locks) ([B.3](#b3-runtime-control-do-server-e-do-proxy)).

### Passo 5. Localizar a camada

Cada dado passa por: coleta (poller/agente/proxy) > preprocessing > history cache > history syncer > banco > cálculo de trigger > evento > ação > escalonamento > alerter > media type > destino. Descubra em qual elo o dado some:

| Evidência | Camada |
|---|---|
| Item *Not supported* ou "No data" em *Latest data* | coleta |
| Item com valor mas trigger não muda | trigger (expressão, dependência, manutenção, CEP) |
| Evento existe mas *Action log* vazio | ação (condição, desabilitada, permissão) |
| *Action log* com *Failed* | media type / destino |
| `zabbix[wcache,history,pused]` alto | history syncer/banco |
| `zabbix[preprocessing_queue]` crescendo | preprocessing |

### Passo 6. Corrigir, validar e registrar

- Aplique a correção na menor escala (um host, um proxy) e confirme que o item/alerta se recupera na próxima coleta. Item volta a *Normal* apenas ao receber novo dado válido ([item](manual-oficial/config/items/item.md)).
- Reverta DebugLevel e documente a causa.
- Mudanças em server/proxy/banco: **validação humana** antes de aplicar em produção.

**Fontes**

- [Server](manual-oficial/concepts/server.md)
- [Queue (frontend)](manual-oficial/web_interface/frontend_sections/administration/queue.md)
- [System information](manual-oficial/web_interface/frontend_sections/reports/status_of_zabbix.md)
- [Item](manual-oficial/config/items/item.md)

---

## B. Ferramentas e como usar

### B.1 zabbix_get

Consulta uma chave diretamente a um agente a partir da máquina onde roda (use o server ou o proxy que coleta, pois o agente só aceita os IPs de `Server`).

```bash
zabbix_get -s <host> -p 10050 -k <chave>
zabbix_get -s <host> -I <ip-origem> -t 30 -k <chave> -P auto
```

Opções confirmadas (fonte: [get](manual-oficial/concepts/get.md)):

| Opção | Significado |
|---|---|
| `-s` | host ou IP do agente |
| `-p` | porta (padrão 10050) |
| `-I` | IP de origem |
| `-t` | timeout, 1 a 600 (padrão 30) |
| `-k` | chave do item |
| `-P` | protocolo `auto`, `json` ou `plaintext` |

- Código de saída 1 para chave não suportada.
- Com TLS: `--tls-connect=psk|cert|unencrypted`, `--tls-psk-identity`, `--tls-psk-file`, `--tls-ca-file`, `--tls-cert-file`, `--tls-key-file` (ver [B.11](#b11-testes-de-tls-e-psk)).
- Uso típico: se `zabbix_get` devolve valor mas o item está *Not supported* no server, o problema não é o agente (veja timeouts, `AllowKey/DenyKey`, interface do host, proxy errado).
- Não confirmado no manual: um equivalente do `zabbix_get` para SNMP. Use `snmpget`/`snmpwalk` do net-snmp.

**Fontes:** [get](manual-oficial/concepts/get.md), [PSK](manual-oficial/security/using_pre_shared_keys.md)

### B.2 zabbix_sender

Envia valores a itens do tipo *Zabbix trapper*.

```bash
zabbix_sender -z <server-ou-proxy> -s "<Host name>" -k <chave> -o <valor>
zabbix_sender -c <zabbix_agentd.conf> -s "<Host name>" -k <chave> -o <valor>   # usa ServerActive
```

Pontos de diagnóstico (fonte: [sender](manual-oficial/concepts/sender.md), [trapper](manual-oficial/config/items/itemtypes/trapper.md)):

- O *Host name* é o nome técnico do host no frontend, não o nome visível.
- Campo *Allowed hosts* do item trapper: padrão `{$TRAPPER.ALLOWED_HOSTS}` **[8.0]**, cujo padrão é `127.0.0.1,::1`; **vazio significa negado**. Origem não listada = valor rejeitado.
- Item recém-criado pode levar até 60 s para ser reconhecido pelo server.
- Valor com timestamp para host em manutenção *No data collection* é descartado.
- A API `history.push` lista motivos de falha de envio (ver trapper).

**Fontes:** [sender](manual-oficial/concepts/sender.md), [trapper](manual-oficial/config/items/itemtypes/trapper.md), [maintenance](manual-oficial/events/maintenance.md)

### B.3 Runtime control do server e do proxy

Sintaxe: `zabbix_server -R <opção>`; no proxy, `zabbix_proxy -R <opção>`. Outras opções do binário: `-c` (arquivo de configuração), `-f` (foreground), `-T` (testa configuração), `-V` (versão).

**Server** (fonte: [server](manual-oficial/concepts/server.md))

| Opção | Quando usar |
|---|---|
| `config_cache_reload` | forçar recarga da configuração sem esperar `CacheUpdateFrequency` |
| `diaginfo[=historycache\|valuecache\|preprocessing\|alerting\|lld\|locks\|connector]` | diagnóstico de acúmulo; a saída vai para o **log do server** |
| `history_cache_clear=<itemid>` | limpar cache de histórico de um item |
| `snmp_cache_reload` | limpa engine time/boots/ID e credenciais SNMPv3 de todos os hosts. Use **somente** se o polling continua falhando após mudar credenciais, inconsistência de engineBoots/engineID ou dispositivo fora da RFC |
| `proxy_config_cache_reload[=Proxy1,Proxy2]` | recarregar configuração de proxies específicos |
| `service_cache_reload` | recarregar cache de serviços |
| `secrets_reload` | recarregar segredos de vault |
| `housekeeper_execute` | rodar housekeeping agora |
| `trigger_housekeeper_execute` | rodar a limpeza de eventos de triggers apagadas |
| `log_level_increase[=<alvo>]` / `log_level_decrease[=<alvo>]` | alvo: tipo de processo (`poller`), tipo+N (`poller,3`), PID, ou entre aspas com espaço (`"http poller"`). **Não suportado em BSD** |
| `ha_status`, `ha_remove_node`, `ha_set_failover_delay` | apenas se HA estiver em uso (não confirmado se a Capricórnio usa HA) |
| `prof_enable` / `prof_disable` | profiling de processos |
| `permissions_rebuild` | **somente 8.0.1 ou superior**; não usar no 8.0.0 |

- Alvo inexistente retorna erro do tipo `Cannot redirect signal: "<processo>" process does not exist`.
- **[8.0]** Alvos de runtime control: `supervisor` foi adicionado e `discovery worker`/`preprocessing worker` deixaram de ser alvos (ver [whatsnew](manual-oficial/whatsnew.md)).
- Tipos de processo do server (para `zabbix[process,...]` e `log_level_*`): `agent poller`, `alert manager`, `alert syncer`, `alerter`, `availability manager`, `browser poller`, `CEP manager`/`CEP worker` **[8.0]**, `configuration syncer`, `escalator`, `history poller`, `history syncer`, `housekeeper`, `http agent poller`, `http poller`, `icmp pinger`, `internal poller`, `lld manager`, `lld worker`, `poller`, `preprocessing manager`, `proxy poller`, `proxy group manager`, `snmp poller`, `snmp trapper`, `task manager`, `timer`, `trapper`, `trigger housekeeper`, `unreachable poller`, `vmware collector`, entre outros (lista completa em [server](manual-oficial/concepts/server.md#server-process-types-and-threads)).

**Proxy** (fonte: [proxy](manual-oficial/concepts/proxy.md))

| Opção | Observação |
|---|---|
| `config_cache_reload` | proxy ativo conecta ao server e pede configuração; proxy passivo pede no próximo contato do server |
| `diaginfo[=historycache\|preprocessing\|locks]` | |
| `history_cache_clear` | |
| `snmp_cache_reload` | |
| `housekeeper_execute` | |
| `log_level_increase\|decrease` | |
| `prof_enable\|prof_disable` | |

**Agente** (fonte: [agent](manual-oficial/concepts/agent.md), [agent2](manual-oficial/concepts/agent2.md))

- Agente 1: `log_level_increase|decrease`, `userparameter_reload`. Agent 2: `log_level_*`, `metrics`, `version`, `userparameter_reload`, `help`, `periodic_prof_*`. **Não suportado em Windows/OpenBSD/NetBSD.**
- Agent 2 usa `ControlSocket` (padrão `/tmp/agent.sock`).

**Risco:** aumentar log de todos os processos (sem alvo) em produção gera grande volume. Prefira sempre alvo específico e reverta.

**Fontes:** [server](manual-oficial/concepts/server.md), [proxy](manual-oficial/concepts/proxy.md), [agent](manual-oficial/concepts/agent.md), [agent2](manual-oficial/concepts/agent2.md), [whatsnew_minor](manual-oficial/whatsnew/whatsnew_minor.md)

### B.4 DebugLevel e log

Parâmetro `DebugLevel` (padrão 3, faixa 0 a 5) em server, proxy e agentes. Detalhes na [seção E](#níveis-de-debuglevel). Parâmetros de log relacionados do server ([server_params](manual-oficial/concepts/server/server_params.md)):

| Parâmetro | Padrão | Nota |
|---|---|---|
| `LogType` | file | `file`, `system`, `console` |
| `LogFileSize` | 1 MB | |
| `LogSlowQueries` | 0 (ms) | habilita-se a partir do DebugLevel 3; mostra queries lentas no log |

- Mudança em runtime (`-R log_level_increase`) não altera o arquivo de configuração e se perde ao reiniciar.
- Caminho padrão do arquivo de log: **não confirmado no manual** (depende de `LogFile`).
- Para web monitoring: DebugLevel 5 registra o HTML; use `-R log_level_increase="http poller,N"` e reduza depois ([web_monitoring](manual-oficial/web_monitoring.md)).
- Para ICMP: com DebugLevel >= 4 aparecem as opções do fping detectadas ([simple_checks](manual-oficial/config/items/itemtypes/simple_checks.md)).

**Fontes:** [server_params](manual-oficial/concepts/server/server_params.md), [proxy_params](manual-oficial/concepts/proxy/proxy_params.md)

### B.5 Debug mode do frontend

Habilitado **por grupo de usuários**. Mostra o botão *Debug* no canto inferior direito, com estatísticas de SQL e chamadas de API. Afeta o desempenho; ligue só durante a investigação e para o grupo do analista.

**Fontes:** [debug_mode](manual-oficial/web_interface/debug_mode.md)

### B.6 Queue (overview e details)

*Administration > Queue* mostra itens que **deveriam** ter sido coletados e estão atrasados.

- Visões: por tipo de item, por proxy, e detalhes (colunas *Scheduled check*, *Delayed by*, *Host*, *Name*, *Proxy*).
- Faixas de atraso: 5-10 s, 10-30 s, 30-60 s, 1-5 min, 5-10 min, >10 min.
- **Não entram na fila:** itens de log ativos, traps SNMP, trapper, web monitoring, itens dependentes. Itens cuja interface está indisponível não são contados. Itens em manutenção *No data collection* contam sempre 0.
- Item `zabbix[queue,<from>,<to>]`: `from` padrão 6 s.
- *inferência:* como interfaces indisponíveis ficam fora da fila, uma fila "baixa" não prova que está tudo bem; confira também a disponibilidade dos hosts.

**Fontes:** [queue (itens)](manual-oficial/config/items/queue.md), [queue (frontend)](manual-oficial/web_interface/frontend_sections/administration/queue.md)

### B.7 Botão Test de item e de media type

**Item** (fonte: [item](manual-oficial/config/items/item.md))

- Suporta tipos passivos; **desabilitado** para agente ativo, trapper e itens dependentes.
- Relógios de server e proxy precisam estar sincronizados, senão: "The task has been expired."
- Valores de teste são truncados em 512 KB.
- Timeout efetivo: item > proxy > global.
- *Execute now* funciona só para checagens passivas.
- Itens `icmpping*` não suportam timeout flexível e não são testáveis pelo *Test* ([simple_checks](manual-oficial/config/items/itemtypes/simple_checks.md)).

**Media type** (fonte: [media](manual-oficial/config/notifications/media.md), [webhook](manual-oficial/config/notifications/media/webhook.md))

- *Test* tem timeout de 65 s (configurável em *Administration > General > Timeouts*).
- Webhook: *Timeout* de 1 a 60 s (padrão 30). A janela de teste tem *Open log*; resultado "Media type test successful." ou "Media type test failed."
- Aba *Options*: *Concurrent sessions*, *Attempts* (padrão 3, máx. 100), *Attempt interval*.
- Templates de mensagem são obrigatórios mesmo em webhook.

**Fontes:** [item](manual-oficial/config/items/item.md), [media](manual-oficial/config/notifications/media.md), [webhook](manual-oficial/config/notifications/media/webhook.md)

### B.8 Action log

*Reports > Action log* lista cada notificação: *Time*, *Action*, *Media type*, *Recipient*, *Message*, *Status* (*In progress*, *Sent*, *Executed*, *Failed*) e *Info* (motivo do erro). Existe também o widget *Action log* de dashboard ([widget](manual-oficial/web_interface/frontend_sections/dashboards/widgets/action_log.md)).

- *Sent* significa que o Zabbix entregou ao media type; **não prova** que o destino (Teams) exibiu a mensagem (*inferência*).

**Fontes:** [action_log](manual-oficial/web_interface/frontend_sections/reports/action_log.md)

### B.9 Zabbix server health e itens internos

- Itens internos `zabbix[...]` (tipo *Zabbix internal*): lista completa na [seção E](#tabela-de-itens-internos-de-saúde).
- Templates prontos *Zabbix server health*, *Zabbix proxy health*, variantes *by Zabbix agent*, *by Zabbix agent active*, e *Remote Zabbix server health*/*Remote Zabbix proxy health* (estas exigem `StatsAllowedIP` no alvo) ([health](manual-oficial/config/templates_out_of_the_box/zabbix_server_proxy_health.md), [remote_stats](manual-oficial/appendix/items/remote_stats.md)).
- Os nomes e limiares dos triggers desses templates ficam nos READMEs externos (git.zabbix.com), **não confirmado no manual**.
- Itens que pesam no desempenho (use intervalos longos): `zabbix[host,,items]`, `zabbix[host,,items_unsupported]`, `zabbix[hosts]`, `zabbix[items]`, `zabbix[items_unsupported]`, `zabbix[queue,,]`, `zabbix[requiredperformance]`, `zabbix[stats,,,queue,,]`, `zabbix[triggers]`.

**Fontes:** [internal](manual-oficial/config/items/itemtypes/internal.md), [health](manual-oficial/config/templates_out_of_the_box/zabbix_server_proxy_health.md), [remote_stats](manual-oficial/appendix/items/remote_stats.md)

### B.10 Teste de chave no agente (-t)

```bash
zabbix_agentd -c <arquivo.conf> -t <chave>
zabbix_agent2 -c <arquivo.conf> -t <chave>
zabbix_agentd -p        # lista chaves suportadas
zabbix_agentd -T -c <arquivo.conf>
```

- `-c <conf>` é necessário para carregar UserParameters.
- Chave negada por `DenyKey`/`AllowKey` retorna `Unsupported item key.` no `-t` ([restrict_checks](manual-oficial/config/items/restrict_checks.md)).
- Agent 2 também tem `-v/--verbose` e `-R`.
- No Windows, o teste é igual; para instâncias múltiplas use `-m` na instalação do serviço ([windows_agent](manual-oficial/concepts/agent/windows_agent.md)).

**Fontes:** [agent](manual-oficial/concepts/agent.md), [agent2](manual-oficial/concepts/agent2.md), [restrict_checks](manual-oficial/config/items/restrict_checks.md)

### B.11 Testes de TLS e PSK

```bash
zabbix_get -s <host> -k agent.ping --tls-connect=psk \
  --tls-psk-identity "<identidade>" --tls-psk-file <arquivo-psk>
zabbix_get -s <host> -k agent.ping --tls-connect=cert \
  --tls-ca-file <ca.crt> --tls-cert-file <cliente.crt> --tls-key-file <cliente.key>
```

Fonte do exemplo: [PSK](manual-oficial/security/using_pre_shared_keys.md), [certificados](manual-oficial/security/using_certificates.md).

Erros documentados:

| Mensagem/sintoma | Causa documentada |
|---|---|
| `invalid PSK in file ...` | número ímpar de dígitos hex |
| `gnutls_handshake -110/-90` | identidade PSK com mais de 128 bytes |
| `Message from ... is missing header. Message ignored.` | PSK maior que 512 bits com OpenSSL 1.1.1 |
| `certificate expired` com certificado válido | CRL expirada |
| `unknown CA` | Issuer = Subject no certificado do server |
| `TLS handshake with ... returned error code 1`, `TCP successful, cannot establish TLS` | incompatibilidade de TLS entre as pontas |

- O arquivo CRL é carregado **só na partida**; reinicie para atualizar. Com OpenSSL, toda CA da cadeia precisa de CRL.
- Mudanças de PSK/TLS em hosts/proxies valem após a sincronização do cache de configuração.
- Nunca cole o conteúdo do arquivo PSK em chamados, tickets ou chat.

**Fontes:** [PSK](manual-oficial/security/using_pre_shared_keys.md), [certificados](manual-oficial/security/using_certificates.md)

---

## C. Matriz de sintomas

Formato: Sintoma, Causas prováveis, Como verificar, Correção, Fonte. Itens marcados *inferência* são hipóteses de trabalho.

### C.1 Host indisponível, agente ativo vs passivo

Referência rápida de disponibilidade: ícone ZBX/SNMP/JMX/IPMI do host vem do estado da interface; `zabbix[host,<agent|snmp|ipmi|jmx>,available]` retorna 0 não disponível / 1 disponível / 2 desconhecido; `zabbix[host,active_agent,available]` retorna 0 desconhecido / 1 disponível / 2 não disponível ([internal](manual-oficial/config/items/itemtypes/internal.md)). Desde o 6.2 as checagens ativas também afetam a disponibilidade ([unreachability](manual-oficial/appendix/items/unreachability.md)).

| Sintoma | Causas prováveis | Como verificar | Correção | Fonte |
|---|---|---|---|---|
| Ícone ZBX vermelho (agente passivo) | firewall/ACL bloqueando 10050; serviço do agente parado; `Server` do agente não inclui IP do server/proxy que coleta; timeout curto | `zabbix_get` do server/proxy correto; log do agente; `Server=` no conf | liberar porta; corrigir `Server`; subir serviço; aumentar `Timeout` (1-30; padrão 3) | [agent](manual-oficial/concepts/agent.md), [get](manual-oficial/concepts/get.md) |
| Passivo funciona só com IP do server, não do proxy | host monitorado por proxy: quem consulta é o **proxy**; `Server` precisa listar o IP do proxy | `zabbix_get` a partir do proxy | incluir IP do proxy em `Server` (*inferência* a partir de [distributed_monitoring](manual-oficial/concepts/proxy/distributed_monitoring.md)) | [distributed_monitoring](manual-oficial/concepts/proxy/distributed_monitoring.md) |
| Agente ativo sem dados | `ServerActive` ausente/errado (sem ele, checagens ativas ficam **desabilitadas**); `Hostname` diferente do *Host name* do frontend (case-sensitive); porta 10051 bloqueada | log do agente; comparar `Hostname` com o frontend; `zabbix[host,active_agent,available]` | corrigir `ServerActive`/`Hostname`; liberar 10051 para o server/proxy | [agent](manual-oficial/concepts/agent.md), [agent2](manual-oficial/concepts/agent2.md) |
| Windows: ativo "some" após reinstalar | `Hostname` padrão no Windows é o nome NetBIOS (até 15 caracteres, maiúsculo); difere do cadastro | comparar; usar `HostnameItem=system.hostname[host]` como alternativa | alinhar nome ou definir `Hostname` explicitamente | [agentd_params_win](manual-oficial/concepts/agent/agentd_params_win.md) |
| Agent 2 passivo: "Timeout while waiting for item in queue." | fila interna do agente cheia/itens lentos | log do agente 2; `StatusPort` (`http://localhost:<porta>/status`) | reduzir itens lentos, aumentar Timeout | [agent2](manual-oficial/concepts/agent2.md) |
| Ícone vermelho intermitente, log "first network error, wait for 15 seconds" | perda de rede/UDP; timeout curto; muitos itens simultâneos | log do server: "another network error...", "temporarily disabling ... checks on host ...: interface unavailable" | corrigir rede; ajustar `UnreachablePeriod`(45) / `UnreachableDelay`(15) / `UnavailableDelay`(60) | [unreachability](manual-oficial/appendix/items/unreachability.md) |
| Host volta ao ar mas itens demoram a coletar | ao restabelecer a interface, itens não são coletados na hora: são reagendados para a próxima rodada | log: "resuming ... checks on host ...: connection restored" | aguardar o ciclo; *Execute now* (só passivos) | [unreachability](manual-oficial/appendix/items/unreachability.md) |
| Protocolo: server fala JSON, agente antigo não | desde 7.0 o protocolo é JSON; há fallback em texto puro e nova tentativa a cada hora | `zabbix_get -P plaintext` para testar | atualizar agente. Agentes anteriores a 1.6 **não são mais suportados** no 8.0 **[8.0]** | [active_passive_protocol](manual-oficial/concepts/agent/active_passive_protocol.md), [whatsnew](manual-oficial/whatsnew.md) |
| Agente ativo: dados chegam atrasados | `RefreshActiveChecks` (agent 2: 5 s; em falha, nova tentativa em 60 s fixos); `BufferSend` 5; `BufferSize` 1000 | log do agente | ajustar buffers; para sobreviver a quedas, agent 2 tem buffer persistente (`EnablePersistentBuffer`, `PersistentBufferFile`, `PersistentBufferPeriod` padrão 1 h) | [agent2_params](manual-oficial/concepts/agent2/agent2_params.md) |
| Windows: DNS lento atrasa o agente | `Server` com entrada de nome inexistente | known issues | corrigir/remover entrada | [known_issues](manual-oficial/installation/known_issues.md) |

**Fontes:** [agent](manual-oficial/concepts/agent.md), [agent2](manual-oficial/concepts/agent2.md), [protocolo](manual-oficial/concepts/agent/active_passive_protocol.md), [unreachability](manual-oficial/appendix/items/unreachability.md), [known_issues](manual-oficial/installation/known_issues.md)

### C.2 Item Not supported, No data, nodata()

| Sintoma | Causas prováveis | Como verificar | Correção | Fonte |
|---|---|---|---|---|
| Item *Not supported* (mensagem de erro no item) | chave inexistente/negada (`Unsupported item key.`); `DenyKey`/`AllowKey`; timeout; credencial; permissão do UserParameter | ler a mensagem do item; `zabbix_get`; `agent -t` | corrigir chave/permissão. Item só volta a *Normal* ao receber **novo dado válido**; não suportados são rechecados no intervalo normal | [item](manual-oficial/config/items/item.md), [restrict_checks](manual-oficial/config/items/restrict_checks.md) |
| Itens unsupported em massa logo após upgrade | template antigo vs agente/server novo; `%` em UserParameters com `UnsafeUserParameters=0` **[8.0]**; TLS verificado por padrão em templates HTTP **[8.0]**; macros removidas; limites de API | amostrar 3 mensagens de erro distintas e agrupar; ver [C.14](#c14-pós-upgrade-para-80) | tratar por grupo de causa; não alterar tudo de uma vez | [whatsnew](manual-oficial/whatsnew.md) |
| "only partial data received" | resposta truncada/lenta | teste no item *Test* | aumentar timeout, corrigir origem | [item](manual-oficial/config/items/item.md) |
| Notificação de item não suportado não chega | falta ação de evento interno | *Alerts > Actions > Internal actions*, tipo de evento "Item in 'not supported' state"; para internos, usuário precisa ter severidade *Not classified* marcada e, em webhook, *Custom message* | criar/ajustar ação interna | [unsupported_item](manual-oficial/config/notifications/unsupported_item.md), [media](manual-oficial/config/notifications/media.md), [webhook](manual-oficial/config/notifications/media/webhook.md) |
| Item ativo/trapper sem dados | sem proxy/ServerActive; *Allowed hosts* não inclui origem | ver [B.2](#b2-zabbix_sender) | corrigir origem/`Hostname` | [trapper](manual-oficial/config/items/itemtypes/trapper.md) |
| Item com atraso grande sem estar unsupported | fila (ver [C.3](#c3-fila-e-pollers)); host em manutenção sem coleta | *Administration > Queue* | aumentar pollers/ajustar intervalos | [queue](manual-oficial/config/items/queue.md) |
| Trigger `nodata()` dispara com falso positivo | proxy/server reiniciado; manutenção recém-terminada; item recém-criado/reativado; relógios dessincronizados; link do proxy caiu | comparar horários; ver [C.6](#c6-proxy) | usar modo `"strict"` só se a regra deve ignorar disponibilidade do proxy; aumentar janela (mín. 30 s) | [history](manual-oficial/config/triggers/expression/history.md), [maintenance](manual-oficial/events/maintenance.md) |
| `nodata()` não dispara logo após manutenção | comportamento documentado: não dispara imediatamente após fim de manutenção *No data collection* | - | aguardar nova janela | [maintenance](manual-oficial/events/maintenance.md) |

Detalhes confirmados de `nodata(/host/key,sec,<mode>)`: mínimo 30 s; por padrão é sensível à disponibilidade do proxy; com `"strict"` desativa essa sensibilidade. Supressão com proxy passivo: se a conexão for restabelecida em mais de 15 s e não menos de 2 s depois; proxy ativo: mais de 15 s. Gera erro após reinício do server, fim de manutenção, ou item adicionado/reabilitado. Diferenças de horário entre server/proxy/agente quebram a função ([history](manual-oficial/config/triggers/expression/history.md)).

**Fontes:** [item](manual-oficial/config/items/item.md), [trigger](manual-oficial/config/triggers/trigger.md), [history](manual-oficial/config/triggers/expression/history.md)

### C.3 Fila e pollers

Parâmetros do server e padrões (fonte: [server_params](manual-oficial/concepts/server/server_params.md)):

| Parâmetro | Padrão | Observação |
|---|---|---|
| `StartPollers` | 5 | passivos (agente 1, SNMP legado, etc.) |
| `StartPollersUnreachable` | 1 | mínimo 1 se há pollers regulares/IPMI/Java |
| `StartPingers` | 1 | ICMP |
| `StartAgentPollers` | 1 | assíncrono |
| `StartSNMPPollers` | 1 | assíncrono, apenas `walk[OID]`/`get[OID]` |
| `StartHTTPAgentPollers` | 1 | |
| `StartHTTPPollers` | 1 | web monitoring |
| `StartPreprocessors` | 16 | |
| `StartDBSyncers` | 4 | aproximadamente suficiente até 4000 NVPS |
| `StartTrappers` | 5 | |
| `StartLLDProcessors` | 2 | |
| `StartInternalPollers` | 3 | **somente 8.0.1+**; no 8.0.0 é fixo em 1 |
| `MaxConcurrentChecksPerPoller` | 1000 (1-1000) | poller assíncrono conta como "busy" ao atingir o limite |
| `Timeout` | 3 (1-30) | timeouts flexíveis de item/proxy/global (1-600 s) sobrepõem; SNMP legado ainda usa o do server |

**Atenção:** pollers/pingers/trappers em excesso podem esgotar o limite de descritores de arquivo do preprocessing manager e o server para (aviso no manual).

| Sintoma | Causas prováveis | Como verificar | Correção | Fonte |
|---|---|---|---|---|
| Fila cresce (*Administration > Queue*) em um tipo de item | pollers insuficientes para o volume; timeouts altos; dispositivos lentos | `zabbix[process,poller,avg,busy]` e equivalentes por tipo; Queue por tipo/proxy | subir `StartPollers` (ou o tipo correspondente) gradualmente; reduzir `Timeout`; revisar intervalos; **validação humana** antes de reiniciar o server | [queue](manual-oficial/config/items/queue.md), [server_params](manual-oficial/concepts/server/server_params.md) |
| Alerta "poller >75% busy" | idem acima | `zabbix[process,<tipo>,avg,busy]` (média no último minuto) | idem. O nome exato do trigger e o limiar do template **não foram confirmados no manual** (README externo) | [internal](manual-oficial/config/items/itemtypes/internal.md), [health](manual-oficial/config/templates_out_of_the_box/zabbix_server_proxy_health.md) |
| Fila só em itens de hosts indisponíveis | cada checagem consome Timeout; unreachable pollers saturados | `zabbix[process,unreachable poller,avg,busy]`; log "temporarily disabling ..." | subir `StartPollersUnreachable`; corrigir a causa da indisponibilidade; pollers assíncronos **não** vão para unreachable | [unreachability](manual-oficial/appendix/items/unreachability.md) |
| Próxima checagem de host unreachable demora | regra: próxima checagem = Timeout + `UnreachableDelay` | - | ajustar `UnreachableDelay`/`UnavailableDelay` | [unreachability](manual-oficial/appendix/items/unreachability.md) |
| Fila só de ICMP | `StartPingers` baixo; fping lento | `zabbix[process,icmp pinger,avg,busy]` | ver [C.8](#c8-icmp) | [simple_checks](manual-oficial/config/items/itemtypes/simple_checks.md) |
| Fila de SNMP assíncrono (walk/get) | `StartSNMPPollers` baixo; `MaxConcurrentChecksPerPoller` atingido | `zabbix[process,snmp poller,avg,busy]` | aumentar `StartSNMPPollers`; revisar timeout/retries ([C.7](#c7-snmp)) | [server_params](manual-oficial/concepts/server/server_params.md), [snmp](manual-oficial/config/items/itemtypes/snmp.md) |
| Fila só em itens de um proxy | poller do proxy insuficiente; link; proxy sobrecarregado | *Queue* visão por proxy; `StartPollers`/`StartSNMPPollers`/`StartPingers` do **proxy** | ajustar parâmetros no proxy ([C.6](#c6-proxy)) | [proxy_params](manual-oficial/concepts/proxy/proxy_params.md) |
| Fila "zerada" mas dados não chegam | itens excluídos da fila (trapper, ativos de log, dependentes, web); interface indisponível não conta; manutenção *No data collection* = 0 | verificar disponibilidade de hosts e `zabbix[preprocessing_queue]` | ver [B.6](#b6-queue-overview-e-details) | [queue](manual-oficial/config/items/queue.md) |
| Itens internos mais lentos | internal poller único (8.0.0) | `zabbix[process,internal poller,avg,busy]` | em 8.0.1+ há `StartInternalPollers` (padrão 3) | [whatsnew_minor](manual-oficial/whatsnew/whatsnew_minor.md) |
| "Cannot display item queue. Permission denied" | `$ZBX_SERVER`/`$ZBX_SERVER_PORT` apontam para server com outro banco | arquivo de configuração do frontend | corrigir apontamento | [queue frontend](manual-oficial/web_interface/frontend_sections/administration/queue.md) |

**Fontes:** [queue](manual-oficial/config/items/queue.md), [server_params](manual-oficial/concepts/server/server_params.md), [unreachability](manual-oficial/appendix/items/unreachability.md)

### C.4 Caches e memória

Nome correto do parâmetro de cache de configuração: **`CacheSize`** (padrão 32M; 128K-64G). O termo "ConfigCacheSize" **não existe** no manual 8.0.

| Parâmetro (server) | Padrão | Observação |
|---|---|---|
| `CacheSize` | 32M | cache de configuração |
| `CacheUpdateFrequency` | 10 s (1-3600) | frequência de sincronização do cache de configuração |
| `HistoryCacheSize` | 16M | |
| `HistoryIndexCacheSize` | 4M | cerca de 100 bytes por item (guia de dimensionamento) |
| `TrendCacheSize` | 4M | |
| `TrendFunctionCacheSize` | 4M | |
| `ValueCacheSize` | 8M | 0 desabilita; aviso no log a cada 5 min quando falta memória |
| `VMwareCacheSize` | 8M | |

| Sintoma | Causas prováveis | Como verificar | Correção | Fonte |
|---|---|---|---|---|
| History cache enchendo | history syncer/banco lento; muitos valores por segundo | `zabbix[wcache,history,pused]`; `zabbix[process,history syncer,avg,busy]`; título do processo (`processed N values, A+B triggers in T sec`) | corrigir lentidão do banco ([C.5](#c5-banco-de-dados)); subir `StartDBSyncers`/`HistoryCacheSize` | [internal](manual-oficial/config/items/itemtypes/internal.md), [server](manual-oficial/concepts/server.md) |
| Server limita (throttling) dados de proxies | entra em throttling com history cache a 80%, volta a aceitar abaixo de 60%, normaliza abaixo de 20% **[8.0]** | `zabbix[wcache,history,pused]` junto de `zabbix[proxy,<nome>,delay]` | resolver o gargalo de gravação | [proxy](manual-oficial/concepts/proxy.md) |
| Value cache em modo low-memory | `ValueCacheSize` pequeno para o conjunto de itens/triggers/cálculos | `zabbix[vcache,cache,mode]` (0 normal, 1 low-memory); `zabbix[vcache,buffer,pused]`; log a cada 5 min. **Uma vez em low-memory permanece 24 h** | aumentar `ValueCacheSize`; **reinício do server** pode ser necessário (*inferência*) | [value_cache](manual-oficial/config/items/value_cache.md), [internal](manual-oficial/config/items/itemtypes/internal.md) |
| Triggers lentas/sem avaliar | value cache sem acerto, leituras no banco | `zabbix[vcache,cache,hits|misses]`; `diaginfo=valuecache` | `ValueCacheSize`; revisar funções com períodos longos. Sem dado recente e sem período na função, a busca volta até 1 semana no banco | [value_cache](manual-oficial/config/items/value_cache.md), [trigger](manual-oficial/config/triggers/trigger.md) |
| Cache de configuração cheio | `CacheSize` pequeno para número de hosts/itens/triggers | `zabbix[rcache,buffer,pused]`; log | aumentar `CacheSize` | [internal](manual-oficial/config/items/itemtypes/internal.md) |
| Cache de trends cheio | `TrendCacheSize` | `zabbix[wcache,trend,pused]` (não suportado em proxy) | aumentar `TrendCacheSize` | [internal](manual-oficial/config/items/itemtypes/internal.md) |
| Cache de funções de trend | `TrendFunctionCacheSize` | `zabbix[tcache,cache,...]` (`pitems`, `phits`, `paccessed` **[8.0]**) | aumentar | [internal](manual-oficial/config/items/itemtypes/internal.md) |
| Index cache | `HistoryIndexCacheSize` | `zabbix[wcache,index,pused]` | aumentar | [internal](manual-oficial/config/items/itemtypes/internal.md) |
| Preprocessing acumulando | `StartPreprocessors` insuficiente; JS lento | `zabbix[preprocessing_queue]`; `diaginfo=preprocessing` | subir `StartPreprocessors` (padrão 16) com cautela (FDs) | [server_params](manual-oficial/concepts/server/server_params.md) |
| Server não sobe após aumentar pollers | limite de descritores de arquivo | log da partida | reduzir contagens ou subir o limite do SO | [server_params](manual-oficial/concepts/server/server_params.md) |
| Mudar parâmetro de cache | exige **reiniciar** o server (parâmetros de `zabbix_server.conf` não são recarregados por `-R`; *inferência*: o manual não lista recarga desses parâmetros no runtime control) | - | janela de manutenção com validação humana | [server](manual-oficial/concepts/server.md) |

**Fontes:** [server_params](manual-oficial/concepts/server/server_params.md), [value_cache](manual-oficial/config/items/value_cache.md), [internal](manual-oficial/config/items/itemtypes/internal.md)

### C.5 Banco de dados

O PostgreSQL é remoto: latência de rede entre server e banco entra direto no tempo de gravação do history syncer (*inferência*).

| Sintoma | Causas prováveis | Como verificar | Correção | Fonte |
|---|---|---|---|---|
| history syncer ocupado, history cache enchendo | banco lento; rede server-banco; `StartDBSyncers` baixo | `zabbix[process,history syncer,avg,busy]`; título do processo; `LogSlowQueries` (ms; ativo a partir do DebugLevel 3) | investigar banco (índices, I/O, rede); ajustar `StartDBSyncers` (padrão 4) | [server_params](manual-oficial/concepts/server/server_params.md) |
| Banco cresce demais | housekeeping desabilitado/atrasado; retenção longa; muitos itens | *Administration > Housekeeping*; `HousekeepingFrequency` (padrão 1 h, 0-24; primeira execução 30 min após start; 0 desabilita e só roda via `housekeeper_execute`) | ajustar retenção; `-R housekeeper_execute` | [housekeeping](manual-oficial/web_interface/frontend_sections/administration/housekeeping.md), [server](manual-oficial/concepts/server.md) |
| Housekeeper "não termina" | remove no máximo cerca de 4x a frequência de dados por item por ciclo; `MaxHousekeeperDelete` (padrão 5000) vale só para dados de itens já apagados (0 = sem limite) | log do housekeeper | acompanhar vários ciclos; ajustar `MaxHousekeeperDelete` | [server_params](manual-oficial/concepts/server/server_params.md) |
| Tabela `housekeeper` **[8.0]** | agora é preenchida por **triggers do banco**; `trigger housekeeper` é outro processo | - | `-R trigger_housekeeper_execute` | [server](manual-oficial/concepts/server.md) |
| TimescaleDB: dados antigos não são removidos | *Override item history period*/*Override item trend period* desabilitados com chunks comprimidos: o housekeeper **não remove** e aparecem avisos em *Housekeeping* e *System information* | *Administration > Housekeeping*; *Reports > System information* | habilitar ambas as opções de override | [timescaledb](manual-oficial/appendix/install/timescaledb.md) |
| TimescaleDB: tabelas em `partition` | housekeeper ignora tabelas em modo partição | - | remoção via política do Timescale | [server](manual-oficial/concepts/server.md) |
| Compressão: dado atrasado de proxy descartado | chunks comprimidos são imutáveis; dados mais antigos que *Compress records older than* (mín. 7 d, padrão 7d) são descartados | - | manter proxies sem backlog de mais de 7 d; revisar *ProxyOfflineBuffer* | [timescaledb](manual-oficial/appendix/install/timescaledb.md) |
| Compressão não ativa / aviso no log | compressão exige licença "timescale" (Community); com "apache" o frontend não permite ativar | log do server | validar licença da extensão | [timescaledb](manual-oficial/appendix/install/timescaledb.md) |
| Mudança de compressão não surte efeito | quem aplica é o housekeeper: leva até 2x `HousekeepingFrequency` horas | - | aguardar | [timescaledb](manual-oficial/appendix/install/timescaledb.md) |
| `Table "history_json" is not a hypertable` **[8.0]** | upgrade para 8.0 **não** configura automaticamente a hypertable `history_json` | log do server (compressão habilitada) | rodar `postgresql/timescaledb/schema.sql` **da versão 8.0**, após `database upgrade fully completed` e com o server parado. O script do 7.4 roda sem erro mas **não** configura | [timescaledb](manual-oficial/appendix/install/timescaledb.md) |
| Script `schema.sql` falha no upgrade | versão errada do script ou ordem errada | mensagens: `relation "config" does not exist` (script 7.0 em banco novo), `relation "settings" does not exist` / `relation "history_json" does not exist` (script 8.0 antes do upgrade do banco) | usar o script da versão alvo, depois do upgrade do banco. Se falhar, nenhuma tabela é convertida | [timescaledb](manual-oficial/appendix/install/timescaledb.md) |
| Trends lentos no Timescale | chunk de 30 dias em `trends`/`trends_uint` | - | considerar `chunk_time_interval` de 7 dias ou menos (nota do manual) | [timescaledb](manual-oficial/appendix/install/timescaledb.md) |
| Server não inicia após upgrade (versão de banco) | mínimos 8.0: PostgreSQL 15.0, TimescaleDB 2.20.0 (e MySQL 8.4.0, MariaDB 10.11, Elasticsearch 8.0.0) **[8.0]** | versão do PostgreSQL/extensão | atualizar o banco antes do server | [whatsnew](manual-oficial/whatsnew.md), [requirements](manual-oficial/installation/requirements.md) |
| `DBHost` com failover **[8.0]** | aceita lista `host:port,...` para PostgreSQL | - | usar quando houver réplica | [server_params](manual-oficial/concepts/server/server_params.md) |
| ClickHouse/Elasticsearch | **não** são limpos pelo housekeeper | - | limpeza própria | [server](manual-oficial/concepts/server.md) |

Não confirmado no manual: parametrização do PostgreSQL (shared_buffers etc.), consultas SQL de diagnóstico de tamanho de tabelas. Nada foi inventado aqui; use ferramentas do DBA.

**Fontes:** [housekeeping](manual-oficial/web_interface/frontend_sections/administration/housekeeping.md), [timescaledb](manual-oficial/appendix/install/timescaledb.md), [server](manual-oficial/concepts/server.md), [server_params](manual-oficial/concepts/server/server_params.md)

### C.6 Proxy

Parâmetros do proxy (fonte: [proxy_params](manual-oficial/concepts/proxy/proxy_params.md)):

| Parâmetro | Padrão / regra |
|---|---|
| `ProxyMode` | 0 ativo, 1 passivo |
| `Hostname` | deve coincidir com o nome do proxy no frontend |
| `Server` | proxy ativo: endereço do server; proxy passivo: lista de IPs autorizados |
| `ProxyConfigFrequency` | 10 s (proxy ativo). `ConfigFrequency` é **obsoleto**; usar os dois faz o proxy logar erro e terminar |
| `DataSenderFrequency` | 1 s |
| `ProxyLocalBuffer` | 0 h (0-720): mantém dados já enviados |
| `ProxyOfflineBuffer` | 1 h (1-720): dados mais antigos são **perdidos** |
| `ProxyBufferMode` | `disk` (padrão), `memory`, `hybrid` |
| `ProxyMemoryBufferSize` / `ProxyMemoryBufferAge` | 0 / 0 |
| `CacheSize`, `HistoryCacheSize`, `HistoryIndexCacheSize` | 32M, 16M, 4M |
| `StartPollers`, `StartPingers`, `StartPollersUnreachable`, `StartSNMPPollers`, `StartDBSyncers` | 5, 1, 1, 1, 4 |
| `TLSConnect` (ativo) / `TLSAccept` (passivo) | conforme modo |
| No server: `ProxyConfigFrequency` (passivos) / `ProxyDataFrequency` | 10 / 1 |

Regras do manual: o proxy usa **banco próprio**; só coleta (não calcula triggers nem envia alertas); buffer `hybrid`/`memory` com `ProxyMemoryBufferSize` 0 ou com `ProxyLocalBuffer` diferente de 0 impede o proxy de iniciar; `ProxyMemoryBufferAge` deve ser menor ou igual a `ProxyOfflineBuffer`.

| Sintoma | Causas prováveis | Como verificar | Correção | Fonte |
|---|---|---|---|---|
| Proxy "sem conexão" / *Last seen* antigo | firewall; `Server` (ativo) errado; lista de IPs (passivo) sem o server; TLS incompatível; `Hostname` diferente do cadastro; proxy parado | *Administration > Proxies*; log do proxy; teste de porta 10051 (ativo conecta ao server) ou 10051 do proxy (passivo recebe) | corrigir rede/nome/TLS | [proxy](manual-oficial/concepts/proxy.md), [proxies](manual-oficial/web_interface/frontend_sections/administration/proxies.md) |
| Dados atrasados vindos do proxy | link lento; history cache do server em throttling; proxy sobrecarregado | `zabbix[proxy,<nome>,delay]`, `zabbix[proxy,<nome>,lastaccess]`; `zabbix[proxy_history]` no proxy | ver [C.4](#c4-caches-e-memória) | [internal](manual-oficial/config/items/itemtypes/internal.md) |
| `zabbix[proxy,*]` não funciona em hosts monitorados por proxy | **[8.0]** passou a ser não suportado quando o host é monitorado por proxy/grupo de proxy | - | criar o item em host monitorado diretamente pelo server | [whatsnew](manual-oficial/whatsnew.md) |
| Dados perdidos após queda longa | `ProxyOfflineBuffer` (1 h padrão) menor que a queda | - | aumentar (até 720 h) com espaço em disco | [proxy_params](manual-oficial/concepts/proxy/proxy_params.md) |
| Configuração não chega ao proxy | sincronização incremental por revisão; sync completa no start do proxy, failover HA, mudança de session token ou falha de atualização | botão *Refresh configuration* em *Administration > Proxies*; `-R proxy_config_cache_reload=<nome>` no server; `-R config_cache_reload` no proxy | forçar sync | [sync](manual-oficial/concepts/proxy/sync.md), [proxy](manual-oficial/concepts/proxy.md) |
| Proxy ativo vs passivo: qual usar | ativo: proxy inicia a conexão (bom atrás de NAT/firewall); passivo: server conecta e o `proxy poller` do server é usado | `StartProxyPollers` no server (padrão 1) | *inferência*: com muitos proxies passivos aumentar `StartProxyPollers` | [distributed_monitoring](manual-oficial/concepts/proxy/distributed_monitoring.md), [server_params](manual-oficial/concepts/server/server_params.md) |
| Proxy com versão major diferente do server | timeouts a nível de proxy desabilitados e o proxy usa o próprio `Timeout` | - | alinhar versões. Proxy mais antigo que o LTS anterior ou mais novo que o server **não é suportado** | [proxy](manual-oficial/concepts/proxy.md), [upgrade](manual-oficial/installation/upgrade.md) |
| Proxy não inicia | `ConfigFrequency` + `ProxyConfigFrequency` juntos; buffer mode inválido; SQLite antigo é apagado no upgrade | log do proxy | corrigir parâmetros. **Atenção:** proxy SQLite3 com banco mais antigo que o exigido **apaga o arquivo** no start e perde histórico | [proxy_params](manual-oficial/concepts/proxy/proxy_params.md), [upgrade](manual-oficial/installation/upgrade.md) |
| Itens do proxy lentos/unsupported | pollers do **proxy** (não do server) | `zabbix[process,poller,avg,busy]` no proxy (template Proxy health) | aumentar `StartPollers`/`StartSNMPPollers`/`StartPingers` no proxy | [proxy_params](manual-oficial/concepts/proxy/proxy_params.md) |
| Web scenarios de host com proxy | executados **pelo proxy** | log do proxy | testar a partir do proxy | [web_monitoring](manual-oficial/web_monitoring.md) |
| TimescaleDB no proxy | **não suportado** | - | usar o banco previsto para proxy | [timescaledb](manual-oficial/appendix/install/timescaledb.md) |

**Fontes:** [proxy](manual-oficial/concepts/proxy.md), [proxy_params](manual-oficial/concepts/proxy/proxy_params.md), [sync](manual-oficial/concepts/proxy/sync.md), [proxies](manual-oficial/web_interface/frontend_sections/administration/proxies.md)

### C.7 SNMP

Fatos do manual (fonte: [snmp](manual-oficial/config/items/itemtypes/snmp.md)): SNMP é UDP. Campo *Retries* (padrão 5; por requisição) e *Max repetition count* (padrão 10; v2/v3) aceitam macros **[8.0]**. Exemplo: Timeout de 3 s com 5 retries pode gerar espera de até 18 s. Walk/get são assíncronos (`StartSNMPPollers`).

| Sintoma | Causas prováveis | Como verificar | Correção | Fonte |
|---|---|---|---|---|
| SNMP timeout (ícone SNMP vermelho) | UDP bloqueado; community/credencial errada; dispositivo lento; Timeout×Retries | `snmpget -On` / `snmpwalk -v 2c -c <community> <host> .` a partir de quem coleta (server **ou proxy**) | corrigir rede/credencial; ajustar Timeout e *Retries* | [snmp](manual-oficial/config/items/itemtypes/snmp.md) |
| SNMPv3: ERROR vs TIMEOUT | credencial errada dá ERROR; **senha de privacy errada dá TIMEOUT** (ambiguidade) | conferir auth e priv separadamente | corrigir; interface fica vermelha em ambos | [snmp](manual-oficial/config/items/itemtypes/snmp.md) |
| SNMPv3 falha após reinício/troca do firmware do equipamento | Engine ID deve ser único por dispositivo; dispositivos que não persistem `engineBoots` têm mensagens descartadas após reinício; firmware pode trocar Engine ID | log do server | `zabbix_server -R snmp_cache_reload` (e no proxy: `zabbix_proxy -R snmp_cache_reload`) ou reiniciar; **[8.0]** cache EngineID-IP com sondagem de fallback | [snmp](manual-oficial/config/items/itemtypes/snmp.md), [server](manual-oficial/concepts/server.md) |
| SNMPv3 protocolo de privacidade não funciona | depende do net-snmp: DES removido no RHEL9; AES192+ exige `--enable-blumenthal-aes` | `net-snmp-config --configure-options` | usar AES suportado ou recompilar o net-snmp | [snmp](manual-oficial/config/items/itemtypes/snmp.md) |
| Log: `SNMP response from host "..." does not contain all of the requested variable bindings` | dispositivo não suporta *Use combined requests* | log | desmarcar *Use combined requests* na interface SNMP | [snmp](manual-oficial/config/items/itemtypes/snmp.md) |
| Picos falsos de valor | combined requests em dispositivo problemático (known issue ZBX-14318) | comparar com `snmpget` | desabilitar *Use combined requests* | [snmp](manual-oficial/config/items/itemtypes/snmp.md) |
| LLD SNMP com tabela vazia | OID/índice errado; timeout no walk; MIB; filtro | `snmpwalk` do OID base; *Test* da regra | corrigir OID; ver [C.12](#c12-lld). Exemplo de LLD com `walk[]`: [snmp_oids_walk](manual-oficial/discovery/low_level_discovery/examples/snmp_oids_walk.md) (conteúdo **não lido em detalhe** neste guia) | [snmp](manual-oficial/config/items/itemtypes/snmp.md) |
| MIB/OID por nome não resolve | MIB não instalada no coletor | `snmpwalk` com nome vs numérico | usar OID numérico; detalhes em [mibs](manual-oficial/config/items/itemtypes/snmp/mibs.md) (**não lido em detalhe**) | [snmp](manual-oficial/config/items/itemtypes/snmp.md) |
| SNMP lento em muitos dispositivos | poucos `StartSNMPPollers`; retries altos | `zabbix[process,snmp poller,avg,busy]` | ajustar; considerar `UnavailableDelay` maior se a interface vira indisponível com frequência | [unreachability](manual-oficial/appendix/items/unreachability.md) |
| SNMP legado (item não `walk`/`get`) | usa os **pollers normais** e o `Timeout` do server | `zabbix[process,poller,...]` | dimensionar `StartPollers` | [server_params](manual-oficial/concepts/server/server_params.md) |
| `Retries` do walk em 8.0.1 | a partir da 8.0.1 retries do walk contam por requisição | - | considerar ao comparar comportamento entre 8.0.0 e 8.0.1 | [whatsnew_minor](manual-oficial/whatsnew/whatsnew_minor.md) |

Notas de segurança: não registre community/senhas SNMPv3 em tickets, prints ou logs de DebugLevel alto (*inferência*: logs de debug podem conter detalhes do pacote).

**Fontes:** [snmp](manual-oficial/config/items/itemtypes/snmp.md), [unreachability](manual-oficial/appendix/items/unreachability.md), [server](manual-oficial/concepts/server.md)

### C.8 ICMP

Fatos (fonte: [simple_checks](manual-oficial/config/items/itemtypes/simple_checks.md), [server_params](manual-oficial/concepts/server/server_params.md)): o Zabbix usa o **fping**, instalado separadamente, executável pelo usuário do Zabbix; `FpingLocation` padrão `/usr/sbin/fping` (e `Fping6Location`). Padrões do item: pacotes 3, intervalo (`-p`) 1000 ms do fping (mín. 20), tamanho 56/68 bytes, timeout (`-t`) 500 ms no fping 3.x, retries 1 (mín. 0).

| Sintoma | Causas prováveis | Como verificar | Correção | Fonte |
|---|---|---|---|---|
| Todos os `icmpping*` falham | fping ausente/caminho errado; sem permissão (root/SUID, conforme server_params) | existência de `FpingLocation`; executar o fping manualmente como usuário do Zabbix | instalar/permissão; ajustar `FpingLocation` | [server_params](manual-oficial/concepts/server/server_params.md) |
| ICMP falha em contêiner sem root | falta capability | known issue ZBX-22833 | `--cap-add=net_raw` e `sysctl -w "net.ipv4.ping_group_range=0 <GID>"` | [known_issues](manual-oficial/installation/known_issues.md), [simple_checks](manual-oficial/config/items/itemtypes/simple_checks.md) |
| fping antigo (< 3.10) | bug (ZBX-11726) | `fping -v` | atualizar | [known_issues](manual-oficial/installation/known_issues.md) |
| Perda/atraso falso, fila de ICMP | pingers ocupados | `zabbix[process,icmp pinger,avg,busy]` | subir `StartPingers` (padrão 1); revisar pacotes/intervalo | [simple_checks](manual-oficial/config/items/itemtypes/simple_checks.md) |
| Itens `icmpping*` não aceitam timeout flexível nem *Test* | limitação documentada | - | testar fping manualmente | [simple_checks](manual-oficial/config/items/itemtypes/simple_checks.md) |
| Opções do fping | detectadas por pinger e invalidadas a cada hora | DebugLevel >= 4 | - | [simple_checks](manual-oficial/config/items/itemtypes/simple_checks.md) |
| `net.tcp.service` falha para HTTPS/outros cifrados | protocolos criptografados não suportados | - | usar `net.tcp.service[tcp,<host>,<porta>]` | [simple_checks](manual-oficial/config/items/itemtypes/simple_checks.md) |
| Falha misteriosa com SELinux | negações | `grep denied /var/log/audit/audit.log` | ajustar política | [simple_checks](manual-oficial/config/items/itemtypes/simple_checks.md) |
| Host em proxy com ICMP falhando | quem executa o fping é o **proxy** | executar no proxy | corrigir no proxy | [proxy_params](manual-oficial/concepts/proxy/proxy_params.md) |

**Fontes:** [simple_checks](manual-oficial/config/items/itemtypes/simple_checks.md), [known_issues](manual-oficial/installation/known_issues.md)

### C.9 Web scenarios e certificados TLS

Fatos (fonte: [web_monitoring](manual-oficial/web_monitoring.md), [items](manual-oficial/web_monitoring/items.md)): executado pelo proxy quando o host é monitorado por proxy; itens `web.test.fail[<cenário>]` (número do passo que falhou, 0 = ok) e `web.test.error[<cenário>]`; *Attempts* padrão 1 (máx. 10), mas um passo não é repetido em caso de status code/string requerida incorretos; um passo pode durar até 2x o *Timeout*.

| Sintoma | Causas prováveis | Como verificar | Correção | Fonte |
|---|---|---|---|---|
| Cenário falha após upgrade 8.0 | **[8.0]** templates HTTP e webhooks passaram a verificar TLS por padrão (`{$HTTP.TLS.VERIFY}`: `none`/`peer`/`full`) | `web.test.error[...]`; certificado do alvo (CA interna, nome) | instalar a CA no coletor (`SSLCALocation`) ou ajustar a macro para o necessário (decisão de segurança: **validação humana**) | [whatsnew](manual-oficial/whatsnew.md), [web_monitoring](manual-oficial/web_monitoring.md) |
| Falha só em um passo | string requerida, status code, timeout | `web.test.fail` indica o passo; DebugLevel 5 em `http poller` registra o HTML | `-R log_level_increase="http poller,N"`, depois `log_level_decrease` | [web_monitoring](manual-oficial/web_monitoring.md) |
| Vazamento de memória em `SSL verify peer` | known issue ZBX-10486 (algumas distribuições) | consumo do processo | ver known issues | [known_issues](manual-oficial/installation/known_issues.md) |
| Vazamento com libcurl 8.21.0 | known issue | `curl --version` | contornar com 8.20.0 | [known_issues](manual-oficial/installation/known_issues.md) |
| Script JS (`HttpRequest`) sem verificar TLS | **[8.0]** por padrão continua **desligado**; opções `{SSLVerifyPeer: true, SSLVerifyHost: true}` | revisar scripts de webhook | habilitar explicitamente nos webhooks sensíveis; mensagens de erro agora trazem mais detalhe do cURL | [whatsnew](manual-oficial/whatsnew.md) |
| Certificado do **servidor web** do Zabbix | fora deste escopo (frontend/proxy reverso) | - | não confirmado no manual neste guia | - |

Os detalhes por template da macro `{$HTTP.TLS.VERIFY}` estão nos READMEs de cada template (externos): **não confirmado no manual**.

**Fontes:** [web_monitoring](manual-oficial/web_monitoring.md), [web_monitoring/items](manual-oficial/web_monitoring/items.md), [whatsnew](manual-oficial/whatsnew.md), [known_issues](manual-oficial/installation/known_issues.md)

### C.10 Notificações não chegam

Três requisitos mínimos (fonte: [media](manual-oficial/config/notifications/media.md)): (1) uma **operação de ação**; (2) um **media type** funcional; (3) **mídia do usuário** (*Send to*, *When active* no fuso do usuário, *Use if severity*).

**Aviso [8.0]:** o conector de entrada do Office 365 para MS Teams foi aposentado em 22/05/2026 e "não funciona mais". Use o media type **MS Teams Workflow** (`templates/media/msteams-workflow`). Media types **não** são atualizados automaticamente no upgrade: importe do diretório de templates/pacote ([whatsnew](manual-oficial/whatsnew.md), [templates_out_of_the_box](manual-oficial/config/templates_out_of_the_box.md)). Se o webhook do Teams da Capricórnio ainda é o antigo conector Office 365, isso por si só explica a falta de mensagens (*inferência*: confirme qual media type está em uso).

| Sintoma | Causas prováveis | Como verificar | Correção | Fonte |
|---|---|---|---|---|
| Nada em *Action log* para um problema | ação desabilitada; condições não casam (host group, tag, severidade, `Trigger severity`); sem operação; problema suprimido por manutenção | *Alerts > Actions*; reler condições (uma ação sem condições roda para todo evento do tipo); *Monitoring > Problems* (suprimido?) | corrigir condição/ativar | [action](manual-oficial/config/notifications/action.md), [conditions](manual-oficial/config/notifications/action/conditions.md) |
| Evento existe, alerta não gerado | usuário sem **permissão de leitura no host** (se acesso explícito negado, não gera alerta); usuário sem mídia | permissões do grupo do usuário | conceder permissão/mídia | [operation](manual-oficial/config/notifications/action/operation.md) |
| Alerta *Failed* no *Action log* | erro no media type (webhook, e-mail) | coluna *Info*; *Test* do media type; *Open log* | corrigir script/URL/credencial | [action_log](manual-oficial/web_interface/frontend_sections/reports/action_log.md), [webhook](manual-oficial/config/notifications/media/webhook.md) |
| Alerta *Sent* mas nada no Teams | media type antigo (conector Office 365); webhook sem TLS válido **[8.0]**; destino mudou | *Test* do media type; log do webhook; macro `{$HTTP.TLS.VERIFY}` | migrar para MS Teams Workflow; corrigir cadeia TLS | [whatsnew](manual-oficial/whatsnew.md), [webhook](manual-oficial/config/notifications/media/webhook.md) |
| Fora do horário | *When active* da mídia (fuso do usuário) | mídia do usuário; fuso (ver [C.13](#c13-frontend)) | ajustar | [media](manual-oficial/config/notifications/media.md), [time_zone](manual-oficial/web_interface/time_zone.md) |
| Severidade não notificada | *Use if severity*; para eventos **não-trigger/internos** *Not classified* precisa estar marcado | mídia do usuário | marcar severidade | [media](manual-oficial/config/notifications/media.md) |
| Escalonamento "preso"/sem passo | duração mínima do passo 60 s; passos pausados por *Pause operations for suppressed problems* ou *symptom problems* | *Alerts > Actions* e detalhes do problema | ajustar passos | [operation](manual-oficial/config/notifications/action/operation.md), [escalations](manual-oficial/config/notifications/action/escalations.md) |
| Mensagem "Escalation canceled" | ação, trigger, item ou host desabilitado | - | motivos de cancelamento em log com DebugLevel 3 | [operation](manual-oficial/config/notifications/action/operation.md), [escalations](manual-oficial/config/notifications/action/escalations.md) |
| Problema iniciou em manutenção: sem recuperação | recuperação não é enviada se o problema começou durante a manutenção | - | comportamento documentado | [maintenance](manual-oficial/events/maintenance.md) |
| Manutenção atrasa escalonamento | *With data collection* + *Pause operations for suppressed problems* | - | revisar | [maintenance](manual-oficial/events/maintenance.md) |
| Notificação de evento interno via webhook sem texto | exige *Custom message* na ação | - | configurar | [webhook](manual-oficial/config/notifications/media/webhook.md) |
| Mensagem duplicada/ausente com tags | mesmo webhook em várias ações para um evento | - | não reutilizar | [webhook](manual-oficial/config/notifications/media/webhook.md) |
| Falta de tentativas | *Attempts* padrão 3 (máx. 100), *Attempt interval*; *Concurrent sessions* | aba *Options* do media type | ajustar | [media](manual-oficial/config/notifications/media.md) |
| Alertas travados "In progress" | `alerter`/`alert manager` saturados; `StartAlerters` (padrão 3) | `zabbix[process,alerter,avg,busy]`; `diaginfo=alerting` | subir `StartAlerters`; log do alerter | [server_params](manual-oficial/concepts/server/server_params.md), [server](manual-oficial/concepts/server.md) |
| CEP descarta/suprime/fecha eventos **[8.0]** | regra de *Event processing* ativa | *Data collection > Event processing* | revisar regras | [cep](manual-oficial/events/complex_event_processing.md) |

Observação: logs específicos do alerter para Teams: **não confirmado no manual** (use *Open log* do *Test*).

**Fontes:** [media](manual-oficial/config/notifications/media.md), [webhook](manual-oficial/config/notifications/media/webhook.md), [action](manual-oficial/config/notifications/action.md), [operation](manual-oficial/config/notifications/action/operation.md), [escalations](manual-oficial/config/notifications/action/escalations.md), [maintenance](manual-oficial/events/maintenance.md)

### C.11 Triggers

| Sintoma | Causas prováveis | Como verificar | Correção | Fonte |
|---|---|---|---|---|
| Trigger não dispara | item unsupported (estado **Unknown** não muda Problem/OK; `nodata()` é avaliada de qualquer forma); expressão/função; host em manutenção; dependência; valor sem acerto no cache | último valor em *Latest data*; *Expression constructor > Test* | corrigir expressão/coleta | [trigger](manual-oficial/config/triggers/trigger.md), [expression](manual-oficial/config/triggers/expression.md) |
| Trigger dispara demais / flapping | limiar sem histerese | usar *Recovery expression*; não usar `{TRIGGER.VALUE}` na expressão de recuperação | histerese | [trigger](manual-oficial/config/triggers/trigger.md), [best_practices](manual-oficial/config/triggers/best_practices.md) |
| Alertas em cascata (muitos filhos) | falta de dependência | - | configurar dependências. Dependentes só são reavaliadas quando chega **nova métrica** | [dependencies](manual-oficial/config/triggers/best_practices/dependencies.md) |
| Trigger recalculada a cada 30 s | expressão com funções de data/hora ou `nodata()` | - | comportamento documentado | [triggers](manual-oficial/config/triggers.md) |
| Evento "múltiplo" ou não fecha | modo *PROBLEM event generation mode* (Single/Multiple); *OK event closes* (All/tag-matched) | opções da trigger | ajustar | [trigger](manual-oficial/config/triggers/trigger.md) |
| Recuperação avaliada em eventos que não são problema **[8.0]** | agora a *recovery expression* também é avaliada para eventos que não são de problema (CEP) | - | revisar expressões de recuperação | [whatsnew](manual-oficial/whatsnew.md) |
| Operational data truncado | limite era 255 e subiu para 2048 caracteres **[8.0]** | - | - | [whatsnew](manual-oficial/whatsnew.md) |
| CEP: eventos não correlacionam | eventos com menos de cerca de meio segundo de diferença podem não correlacionar; muitos problemas abertos podem esgotar memória (known issues do CEP) | - | ajustar janela da regra | [cep](manual-oficial/events/complex_event_processing.md) |
| Item JSON **[8.0]** em trigger | novo tipo JSON **não** pode ser usado em triggers | - | extrair campo por preprocessing | [whatsnew](manual-oficial/whatsnew.md) |
| Problema suprimido | manutenção (**[8.0]** pode visar triggers/nomes de evento, inclusive manutenção sob demanda no menu do evento) | *Monitoring > Problems* | encerrar manutenção | [maintenance](manual-oficial/events/maintenance.md) |
| Trigger com `nodata()` e proxy | ver [C.2](#c2-item-not-supported-no-data-nodata) | | | [history](manual-oficial/config/triggers/expression/history.md) |

Manutenção: timers checam no segundo 0 de cada minuto; alterações valem após sincronização do cache de configuração; o server precisa estar em execução ([maintenance](manual-oficial/events/maintenance.md)).

**Fontes:** [trigger](manual-oficial/config/triggers/trigger.md), [expression](manual-oficial/config/triggers/expression.md), [dependencies](manual-oficial/config/triggers/best_practices/dependencies.md), [cep](manual-oficial/events/complex_event_processing.md)

### C.12 LLD

| Sintoma | Causas prováveis | Como verificar | Correção | Fonte |
|---|---|---|---|---|
| Regra não descobre nada | JSON fora do formato (precisa ser array de objetos, ou `{"data":[...]}`); item da regra unsupported; macro do filtro ausente (entidade **ignorada**) | *Test* da regra (filtros **não** são aplicados no teste); aba *LLD macros* | corrigir macros/JSON | [low_level_discovery](manual-oficial/discovery/low_level_discovery.md) |
| Recursos "somem" | *Disable/Delete lost resources* (*Immediately* não recomendado); filtro com regex errada pode apagar milhares de entidades | aba *Filters* | ajustar retenção; testar regex antes | [low_level_discovery](manual-oficial/discovery/low_level_discovery.md) |
| Protótipos não são criados | chaves duplicadas (entidades puladas; a regra **não** vira unsupported, mas o frontend mostra erro); override; limites | mensagem na regra no frontend; aba *Overrides* | corrigir macros/chave de modo que sejam únicas | [low_level_discovery](manual-oficial/discovery/low_level_discovery.md) |
| Descoberta lenta | `lld manager`/`worker` saturados | `zabbix[lld_queue]`; `diaginfo=lld`; `StartLLDProcessors` (padrão 2) | subir `StartLLDProcessors` | [server_params](manual-oficial/concepts/server/server_params.md), [internal](manual-oficial/config/items/itemtypes/internal.md) |
| Atualizar sem esperar | - | botão *Execute now* na regra | - | [low_level_discovery](manual-oficial/discovery/low_level_discovery.md) |
| Dados de LLD vindos por proxy excedem limite | limites do banco | - | ver notas | [notes](manual-oficial/discovery/low_level_discovery/notes.md) |
| Filesystem/rede/disco **[8.0]** | templates de SO usam `vfs.fs.get[short]` e `vfs.fs.get[full,{#FSNAME}]` (exige agente 8.0+), `net.if.get`, `vfs.dev.get` | agente antigo: chave não suportada | atualizar agentes | [whatsnew](manual-oficial/whatsnew.md) |
| LLD aninhado **[8.0]** | macros LLD aninhadas suportadas; tags editáveis em triggers de LLD | - | - | [whatsnew](manual-oficial/whatsnew.md) |
| LLD SNMP | ver [C.7](#c7-snmp) | | | |

**Fontes:** [low_level_discovery](manual-oficial/discovery/low_level_discovery.md), [notes](manual-oficial/discovery/low_level_discovery/notes.md)

### C.13 Frontend

Requisitos: PHP **8.2.0 a 8.5.X** (**[8.0]** mínimo subiu de 8.0.0 para 8.2.0). O manual alerta sobre CVEs em versões de PHP anteriores a 8.2.35, 8.3.36, 8.4.27 e 8.5.12 e recomenda PHP 8.3 ou superior; pacotes de distribuições podem ter correções sem mudar o número da versão ([requirements](manual-oficial/installation/requirements.md)).

| Sintoma | Causas prováveis | Como verificar | Correção | Fonte |
|---|---|---|---|---|
| Página em branco / erro PHP após upgrade | PHP abaixo de 8.2.0; extensão faltando (ver tabela de extensões, ex.: `gd` com PNG/JPEG/FreeType) | versão do PHP e extensões carregadas | atualizar PHP/extensões. Localização do log de erros do PHP: **não confirmado no manual** | [requirements](manual-oficial/installation/requirements.md) |
| Setup do frontend não avança | usuário do web server sem permissão no diretório de sessão do PHP; `session.auto_start` deve ser 0 | revisar permissões | corrigir | [frontend](manual-oficial/installation/frontend.md) |
| "Rebuild de permissões" | comando `permissions_rebuild` existe só a partir da **8.0.1**; no 8.0.0 não há comando no runtime control do manual | - | aguardar sincronização do cache ou atualizar para 8.0.1+ (**validação humana**) | [whatsnew_minor](manual-oficial/whatsnew/whatsnew_minor.md) |
| Horário errado em gráficos/alertas | fuso global (*Administration > General > GUI*) ou do usuário; se *System*, usa `date.timezone` do PHP (ou UTC se ausente) e o server usa o fuso da máquina. O fuso afeta **macros em notificações** e a janela *When active* | *User profile*, *Administration > General > GUI* | alinhar | [time_zone](manual-oficial/web_interface/time_zone.md) |
| Sessão cai / login falha | não confirmado no manual neste guia (sessão/PHP/SSO). Há known issue sobre encaminhamento de header *Authorization* para API/SSO | [known_issues](manual-oficial/installation/known_issues.md) | - | [known_issues](manual-oficial/installation/known_issues.md) |
| Queue/System information com erro | server parado ou frontend apontando para outro server; `StartTrappers` = 0 | ver [A](#a-método-de-triagem-em-6-passos) | - | [status_of_zabbix](manual-oficial/web_interface/frontend_sections/reports/status_of_zabbix.md) |
| Frontend lento | debug mode ligado em grupo de usuários | *Users > User groups* | desligar | [debug_mode](manual-oficial/web_interface/debug_mode.md) |
| Filtros salvos sumiram **[8.0]** | alguns parâmetros de filtro foram movidos e **resetam** filtros favoritos salvos | - | recriar | [whatsnew](manual-oficial/whatsnew.md) |
| API recusa chamadas **[8.0]** | acesso à API desabilitado por padrão em novas instalações/papéis; lista de permissão vazia **nega tudo**; o upgrade acrescenta `*` a papéis com lista vazia | *Users > User roles* | revisar papéis (**validação humana**: `*` é permissivo) | [whatsnew](manual-oficial/whatsnew.md) |
| Falha ao renomear tema/media type antes do upgrade | tema personalizado `blue-classic-theme`/`dark-classic-theme`/`dark-blue-theme` ou media type "Push notification" precisam ser renomeados **antes** do upgrade | - | renomear | [whatsnew](manual-oficial/whatsnew.md) |

**Fontes:** [requirements](manual-oficial/installation/requirements.md), [frontend](manual-oficial/installation/frontend.md), [time_zone](manual-oficial/web_interface/time_zone.md), [debug_mode](manual-oficial/web_interface/debug_mode.md), [whatsnew](manual-oficial/whatsnew.md)

### C.14 Pós-upgrade para 8.0

Itens do manual (fonte: [whatsnew](manual-oficial/whatsnew.md), [upgrade](manual-oficial/installation/upgrade.md), [known_issues](manual-oficial/installation/known_issues.md)):

| Verificação | Detalhe | Fonte |
|---|---|---|
| Mínimos de banco **[8.0]** | MySQL/Percona 8.4.0, MariaDB 10.11, PostgreSQL 15.0, TimescaleDB 2.20.0, Elasticsearch 8.0.0 | [whatsnew](manual-oficial/whatsnew.md) |
| PHP **[8.0]** | mínimo 8.2.0 | [upgrade](manual-oficial/installation/upgrade.md) |
| Agentes | anteriores a 1.6 deixam de ser suportados; atualizar agentes é recomendado, mas não obrigatório | [upgrade](manual-oficial/installation/upgrade.md) |
| Proxies | atualizar é "altamente recomendado". Proxy do LTS anterior funciona com funcionalidade **limitada** (coleta, comandos remotos, *check now*; **configuração não atualiza**). Mais antigo ou mais novo que isso: **não suportado**, dados ignorados | [upgrade](manual-oficial/installation/upgrade.md) |
| Templates **não** são atualizados automaticamente | importar manualmente ou via bundle com `import_templates.sh` (que **sobrescreve todos**, perdendo customizações: validação humana antes) | [templates_out_of_the_box](manual-oficial/config/templates_out_of_the_box.md) |
| Macros removidas | `{ACK.*}`, `{HOSTNAME<1-9>}`, `{IPADDRESS<1-9>}`, `{PROFILE.*}`, `{TRIGGER.COMMENT}`, `{TRIGGER.KEY}`, `{STATUS}`, `{USER.ALIAS}`: revisar mensagens de ações/media types | [whatsnew](manual-oficial/whatsnew.md) |
| `%` em `UnsafeUserParameters` **[8.0]** | com `UnsafeUserParameters=0` o `%` agora é bloqueado em parâmetros de UserParameter | [agentd_params](manual-oficial/concepts/agent/agentd_params.md) |
| `AllowKeyRegexp`/`DenyKeyRegexp` **[8.0]** | novos parâmetros de agente | [restrict_checks](manual-oficial/config/items/restrict_checks.md) |
| TLS verificado por padrão **[8.0]** | templates HTTP e webhooks (`{$HTTP.TLS.VERIFY}`) | [whatsnew](manual-oficial/whatsnew.md) |
| `{$TRAPPER.ALLOWED_HOSTS}` **[8.0]** | item trapper usa a macro (padrão `127.0.0.1,::1`) | [trapper](manual-oficial/config/items/itemtypes/trapper.md) |
| API **[8.0]** | métodos de interface de host removidos; papéis com `*` | [whatsnew](manual-oficial/whatsnew.md) |
| `zabbix[proxy,*]` **[8.0]** | não suportado em hosts monitorados por proxy | [whatsnew](manual-oficial/whatsnew.md) |
| Plugins do agent 2 | Ceph agora é carregável; plugin Oracle ignora `CallTimeout`; plugin MongoDB (ver whatsnew) | [whatsnew](manual-oficial/whatsnew.md) |
| JS no preprocessing **[8.0]** | protótipos nativos do JS são somente leitura; use `var` (globais implícitas são inseguras) | [whatsnew](manual-oficial/whatsnew.md), [known_issues](manual-oficial/installation/known_issues.md) |
| TimescaleDB `history_json` | hypertable não é configurada no upgrade | [timescaledb](manual-oficial/appendix/install/timescaledb.md) |
| SAML | assinatura habilitada por padrão **[8.0]** | [whatsnew](manual-oficial/whatsnew.md) |
| Itens/triggers | tipo JSON novo não usável em triggers; recovery expression avaliada para eventos sem problema | [whatsnew](manual-oficial/whatsnew.md) |
| Known issues gerais | `sql_mode` (MySQL), utf8mb3, `localhost` dual-stack IPv4/IPv6, `RemoveIPC=yes` (systemd: `lock failed: [22] Invalid argument`), regex PCRE2 (`^[\w-\.]*` > `^[-\w\.]*`), agent 2 sem lookahead/lookbehind, processor groups no Windows | [known_issues](manual-oficial/installation/known_issues.md) |

Após o upgrade, notificações de problemas gerados durante o downtime do server só saem depois que o server novo sobe ([upgrade](manual-oficial/installation/upgrade.md)).

**Fontes:** [whatsnew](manual-oficial/whatsnew.md), [whatsnew_minor](manual-oficial/whatsnew/whatsnew_minor.md), [upgrade](manual-oficial/installation/upgrade.md), [known_issues](manual-oficial/installation/known_issues.md)

### C.15 Agent 2, plugins, UserParameters e Windows

| Sintoma | Causas prováveis | Como verificar | Correção | Fonte |
|---|---|---|---|---|
| UserParameter retorna *Not supported* | comando falha/não executável; excede o `Timeout` do agente (o processo é **terminado**); caracteres bloqueados em argumentos | `agent -c <conf> -t <chave>` | corrigir script; reduzir tempo; `Timeout` até 30 | [userparameters](manual-oficial/config/items/userparameters.md) |
| Argumentos com caracteres especiais rejeitados | `UnsafeUserParameters=0` bloqueia `\ ' " ` * ? [ ] { } ~ $ ! & ; ( ) < > \| # @` e nova linha; **[8.0]** também `%` | conf do agente | evitar caracteres; só habilite `UnsafeUserParameters=1` com análise de risco (**validação humana**) | [userparameters](manual-oficial/config/items/userparameters.md), [agentd_params](manual-oficial/concepts/agent/agentd_params.md) |
| Alterei UserParameter e nada muda | agente carrega na partida | `-R userparameter_reload` (não suportado em Windows) | recarregar/reiniciar | [agent](manual-oficial/concepts/agent.md) |
| `system.run[...]` negado | `DenyKey=system.run[*]` padrão; todos os `system.run` são negados por padrão | `agent -t` retorna `Unsupported item key.` | usar `AllowKey` específico (**risco de segurança**: validação humana) | [restrict_checks](manual-oficial/config/items/restrict_checks.md) |
| Regras `AllowKey/DenyKey` não afetam `HostnameItem`/`HostMetadataItem`/`HostInterfaceItem` | documentado | - | - | [restrict_checks](manual-oficial/config/items/restrict_checks.md) |
| Agent 2 sem checagens passivas | `Server` não definido | log | definir `Server` | [agent2](manual-oficial/concepts/agent2.md) |
| Agent 2 sem checagens ativas | `ServerActive` não definido | log | definir `ServerActive` | [agent2](manual-oficial/concepts/agent2.md) |
| Plugins do agent 2 | configuração/carga do plugin; Ceph/Oracle/MongoDB têm mudanças no 8.0 **[8.0]** | `agent2 -t <chave>`; endpoint de status (`StatusPort`) | seguir doc do plugin (detalhes por plugin: **não lidos neste guia**) | [agent2](manual-oficial/concepts/agent2.md), [whatsnew](manual-oficial/whatsnew.md) |
| Regex no agent 2 falha | agent 2 não suporta lookahead/lookbehind | - | reescrever a regex | [known_issues](manual-oficial/installation/known_issues.md) |
| Windows: serviço não sobe | nome do serviço `Zabbix Agent [Hostname]`; instalação via `zabbix_agentd.exe --install`, `--start`, `--stop`, `--uninstall`; `-m` para múltiplas instâncias | `Get-Service`, log do agente | reinstalar serviço | [windows_agent](manual-oficial/concepts/agent/windows_agent.md) |
| Windows: contador de desempenho falha | nome do contador localizado (idioma do SO); índice corrompido | `typeperf -qx`; chaves `perf_counter[...]`; `PerfCounterEn` para nomes em inglês (registro `Perflib\009`) | usar `PerfCounterEn` ou o índice numérico (detalhes na página) | [perfcounters](manual-oficial/config/items/perfcounters.md), [agentd_params_win](manual-oficial/concepts/agent/agentd_params_win.md) |
| Windows: WMI lento | `wmi.get`/`wmi.getall` limitados pelo `Timeout` do agente | - | otimizar a consulta/timeout | [win_keys](manual-oficial/config/items/itemtypes/zabbix_agent/win_keys.md) |
| Windows com muitos processadores | known issue de *processor groups* | - | ver known issues | [known_issues](manual-oficial/installation/known_issues.md) |
| Agente trava com systemd | `RemoveIPC=yes` com conta zabbix logando | log: `lock failed: [22] Invalid argument` | ajustar systemd | [known_issues](manual-oficial/installation/known_issues.md) |

**Fontes:** [agent](manual-oficial/concepts/agent.md), [agent2](manual-oficial/concepts/agent2.md), [userparameters](manual-oficial/config/items/userparameters.md), [restrict_checks](manual-oficial/config/items/restrict_checks.md), [windows_agent](manual-oficial/concepts/agent/windows_agent.md)

---

## D. Playbooks

Cada playbook segue a triagem da seção A. Passos de leitura/teste primeiro; ações que alteram produção estão marcadas como **(mudança)** e pedem validação humana.

### D.1 "Host ficou unavailable"

1. Qual ícone? ZBX, SNMP, ICMP (ICMP não tem ícone de interface; verifique os itens `icmpping`) (*inferência* sobre os ícones; ver [C.1](#c1-host-indisponível-agente-ativo-vs-passivo)).
2. Quem coleta? Host direto no server ou via proxy? Teste **a partir de quem coleta**.
3. Passivo: `zabbix_get -s <host> -k agent.ping`. SNMP: `snmpget`. ICMP: `fping`.
4. Se o teste manual falha: rede (porta 10050/UDP 161), serviço do agente, `Server` no agente.
5. Se funciona manualmente: ver log do server/proxy (`first network error`, `temporarily disabling`), Timeout/Retries, pollers ocupados ([C.3](#c3-fila-e-pollers)).
6. Agente ativo: comparar `Hostname` (case-sensitive) e `ServerActive`; checar `zabbix[host,active_agent,available]`.
7. Se vários hosts do mesmo proxy: [D.6](#d6-proxy-desconectado).
8. **(mudança)** corrigir configuração; validar que o ícone volta na próxima rodada de coleta (itens não são coletados imediatamente após a recuperação).

### D.2 "Itens unsupported em massa após upgrade"

1. Agrupar por mensagem de erro (amostrar 3 a 5 itens de tipos diferentes), por template e por proxy.
2. Conferir os itens da lista [C.14](#c14-pós-upgrade-para-80): `%` em UserParameters, TLS padrão em HTTP/webhook, macros removidas, `{$TRAPPER.ALLOWED_HOSTS}`, JSON, agentes antigos para chaves novas (`vfs.fs.get`).
3. Confirmar se **os templates foram importados** para a versão 8.0 (não são atualizados sozinhos) e se algo foi sobrescrito.
4. Testar uma chave do grupo com `zabbix_get` e com *Test* do item.
5. Se a mensagem fala de timeout: [C.3](#c3-fila-e-pollers), [C.7](#c7-snmp).
6. **(mudança)** corrigir por grupo de causa; o item sai de *Not supported* apenas ao receber novo dado válido.
7. Se o `history_json` está sem hypertable (log do server): [C.5](#c5-banco-de-dados).

### D.3 "Fila cresceu"

1. *Administration > Queue*: qual tipo e qual proxy concentram o atraso? Qual faixa (>10 min indica problema sério)?
2. `zabbix[process,<tipo>,avg,busy]` do tipo correspondente. Perto de 100% = falta de pollers ou dispositivos lentos.
3. Há hosts indisponíveis consumindo timeouts? Ver `unreachable poller` e log "temporarily disabling".
4. SNMP: Timeout × Retries (exemplo 3 s com 5 retries = até 18 s).
5. Pollers assíncronos (`agent poller`, `snmp poller`, `http agent poller`): limite `MaxConcurrentChecksPerPoller` (1000).
6. Fila no proxy: verificar parâmetros e carga do **proxy**.
7. `diaginfo` (server) se houver suspeita de preprocessing/history cache.
8. **(mudança)** aumentar `Start*` em passos pequenos, observando FDs; reiniciar com janela e validação humana. Alternativa sem reinício: reduzir carga (intervalos, itens desnecessários).

### D.4 "Teams parou de receber"

1. *Reports > Action log*: existem alertas para o horário? Status (*Sent*, *Failed*)? Ler *Info*.
2. Se não há alerta: a ação está ativa? Condições? Usuário com mídia/severidade/janela *When active* e permissão de leitura ao host? Problema suprimido por manutenção? ([C.10](#c10-notificações-não-chegam)).
3. Se *Failed*: *Administration > Media types > (webhook) > Test*, *Open log*. Timeout do webhook (padrão 30 s).
4. **[8.0]** O media type é o antigo "Office 365 Connector"? Foi aposentado em 22/05/2026; usar **MS Teams Workflow**. Confirmar também TLS (`{$HTTP.TLS.VERIFY}`) e a URL do fluxo.
5. Se *Sent* mas sem mensagem: validar o destino no próprio Teams (fora do alcance do Zabbix; *inferência*).
6. `zabbix[process,alerter,avg,busy]` e `diaginfo=alerting` se há alertas *In progress* acumulados.
7. **(mudança)** importar/atualizar media type e ajustar ação; testar com *Test* antes de depender de problema real.

### D.5 "Server lento / cache cheio"

1. `zabbix[wcache,history,pused]`, `zabbix[rcache,buffer,pused]`, `zabbix[vcache,buffer,pused]`, `zabbix[vcache,cache,mode]`, `zabbix[wcache,index,pused]`, `zabbix[wcache,trend,pused]`.
2. `zabbix[process,history syncer,avg,busy]` alto = gargalo de gravação: ver banco ([C.5](#c5-banco-de-dados)), `LogSlowQueries`, latência de rede com o PostgreSQL remoto.
3. `zabbix[preprocessing_queue]` crescendo: `StartPreprocessors`.
4. `-R diaginfo=historycache`, `=valuecache`, `=preprocessing`, `=locks` (leitura no log).
5. Value cache em low-memory (modo 1): permanece 24 h; aumentar `ValueCacheSize`.
6. Housekeeper rodando junto? Ver *Administration > Housekeeping* e o log.
7. **(mudança)** ajustar tamanhos de cache em `zabbix_server.conf` e reiniciar (janela e validação humana). O manual não lista recarga a quente desses parâmetros.

### D.6 "Proxy desconectado"

1. *Administration > Proxies*: *Last seen*, versão, compatibilidade.
2. Modo do proxy (ativo/passivo). Ativo: o proxy inicia conexão ao `Server` (porta 10051 do server). Passivo: o server conecta ao proxy (`StartProxyPollers`).
3. No proxy: log, serviço ativo, `Hostname` igual ao cadastro, `Server`, TLS (`TLSConnect`/`TLSAccept`).
4. Versão: proxy mais antigo que o LTS anterior ou mais novo que o server não é suportado.
5. Se o link voltou, aguarde a sync de configuração ou use *Refresh configuration* / `proxy_config_cache_reload`.
6. Cuidado com `ProxyOfflineBuffer` (1 h padrão): dados mais antigos são perdidos; `nodata()` pode ter disparado falsos positivos durante a queda.
7. Se o server entrou em throttling (history cache a 80%): resolver [C.4](#c4-caches-e-memória).
8. **(mudança)** reiniciar o proxy apenas após coletar o log; proxy SQLite3 antigo perde dados ao subir com schema mais novo (ver [C.6](#c6-proxy)).

**Fontes:** as das seções C.1 a C.15 correspondentes.

---

## E. Itens internos de saúde e níveis de DebugLevel

### Tabela de itens internos de saúde

Chaves conferidas em [internal](manual-oficial/config/items/itemtypes/internal.md). O tipo de item é *Zabbix internal* (exceto onde indicado). Intervalos curtos em itens pesados degradam o desempenho (lista em [B.9](#b9-zabbix-server-health-e-itens-internos)).

| Chave | Uso | Observação |
|---|---|---|
| `zabbix[process,<tipo>,<modo>,<estado>]` | ocupação de processos | modo `avg\|count\|max\|min\|N`; estado `busy\|idle`; só último minuto; o item fica **unsupported** se o processo N não existe |
| `zabbix[queue,<from>,<to>]` | itens na fila por faixa | `from` padrão 6 s |
| `zabbix[wcache,<values\|history\|index\|trend>,<modo>]` | write cache | modos `pfree`, `pused`, `total`, `free`, `used`; para `values`: `all`, `float`, `uint`, `str`, `log`, `text`, `bin`, `json`, `not supported`. `trend` não é suportado em proxy |
| `zabbix[rcache,buffer,<modo>]` | cache de configuração | `pfree`, `pused`, `total`, `free`, `used` |
| `zabbix[vcache,buffer,<modo>]` | value cache (memória) | |
| `zabbix[vcache,cache,<requests\|hits\|misses\|mode>]` | eficácia do value cache | `mode`: 0 normal, 1 low-memory |
| `zabbix[tcache,cache,<all\|hits\|phits\|misses\|pmisses\|items\|requests\|pitems\|paccessed>]` | cache de funções de trend | `paccessed` **[8.0]** |
| `zabbix[vmware,buffer,<modo>]` | cache VMware | |
| `zabbix[preprocessing]`, `zabbix[preprocessing_queue]` | preprocessing | |
| `zabbix[lld_queue]` | fila de LLD | |
| `zabbix[connector_queue]`, `zabbix[discovery_queue]` | conectores/descoberta | |
| `zabbix[requiredperformance]`, `zabbix[vps,written]` | NVPS requerido / gravado | `requiredperformance` é pesado |
| `zabbix[items]`, `zabbix[items_unsupported]`, `zabbix[hosts]`, `zabbix[triggers]` | contagens | pesados |
| `zabbix[host,,items]`, `zabbix[host,,items_unsupported]`, `zabbix[host,,maintenance]` | por host | `items*` pesados |
| `zabbix[host,<agent\|snmp\|ipmi\|jmx>,available]` | disponibilidade | 0 indisponível, 1 disponível, 2 desconhecido |
| `zabbix[host,active_agent,available]` | agente ativo | 0 desconhecido, 1 disponível, 2 indisponível |
| `zabbix[proxy,<nome>,lastaccess\|delay]` | proxy | **[8.0]** não suportado em host monitorado por proxy/grupo |
| `zabbix[proxy,discovery]` | LLD de proxies | |
| `zabbix[proxy group,<nome>,available\|pavailable\|proxies\|state]`, `zabbix[proxy group,discovery]` | grupos de proxy | state: 0 desconhecido, 1 offline, 2 recuperando, 3 online, 4 degradando |
| `zabbix[proxy_history]` | backlog no proxy | |
| `zabbix[proxy_buffer,buffer,<modo>]`, `zabbix[proxy_buffer,state,changes\|current]` | buffer do proxy | |
| `zabbix[stats,<ip>,<porta>]`, `zabbix[stats,<ip>,<porta>,queue,<from>,<to>]` | métricas remotas do server/proxy | exige `StatsAllowedIP` no alvo; equivalente via agente: `zabbix.stats[<ip>,<porta>]` |
| `zabbix[boottime]`, `zabbix[uptime]`, `zabbix[version]` | identidade/estado | |
| `zabbix[cep]` **[8.0]** | CEP | |
| `zabbix[apm,export]` **[8.0]** | exportação APM | só em proxy |
| `zabbix[java,,ping\|version]` | Java gateway | |
| `zabbix[cluster,discovery,nodes]` | HA | apenas se HA em uso |

Tipos de processo úteis para o 2º parâmetro de `zabbix[process,...]` (nomes conforme [server](manual-oficial/concepts/server.md)): `poller`, `unreachable poller`, `icmp pinger`, `agent poller`, `snmp poller`, `http agent poller`, `http poller`, `internal poller`, `history syncer`, `trapper`, `alerter`, `escalator`, `lld manager`, `lld worker`, `preprocessing manager`, `housekeeper`, `proxy poller`, `timer`.

**Saúde do server em um relance (conjunto mínimo sugerido; *inferência*, composição minha):** `zabbix[process,poller,avg,busy]`, `zabbix[process,unreachable poller,avg,busy]`, `zabbix[process,icmp pinger,avg,busy]`, `zabbix[process,history syncer,avg,busy]`, `zabbix[wcache,history,pused]`, `zabbix[rcache,buffer,pused]`, `zabbix[vcache,buffer,pused]`, `zabbix[vcache,cache,mode]`, `zabbix[preprocessing_queue]`, `zabbix[queue,<from>,<to>]`. Limiares: o manual não os define; os templates oficiais definem, mas o README é externo (**não confirmado no manual**).

### Níveis de DebugLevel

Parâmetro `DebugLevel`, padrão 3, faixa 0-5 (fonte: [server_params](manual-oficial/concepts/server/server_params.md); agentes: padrão 3, faixa 0-5, ver [agent](manual-oficial/concepts/agent.md)):

| Nível | Significado |
|---|---|
| 0 | informações básicas (início/parada) |
| 1 | erros críticos |
| 2 | erros |
| 3 | avisos |
| 4 | depuração (debugging) |
| 5 | depuração estendida (inclui, por exemplo, conteúdo HTML do web monitoring) |

- Níveis 4 e 5 geram muito volume e afetam desempenho: use por poucos minutos, com alvo específico de processo, e reverta com `log_level_decrease`.
- Nível 3 já habilita o registro de queries lentas se `LogSlowQueries` > 0 e registra motivos de cancelamento de escalonamento.
- Cuidado com dados sensíveis no log em níveis altos (*inferência*).

**Fontes:** [internal](manual-oficial/config/items/itemtypes/internal.md), [remote_stats](manual-oficial/appendix/items/remote_stats.md), [health](manual-oficial/config/templates_out_of_the_box/zabbix_server_proxy_health.md), [server_params](manual-oficial/concepts/server/server_params.md)

---

## Divergências e itens não confirmados

**Divergências em relação ao pedido original**

- O brief cita "ConfigCacheSize"; o parâmetro real no manual 8.0 é **`CacheSize`**.
- `StartInternalPollers` e `permissions_rebuild` existem a partir da **8.0.1**; o ambiente está em 8.0.0.
- `zabbix[proxy,*]` e `zabbix[proxy group,*]` não funcionam em hosts monitorados por proxy **[8.0]**.

**Não confirmado no manual (não use como fato)**

- Nome exato e limiar dos triggers dos templates de health (ex.: "poller mais de 75% busy"): READMEs externos.
- Detalhes por template da macro `{$HTTP.TLS.VERIFY}`: só aparece resumida no whatsnew.
- Caminho padrão de logs (Zabbix e PHP) e mensagens específicas do alerter para Teams.
- Equivalente de `zabbix_get` para SNMP (use net-snmp).
- Parametrização/SQL de diagnóstico do PostgreSQL.
- Conteúdo detalhado das páginas de MIB SNMP, LLD SNMP walk, plugins do agent 2 e chaves Windows (links dados; páginas não aprofundadas neste guia).
- Sessão/SSO/login do frontend além dos known issues citados.

**Fontes gerais:** [whatsnew](manual-oficial/whatsnew.md), [whatsnew_minor](manual-oficial/whatsnew/whatsnew_minor.md), [known_issues](manual-oficial/installation/known_issues.md), [requirements](manual-oficial/installation/requirements.md), [upgrade](manual-oficial/installation/upgrade.md)
