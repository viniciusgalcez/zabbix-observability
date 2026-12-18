# Zabbix 8.0 - Guia de funcionalidades para ampliar o monitoramento

Referência para a equipe de monitoramento da Capricórnio Têxtil adicionar funcionalidades ao Zabbix 8.0.0 já em operação.

**Regras deste guia**

- Única fonte: o espelho local do manual oficial 8.0 em `manual-oficial/` (917 páginas). Nada foi escrito de memória; o que não foi encontrado no espelho está marcado como **"não confirmado no manual"**.
- **[8.0]** marca o que é novo ou mudou no 8.0, conforme [What's new in Zabbix 8.0](manual-oficial/whatsnew.md) e [8.0.1/8.0.2](manual-oficial/whatsnew/whatsnew_minor.md).
- Termos de interface ficam em inglês e itálico (*Data collection > Hosts*).
- Os exemplos priorizam SNMPv3, Windows/Linux por agente, ICMP, web monitoring, Microsoft Teams e SLA, **sem afirmar nada sobre o ambiente real**: valide cada exemplo em um host/template de teste antes de aplicar em produção.
- Mudanças com impacto em produção (comandos remotos, importação em massa de templates, tokens de API, saída de dados para a internet) exigem validação humana do responsável.

---

## Sumário

1. [LLD - Low-level discovery](#1-lld---low-level-discovery)
2. [Network discovery e auto-registro de agentes ativos](#2-network-discovery-e-auto-registro-de-agentes-ativos)
3. [Web monitoring e Browser item](#3-web-monitoring-e-browser-item)
4. [SNMP completo](#4-snmp-completo)
5. [Itens avançados](#5-itens-avançados)
6. [Webhooks, media types, scripts globais e comandos remotos](#6-webhooks-media-types-scripts-globais-e-comandos-remotos)
7. [Processamento de eventos, CEP e manutenção](#7-processamento-de-eventos-cep-e-manutenção)
8. [Serviços e SLA](#8-serviços-e-sla)
9. [Visualização](#9-visualização)
10. [APM / OpenTelemetry](#10-apm--opentelemetry)
11. [MCP server, app móvel/bridge adapter e ClickHouse](#11-mcp-server-app-móvelbridge-adapter-e-clickhouse)
12. [VMware, Hyper-V, certificados TLS, logs, Docker e Kubernetes](#12-vmware-hyper-v-certificados-tls-logs-docker-e-kubernetes)
13. [Templates oficiais, Host Wizard e export/import](#13-templates-oficiais-host-wizard-e-exportimport)
13. (Anexo) [Roteiros resumidos para os cenários prioritários](#134-roteiros-resumidos-para-os-cenários-prioritários)
14. [Lista consolidada "não confirmado no manual"](#14-lista-consolidada-não-confirmado-no-manual)

### Quero fazer X, vá para a seção Y

| Quero fazer... | Seção |
| --- | --- |
| Criar itens/triggers/gráficos automaticamente para interfaces, discos, serviços Windows | [1](#1-lld---low-level-discovery) |
| Descobrir interfaces de switch via SNMP `walk[]` com dependent items | [1.7](#17-exemplo-oficial-snmp-walk) e [4.4](#44-walk-get-e-dependent-items) |
| Cadastrar hosts automaticamente por faixa de IP | [2.1](#21-network-discovery) |
| Cadastrar agentes Windows/Linux automaticamente ao subir | [2.2](#22-auto-registro-de-agentes-ativos) |
| Monitorar disponibilidade e tempo de resposta de uma aplicação web interna | [3.1](#31-web-scenario) |
| Monitorar um site que exige JavaScript no navegador | [3.2](#32-browser-item-experimental) |
| Monitorar Cisco/FortiGate/APC/iDRAC por SNMPv3 | [4](#4-snmp-completo) |
| Receber SNMP traps | [4.5](#45-snmp-traps) |
| Corrigir SNMPv3 que parou depois de reboot do equipamento | [4.3](#43-snmpv3-e-snmp_cache_reload) |
| Ler uma API REST/JSON, métricas Prometheus | [5.1](#51-http-agent) e [5.2](#52-prometheus) |
| Calcular um valor a partir de outros itens | [5.4](#54-itens-calculados) |
| Enviar valores por `zabbix_sender` | [5.6](#56-trapper-e-zabbix_sender) |
| Notificar no Microsoft Teams | [6.2](#62-microsoft-teams-e-outras-integrações) |
| Executar comando/script manual em host | [6.4](#64-scripts-globais) e [6.5](#65-comandos-remotos-em-actions) |
| Agrupar alertas em causa e sintoma (novo no 8.0) | [7.5](#75-cep---complex-event-processing-80) |
| Silenciar alertas por janela de manutenção ou sob demanda | [7.7](#77-manutenção) |
| Reduzir alertas em cascata (equipamento pai fora) | [7.6](#76-dependências-de-triggers) |
| Medir SLA de um serviço | [8](#8-serviços-e-sla) |
| Dashboard novo (scatter plot), export/import de dashboard | [9.1](#91-dashboards) |
| Relatório PDF agendado | [9.4](#94-relatórios-agendados) |
| Traces/métricas/logs OpenTelemetry | [10](#10-apm--opentelemetry) |
| Expor o Zabbix a um assistente de IA (MCP) | [11.1](#111-mcp-server-80) |
| Notificação push no celular | [11.2](#112-app-móvel-e-bridge-adapter-80) |
| Histórico em ClickHouse | [11.3](#113-clickhouse-como-backend-de-histórico-80) |
| Expiração de certificado TLS | [12.3](#123-certificados-tls) |
| Eventos do Windows / arquivos de log | [12.4](#124-logs-log-logrt-e-eventlog) |
| Importar/atualizar template oficial | [13.1](#131-encontrar-importar-e-atualizar-templates-oficiais) |
| Versionar a configuração (YAML/JSON/XML) | [13.3](#133-exportimport-para-versionamento) |

---

## 1. LLD - Low-level discovery

### 1.1 Quando usar

Quando o número de entidades a monitorar varia por host (interfaces, filesystems, serviços, sensores, instâncias). A regra de descoberta coleta uma lista JSON e cria, para cada elemento, itens, triggers, gráficos e até hosts a partir de *prototypes*.

### 1.2 Pré-requisitos

- Uma fonte que devolva **um array JSON de objetos** (um objeto `{"data":[...]}` com um único array ainda é aceito por compatibilidade).
- Nomes de macros LLD só podem usar `0-9`, `A-Z`, `_` e `.`; os valores devem ser string, número ou booleano.
- A regra pode ser do tipo *Dependent item* (dependente de outro item), mas **não** pode depender de outra regra LLD.

### 1.3 Passo a passo na UI

1. *Data collection > Templates* (preferível) ou *Data collection > Hosts* > **Discovery** > *Create discovery rule*.
2. Aba *Discovery rule*: tipo, chave, *Update interval*, *Timeout* (Global/Override, 1-600 s), *Keep lost resources period*/*Disable lost resources* (ver 1.5).
3. Aba *Preprocessing*: transformações antes do JSON ser usado (por exemplo *SNMP walk to JSON*).
4. Aba *LLD macros*: mapeia JSONPath para macros (`{#IFNAME}` = `$.name`).
5. Aba *Filters*: tipos *And*, *Or*, *And/Or* e *Custom expression* (até 255 caracteres); operadores *matches*, *does not match*, *exists*, *does not exist* (PCRE ou *global regular expression*).
6. Aba *Overrides*: altera o comportamento por condição (ver 1.4).
7. Crie os prototypes: **Item prototypes**, **Trigger prototypes**, **Graph prototypes**, **Host prototypes**, **Discovery prototypes** (LLD aninhado).
8. Use *Test* (não aplica macros LLD, filtros nem overrides e não cria entidades) e depois *Execute now*. *Execute now* não atualiza o cache de configuração; mudanças de filtro, macros e overrides valem imediatamente.

### 1.4 Prototypes, filtros e overrides

| Elemento | Regras confirmadas |
| --- | --- |
| Item prototype | a chave **precisa** conter uma macro LLD (ex.: `{#IFNAME}`) para ser única |
| Trigger prototype | limiares por contexto de macro de usuário, ex.: `{$LOW_SPACE_LIMIT:"{#FSNAME}"}`; dependências só dentro da mesma regra LLD ou para trigger comum **[8.0]** tags editáveis em triggers criadas por LLD |
| Graph prototype | ver página de graph prototypes |
| Host prototype | o nome precisa de macro LLD; aceita *group prototypes*; interfaces herdadas ou customizadas |
| Discovery prototype | LLD aninhado: tipo *Nested* com pré-processamento JSONPath (ex.: `$.tablespaces`) |
| Overrides | reordenáveis; objetos item/trigger/graph/host prototype; operadores *equals*, *does not equal*, *contains*, *does not contain*, *matches*, *does not match*; ações: *Create enabled*, *Discover*, *Update interval*, *History*, *Trends*, *Tags*, *Severity*, *Link templates*, *Host inventory* |

**[8.0]** relacionados a LLD: caixa *Convert to JSON* (LLD por HTTP agent), macros LLD em JSONPath de LLD aninhado, `vfs.fs.get` e `net.if.get` como fontes de descoberta.

### 1.5 Recursos perdidos ("lost resources")

- *Delete lost resources* (*Never* / *Immediately* / *After*): o valor deve ser maior que *Disable lost resources*; "Immediately" não é recomendado.
- *Disable lost resources*: o que foi desabilitado automaticamente volta a ser habilitado se for redescoberto; o que foi desabilitado manualmente não volta.

### 1.6 Armadilhas e desempenho

- **Filtro com erro de digitação pode fazer o Zabbix considerar milhares de entidades como perdidas e apagá-las.** Teste o filtro e mantenha *Delete lost resources* com período generoso.
- Várias regras LLD podem ler o mesmo item do agente usando `Alias` no agente.
- Não há limite de tamanho para o JSON LLD recebido diretamente pelo server; via proxy valem limites do banco. Retorno de *user parameter* limitado a 16 MB.
- Prefira **master item + LLD dependente + itens dependentes** para fazer uma só coleta por ciclo; use *Discard unchanged with heartbeat* (ex.: `1h`) no pré-processamento da regra para evitar reprocessar JSON inalterado.

### 1.7 Exemplo oficial: SNMP walk

Fluxo da página [SNMP OIDs by walk](manual-oficial/discovery/low_level_discovery/examples/snmp_oids_walk.md):

1. Item master com chave `walk[<OID da tabela>]` (tipo SNMP agent).
2. Regra LLD **dependente** do master com pré-processamento *SNMP walk to JSON*, que gera `{#SNMPINDEX}` e as macros definidas por OID.
3. Item prototypes dependentes do master, com pré-processamento *SNMP walk value* usando `OID.{#SNMPINDEX}`; para contadores, adicione *Change per second*.

Atenção: índices SNMP dinâmicos podem mudar entre reinícios do equipamento (ver a página acima para as ressalvas).

### 1.8 Outros exemplos oficiais úteis

- [Interfaces de rede](manual-oficial/discovery/low_level_discovery/examples/network_interfaces.md) **[8.0]**: master `net.if.get[enp.*]` (Linux), regra dependente com JSONPath `$.config`, macro `{#IFNAME}`=`$.name`, protótipos com `$.config[?(@.name=='{#IFNAME}')].operational_state.first()`.
- [Filesystems montados](manual-oficial/discovery/low_level_discovery/examples/mounted_filesystems.md) **[8.0]**: `vfs.fs.get` dependente (`$.[?(@.fsname=='{#FSNAME}')].bytes.free.first()`) e modo curto `vfs.fs.get[short]` + `vfs.fs.get[full,{#FSNAME}]`. Os templates de SO do 8.0 usam `vfs.fs.get[short]` e exigem agente 8.0+.
- [Serviços Windows](manual-oficial/discovery/low_level_discovery/examples/windows_services.md): `service.discovery` com `{#SERVICE.NAME}` e itens `service.info[{#SERVICE.NAME},<param>]`.
- Também documentados: CPU, dispositivos de bloco, interfaces de host, sensores IPMI, JMX, Prometheus, OIDs SNMP legados, consultas SQL (ODBC), systemd, contadores de performance Windows, WMI.

### 1.9 Como validar

- *Data collection > Hosts* > host > **Discovery**: coluna de status da regra (sem erro) e contagem de itens/triggers.
- Em *Latest data* do host, confira os itens criados.
- Se a regra falhar, o erro aparece no status da regra; use *Test* para inspecionar o JSON bruto.

**Fontes**: [Low-level discovery](manual-oficial/discovery/low_level_discovery.md) · [Item prototypes](manual-oficial/discovery/low_level_discovery/item_prototypes.md) · [Trigger prototypes](manual-oficial/discovery/low_level_discovery/trigger_prototypes.md) · [Graph prototypes](manual-oficial/discovery/low_level_discovery/graph_prototypes.md) · [Host prototypes](manual-oficial/discovery/low_level_discovery/host_prototypes.md) · [Discovery prototypes](manual-oficial/discovery/low_level_discovery/discovery_prototypes.md) · [Notas](manual-oficial/discovery/low_level_discovery/notes.md) · [Regras customizadas](manual-oficial/discovery/low_level_discovery/custom_rules.md) · [Exemplos](manual-oficial/discovery/low_level_discovery/examples.md) · [Macros LLD](manual-oficial/config/macros/lld_macros.md)

---

## 2. Network discovery e auto-registro de agentes ativos

### 2.1 Network discovery

**Quando usar**: encontrar equipamentos por faixa de IP (agentes, SNMP, ICMP, serviços TCP) e criar hosts automaticamente.

**Pré-requisitos**: server (ou proxy) alcança a faixa; parâmetro `StartDiscoverers` dimensiona os workers. Checagens SNMPv3 são tratadas por um único worker.

**Passo a passo**

1. *Data collection > Discovery* > *Create discovery rule*: faixa de IP (formatos aceitos descritos na página da regra), *Update interval*, checks.
2. Checks disponíveis: SSH, LDAP, SMTP, FTP, HTTP, HTTPS, POP, NNTP, IMAP, TCP, Telnet, agente Zabbix (sem criptografia), SNMPv1/v2/v3, ICMP ping.
3. Defina o *critério de unicidade* do host e como o nome é composto (DNS, IP ou valor de item).
4. *Alerts > Actions* > *Discovery actions*: condição recomendada *Discovery status: up*; operações como *Add host*, adicionar a grupos, vincular templates.

**Exemplo mínimo**: regra com check ICMP ping + SNMPv3 numa faixa de gerência; ação com condição *Discovery status: up* que adiciona o host ao grupo e vincula o template de ICMP. (Estrutura derivada das páginas citadas; os valores são seus.)

**Validar**: *Monitoring > Discovery* mostra o status; *Reports > Action log* mostra a execução da ação; o host novo aparece em *Data collection > Hosts* (grupo padrão *Discovered hosts*).

**Armadilhas**: o host é identificado por IP + tipo de interface + origem de descoberta; trocar o proxy da regra tem procedimento próprio descrito na página; eventos gerados: Service/Host Discovered, Up, Lost, Down.

### 2.2 Auto-registro de agentes ativos

**Quando usar**: o agente se apresenta ao server e o host é criado por uma action; ideal para frotas Windows/Linux.

**Pré-requisitos**: agente com `ServerActive`, `Hostname` e opcionalmente `HostMetadata` ou `HostMetadataItem` (até 65535 pontos de código UTF-8), `HostInterface`/`HostInterfaceItem`.

**Passo a passo**

1. No agente: `ServerActive=<server ou proxy>`, `Hostname=<nome>`, `HostMetadataItem=system.uname` (exemplo da página).
2. *Alerts > Actions* > *Autoregistration actions* > *Create action*; condições sobre nome do host e metadados (ex.: metadados contêm "Linux" ou "Windows" para vincular templates diferentes). **[8.0]** condição de *proxy group*.
3. Operações: *Add host*, grupos, templates.
4. PSK global de auto-registro em *Administration > General > Autoregistration*.

**Validar**: host aparece em *Data collection > Hosts*; a disponibilidade do agente fica verde após a primeira checagem ativa (intervalo de refresh de 120 s).

**Armadilhas**: metadados com "token secreto" ficam em texto plano, proteção fraca; todo agente que conhecer o `ServerActive` pode tentar se registrar, então restrinja com condições e criptografia.

**Fontes**: [Network discovery](manual-oficial/discovery/network_discovery.md) · [Regra de descoberta](manual-oficial/discovery/network_discovery/rule.md) · [Active agent autoregistration](manual-oficial/discovery/auto_registration.md) · [Actions](manual-oficial/config/notifications/action.md)

---

## 3. Web monitoring e Browser item

### 3.1 Web scenario

**Quando usar**: verificar disponibilidade, código de resposta, conteúdo e tempo de uma aplicação web interna, incluindo fluxos com login.

**Pré-requisitos**: o host (ou proxy) alcança a URL; o scenario é executado pelo server/proxy, não pelo agente.

**Passo a passo**

1. *Data collection > Hosts* (ou *Templates*) > **Web** > *Create web scenario*.
2. Aba do scenario: *Update interval*, *Attempts* (até 10), *Agent*, *HTTP proxy*, *Variables*, *Headers*, aba *Tags*, aba *Authentication* (None, Basic, NTLM, Kerberos, Digest; SSL verify peer/host; certificado/chave PEM em `SSLCertLocation`/`SSLKeyLocation`).
3. Cada *Step*: URL (até 2048), *Query fields*, *Post* (form ou raw), *Variables*, *Headers* (headers do passo descartam os do scenario, exceto User-Agent), *Follow redirects* (máx. 10), *Retrieve mode*, *Timeout*, *Required string* (regex), *Required status codes*.
4. Variáveis podem extrair valores com prefixos `regex:`, `jsonpath:` e `xmlxpath:`.

**Exemplo mínimo** (padrão do manual): um passo com URL da aplicação, *Required status codes* `200` e *Required string* com texto esperado. Para login: passo 1 captura o token (`{csrf_token}` = `regex:([0-9a-z]{64})`), passo 2 faz o POST de login usando `{csrf_token}`, passo 3 faz logout. Veja o [exemplo real](manual-oficial/web_monitoring/example.md).

**Itens criados** (histórico 30 d, trends 90 d):

| Item | Significado |
| --- | --- |
| `web.test.in[Scenario,,bps]` | velocidade de download do scenario |
| `web.test.fail[Scenario]` | número do passo que falhou (0 = ok) |
| `web.test.error[Scenario]` | mensagem de erro |
| `web.test.in[Scenario,Step,bps]` | download por passo |
| `web.test.time[Scenario,Step,resp]` | tempo de resposta por passo |
| `web.test.rspcode[Scenario,Step]` | código HTTP por passo |

**Triggers de exemplo do manual**: `last(/host/web.test.fail[Scenario])<>0`; `length(last(/host/web.test.error[Scenario]))>0 and last(/host/web.test.fail[Scenario])>0`; `last(/host/web.test.in[Scenario,,bps])<10000`.

**Validar**: *Monitoring > Hosts* > coluna **Web**. Para depurar, use debug level 5 ou `-R log_level_increase="http poller"`.

**Armadilhas**: macros secretas não funcionam em URLs; troca de headers por passo; scenario só vê o que o server/proxy enxerga.

**[8.0]** relacionados: `redirect_limit` em `web.page.*` (agente), TLS verificado por padrão nos templates HTTP (macro `{$HTTP.TLS.VERIFY}`: `none`/`peer`/`full`) e opções `SSLVerifyPeer`/`SSLVerifyHost` no `HttpRequest` (desabilitadas por padrão).

### 3.2 Browser item (experimental)

- Item que executa JavaScript com o objeto `Browser` controlando um navegador via WebDriver (Selenium/ChromeDriver). O manual o marca como **experimental**.
- Requisitos: parâmetro `WebDriverURL` no server/proxy e `StartBrowserPollers`. Template oficial: *Website by Browser*.
- Passo a passo detalhado e guia: [monitor_browser](manual-oficial/installation/guides/more/monitor_browser.md). Detalhes além de `browser.md` e do template: **não confirmado no manual** (este guia não os detalha).

**Fontes**: [Web monitoring](manual-oficial/web_monitoring.md) · [Itens de web monitoring](manual-oficial/web_monitoring/items.md) · [Exemplo real](manual-oficial/web_monitoring/example.md) · [Browser item](manual-oficial/config/items/itemtypes/browser.md) · [Guia Browser](manual-oficial/installation/guides/more/monitor_browser.md)

---

## 4. SNMP completo

### 4.1 Quando usar e pré-requisitos

Equipamentos de rede, UPS, servidores fora de banda (Cisco, FortiGate, APC, iDRAC, Aruba, Ubiquiti).

- Server/proxy compilado com `--with-net-snmp` (pacotes já trazem). SNMP usa só UDP.
- No host, crie uma interface **SNMP**: versão, *SNMP community* (`{$SNMP_COMMUNITY}`), *Max repetition count* (padrão 10), *Retries* (padrão 5; 0 desativa), *Use combined requests*. **[8.0]** *Retries* configurável e macros em *Max repetition count*/*Retries*.

### 4.2 Passo a passo SNMPv3 na UI

Na interface SNMP do host (ou via macros de usuário/herança do template), preencha:

| Campo | Valores confirmados |
| --- | --- |
| *Context name* | contexto SNMPv3 |
| *Security name* | usuário |
| *Security level* | noAuthNoPriv / AuthNoPriv / AuthPriv |
| *Authentication protocol* | MD5, SHA1; SHA224/256/384/512 com net-snmp >= 5.8 |
| *Authentication passphrase* | macro de usuário é resolvida |
| *Privacy protocol* | DES, AES128, AES192, AES256, AES192C, AES256C (variantes "C" para Cisco) |
| *Privacy passphrase* | macro de usuário é resolvida |

**Exemplo mínimo** (guia [monitor_switch](manual-oficial/installation/guides/more/monitor_switch.md)): configure o usuário SNMPv3 no equipamento Cisco (o guia traz os comandos do equipamento) e teste do server com:

```
snmpwalk -v3 -u <user> -l authPriv -a MD5 -A <auth> -x AES -X <priv> <IP> .
```

(Use SHA em vez de MD5 se o equipamento permitir; **nunca registre a passphrase em arquivo versionado**, use macros secretas.)

**Armadilhas SNMPv3 confirmadas**

- Passphrase de privacidade errada resulta em **TIMEOUT**, não em erro de autenticação.
- AES192 ou superior exige net-snmp compilado com `--enable-blumenthal-aes`; DES foi removido em alguns SOs (ex.: RHEL 9).
- O EngineID deve ser único por equipamento.
- Timeout vale para a sessão inteira: com 5 retries e timeout 3 s, a espera pode chegar a 18 s.
- Mensagem "only partial data received" indica resposta incompleta.

### 4.3 SNMPv3 e `snmp_cache_reload`

- **[8.0]** o server faz cache do EngineID do SNMPv3.
- Se o equipamento reiniciar e o `engineBoots` ficar inconsistente, use `zabbix_server -R snmp_cache_reload`. Ele limpa propriedades de engine de **todos** os hosts; normalmente as credenciais são recarregadas sozinhas ao atualizar a interface.
- Comandos de runtime estão em [Server](manual-oficial/concepts/server.md).

### 4.4 walk[], get[] e dependent items

- `walk[OID1,OID2,...]`: assíncrono, GetBulk (v2/v3) ou GetNext (v1); aceita nomes de MIB; saída no formato de `snmpwalk -Oe -Ot -On`.
- `get[OID]`: assíncrono. OID simples (legado) continua síncrono.
- Concorrência assíncrona de 1000 (`MaxConcurrentChecksPerPoller`); `StartSNMPPollers` define os pollers.
- Fluxo recomendado (manual): 1 item master `walk[...]` + dependentes com pré-processamento *SNMP walk value* (formatos: Unchanged, UTF-8 from Hex-STRING, MAC from Hex-STRING, Integer from BITS) ou LLD com *SNMP walk to JSON* (seção 1.7).
- Contadores exigem *Change per second*. Exemplo `sysUpTime` com multiplicador `0.01`.
- *Use combined requests* pode causar picos falsos em alguns equipamentos; a página descreve quando desativá-lo.
- Índice dinâmico: `ifInOctets["index","ifDescr","GigabitEthernet0/1"]`.
- **[8.0.1]** retries do `walk[]` contados por requisição.

### 4.5 SNMP traps

1. Receptor: `snmptrapd` com script Bash/Perl, ou SNMPTT, gravando em arquivo; linha no formato `... ZBXTRAP [endereço] ...`.
2. Server: `StartSNMPTrapper=1` e `SNMPTrapperFile=<caminho>`.
3. Itens: `snmptrap[regexp]` e `snmptrap.fallback` (tipo *Log*, formato de data `yyyy-MM-ddThh:mm:ss`).
4. SNMPv2: `authCommunity log,execute,net <community>`. SNMPv3: `createUser -e <engineID> <securityName> SHA <authKey> AES <privKey>` e `authUser log,execute <securityName>`.
5. Teste com `snmptrap`. Rotação do arquivo é manual. *Log unmatched SNMP traps* em *Administration > General > Other*.

### 4.6 Templates oficiais (confirmados no manual)

| Equipamento | Template(s) listados |
| --- | --- |
| Cisco | *Cisco IOS by SNMP*, *Cisco IOS prior to 12.0_3_T by SNMP*, *Cisco IOS versions 12.0_3_T-12.2_3.5 by SNMP*, *Cisco Nexus 9000 Series by SNMP*, *Cisco ASAv by SNMP*, *Cisco UCS by SNMP* |
| FortiGate | *FortiGate by SNMP* (HOST-RESOURCES e FORTINET-FORTIGATE-MIB) |
| APC | *APC UPS by SNMP* (PowerNet-MIB; NMC), *APC UPS Galaxy 3500 by SNMP* |
| iDRAC | *Dell iDRAC by SNMP* (IDRAC-MIB-SMIv2) |
| Aruba | *Aruba CX 8300s by SNMP* **[8.0]** |
| Ubiquiti | *Ubiquiti AirOS by SNMP* (lista "Unifi" entre modelos conhecidos, apenas dispositivos AirOS wireless) |
| Genéricos | *Generic by SNMP*, *Network Generic Device by SNMP*, *HP Enterprise Switch by SNMP*, *HP iLO by SNMP* |

**Não confirmado no manual**: templates específicos para switches/controladora UniFi e para Aruba Instant ou outros modelos Aruba além do CX 8300s. Também não confirmados: macros específicas de cada template (ficam no README do template em git.zabbix.com, fora do espelho).

Padrões de design dos templates de rede: macros de usuário, LLD, dependência do template de ICMP Ping, OIDs (não MIBs), loopbacks filtrados, contadores de 64 bits e `{$IFCONTROL:"{#IFNAME}"}` para controle de trigger por interface. Recomenda-se atualizar a regex global `@Network interfaces for discovery`.

### 4.7 Validar

- `snmpwalk` do server/proxy (mesmo caminho de rede que o Zabbix usa).
- *Monitoring > Latest data* do host: itens SNMP com valores recentes; itens *Not supported* com "Timeout" indicam, segundo o manual, passphrase de privacidade errada (ver 4.2) ou tempo de sessão insuficiente.
- Interface SNMP do host (*Data collection > Hosts*): confira versão, credenciais e *Retries* antes de culpar o template.

**Fontes**: [SNMP](manual-oficial/config/items/itemtypes/snmp.md) · [SNMP traps](manual-oficial/config/items/itemtypes/snmptrap.md) · [OIDs especiais](manual-oficial/config/items/itemtypes/snmp/special_mibs.md) · [Índice dinâmico](manual-oficial/config/items/itemtypes/snmp/dynamicindex.md) · [MIBs](manual-oficial/config/items/itemtypes/snmp/mibs.md) · [Templates SNMP](manual-oficial/config/templates_out_of_the_box/snmp.md) · [Templates de rede](manual-oficial/config/templates_out_of_the_box/network_devices.md) · [Guia de switch](manual-oficial/installation/guides/more/monitor_switch.md) · [Pré-processamento](manual-oficial/config/items/preprocessing.md)

---

## 5. Itens avançados

### 5.1 HTTP agent

**Quando usar**: ler APIs REST/JSON/XML sem agente.

**Passo a passo**: *Data collection > Hosts* > *Items* > *Create item* > tipo *HTTP agent*. Campos: URL (até 2048), *Query fields*, *Request type* (GET/POST/PUT/HEAD), *Request body type* (raw/JSON/XML), *Headers*, *Required status codes*, *Follow redirects* (máx. 10), *Retrieve mode*, *Convert to JSON*, proxy HTTP, autenticação (Basic/NTLM/Kerberos/Digest), *SSL verify peer/host*, certificado/chave PEM, *Timeout* 1-600 s, *Enable trapping* e *Allowed hosts*.

**Exemplos do manual**: Elasticsearch (GET e POST com JSONPath `$.version.number`), Zabbix API (`apiinfo.version`), OpenWeatherMap (master + dependentes), NGINX status + regex.

**[8.0]** validação de JSON/XML do corpo removida; `{$TRAPPER.ALLOWED_HOSTS}` como padrão em *Allowed hosts* do trapping (vazio nega tudo); pollers via `StartHTTPAgentPollers`.

**Armadilhas**: `Allowed hosts` vazio nega tudo no 8.0; tipo de dado **JSON [8.0]** não pode ser usado diretamente em triggers, use itens dependentes.

### 5.2 Prometheus

Item HTTP agent mestre + dependentes com *Prometheus pattern* (deve ser o primeiro passo de pré-processamento para aproveitar o cache em massa) ou *Prometheus to JSON*; processamento de resultado: valor, label, sum, min, max, avg, count.

### 5.3 Script item (JavaScript)

Tipo *Script*: JS com objeto `HttpRequest`, parâmetros passados como JSON em `value`, log com `Zabbix.log(level, msg)`, *Timeout* 1-600 s. Use quando a coleta precisa de lógica (várias chamadas, parsing).

### 5.4 Itens calculados

- Tipo *Calculated*; fórmula com a mesma sintaxe das triggers, avaliada a cada *Update interval* pelos history pollers (`StartHistoryPollers=0` desativa).
- Agregações com `*_foreach`: `sum(last_foreach(/*/vfs.fs.size[/,total]?[group="MySQL Servers"]))`.
- Expressões não podem ser parâmetros de função.

### 5.5 Itens dependentes e pré-processamento

- Dependente: mesmo host/template do master; master de qualquer tipo; mesmo intervalo do master; apagar o master apaga os dependentes.
- Pré-processamento: lista de transformações em [Preprocessing](manual-oficial/config/items/preprocessing.md) (inclui JSONPath, regex, *Change per second*, *Discard unchanged with heartbeat*, JavaScript, Prometheus, SNMP). Passos de *throttling* são zerados ao reiniciar ou alterar o passo. *Custom on fail* define o que fazer em erro.

### 5.6 Trapper e `zabbix_sender`

```
zabbix_sender -z <server> -p 10051 -s "<nome técnico do host>" -k <chave> -o "<valor>"
```

- Item tipo *Zabbix trapper*; *Allowed hosts* usa `{$TRAPPER.ALLOWED_HOSTS}` (padrão no manual `127.0.0.1,::1`). Também há o método de API `history.push`.
- Após criar o item, aguarde até 60 s antes de enviar.

### 5.7 Telemetry query (novo)

**[8.0]** item que consulta dados de telemetria (traces, métricas, logs) no data source APM. Detalhes na [seção 10.5](#105-itens-de-consulta-de-telemetria-e-triggers).

### 5.8 Como validar

*Test* do item (botão no formulário) e *Monitoring > Latest data*. Para pré-processamento, use a aba de teste dos passos.

**Fontes**: [HTTP agent](manual-oficial/config/items/itemtypes/http.md) · [Prometheus](manual-oficial/config/items/itemtypes/http/prometheus.md) · [Script](manual-oficial/config/items/itemtypes/script.md) · [Calculated](manual-oficial/config/items/itemtypes/calculated.md) · [Dependent items](manual-oficial/config/items/itemtypes/dependent_items.md) · [Trapper](manual-oficial/config/items/itemtypes/trapper.md) · [Telemetry query](manual-oficial/config/items/itemtypes/telemetry_query.md) · [Pré-processamento](manual-oficial/config/items/preprocessing.md) · [JSONPath](manual-oficial/config/items/preprocessing/jsonpath_functionality.md)

---

## 6. Webhooks, media types, scripts globais e comandos remotos

### 6.1 Media type tipo webhook

**Quando usar**: notificar sistemas externos (Teams, Slack, Jira etc.) por HTTP com JavaScript.

**Passo a passo**

1. *Alerts > Media types* > *Create media type* > tipo *Webhook* (ou importe um media type oficial).
2. *Parameters*: URL padrão, `HTTPProxy`, `To` = `{ALERT.SENDTO}`, `Subject` = `{ALERT.SUBJECT}`, `Message` = `{ALERT.MESSAGE}`, mais os próprios.
3. *Script*: JS; entrada via `JSON.parse(value)`; deve terminar com `return`; use variáveis locais com `var`; *Timeout* 1-60 s (padrão 30). Opções *Process tags* e *Include event menu entry*.
4. Aba *Message templates*: obrigatória para cada tipo de evento. Aba *Options*: *Concurrent sessions*, *Attempts* (padrão 3, até 100), *Attempt interval*.
5. Botão *Test* no media type.
6. Associe ao usuário em *Users > Users > Media*. **Recomendação do manual**: usuário dedicado por webhook.
7. *Alerts > Actions*: crie a action; ações de eventos internos exigem *Custom message*.

Exemplos de script (Jira, Slack) em [Webhook examples](manual-oficial/config/notifications/media/webhook/webhook_examples.md).

### 6.2 Microsoft Teams e outras integrações

- **[8.0]** O manual indica o **MS Teams Workflow webhook** como integração recomendada; o webhook legado (Office 365 Connector) deixou de funcionar (aposentado em 2026-05-22). Se hoje existe notificação baseada no conector legado, ela precisa migrar.
- **Não confirmado no manual**: parâmetros, macros e passos de configuração do Teams Workflow webhook (o README fica em git.zabbix.com, fora do espelho). Obtenha o media type oficial no repositório do Zabbix e leia o README antes de importar.
- Slack, Telegram, Jira e outros aparecem na lista de integrações da página de webhook.

### 6.3 Actions: escalonamento

- Tipos de action: Trigger, Service, Discovery, Autoregistration, Internal.
- Escalonamento: passos mínimos de 60 s; *Pause operations for suppressed problems*; **[8.0]** *Pause operations for symptom problems* (relacionado a CEP/causa-sintoma).

### 6.4 Scripts globais

- *Alerts > Scripts* (somente Super admin). Escopo: *Action operation*, *Manual host action*, *Manual event action*. Tipos: URL, Webhook, Script, SSH, Telnet, IPMI.
- `{MANUALINPUT}` para entrada do usuário, *Confirmation text*, uso de macro functions para sanitizar entrada. Limites de saída (16 MB / 2 KB) descritos na página.
- Execução de scripts globais **no server** vem desabilitada por padrão (desde a 7.0); habilitação por `EnableGlobalScripts`.

### 6.5 Comandos remotos em actions

- Desabilitados por padrão. No agente: `AllowKey=system.run[<comando>,*]` ou `AllowKeyRegexp` (**[8.0]**); **evite `AllowKey=system.run[*]`**; o padrão do agente é `DenyKey=system.run[*]`.
- No proxy: `EnableRemoteCommands=1`.
- Comandos remotos executam **mesmo em manutenção**.
- Sugestões de `sudoers` e comandos IPMI na página.

### 6.6 Segurança (resumo)

- Trate scripts globais e comandos remotos como execução de código: mínimo privilégio, lista explícita de comandos, revisão humana.
- **[8.0]** acesso à API vem desabilitado por padrão em novas instalações; lista de permissão vazia nega tudo.

**Fontes**: [Media types](manual-oficial/config/notifications/media.md) · [Webhook](manual-oficial/config/notifications/media/webhook.md) · [Exemplos de webhook](manual-oficial/config/notifications/media/webhook/webhook_examples.md) · [Push](manual-oficial/config/notifications/media/push.md) · [Actions](manual-oficial/config/notifications/action.md) · [Operações](manual-oficial/config/notifications/action/operation.md) · [Comandos remotos](manual-oficial/config/notifications/action/operation/remote_command.md) · [Escalonamento](manual-oficial/config/notifications/action/escalations.md) · [Scripts globais](manual-oficial/web_interface/frontend_sections/alerts/scripts.md)

---

## 7. Processamento de eventos, CEP e manutenção

### 7.1 Tags

Tags são herdadas template, host, item/web scenario, trigger. São a base de correlação, condições de action, tags de problema de serviço e CEP. **[8.0]** eventos de recuperação fechados manualmente herdam tags da trigger.

### 7.2 Correlação por trigger

Na trigger: *PROBLEM event generation mode* = *Multiple*; *OK event closes* = *All problems if tag values match* (informe o nome da tag). Útil para fechar problemas de um mesmo recurso quando um OK chega.

### 7.3 Correlação global (descontinuada)

**[8.0]** *Global event correlation* está **descontinuada**; o manual recomenda CEP. Há dicas de segurança na página (uma regra mal feita pode fechar eventos indevidamente).

### 7.4 Supressão e causa/sintoma

- *Suppress* (indefinidamente ou até uma data) no reconhecimento do problema.
- Causa e sintoma: somente dois níveis; marcação manual com *Mark selected as symptoms* em *Monitoring > Problems*.

### 7.5 CEP - Complex event processing **[8.0]**

**Quando usar**: agrupar rajadas de alertas em causa/sintoma, mudar severidade/nome/tags de eventos, suprimir ou fechar eventos por regra.

**Onde configurar**: *Data collection > Event processing* > *Create complex event processing*.

**Estrutura de uma regra** (confirmada na página):

- **Janela de tempo** opcional: *None*, *Simple (multiple)*, *Simple (once)*, *Cause and symptom grouping* (tumbling: o primeiro evento é causa, os seguintes são sintomas; *Event count tag*, por exemplo `symptoms:2`), *Pattern match*.
- *Duration* (até 365 dias; sufixos de tempo e macros de usuário), *Capacity*, *Group by* (grupo de hosts, host, tag de evento).
- **Condições**: nome do evento, nome/valor de tag, severidade, grupo de hosts, host, período de tempo.
- **Operações** vinculadas a pontos de execução: *Event occurred*, *Event added to window*, *Event evicted*, *Event closed*, *Window closed*, *Pattern matched*.
- Operações: *Set name*, *Close*, *Discard* (só em *Event occurred*), *Set/Increase/Decrease severity*, *Suppress/Unsuppress*, *Clone first/last* (só em *Event evicted*/*Window closed*/*Pattern matched*; exige evento de origem resolvido ou trigger de múltiplos eventos), operações de tag (*Add*, *Set*, *Set value*, *Increase/Decrease value*, *Rename*, *Remove*), *Close window*.
- *Applies to*: *Current*, *Other* ou *All events*; condições de operação por tag, aberto/fechado, sintoma, primeiro/último na janela, suprimido, clonado.
- *Stop after this rule* e *Sort order* controlam a cadeia de regras.
- API: `ceprule.create/get/update/delete` e `ceprule.resettimewindows`.

**Exemplo mínimo conceitual** (síntese da página, sem valores do ambiente): regra com janela *Cause and symptom grouping* agrupando por host, duração curta, condição por tag de equipamento; resultado esperado: o primeiro problema vira causa e os seguintes viram sintomas com a tag de contagem. Teste primeiro em um grupo de hosts de teste.

**Validar**: *Monitoring > Problems* mostra a hierarquia causa/sintoma e as tags aplicadas.

**Não confirmado no manual**: o formato/API do script da janela *Pattern match* (o manual diz apenas que é JavaScript avaliado a cada segundo; sintaxe e objetos não são documentados).

**Armadilhas**: operações irreversíveis (*Close*, *Discard*) afetam eventos reais; teste com condição restrita; ordem e *Stop after this rule* mudam o resultado.

### 7.6 Dependências de triggers

Trigger dependente de outra (ex.: switch filho depende do pai) não gera problema enquanto a dependência estiver em problema. Em prototypes, só dependências dentro da mesma regra LLD ou triggers comuns. Veja [Dependências](manual-oficial/config/triggers/best_practices/dependencies.md).

### 7.7 Manutenção

- *Data collection > Maintenance*. Entidades: grupos de hosts, hosts, **[8.0]** triggers, nomes de evento e tags (manutenção sob demanda). Tipos: *With data collection* / *No data collection*; períodos única, diária, semanal, mensal; recalculada a cada minuto.
- **[8.0] sob demanda**: no menu do evento ou no formulário de atualização do problema: *Suppress host* / *trigger* / *by event name* / *by tags* (1 h por padrão; nome `Ad-hoc: <nome do evento>`).
- Armadilhas: comandos remotos continuam rodando em manutenção; períodos recorrentes usam o fuso do server; o estado *Approaching* foi renomeado para *Upcoming* **[8.0]**.

**Fontes**: [CEP](manual-oficial/events/complex_event_processing.md) · [Tags](manual-oficial/events/tagging.md) · [Correlação](manual-oficial/events/event_correlation.md) · [Correlação por trigger](manual-oficial/events/event_correlation/trigger.md) · [Correlação global](manual-oficial/events/event_correlation/global.md) · [Reconhecimento/supressão](manual-oficial/events/acknowledgment.md) · [Manutenção](manual-oficial/events/maintenance.md) · [Menu de evento](manual-oficial/web_interface/menu/event_menu.md) · [Causa/sintoma](manual-oficial/web_interface/frontend_sections/monitoring/problems/cause_and_symptom.md) · [Event processing (UI)](manual-oficial/web_interface/frontend_sections/data_collection/event_processing.md) · [API ceprule](manual-oficial/api/reference/ceprule.md)

---

## 8. Serviços e SLA

### 8.1 Árvore de serviços

- *Services > Services* (modo de edição). Cada serviço tem *Problem tags* (aplicadas **somente a serviços de nível mais baixo**; lógica AND; operadores *Equals*/*Contains*), *Status calculation rule* (*Most critical if all children have problems*, *Most critical of child services*, *Set status to OK*), regras adicionais (N, N%, peso W; só elevam severidade), regra de propagação (*As is*, *Increase/Decrease by 1-5*, *Ignore*, *Fixed*) e *Weight* (0-1.000.000).
- *Service tags* (diferentes das *problem tags*) mapeiam serviços para SLAs (lógica OR) e para actions de serviço.
- Exemplo oficial (cluster Zabbix, regra adicional N=2 Warning para Disaster): [exemplo](manual-oficial/it_services/example.md).

### 8.2 SLA

- *Services > SLA* > criar SLA: *SLO* em %, período (diário, semanal, mensal, trimestral, anual), fuso, agenda (24x7 ou personalizada), data efetiva, *service tags* (Equals/Contains), aba *Excluded downtimes*.
- Relatório em *Services > SLA report*: 20 períodos por padrão (máx. 100); SLI abaixo do SLO aparece em vermelho; duração negativa de problema não afeta o SLA. *Root cause* e macro `{SERVICE.ROOTCAUSE}` disponíveis. Widget *SLA report* no dashboard.

### 8.3 Passo a passo mínimo

1. Crie as tags nos itens/triggers dos recursos (ex.: `service=<nome>`; os nomes são seus).
2. Crie o serviço folha com *Problem tags* iguais a essas tags.
3. Crie serviços pai com regra de status e, se aplicável, pesos.
4. Crie o SLA com *service tags* que selecionem os serviços; ajuste agenda e *Excluded downtimes*.
5. Valide em *Services > SLA report*.

### 8.4 Como o cálculo funciona (e o que o manual não diz)

- Confirmado: o SLI é medido a partir do estado/downtime do serviço, respeitando agenda e *Excluded downtimes*; o status do pai depende da regra de status, regras adicionais, propagação e pesos.
- **Não confirmado no manual**: a fórmula exata do SLI e quais status contam como downtime.
- **Premissa da equipe, não confirmada no manual**: "o SLA é calculado pela união dos downtimes dos fatores filhos" (do contexto da equipe). O manual descreve regras de status do pai, não uma união explícita. Valide a premissa comparando o relatório com a árvore antes de assumi-la em contrato.

**Armadilhas**: *problem tags* só valem para folhas; tags pouco específicas (*Contains*) casam problemas demais; o efeito de alterar regras de status sobre períodos já calculados é **não confirmado no manual**.

**Fontes**: [Serviços](manual-oficial/it_services.md) · [Árvore de serviços](manual-oficial/it_services/service_tree.md) · [SLA](manual-oficial/it_services/sla.md) · [Exemplo](manual-oficial/it_services/example.md) · [Upgrade de serviços](manual-oficial/it_services/services_upgrade.md) · [UI Service](manual-oficial/web_interface/frontend_sections/services/service.md) · [UI SLA](manual-oficial/web_interface/frontend_sections/services/sla.md) · [SLA report](manual-oficial/web_interface/frontend_sections/services/sla_report.md) · [Widget SLA report](manual-oficial/web_interface/frontend_sections/dashboards/widgets/sla_report.md)

---

## 9. Visualização

### 9.1 Dashboards

- *Dashboards > All dashboards*: **[8.0]** *Export*/*Import* de dashboards (YAML padrão, também JSON/XML; `version: '8.0'`); regras de importação *Update existing*/*Create new*; referências ausentes são limpas.
- **[8.0]** widget *Scatter plot* (datasets por *Item patterns* ou *Item list*, funções de agregação; acima de 8 mil pontos exige ajuste de `memory_limit` do PHP).
- **[8.0]** *Top items* com agregação; *Geomap* com clustering; widget *Graph* com eixo Y invertido; tema *dark blue* e layout de tabela customizável.
- Widgets úteis ao NOC: *Problems*, *SLA report*, *Top hosts*, *Host navigator*, *Item navigator*, *Honeycomb*, *Gauge*, *Pie chart*, *Map*, *Web monitoring*.

### 9.2 Maps e graphs

- Mapas: visualização em *Monitoring > Maps*; criação, links e elementos descritos em [Maps](manual-oficial/config/visualization/maps.md) e [Configurar um mapa](manual-oficial/config/visualization/maps/map.md).
- Gráficos: simples, customizados e ad-hoc; protótipos de gráficos via LLD.

### 9.3 Geomap

Requer latitude/longitude no inventário do host; provedores de tile em *Administration > General > Geographical maps*.

### 9.4 Relatórios agendados

- Pré-requisitos: **Zabbix web service** + Google Chrome; no server `WebServiceURL` (`http[s]://host:port/report`, porta padrão 10053) e `StartReportWriters`.
- *Reports > Scheduled reports*; depende de permissão do perfil de usuário; usa o fuso do server.
- Validar: botão *Test* no formulário do relatório (envia o relatório de teste imediatamente ao usuário atual; não está disponível se o formulário foi aberto pelo menu de ação do dashboard).

**Fontes**: [Widgets](manual-oficial/web_interface/frontend_sections/dashboards/widgets_overview.md) · [Scatter plot](manual-oficial/web_interface/frontend_sections/dashboards/widgets/scatter_plot.md) · [Geomap](manual-oficial/web_interface/frontend_sections/dashboards/widgets/geomap.md) · [Export de dashboards](manual-oficial/config/xml_export_import/dashboards.md) · [Maps](manual-oficial/config/visualization/maps.md) · [Graphs](manual-oficial/config/visualization/graphs.md) · [Scheduled reports](manual-oficial/config/reports.md) · [Web service](manual-oficial/appendix/install/web_service.md)

---

## 10. APM / OpenTelemetry

**[8.0]** Recurso novo: receber traces, métricas e logs OTLP em um proxy Zabbix, guardar em ClickHouse e consultar pelo menu *APM* ou por itens.

### 10.1 Fluxo confirmado

```
Aplicação / OTel Collector --OTLP/gRPC--> Proxy Zabbix (APM collector) --> ClickHouse <-- Server/Frontend
```

- Só **OTLP/gRPC** (porta padrão 4317); **OTLP/HTTP não é aceito**. Somente o **proxy** recebe, nunca o server.
- Faixa de versão do ClickHouse e demais requisitos: [Requirements](manual-oficial/installation/requirements.md).

### 10.2 Pré-requisitos

- Proxy com suporte APM (`--with-apm` ao compilar; pacotes: RHEL 10 com EPEL+CRB, Debian 12+/Ubuntu 24.04+ já incluem).
- ClickHouse com banco `otel` criado pelo script `otel_all.sh -s http://127.0.0.1:8123 -d otel -u default -p <senha> -t 604800` (TTL padrão 31 dias) e usuário `zabbix` com `GRANT SELECT, INSERT ON otel.*`.
- Frontend com `php-curl`.

### 10.3 Passo a passo

1. Proxy (`zabbix_proxy.conf`): `StartAPMCollector=1`, `APMListenIP`, `APMListenPort` (4317); TLS opcional com `APMTLSCAFile`/`APMTLSCertFile`/`APMTLSKeyFile` (com CA definida, só conexões criptografadas).
2. *Administration > Proxies*: aba **APM**: *Data collection enabled*, *Max messages per second* (excedido = erro gRPC `UNAVAILABLE`), *Resource attributes* por categoria.
3. *Administration > General > APM* (até o 8.0.0: *Administration > Data source > APM*; **mudou no 8.0.1**): *Enable global data source* com tipo ClickHouse, URL, autenticação, banco e botão *Test*. Alternativas: `TelemetryProvider` no server/proxy ou `$TELEMETRY_PROVIDERS[]` no frontend.
4. Aponte o OTel Collector/aplicação para `proxy:4317` (OTLP/gRPC).

### 10.4 Menu APM

*APM > Traces*, *Metrics*, *Logs*: não exigem itens. Perfis de usuário controlam o menu; a aba *APM filter* em grupos de usuários restringe por resource attributes. **[8.0.1]** spans pais ausentes aparecem no trace.

### 10.5 Itens de consulta de telemetria e triggers

- Item tipo *Telemetry query*: *Category* (Traces/Metrics/Logs), *Metric points* (Sum/Gauge/Histogram/Exponential histogram), *Columns*, *Aggregated columns* (min/max/avg/count/sum/percentile com *Alias*), *Conditions*, *Type of calculation*, *Time shift*, *Lookback limit*, *Granularity*. Recomendação: *Update interval* = *Lookback limit* = *Granularity*. Exige `StartTelemetryQueryPollers`.
- Exemplo p95 do guia: Traces, percentil 95 de *Duration* com alias `p95`, condições `ServiceName` = `checkout` e `SpanKind` = `Server`; pré-processamento JSONPath `$..p95.max()` (custom on fail: discard) + multiplicador `1.0E-9`; falhas com `$..failed.sum()` (set value 0).
- Dica de trigger: `max(...,5m)>2 and nodata(...,5m)=0`.
- Monitorar o coletor: item interno `zabbix[apm,export]` com JSONPath `$.requests.dropped` + *Change per second*.
- Templates OTLP oficiais **[8.0]**: *Generic OpenTelemetry by OTLP*, *Envoy Proxy by OTLP*, *OpenRouter traces by OTLP*, *Proxmox VE by OTLP*.

### 10.6 Validar

*APM > Traces* mostra spans chegando; botão *Test* da fonte de dados; `zabbix[apm,export]` sem `dropped` crescente.

### 10.7 Armadilhas

Aplicação enviando OTLP/HTTP (não aceito); apontar para o server em vez do proxy; limite de mensagens por segundo; versão do ClickHouse fora da faixa suportada.

**Fontes**: [Guia OpenTelemetry](manual-oficial/installation/guides/more/monitor_opentelemetry.md) · [APM (UI)](manual-oficial/web_interface/frontend_sections/apm.md) · [Traces](manual-oficial/web_interface/frontend_sections/apm/traces.md) · [Metrics](manual-oficial/web_interface/frontend_sections/apm/metrics.md) · [Logs](manual-oficial/web_interface/frontend_sections/apm/logs.md) · [Telemetry query](manual-oficial/config/items/itemtypes/telemetry_query.md) · [Templates OTLP](manual-oficial/config/templates_out_of_the_box/otlp.md) · [Parâmetros do proxy](manual-oficial/concepts/proxy/proxy_params.md) · [Proxy distribuído](manual-oficial/concepts/proxy/distributed_monitoring.md) · [General](manual-oficial/web_interface/frontend_sections/administration/general.md) · [ClickHouse](manual-oficial/appendix/install/clickhouse_setup.md)

---

## 11. MCP server, app móvel/bridge adapter e ClickHouse

### 11.1 MCP server **[8.0]**

**O que é**: processo `zabbix_mcp_server` que expõe o Zabbix a clientes MCP (assistentes de IA) em HTTP *streamable*.

- Execução: `zabbix_mcp_server -c /etc/zabbix/zabbix_mcp_server.conf` (`-T` valida a configuração). Pacote `zabbix-mcp-server` ou compilação com `make`.
- Parâmetros obrigatórios: `FrontendURL`, `AllowedIP`. Endpoint: `https://<host>:<ListenPort>/mcp` com `Authorization: Bearer <token de API do Zabbix>`. Sem estado; usa as permissões do dono do token.
- Controles: `AllowTool`, `DenyTool`, `AllowToolRegexp`, `DenyToolRegexp`, `ToolPrefix`, `MaxResponseSize`, `TLSAccept` (`cert` ou `unencrypted` atrás de proxy reverso). A configuração entregue nega `item_get`, `lld_get`, `interface_get`, `macro_get`, `history_get`.
- Ferramentas de leitura: `hostgroup_get`, `templategroup_get`, `host_get`, `template_get`, `item_get`, `lld_get`, `interface_get`, `macro_get`, `problem_get`, `maintenance_get`, `history_get` (até 7 dias), `trigger_get`. De escrita: reconhecer/desreconhecer/fechar/anotar/mudar severidade/suprimir/dessuprimir problema, `maintenance_create`/`maintenance_update`.
- **Aprovação**: por *form elicitation* (válida por 5 minutos); **clientes sem elicitation aplicam as mudanças imediatamente**.
- Segurança (validação humana necessária): um token por agente, com privilégio mínimo e validade; macros secretas; não há rate limiting; só oficialmente compatível com a mesma versão do Zabbix. Lembrete **[8.0]**: o acesso à API vem desabilitado por padrão.

### 11.2 App móvel e bridge adapter **[8.0]**

- O app recebe notificações push via media type *Push notification*; o server precisa do **bridge adapter**, que se conecta pela internet a um Zabbix Bridge hospedado centralmente (TLS, porta 443; limite de 500 notificações push por dia). Parâmetros do server: `BridgeAdapterURL`, `EnableMobileDevices`.
- Config em `/etc/zabbix/zabbix_bridge_adapter.conf` (preserve o `DataDir`); `AllowedAPIMethods` (ex.: `settings.get` para nomes de severidade customizados, app >= 1.0.3). UI: *Users > Devices*.
- **Atenção**: dados de alertas saem da organização para o Bridge hospedado pelo Zabbix. Requer aprovação de segurança/jurídico antes de habilitar.

### 11.3 ClickHouse como backend de histórico **[8.0]**

- Server: `HistoryProvider=clickhouse;value_types="uint,dbl,str,log,text,json",url=http://localhost:8123,db=zabbix,username=zabbix,password=<senha>`; frontend: `$HISTORY_PROVIDERS[]`. Script de criação: `history_all.sh --user --password --db --server [--ttl]`.
- Limitações: **sem trends** no ClickHouse; o housekeeper não apaga; valores binários continuam no SQL; **não suportado para histórico de proxy**. Parâmetros antigos `HistoryStorage*` e `$HISTORY` estão descontinuados.
- Migração e dimensionamento: **não confirmado no manual** além da página citada.

**Fontes**: [MCP server](manual-oficial/concepts/mcp_server.md) · [Parâmetros MCP](manual-oficial/concepts/mcp_server/mcp_server_params.md) · [Ferramentas MCP](manual-oficial/concepts/mcp_server/tools.md) · [Bridge adapter](manual-oficial/concepts/bridge_adapter.md) · [Parâmetros do bridge](manual-oficial/concepts/bridge_adapter/bridge_adapter_params.md) · [Push notification](manual-oficial/config/notifications/media/push.md) · [ClickHouse](manual-oficial/appendix/install/clickhouse_setup.md)

---

## 12. VMware, Hyper-V, certificados TLS, logs, Docker e Kubernetes

### 12.1 VMware

- Coletores: `StartVMwareCollectors`; cache `VMwareCacheSize`, `VMwareFrequency`, `VMwarePerfFrequency`, `VMwareTimeout`; compilação com `--with-libcurl --with-libxml2`; vCenter mínimo 5.1; `vpxd.stats.maxQueryMetrics` >= 64.
- Templates e exemplo: [vmware](manual-oficial/config/templates_out_of_the_box/vmware.md), [exemplo](manual-oficial/vm_monitoring/example.md), chaves em [vmware_keys](manual-oficial/vm_monitoring/vmware_keys.md).

### 12.2 Hyper-V

**[8.0]** templates novos *Microsoft Hyper-V Failover Cluster by SSH* e *Standalone by SSH*. Detalhes de requisitos: **não confirmado no manual** neste guia (consulte o README do template).

### 12.3 Certificados TLS

- Agent 2 com plugin WebCertificate: chave `web.certificate.get[<site>]`; template *Website certificate by Zabbix agent 2* (e versão active); macros `{$CERT.WEBSITE.HOSTNAME}` e `{$CERT.WEBSITE.PORT}`. Guia: [monitor_certificate](manual-oficial/installation/guides/more/monitor_certificate.md).

### 12.4 Logs: `log`, `logrt` e `eventlog`

- `log[file,<regexp>,<encoding>,<maxlines>,<mode>,<output>,<maxdelay>,<options>,<persistent dir>]`, `logrt[...]`, `log.count[...]`; exigem **agente ativo**, tipo de informação *Log*, *Log time format*. Arquivos persistentes não valem para agent 2.
- Windows Event Log: `eventlog[name,<regexp>,<severity>,<source>,<eventid>,<maxlines>,<mode>]`. Exemplo do guia: `eventlog[Security,,,,4625,,skip]` com trigger `find(/MyWindowsHost/eventlog[Security,,,,4625,,skip],10m,"like","Logon failed")`.
- Validar: *Latest data* do item de log mostra as linhas; confira permissões do usuário do agente (ver [permissões Windows](manual-oficial/appendix/items/win_permissions.md)).

### 12.5 Docker, Podman e Kubernetes

- *Docker by Zabbix agent 2*; **[8.0]** templates *Podman*. Kubernetes: **[8.0]** *Kubernetes Cluster/Node by HTTP*; os templates Kubernetes antigos estão descontinuados. Detalhes internos: **não confirmado no manual**; veja [templates agent 2](manual-oficial/config/templates_out_of_the_box/zabbix_agent2.md) e [templates HTTP](manual-oficial/config/templates_out_of_the_box/http.md).

### 12.6 Windows/Linux por agente e ICMP

- Templates *Linux by Zabbix agent* (e *active*) e *Windows by Zabbix agent* (e *active*) constam na lista oficial ([templates de agente](manual-oficial/config/templates_out_of_the_box/zabbix_agent.md)). O agent 2 aceita todas as chaves do agente clássico, mais plugins ([comparação](manual-oficial/concepts/agent2/agent_comparison.md), [chaves Windows](manual-oficial/config/items/itemtypes/zabbix_agent/win_keys.md)). **Não existe template "Windows by Zabbix agent 2" listado no manual**; a compatibilidade do template de SO Windows com agent 2 é **não confirmada no manual** (as chaves compartilhadas são aceitas pelo agent 2).
- ICMP: chaves `icmpping`, `icmppingloss`, `icmppingretry`, `icmppingsec` ([Simple checks](manual-oficial/config/items/itemtypes/simple_checks.md)). Os templates de rede oficiais dependem do template de ICMP Ping.

**Fontes**: [Monitoramento VMware](manual-oficial/vm_monitoring.md) · [Templates VMware](manual-oficial/config/templates_out_of_the_box/vmware.md) · [Certificado](manual-oficial/installation/guides/more/monitor_certificate.md) · [Itens de log](manual-oficial/config/items/itemtypes/zabbix_agent/log_items.md) · [Guia eventlog](manual-oficial/installation/guides/more/monitor_windows_eventlog.md) · [Guia Windows](manual-oficial/installation/guides/more/monitor_windows.md) · [Templates agent 2](manual-oficial/config/templates_out_of_the_box/zabbix_agent2.md) · [Templates HTTP](manual-oficial/config/templates_out_of_the_box/http.md)

---

## 13. Templates oficiais, Host Wizard e export/import

### 13.1 Encontrar, importar e atualizar templates oficiais

- Lista oficial em [Templates out of the box](manual-oficial/config/templates_out_of_the_box.md) e subpáginas por categoria.
- **Templates não são atualizados automaticamente** com o upgrade do Zabbix. Opções do manual: importar um template individual do git.zabbix.com (branch `release/8.0`); vários de uma vez pelos pacotes `templates_bundles-8.0-{nginx|apache}.zip`; todos por `import_templates.sh` (usa `configuration.import` e **sobrescreve sem revisão**; exige validação humana e backup).
- *Data collection > Templates* > *Import*. Compare em teste e use as regras *Update existing*/*Create new*/*Delete missing* com cuidado.
- **Boa prática**: não edite o template oficial; clone-o ou use macros e *overrides* para personalizar, para que o upgrade futuro não perca ajustes (recomendação de processo; o manual descreve o risco de sobrescrita).

### 13.2 Host Wizard **[8.0]**

*Data collection > Hosts > Host Wizard*: escolhe o template, define o host, instrui a instalação do agente (com PSK), interface e macros. **[8.0]** compatível com todos os templates oficiais prontos; templates customizados precisam do elemento `wizard_ready` para aparecer.

### 13.3 Export/import para versionamento

- Formatos YAML (padrão), XML e JSON; `version: '8.0'`; `uuid` UUIDv4 de 32 caracteres hexadecimais sem hífens.
- A exportação **não inclui** entidades herdadas nem criadas por LLD; a importação para no primeiro erro; UTF-8. Regras: *Update existing*, *Create new*, *Delete missing*. Grupos de hosts/templates só por API.
- Fluxo sugerido: exportar templates/dashboards/media types para arquivos versionados (Git), revisar diffs e importar primeiro em ambiente de teste. Revise antes de commitar: macros com valores sensíveis não devem ir para o repositório.

**Fontes**: [Templates out of the box](manual-oficial/config/templates_out_of_the_box.md) · [Host wizard](manual-oficial/config/hosts/host_wizard.md) · [Export/import](manual-oficial/config/xml_export_import.md) · [Export de templates](manual-oficial/config/xml_export_import/templates.md) · [Export de hosts](manual-oficial/config/xml_export_import/hosts.md) · [Export de media types](manual-oficial/config/xml_export_import/media.md) · [Export de dashboards](manual-oficial/config/xml_export_import/dashboards.md)

---

## 13.4 Roteiros resumidos para os cenários prioritários

Checklists que só reúnem passos já descritos nas seções anteriores. Não assumem nada sobre o ambiente real.

### Equipamento de rede por SNMPv3 (Cisco, FortiGate, UniFi/Aruba, APC, iDRAC)

1. Confirme no equipamento o usuário SNMPv3, o *security level* e os protocolos de auth/priv (seção 4.2). Teste com `snmpwalk -v3 ...` a partir do server/proxy que fará a coleta.
2. Escolha o template oficial na tabela da seção 4.6; para UniFi e Aruba fora do CX 8300s, o manual não lista template específico (confirme alternativas como *Generic by SNMP* em teste).
3. Crie o host de teste com a interface SNMP v3; guarde passphrases em macros secretas (veja [Secret macros](manual-oficial/config/macros/secret_macros.md)).
4. Vincule o template; o template de ICMP Ping é dependência dos templates de rede.
5. Verifique LLD de interfaces (seção 1) e a regex global `@Network interfaces for discovery`.
6. Só então replique para os demais equipamentos (auto-registro não se aplica a SNMP; use network discovery, seção 2.1, ou cadastro por template/importação).

### Windows e Linux por agente

1. Instale o agente (o *Host Wizard*, seção 13.2, gera as instruções, incluindo PSK).
2. Prefira agente ativo com auto-registro e metadados (seção 2.2) para vincular *Linux by Zabbix agent active* ou *Windows by Zabbix agent active* conforme `system.uname`.
3. Lembre que no 8.0 os templates de SO usam `vfs.fs.get[short]` e exigem agente 8.0 ou superior (seção 1.8).
4. Logs e eventos: seção 12.4.

### ICMP

1. Chaves `icmpping`, `icmppingloss`, `icmppingretry`, `icmppingsec` (seção 12.6).
2. Use ICMP como base para dependências de triggers (seção 7.6), reduzindo alertas em cascata.

### Aplicação web interna

1. *Web scenario* (seção 3.1) com *Required string* e *Required status codes*.
2. Trigger sobre `web.test.fail[Scenario]`; tags na trigger para alimentar serviço e SLA (seções 7.1 e 8).

### Notificação no Microsoft Teams

1. Migrar/usar o *MS Teams Workflow webhook* (o legado foi aposentado, seção 6.2).
2. Criar usuário dedicado, associar o media type, criar a action com *Message templates* completos.
3. Testar com o botão *Test* do media type antes de ligar à action.

### SLA de serviço

1. Tags em triggers, serviço folha com *Problem tags*, serviços pai com regra de status, SLA com *service tags* (seção 8.3).
2. Confirmar em *Services > SLA report*.
3. Registrar formalmente a premissa de cálculo adotada pela equipe, que não está literalmente descrita no manual (seção 8.4).

### Antes de aplicar qualquer mudança em produção

- Fazer em host/template de teste; exportar a configuração atual (seção 13.3) como ponto de retorno.
- Usar *Test* (itens, media types, relatórios, regras LLD) antes de ativar.
- Para ações com efeito externo (comandos remotos, MCP com escrita, bridge adapter, importação em massa de templates), obter validação do responsável.

---

## 14. Lista consolidada "não confirmado no manual"

| Tema | O que falta |
| --- | --- |
| CEP *Pattern match* | sintaxe/API do script JavaScript |
| SLA | fórmula do SLI; quais status contam como downtime; premissa da equipe "união dos filhos" |
| Teams | parâmetros e passos do *MS Teams Workflow webhook* (README em git.zabbix.com) |
| Templates de rede | UniFi (switch/controladora), Aruba exceto CX 8300s; macros por template (FortiGate, Cisco, APC, iDRAC) |
| Windows | template de SO Windows específico para agent 2 |
| Hyper-V, Docker, Kubernetes | requisitos e funcionamento interno dos templates |
| Browser item | detalhes além de `browser.md` e do guia citado |
| ClickHouse | guia de migração e dimensionamento |
| SLA | comportamento histórico ao alterar regras de status |

---

*Gerado a partir do espelho local do manual oficial do Zabbix 8.0. Em caso de divergência entre este guia e o manual oficial, vale o manual oficial.*
