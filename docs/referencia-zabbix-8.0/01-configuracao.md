# Zabbix 8.0 - Guia de referência de configuração

Referência rápida para **configurar** o Zabbix 8.0.0 na Capricórnio Têxtil. Tudo o que está aqui foi extraído do espelho local do manual oficial (`manual-oficial/`). Onde o manual não confirma algo, está escrito **"não confirmado no manual"**.

Convenções:

- Termos da interface ficam em inglês e itálico, como no frontend: *Data collection > Hosts*.
- **[8.0]** marca o que é novo ou mudou no 8.0 (confirmado em [whatsnew](manual-oficial/whatsnew.md)).
- "Fato" = escrito no manual. "Recomendação" = sugestão deste guia, marcada como tal.
- Os links em **Fontes** apontam para o espelho (caminho relativo a este arquivo).
- Este guia não afirma nada sobre o estado do ambiente real (hosts, proxies, versões instaladas). Os exemplos de SNMPv3, agentes e Teams são ilustrativos.

## Sumário

1. [Modelo mental](#1-modelo-mental)
2. [Hosts e grupos de hosts](#2-hosts-e-grupos-de-hosts)
3. [Templates](#3-templates)
4. [Macros](#4-macros)
5. [Itens (coleta de dados)](#5-itens-coleta-de-dados)
6. [Triggers](#6-triggers)
7. [Notificações, ações e manutenção](#7-notificações-ações-e-manutenção)
8. [Proxies e grupos de proxy](#8-proxies-e-grupos-de-proxy)
9. [Agentes (agent e agent 2)](#9-agentes-agent-e-agent-2)
10. [Usuários, grupos, perfis e tokens de API](#10-usuários-grupos-perfis-e-tokens-de-api)
11. [Dashboards, mapas, relatórios, serviços e SLA](#11-dashboards-mapas-relatórios-serviços-e-sla)
12. [Checklists operacionais](#12-checklists-operacionais)
13. [Itens "não confirmado no manual"](#13-itens-não-confirmado-no-manual)

---

## 1. Modelo mental

**Objetivo.** Entender como as peças se encaixam antes de configurar qualquer coisa.

| Conceito | O que é | Onde se configura | Relação |
| --- | --- | --- | --- |
| *Host* | Entidade monitorada (equipamento, VM, serviço). Tem interfaces (Agent, SNMP, JMX, IPMI). | *Data collection > Hosts* | Pertence a 1 ou mais *host groups*; é monitorado pelo servidor, um proxy ou um grupo de proxy |
| *Host group* | Agrupador lógico de hosts. Base das permissões de usuário. | *Data collection > Host groups* | Só Super admin cria |
| *Template* | Conjunto reutilizável de itens, triggers, gráficos, dashboards, regras de descoberta, macros e tags. | *Data collection > Templates* | Vinculado a hosts (e a outros templates) |
| *Item* | Uma métrica coletada, identificada por tipo + chave. | No host ou no template | Gera valores (histórico/tendências) |
| *Trigger* | Expressão lógica avaliada sobre valores de itens. Estados Problem/OK. | No host ou no template | Gera eventos |
| *Tag* | Par nome/valor em templates, hosts, itens, triggers, eventos. | Aba *Tags* | Filtra ações, manutenção, permissões de usuário, serviços |
| *Macro* | Variável: `{$USUARIO}` (usuário), `{#LLD}` (descoberta), `{HOST.NAME}` etc. (embutidas). | Global, template, host | Precedência host > template > global |
| *Event / Problem* | Evento = mudança de estado de trigger (Problem ou OK) ou evento interno/descoberta. Problem = evento aberto. | *Monitoring > Problems* | Dispara ações |
| *Action* | Regra "se evento atende condições, então operações" (enviar mensagem, comando remoto). | *Alerts > Actions* | Usa *media types* e usuários |

Fluxo resumido: **coleta (item) → avaliação (trigger) → evento → ação (operações) → mídia (e-mail/webhook) → usuário**.

**Armadilhas**

- Template mal vinculado altera dezenas de hosts de uma vez (ver [seção 3](#3-templates)).
- Permissão é por *host group*/*template group*, não por host (ver [seção 10](#10-usuários-grupos-perfis-e-tokens-de-api)).
- Proxy coleta, mas **não** calcula triggers, não processa eventos e não envia alertas (o servidor faz isso).

**Fontes:** [Hosts](manual-oficial/config/hosts.md) · [Itens](manual-oficial/config/items.md) · [Triggers](manual-oficial/config/triggers.md) · [Eventos](manual-oficial/events.md) · [Tags de eventos](manual-oficial/events/tagging.md) · [Notificações](manual-oficial/config/notifications.md) · [Proxy](manual-oficial/concepts/proxy.md)

---

## 2. Hosts e grupos de hosts

**Objetivo.** Cadastrar equipamentos com interface correta, grupo correto e monitoramento por servidor/proxy.

### Passo a passo (host manual)

1. *Data collection > Hosts > Create host*.
2. Preencha *Host name* (nome técnico, único), *Templates*, *Host groups* (pelo menos um) e as *Interfaces*.
3. Em *Monitored by* escolha *Server*, *Proxy* ou *Proxy group*.
4. Abas opcionais: *Tags*, *Macros*, *Inventory*, *Encryption*, *Value mapping*, *IPMI*.
5. Marque *Enabled* e salve.

### Host Wizard [8.0]

1. *Data collection > Hosts > Host Wizard*.
2. Escolha o template, crie ou selecione o host e o grupo.
3. Etapa de instalação do agente (gera PSK), adição de interface, configuração de macros.
4. *Create* (ou *Update* ao editar host existente).

Fato: todos os templates prontos são compatíveis com o wizard; templates próprios só aparecem se o arquivo exportado tiver o elemento `wizard_ready` (opcionalmente `readme` e `config`). Hosts criados por descoberta não podem ser selecionados.

### Parâmetros que importam

| Campo | Observação confirmada |
| --- | --- |
| *Host name* | Deve ser igual ao `Hostname` do agente nos checks ativos. |
| *Visible name* | Nome exibido (opcional). |
| *Templates* | Ao remover: *Unlink* mantém as entidades; *Unlink and clear* apaga. |
| *Host groups* | Mínimo 1. Grupos aninhados com `/` (ex.: `Europe/Latvia`). |
| *Interfaces* | Agent (porta padrão 10050), SNMP (161), JMX (12345), IPMI (623). Manual recomenda *Connect to IP*. |
| *Monitored by* | *Server*, *Proxy* ou *Proxy group*. |
| *Encryption* | PSK ou certificado. A identidade PSK **não** é segredo. |
| *Inventory* | Modo *Manual*, *Automatic* ou desabilitado; itens podem popular campos (*Populates host inventory field*). Modo padrão em *Administration > General > Other*. |

### SNMP na interface do host [8.0]

- Campos de versão (SNMPv1/v2c/v3), *SNMP community* (padrão `{$SNMP_COMMUNITY}`, global = `public`), *Max repetition count* (padrão 10), *Use combined requests*.
- **[8.0]** Novo campo *Retries* (padrão 5; 0 desativa) em `walk[]`/`get[]`. *Retries* e *Max repetition count* aceitam macros de usuário (e macros LLD em protótipos de host).
- Parâmetros SNMPv3 em detalhe na [seção 5](#snmp-incluindo-snmpv3).

### Clonar e atualização em massa

- *Clone* mantém entidades de template como no template. Alterações feitas só no host **não** são clonadas.
- Atualização em massa: marque os hosts na lista e clique *Mass update*. Abas Host, IPMI, Tags, Macros, Inventory, Encryption, Value mapping.
  - Templates: *Link*, *Replace*, *Unlink* (+ *Clear when unlinking*).
  - Host groups: *Add*, *Replace*, *Remove*. Tags: *Add*, *Replace*, *Remove*.
  - Macros: *Add*, *Update*, *Remove*, *Remove all*, com opções *Update existing*, *Add missing*, *Except selected*.

### Grupos de hosts e permissões

- Só **Super admin** cria *host groups* (*Data collection > Host groups*).
- Subgrupo criado sob um pai existente herda as permissões do pai.
- Caixa *Apply permissions and tag filters to all subgroups* não é salva; sobrescreve permissões dos subgrupos e só se reverte manualmente.
- Não é possível excluir grupo que seja o único grupo de algum host.
- Permissões por grupo: ver [seção 10](#10-usuários-grupos-perfis-e-tokens-de-api).

### Armadilhas

- *Host name* diferente do `Hostname` do agente: checks ativos não chegam (ver [seção 9](#9-agentes-agent-e-agent-2)).
- Host Wizard em host existente: "PSK configuration will overwrite all existing encryption settings on the host".
- Mudar *Monitored by* para outro proxy sem conferir regras de firewall e `Server`/`ServerActive` do agente.
- Mass update de macros com *Remove all* apaga macros que o host tinha localmente.

**Fontes:** [Configurar host](manual-oficial/config/hosts/host.md) · [Host Wizard](manual-oficial/config/hosts/host_wizard.md) · [Host groups](manual-oficial/config/hosts/host_groups.md) · [Mass update](manual-oficial/config/hosts/hostupdate.md) · [Inventário](manual-oficial/config/hosts/inventory.md) · [SNMP](manual-oficial/config/items/itemtypes/snmp.md) · [whatsnew](manual-oficial/whatsnew.md)

---

## 3. Templates

**Objetivo.** Padronizar itens/triggers por tipo de equipamento e manter templates prontos atualizados.

### Passo a passo

1. Criar: *Data collection > Templates > Create template*. Campos: nome, nome visível, grupo de templates, descrição, tags, macros, e (opcional) *Vendor* e *Version* (formato `8.0-0`).
2. Vincular a host: *Data collection > Hosts >* host *> Templates*.
3. Aninhar: no template T3, vincule T1 e T2 (aba *Templates*). O host vinculado a T3 recebe tudo de T1, T2 e T3, inclusive os dashboards dos templates aninhados.
4. Copiar itens entre templates/hosts: ação *Copy* na lista de itens.

### Regras de herança e vínculo (fatos do manual)

| Regra | Detalhe |
| --- | --- |
| Unicidade | Itens: chave. Triggers: nome + expressão. Gráficos: nome + itens. |
| Conflito de chave | Vincular templates que compartilham a mesma chave de item **falha**. |
| Entidade já existente no host | Entidades idênticas existentes no host são **sobrescritas** (customização local perdida). |
| Itens sem interface (external, HTTP agent, simple check, SSH, telnet) | Não ganham interface depois. Desvincule (*Unlink*, não *Unlink and clear*) e vincule de novo. |
| *Unlink* | Mantém entidades (exceto dashboards); value maps e tags herdados são removidos. |
| *Unlink and clear* / *Delete and clear* | Apaga as entidades (e o histórico). |
| *Clone* de template | Inclui entidades herdadas e próprias. |
| Frequência de coleta | Templates prontos podem coletar com intervalos agressivos. Ajuste antes de produção. |

### Templates prontos úteis (confirmados na documentação)

| Template | Observação |
| --- | --- |
| *Linux by Zabbix agent* / *Linux by Zabbix agent active* | [Lista de templates de agente](manual-oficial/config/templates_out_of_the_box/zabbix_agent.md) |
| *Windows by Zabbix agent* / *Windows by Zabbix agent active* | idem |
| *ICMP Ping* | Todos os templates de dispositivos de rede dependem dele (manual de [dispositivos de rede](manual-oficial/config/templates_out_of_the_box/network_devices.md)) |
| *Generic by SNMP* | Listado em dispositivos de rede |
| *Cisco IOS by SNMP*, *FortiGate by SNMP*, *Aruba CX ... by SNMP* | Listados em dispositivos de rede |
| *Dell iDRAC by SNMP*, *APC Smart-UPS ... by SNMP* | Listados em [templates SNMP](manual-oficial/config/templates_out_of_the_box/snmp.md) |
| Template para UniFi | **Não confirmado no manual** (só consta *Ubiquiti AirOS by SNMP*, que é outra família) |
| *Zabbix proxy health*, *Remote Zabbix proxy health* | Ver [seção 8](#8-proxies-e-grupos-de-proxy) |

Dica do manual: ao importar templates novos de rede, considere atualizar a expressão regular global `@Network interfaces for discovery` para filtrar loopbacks e interfaces nulas (lista de padrões na página de dispositivos de rede).

### Atualização dos templates prontos (upgrade)

Fato: **o upgrade do Zabbix não atualiza templates automaticamente.** Atualização = importar.

1. Obter os templates do Git, ramo `release/8.0`, ou o zip de bundles (nginx/apache).
2. Importar pela interface (*Data collection > Templates > Import*, YAML um a um) ou usar o script `import_templates.sh`.
3. O script usa `configuration.import` (precisa de `curl` e `jq`) e **sobrescreve tudo sem revisão e sem desfazer**.
4. Media types webhook: importar em *Alerts > Media types* (`media_bundle-8.0-000.yaml`).

### Armadilhas

- Importar template pronto por cima de template **customizado** com o mesmo nome apaga a customização. Recomendação: faça export do template atual antes ([seção 12](#12-checklists-operacionais)) e mantenha customizações em template filho/separado.
- Importar com *Delete missing* remove itens que não estão no arquivo (perde histórico desses itens).
- Template customizado só funciona no Host Wizard com `wizard_ready` [8.0].

**Fontes:** [Template](manual-oficial/config/templates/template.md) · [Vincular](manual-oficial/config/templates/linking.md) · [Aninhar](manual-oficial/config/templates/nesting.md) · [Templates prontos e upgrade](manual-oficial/config/templates_out_of_the_box.md) · [Export/import](manual-oficial/config/xml_export_import.md)

---

## 4. Macros

**Objetivo.** Parametrizar limiares, portas, credenciais e janelas sem editar cada item.

### Tipos e sintaxe

| Tipo | Sintaxe | Onde |
| --- | --- | --- |
| Usuário | `{$NOME}` (A-Z, 0-9, `_`, `.`) | Global, template, host |
| Com contexto | `{$NOME:"estático"}` ou `{$NOME:regex:"..."}` | Idem |
| LLD | `{#NOME}` | Regras/protótipos de descoberta |
| Secreta | Valor mascarado (*Secret text*) ou *Vault secret* | Host/template/global |
| Embutida | `{HOST.NAME}`, `{TRIGGER.NAME}` etc. | Mensagens, expressões |

Passo a passo: macros de host em *Data collection > Hosts >* host *> Macros*; de template em *Data collection > Templates >* template *> Macros*; globais em *Administration > Macros*.

### Precedência (fato)

1. Host
2. Templates vinculados diretamente ao host (por ID de template)
3. Templates do nível seguinte (aninhados)
4. Global

Se duas macros com o mesmo nome estiverem em templates do **mesmo nível**, vale a do template de **menor ID** (risco de comportamento inesperado).

### Parâmetros e limites

| Item | Valor/regra |
| --- | --- |
| Tamanho do valor | até 2048 caracteres |
| Macro global alterada | força atualização incremental de configuração para **todos** os hosts. O manual prefere macros de host |
| Em expressões de trigger | Resolvem só como parâmetros/constantes |
| Macro secreta em trigger | **Não** pode ser usada em expressão de trigger |
| URL com macro secreta | Não funciona (é resolvida como `******`) |
| Exportação | Não inclui valores secretos |
| Vault | HashiCorp ou CyberArk; ajuste *Resolve secret vault macros by* em *Administration > General > Other*; comando `secrets_reload` |

Macros secretas ficam em claro (sem máscara) nos parâmetros de chave de item, comunidade SNMP, contexto/nome de segurança SNMPv3, passphrases de autenticação e privacidade e campos de HTTP agent.

### Contexto em limiares (exemplos do manual)

```
last(/host/vfs.fs.size[{#FSNAME},pfree])<{$LOW_SPACE_LIMIT:"{#FSNAME}"}
```
Fonte: [macros com contexto](manual-oficial/config/macros/user_macros_context.md). Se não houver macro com o contexto, vale a macro sem contexto. Não defina macros de contexto diferentes que casem com a mesma string.

```
last(/ca_001/system.cpu.load[,avg1])>{$MAX_CPULOAD}
nodata(/ca_001/agent.ping,{$INTERVAL})=1
```
Fonte: [macros de usuário](manual-oficial/config/macros/user_macros.md). Janela de trabalho do manual: `{$WORKING_HOURS}` = `1-5,09:00-18:00`.

### Macros LLD

- Usadas em protótipos (itens, triggers, hosts, gráficos). Aceitam funções, ex.: `net.if.in["{{#IFALIAS}.regsub(\"(.*)_([0-9]+)\", \1)}",bytes]` (página [macros LLD](manual-oficial/config/macros/lld_macros.md)).
- Em campos como intervalo de atualização, timeout, histórico e tendências, **uma única macro deve preencher o campo inteiro**.
- Protótipo de item sem parâmetros na chave: use `v_[{#MACRO}]`.

### Armadilhas

- Credenciais SNMPv3 em texto claro no host: use macro secreta (ou vault) e referencie a macro nos campos SNMPv3. Recomendação.
- Macro global usada em milhares de hosts: cada alteração recarrega configuração de todos.
- Macro secreta em trigger: não funciona, mova a lógica para macro não secreta.

**Fontes:** [Macros de usuário](manual-oficial/config/macros/user_macros.md) · [Contexto](manual-oficial/config/macros/user_macros_context.md) · [Secretas](manual-oficial/config/macros/secret_macros.md) · [LLD](manual-oficial/config/macros/lld_macros.md) · [Funções de macro](manual-oficial/config/macros/macro_functions.md) · [Macros suportadas por local](manual-oficial/appendix/macros/supported_by_location.md)

---

## 5. Itens (coleta de dados)

**Objetivo.** Criar métricas corretas, com tipo, intervalo, timeout e retenção adequados.

### Passo a passo

1. *Data collection > Hosts >* (coluna *Items*) *> Create item* (ou no template).
2. Defina *Name*, *Type*, *Key* (até 2048 caracteres), *Type of information* (inclui **JSON** [8.0] e *Binary*), *Units*, *Update interval*.
3. Use o botão **Test** antes de salvar (não disponível para agente ativo, trapper e dependente).
4. Salve; confira em *Monitoring > Latest data*.

### Parâmetros do formulário

| Campo | Regra confirmada |
| --- | --- |
| *Update interval* | Máximo 86400 s. |
| *Custom intervals* | *Flexible* (intervalo + período, ex.: `10` / `1-5,09:00-18:00`; `0` = não coletar) ou *Scheduling* (`md<f>wd<f>h<f>m<f>s<f>`, ex.: `m/5`, `wd1-5h9`). Na API usa-se `;` como separador. |
| *Timeout* | *Global* ou *Override* (1 a 600 s) por item. Ordem de precedência: item > proxy > global. |
| *History* | *Store up to* ou *Do not store*. Com 0, só itens dependentes e inventário; triggers **não** são avaliadas. |
| *Trends* | Idem; 0 = nenhuma. Agregadas e gravadas a cada hora. |
| *Value mapping* | Só exibição. O servidor substitui apenas em inventário e em macros como `{ITEM.LASTVALUE}`, `{EVENT.OPDATA}`. |
| *Populates host inventory field* | Preenche inventário. |
| *Enabled* | Liga/desliga. |

Recomendação do manual: histórico curto, tendências longas (exemplo: 14 dias de histórico / 5 anos de tendências).

Timeout por item: o `Timeout` do servidor/proxy não vale para os tipos com timeout flexível; configuração global em *Administration > General > Timeouts*. SNMP legado usa o `Timeout` do servidor/proxy. Em `icmpping*` o timeout está na própria chave. O timeout por item existia antes do 8.0 (não é novidade desta versão).

### Tipos de item: quando usar

| Tipo | Quando | Observação confirmada |
| --- | --- | --- |
| *Zabbix agent* (passivo) | Servidor/proxy pergunta ao agente | `StartAgentPollers` no servidor/proxy |
| *Zabbix agent (active)* | Agente pede lista e envia | Útil atrás de firewall; `Hostname` deve bater |
| *SNMP agent* | Rede, UPS, iDRAC | Ver subseção abaixo |
| *Simple check* | ICMP, TCP/UDP service | Ver subseção abaixo |
| *HTTP agent* | APIs REST, páginas | Ver subseção abaixo |
| *Script* | JavaScript com `HttpRequest` | Parâmetros; timeout 1 a 600 s |
| *Calculated* | Fórmula sobre outros itens | `function(/host/key,...)` ou `//key` para o host atual |
| *Dependent* | Extrai de item mestre via pré-processamento | Sem intervalo próprio; mestre e dependente no mesmo host/template |
| *Zabbix trapper* | Receber via `zabbix_sender` | *Allowed hosts* |
| *Zabbix internal* | Saúde do próprio Zabbix | Chaves `zabbix[...]` |
| *External check* | Script no servidor/proxy | `script[<p1>,...]`, diretório `ExternalScripts`, uso moderado |
| *SSH agent* | Comando via SSH | Bibliotecas libssh/libssh2; `SSHKeyLocation` |
| *JMX*, *ODBC*, *IPMI*, *telnet* | Só citados | [JMX](manual-oficial/config/items/itemtypes/jmx_monitoring.md) · [ODBC](manual-oficial/config/items/itemtypes/odbc_checks.md) · [IPMI](manual-oficial/config/items/itemtypes/ipmi.md) · [telnet](manual-oficial/config/items/itemtypes/telnet_checks.md) |

### SNMP (incluindo SNMPv3)

Fatos: SNMP sobre UDP; exige net-snmp; arquivos MIB são recomendados.

Formas de OID no item (recomendadas pelo manual: `walk[]` e `get[]`):

- `walk[OID1,OID2]`: assíncrono (GetBulk em v2/v3, GetNext em v1); saída como `snmpwalk -Oe -Ot -On`; costuma ser item mestre de itens dependentes e de LLD.
- `get[OID]`: um valor.
- OID legado: usa o `Timeout` do servidor/proxy.

Parâmetros SNMPv3 (na interface SNMP do host):

| Campo | Valores / regra |
| --- | --- |
| *Context name* | Opcional; aceita macro de usuário |
| *Security name* | Aceita macro de usuário |
| *Security level* | `noAuthNoPriv`, `AuthNoPriv`, `AuthPriv` |
| *Authentication protocol* | MD5, SHA1; SHA224 a SHA512 exigem net-snmp 5.8 ou superior |
| *Authentication passphrase* | Aceita macro (use secreta) |
| *Privacy protocol* | DES, AES128, AES192, AES256, AES192C, AES256C. AES192 em diante exige net-snmp compilado com `--enable-blumenthal-aes`. DES foi removido do net-snmp do RHEL 9 |
| *Privacy passphrase* | Aceita macro (use secreta) |

Outras regras do manual:

- Passphrase de privacidade errada gera **erro de timeout** (e não erro de autenticação).
- O *Engine ID* deve ser único por dispositivo. Alguns equipamentos não persistem `engineBoots`; nesse caso use `-R snmp_cache_reload`.
- **[8.0]** O servidor faz cache e reutilização do EngineID SNMPv3.
- Concorrência máxima 1000 (`MaxConcurrentChecksPerPoller`); pollers: `StartSNMPPollers`.
- Timeout é definido por sessão: 5 tentativas x 3 s dão cerca de 18 s.
- Contadores de tráfego precisam do passo de pré-processamento *Change per second*.
- *Use combined requests*: desative se houver picos de carga; ver também `UnavailableDelay`.

Exemplos do manual ([SNMP](manual-oficial/config/items/itemtypes/snmp.md)):

```
snmpwalk -v 2c -c public <IP do host> .
```
Item de uptime: OID `MIB::sysUpTime.0`, tipo *Float*, unidade `uptime`, pré-processamento *Custom multiplier* 0.01.

Dispositivos do ambiente (Cisco, FortiGate, UniFi/Aruba, APC, iDRAC): o manual lista templates *by SNMP* para Cisco IOS, FortiGate, Aruba CX, Dell iDRAC e APC Smart-UPS. **Detalhes por fabricante (MIBs, OIDs, configuração de usuário SNMPv3 no equipamento) não confirmados no manual.** Consulte o README de cada template (link externo na documentação).

### ICMP e simple checks (ping em massa)

Chaves confirmadas:

```
icmpping[<target>,<packets>,<interval>,<size>,<timeout>,<options>]
icmppingloss[...]
icmppingsec[... <mode> ...]
icmppingretry[<target>,<retries>,<backoff>,<size>,<timeout>,<options>]
net.tcp.service[service,<ip>,<port>]
```
Fonte: [simple checks](manual-oficial/config/items/itemtypes/simple_checks.md). Exemplo do manual: `icmpping[,4]`.

| Ponto | Regra |
| --- | --- |
| Dependência | `fping` externo. Defina `FpingLocation`/`Fping6Location` (padrão do proxy `/usr/sbin/fping`, dono root e SUID) |
| Padrões | pacotes 3 (1 a 10000), intervalo 1000 ms, tamanho 56/68 bytes (24 a 65507) |
| Paralelismo | IPs com os mesmos parâmetros de chave são checados em paralelo numa única execução do fping |
| Timeout | O timeout flexível por item **não** vale para `icmpping*` (vai na chave) |
| Pollers | `StartPingers` (proxy: padrão 1) |

Para ICMP em massa: use o mesmo conjunto de parâmetros de chave em todos os hosts (por template) para que o Zabbix agrupe as execuções do fping. Recomendação derivada do comportamento acima. `StartPingers` ideal: não confirmado no manual.

### HTTP agent

- Campos: *URL* (até 2048), *Query fields*, *Request type*, *Request body type*, *Headers*, *Required status codes*, *Follow redirects* (máx. 10), *Retrieve mode*, *Convert to JSON*, *HTTP proxy*, autenticação (Basic, NTLM, Kerberos, Digest), *SSL verify peer/host*, certificados, *Timeout* (1 a 600), *Enable trapping*, *Allowed hosts*.
- Pollers: `StartHTTPAgentPollers`.
- **Não** coloque credenciais na URL.
- Padrão: item HTTP mestre + dependentes com *JSONPath* (ex.: `$.version.number`).
- **[8.0]** *Allowed hosts* (trapper e HTTP agent com trapping) agora vem como `{$TRAPPER.ALLOWED_HOSTS}` (padrão `127.0.0.1,::1`); vazio = nega todos.

### Calculated, dependent, trapper, script, external

Exemplos do manual (página [calculated](manual-oficial/config/items/itemtypes/calculated.md)):

```
100*last(//vfs.fs.size[/,free])/last(//vfs.fs.size[/,total])
avg(last_foreach(/*/system.cpu.load[,avg1]?[group="MySQL Servers"]))
```

- Calculated usa os *history pollers* (`StartHistoryPollers` = 0 desativa); coleta no intervalo do item; macros só como parâmetro.
- Trapper: `zabbix_sender -z <IP do servidor> -p 10051 -s "Novo host" -k trap -o "valor"`. Use o nome técnico do host. Pode levar até 60 s para a configuração chegar ao cache. Também há `history.push` na API.
- External: não abuse (custo por execução). Exemplo: `check_oracle.sh["-h","{HOST.CONN}"]`. Limite de retorno 16 MB.

### Pré-processamento

Aba *Preprocessing* do item. Passos principais confirmados:

| Grupo | Passos |
| --- | --- |
| Texto | *Regular expression*, *Replace*, *Trim* |
| Estruturados | *XML XPath*, *JSON Path*, *CSV to JSON*, *XML to JSON* |
| SNMP | *SNMP walk value*, *SNMP walk to JSON*, *SNMP get value* |
| Aritmética | *Custom multiplier*, *Simple change*, *Change per second* |
| Conversão | *Boolean/Octal/Hex to decimal* |
| Validação | *In range*, *Matches regular expression*, *Does not match regular expression*, *Check for error in JSON/XML/regex*, *Check for not supported value* |
| Controle | *Discard unchanged* (com heartbeat opcional) |
| Outros | *JavaScript*, *Prometheus pattern*, *Prometheus to JSON* |

Regras:

- *Change per second*: apenas um passo de variação por item; valor negativo é descartado; trata virada de contador de 32 bits.
- *Custom on fail*: *Discard value*, *Set value to*, *Set error to*. Passo com falha deixa o item não suportado, salvo tratamento em *Custom on fail*.
- Reiniciar o servidor ou alterar o passo zera o "valor anterior".
- *SNMP walk value* aceita formatação: *Unchanged*, *UTF-8 from hex-STRING*, *MAC from hex-STRING*, *Integer from BITS*.
- Macros são aceitas nos parâmetros dos passos.

JavaScript (página [javascript](manual-oficial/config/items/preprocessing/javascript.md)): corpo de função com parâmetro `value` (string); `return null` descarta o valor; `throw` gera erro; timeout de 10 s; heap de 512 MB; use `var`. Exemplos:

```javascript
return (value - 32) * 5 / 9
```
```javascript
var threshold = '{$THRESHOLD}';
return (!isNaN(threshold) && value > threshold) ? threshold : value;
```
[8.0] Os protótipos embutidos do JavaScript são somente leitura.

### Executar agora, não suportado e fila

- *Execute now* (*Check now*): só tipos passivos; disponível em *Monitoring > Latest data*, listas de itens/descoberta e menu do item. Não atualiza o cache de configuração (ver `CacheUpdateFrequency`). Para item novo, prefira **Test**. Exige permissão de leitura e escrita ou ação de função "Invoke Execute now on read-only hosts".
- Item *unsupported*: é rechecado no intervalo de atualização. Diagnóstico completo: **fora do escopo deste guia**. Veja [fila](manual-oficial/config/items/queue.md) e *Administration > Queue*. Há como notificar por evento interno ([receber notificação de item não suportado](manual-oficial/config/notifications/unsupported_item.md)).
- **[8.0]** Item JSON (limite de 128 MiB) não vale para itens calculados e **não pode ser usado em triggers**: use itens dependentes para extrair o campo.

### Value mapping

*Data collection > Hosts/Templates >* entidade *> Value mapping*. Tipos: igual a, maior ou igual, menor ou igual, intervalo, regexp, padrão (*default*). Não há herança de value maps entre templates. Entram na exportação do host/template.

### Armadilhas

- Intervalo curto demais + milhares de hosts = fila e carga de pollers.
- `History = 0` num item usado em trigger: a trigger nunca avalia.
- SNMPv3 com passphrase de privacidade errada aparece como timeout, não como falha de autenticação.
- Valor mapeado não aparece em expressões de trigger (mapeamento é só exibição).

**Fontes:** [Item](manual-oficial/config/items/item.md) · [Intervalos personalizados](manual-oficial/config/items/item/custom_intervals.md) · [Histórico e tendências](manual-oficial/config/items/history_and_trends.md) · [Execute now](manual-oficial/config/items/check_now.md) · [Mapeamento de valores](manual-oficial/config/items/mapping.md) · [Pré-processamento](manual-oficial/config/items/preprocessing.md) · [Fila](manual-oficial/config/items/queue.md) · [SNMP](manual-oficial/config/items/itemtypes/snmp.md) · [Simple checks](manual-oficial/config/items/itemtypes/simple_checks.md) · [HTTP](manual-oficial/config/items/itemtypes/http.md) · [Trapper](manual-oficial/config/items/itemtypes/trapper.md) · [Dependentes](manual-oficial/config/items/itemtypes/dependent_items.md) · [Calculated](manual-oficial/config/items/itemtypes/calculated.md) · [Script](manual-oficial/config/items/itemtypes/script.md) · [External](manual-oficial/config/items/itemtypes/external.md) · [SSH](manual-oficial/config/items/itemtypes/ssh_checks.md) · [Internal](manual-oficial/config/items/itemtypes/internal.md) · [Agente Zabbix](manual-oficial/config/items/itemtypes/zabbix_agent.md)

---

## 6. Triggers

**Objetivo.** Transformar métricas em problemas confiáveis, sem ruído.

### Passo a passo

1. *Data collection > Hosts >* (coluna *Triggers*) *> Create trigger* (ou no template).
2. Preencha *Name*, *Severity*, *Expression* (use o *Expression constructor* e o botão de teste).
3. Opcionais: *Event name*, *Operational data*, recuperação, tags e dependências.

### Sintaxe da expressão

```
função(/host/chave,período)operador constante
```

- `#N` = últimas N medições; sem `#` = período de tempo (ex.: `5m`). Deslocamento de tempo: `1h:now-1d`.
- Exemplo do manual: `avg(/Cisco IOS SNMPv2/sensor.temp.value[ciscoEnvMonTemperatureValue.{#SNMPINDEX}],5m)>{$TEMP_WARN}`.
- Frequência de cálculo: a cada novo valor; a cada 30 s para funções de data/hora e `nodata()`; funções de tendência são agendadas.

Funções mais usadas (todas confirmadas em [funções de histórico](manual-oficial/config/triggers/expression/history.md)): `last`, `avg`, `min`, `max`, `count` (operadores `eq`, `ne`, `gt`, `ge`, `lt`, `le`, `like`, `bitand`, `regexp`, `iregexp`), `change`, `find`, `percentile`, `rate`, `nodata`.

### Parâmetros do formulário

| Campo | Regra confirmada |
| --- | --- |
| *Severity* | Not classified, Information, Warning, Average, High, Disaster. Nomes/cores em *Administration > General > Trigger displaying options*. |
| *Event name* | Texto do problema (aceita macros). |
| *Operational data* | Até **2048** caracteres [8.0] (antes 255). Mostra valores atuais junto ao problema. |
| *OK event generation* | *Expression*, *Recovery expression* ou *None*. |
| *PROBLEM event generation mode* | *Single* ou *Multiple*. |
| *OK event closes* | Todos os problemas ou os com tag correspondente (*Tag for matching*). |
| *Allow manual close* | Necessário para fechar problema manualmente. |
| *Tags* / *Dependencies* | Abas próprias. |

### Recuperação e histerese

- Histerese (exemplo do manual): problema `last(/server/temp)>20`, recuperação `last(/server/temp)<=15`.
- `{TRIGGER.VALUE}` é inútil numa expressão de recuperação.
- **[8.0]** A expressão de recuperação passa a ser avaliada também para eventos que não são problema (nota de upgrade).

### `nodata()`

```
nodata(/host/agent.ping,5m)=1
```
Fonte: [funções de histórico](manual-oficial/config/triggers/expression/history.md). Regras: mínimo 30 s; modo `"strict"` disponível; sensível à disponibilidade do proxy. O manual do item `agent.ping` diz: use `nodata()` para detectar indisponibilidade.

### Dependências e boas práticas

- Trigger dependente não é reavaliada enquanto a trigger pai está em PROBLEM. Host pode depender de trigger de template; **template não pode depender de trigger de host**.
- Boas práticas do manual: use `avg`/`min`/`max` e percentil em vez de `last` isolado, aplique histerese, use dependências, escolha a severidade com critério e use manutenção.
- Tags de trigger (e herdadas de template/host/item) alimentam ações, manutenção por tag, filtros de usuário e serviços.

### Armadilhas

- Trigger sobre item com `History = 0`.
- Macro secreta na expressão (não funciona).
- Item JSON em trigger não funciona [8.0].
- `nodata()` curto demais com proxy instável gera falsos positivos.

**Fontes:** [Triggers](manual-oficial/config/triggers.md) · [Configurar trigger](manual-oficial/config/triggers/trigger.md) · [Expressões](manual-oficial/config/triggers/expression.md) · [Exemplos](manual-oficial/config/triggers/trigger_examples.md) · [Boas práticas](manual-oficial/config/triggers/best_practices.md) · [Dependências](manual-oficial/config/triggers/best_practices/dependencies.md) · [Severidade](manual-oficial/config/triggers/best_practices/severity.md) · [Fechar manualmente](manual-oficial/events/manual_close.md)

---

## 7. Notificações, ações e manutenção

**Objetivo.** Fazer o evento certo chegar à pessoa certa, no canal certo, e silenciar o que for planejado.

### 7.1 Media types

Caminho: *Alerts > Media types*. Tipos: *Email*, *Push notification*, *SMS*, *Script*, *Webhook*.

- *Message templates* são obrigatórios (também em webhook).
- Aba *Options*: *Concurrent sessions*, *Attempts* (padrão 3), *Attempt interval*. Botão **Test**.
- **E-mail**: provedor *Generic SMTP*, *Gmail*, *Gmail relay*, *Office365*, *Office365 relay*; segurança *None*/*STARTTLS*/*SSL-TLS*; autenticação *None*, *Username and password* ou *OAuth*; formato HTML ou texto. A senha é exportada em claro: use a macro `{$EMAIL_SMTP_PASSWORD}`.
- **Webhook**: importar o YAML de `templates/media` e seguir o README. Parâmetros típicos: `URL`, `HTTPProxy`, `To`, `Subject`, `Message`. Script em JavaScript; timeout de 1 a 60 s (padrão 30 s). Recomenda-se um usuário dedicado por webhook. Ações de evento interno exigem *Custom message*.
- **Microsoft Teams [8.0]**: o *MS Teams Workflow webhook* é a integração recomendada. O antigo webhook (Office 365 Connector) deixou de funcionar (desativação em 22/05/2026), então configurações antigas precisam migrar. Detalhes dos parâmetros do Workflow ficam no README externo do template, **não confirmado no manual**.
- **[8.0]** Webhooks e templates HTTP verificam TLS por padrão (macro `{$HTTP.TLS.VERIFY}`: `none`, `peer`, `full`). Media types **não** são atualizados automaticamente no upgrade.
- **[8.0]** Existe tipo *Push* (notificação do app móvel).

### 7.2 Usuários e mídia

*Users > Users >* usuário *> Media* (ou *User settings > Notifications*). Campos: *Type*, *Send to*, *When active* (ex.: `1-5,09:00-18:00`), *Use if severity*, *Status*. Marque *Not classified* para receber eventos que não são de trigger. O destinatário precisa de, no mínimo, permissão de leitura ao host.

### 7.3 Ações

Caminho: *Alerts > Actions*. Fontes de evento: *Trigger*, *Service*, *Discovery*, *Autoregistration*, *Internal*. *Type of calculation*: *And*, *Or*, *And/Or*, *Custom expression*.

Condições de trigger confirmadas: *Host group*, *Template*, *Host*, *Tag name*, *Tag value*, *Trigger*, *Event name*, *Trigger severity*, *Time period*, *Problem is suppressed*.

- Comparações diferenciam maiúsculas de minúsculas. Grupo pai inclui grupos aninhados. Não use *And* entre várias triggers.
- **[8.0]** Nova condição *Proxy group* para ações de descoberta/autorregistro (valor 29 na API).

### 7.4 Operações, escalonamento e recuperação

| Elemento | Regra confirmada |
| --- | --- |
| *Default operation step duration* | 60 s a 1 semana (mínimo de passo 60 s) |
| Passos | *Steps From/To*; passo 1 é imediato |
| Operações | *Send message* (usuários, grupos, *media type*, *Custom message*), comando remoto |
| Condições da operação | Problema reconhecido ou não |
| Opções | *Pause operations for symptom problems*, *Pause operations for suppressed problems*, *Notify about canceled escalations* |
| Recuperação | *Send message*, *Notify all involved*, comando remoto. Sem escalonamento |
| Atualização (*Update operations*) | Mesmos parâmetros. Quem atualiza não é notificado da própria atualização |

Exemplo de escalonamento (adaptado da lógica das páginas de [escalonamento](manual-oficial/config/notifications/action/escalations.md)): passo 1 notifica a equipe de monitoramento imediatamente; passo 2 (após o intervalo) notifica o gestor se o problema continuar. Macro `{ESC.HISTORY}` lista o histórico. Rastreamento do envio: *Monitoring > Problems* (coluna *Actions*) e *Reports > Action log*.

### 7.5 Mensagens com macros

Exemplos do manual ([macros em operações](manual-oficial/config/notifications/action/operation/macros.md)):

```
Problem: {TRIGGER.NAME}
{?last(/{HOST.HOST}/{ITEM.KEY})}
{EVENT.OPDATA}
```
Macros de recuperação: `{EVENT.RECOVERY.*}`. Lista completa: [macros por local](manual-oficial/appendix/macros/supported_by_location.md).

### 7.6 Silenciar por tags, manutenção e supressão

| Mecanismo | Como | Observações |
| --- | --- | --- |
| Condição de ação por tag | *Tag name*/*Tag value* na ação | Evita notificar certos problemas |
| Manutenção | *Data collection > Maintenance* | Entidades: *host groups*, hosts, triggers, nomes de evento, tags. *With data collection* ou *No data collection*. Triggers, nomes de evento e tags só com coleta de dados |
| Períodos | *One time*, *Daily*, *Weekly*, *Monthly* | Recorrente usa o fuso do **servidor**; o servidor precisa estar em execução; o proxy não conhece a manutenção |
| Manutenção sob demanda [8.0] | Menu do evento (*Monitoring > Problems*): *Suppress host/trigger/by event name/by tags*; ou *Suppress trigger* no formulário de atualização de problema | Cria manutenção `Ad-hoc: <nome do evento>`. Padrão de 1 h, configurável em preferências do usuário |
| Supressão de problema | Atualização de problema: *Suppress* (*Indefinitely* ou *Until*, ex.: `now+1d`, `now/w`) | Pausa operações de ação como na manutenção |

Fatos relevantes: notificações de recuperação **não** são enviadas se o problema começou durante a manutenção; após manutenção sem coleta, `nodata()` não dispara antes da próxima coleta; mudanças dependem de sincronização do cache de configuração. [8.0] O estado de manutenção "Approaching" foi renomeado para "Upcoming".

### 7.7 Eventos: outras novidades [8.0]

- Processamento complexo de eventos (CEP): [página](manual-oficial/events/complex_event_processing.md). Correlação de eventos está marcada como *deprecated* ([correlação](manual-oficial/events/event_correlation.md)).
- Eventos de recuperação por fechamento manual herdam as tags da trigger.

### Armadilhas

- Webhook do Teams antigo não funciona mais; migre para o Workflow.
- Mensagens de recuperação não saem se o problema nasceu em manutenção.
- Usuário sem permissão de leitura ao host não recebe a mensagem.
- Ação de evento interno sem *Custom message* não envia.
- Importar o media type novo não substitui automaticamente os que já estão em uso.

**Fontes:** [Media types](manual-oficial/config/notifications/media.md) · [E-mail](manual-oficial/config/notifications/media/email.md) · [Webhook](manual-oficial/config/notifications/media/webhook.md) · [Exemplos de webhook](manual-oficial/config/notifications/media/webhook/webhook_examples.md) · [Ações](manual-oficial/config/notifications/action.md) · [Condições](manual-oficial/config/notifications/action/conditions.md) · [Operações](manual-oficial/config/notifications/action/operation.md) · [Escalonamento](manual-oficial/config/notifications/action/escalations.md) · [Recuperação](manual-oficial/config/notifications/action/recovery_operations.md) · [Atualização](manual-oficial/config/notifications/action/update_operations.md) · [Manutenção](manual-oficial/events/maintenance.md) · [Reconhecimento e supressão](manual-oficial/events/acknowledgment.md) · [Menu de evento](manual-oficial/web_interface/menu/event_menu.md) · [Tags de eventos](manual-oficial/events/tagging.md)

---

## 8. Proxies e grupos de proxy

**Objetivo.** Distribuir a coleta por site e manter o monitoramento mesmo com falha de um proxy.

### Passo a passo

1. *Administration > Proxies > Create proxy*.
2. *Proxy name* = `Hostname` do proxy (arquivo de configuração). Escolha *Proxy mode*: *Active* ou *Passive*.
   - Ativo: informe *Proxy address* (endereços permitidos para conexão).
   - Passivo: informe a *Interface* (endereço e porta).
3. Abas *Encryption* e *Timeouts* (timeout por tipo de item, que sobrescreve o global; desabilitado se versões maiores de servidor e proxy diferem). Aba *APM* é de recurso fora do escopo.
4. Associe os hosts: *Monitored by* = *Proxy* (ou *Proxy group*).
5. Botão *Refresh configuration* na lista força sincronização.

### Grupos de proxy

- *Administration > Proxy groups*. Campos: *Failover period* (padrão 1 m, faixa 10 s a 15 m) e *Minimum number of proxies* (padrão 1).
- Rebalanceamento após 10x o período de failover.
- Requer proxies 7.0+ com versão igual à do servidor.
- Agente passivo: `Server` deve listar **todos** os proxies do grupo. Agente ativo: `ServerActive` deve listar todos. O firewall deve permitir o agente chegar a todos.
- **Traps SNMP não são suportados** por proxies de um grupo.
- Scripts de *external check* e configuração ODBC devem ser idênticos em todos os proxies do grupo.
- Autorregistro: host entra em grupo de proxy; descoberta de rede: host fica com proxy individual.

### Parâmetros do proxy que importam

| Parâmetro | Padrão / regra |
| --- | --- |
| `ProxyMode` | 0 = ativo (padrão), 1 = passivo |
| `Server` | Ativo: endereço(s) do servidor (`;` para cluster). Passivo: IPs autorizados |
| `Hostname` | Deve bater com *Proxy name* |
| `ProxyOfflineBuffer` | 1 h (1 a 720) |
| `ProxyLocalBuffer` | 0 |
| `DataSenderFrequency` | 1 s |
| `ProxyConfigFrequency` | 10 s (no servidor para passivo, no proxy para ativo). `ConfigFrequency` está *deprecated*: se ambos definidos, o proxy não inicia |
| `Timeout` | Ver arquivo de parâmetros |
| `StartPollers` / `StartPingers` / `StartSNMPPollers` / `StartAgentPollers` / `StartHTTPAgentPollers` | 5 / 1 / 1 / 1 / 1 |
| `StartPreprocessors` | 16 |
| `StartSNMPTrapper` | 0 |
| `MaxConcurrentChecksPerPoller` | 1000 |
| `FpingLocation` | `/usr/sbin/fping` |
| `TLSConnect` (ativo) / `TLSAccept` (passivo), `TLSPSKFile`, `TLSPSKIdentity` | Criptografia |
| `UnavailableDelay` / `UnreachableDelay` / `UnreachablePeriod` | 60 / 15 / 45 |
| `CacheSize` | 32M |
| `ListenPort` | 10051 |
| `DBName` | Obrigatório. Banco **próprio** (SQLite é criado automaticamente); nunca compartilhe o do servidor |

### Sincronização e comportamento

- Sincronização incremental. Completa ao reiniciar, em failover de HA ou troca de sessão. Comando de runtime: `-R config_cache_reload`.
- O proxy mantém uma conexão TCP com o servidor; guarda dados em buffer se o servidor ficar inacessível.
- Proteção contra sobrecarga com limiares de 80%, 60% e 20%.
- Para checks de agente ativo via proxy, o proxy deve estar em `ServerActive` do agente.
- O proxy **não** calcula triggers, não processa eventos e não envia alertas.

### Monitorar os proxies

- Tela *Administration > Proxies*: colunas *Name*, *Mode*, *Encryption*, *State* (*Unknown*, *Online*, *Offline*), *Version*, *Last seen*, *Item count*, *Required vps*, *Hosts*. Ações em massa: *Refresh configuration*, ativar/desativar hosts.
- Itens internos: `zabbix[proxy,<nome>,lastaccess|delay]`, `zabbix[proxy group,<nome>,available|pavailable|proxies|state]` (estado: 0 desconhecido, 1 offline, 2 recuperando, 3 online, 4 degradando), `zabbix[proxy_buffer,...]`, `zabbix[queue,<de>,<até>]`.
- **[8.0]** (quebra de compatibilidade) `zabbix[proxy,*]` e `zabbix[proxy group,*]` **não são mais suportados em hosts monitorados por proxy/grupo de proxy**. Monitore o proxy a partir de um host monitorado pelo servidor.
- Templates prontos: *Zabbix proxy health* e *Remote Zabbix proxy health* (as variantes remotas exigem `StatsAllowedIP`).

### Armadilhas

- `Hostname` do proxy diferente do *Proxy name*: o proxy não é aceito.
- Proxy ativo atrás de NAT/firewall: libere conexão de saída para o servidor (porta 10051, padrão).
- Atualizar o servidor sem atualizar os proxies de um grupo: o grupo exige mesma versão.
- Configurar `ConfigFrequency` e `ProxyConfigFrequency` juntos faz o proxy falhar.
- Dimensionamento (quantidade de pollers para o volume de cada site): não confirmado no manual. Use *Required vps* e *Item count* como referência.

**Fontes:** [Monitoramento distribuído](manual-oficial/concepts/proxy/distributed_monitoring.md) · [Grupos de proxy / HA](manual-oficial/concepts/proxy/ha.md) · [Sincronização](manual-oficial/concepts/proxy/sync.md) · [Parâmetros do proxy](manual-oficial/concepts/proxy/proxy_params.md) · [Tela de proxies](manual-oficial/web_interface/frontend_sections/administration/proxies.md) · [Tela de grupos](manual-oficial/web_interface/frontend_sections/administration/proxy_groups.md) · [Itens internos](manual-oficial/config/items/itemtypes/internal.md) · [Proxy health](manual-oficial/config/templates_out_of_the_box/zabbix_server_proxy_health.md)

---

## 9. Agentes (agent e agent 2)

**Objetivo.** Instalar e configurar o agente com comunicação correta e segura.

### Agent x agent 2

| Ponto | Agent | Agent 2 |
| --- | --- | --- |
| Linguagem | C | Go (com partes em C) |
| Extensão | *Loadable modules* em C | *Plugins* em Go |
| Processos | Um processo de check ativo por registro servidor/proxy; checks ativos de um servidor rodam em sequência | Processo único com threads automáticas; checks de plugins diferentes (ou do mesmo plugin) rodam em paralelo |
| Armazenamento persistente | Não | Sim (`EnablePersistentBuffer`) |
| Bibliotecas de criptografia | GnuTLS, OpenSSL, LibreSSL (com limitações) | OpenSSL (com suporte a PSK) |
| Plataformas | Linux, AIX, FreeBSD, Solaris, Windows etc. | Linux e Windows |
| Métricas | Lista de itens do agent | Todas as do agent + extras (plugins) |
| Daemonização | Sim | Só via systemd (no Windows, sim) |

Fonte: [comparação](manual-oficial/concepts/agent2/agent_comparison.md). Para logs com agent 2, `BufferSize` deve ser pelo menos `MaxLinesPerSecond` x 2. Recomendação para o ambiente (Windows e Linux): agent 2, que o manual trata como equivalente completo.

### Passivo x ativo

| | Passivo | Ativo |
| --- | --- | --- |
| Quem inicia | Servidor/proxy consulta o agente | Agente pede a lista de checks e envia os dados |
| Parâmetros | `Server`, `ListenPort` (10050) | `ServerActive`, `Hostname` |
| Pollers | `StartAgentPollers` (assíncrono) | - |
| Intervalos | - | `RefreshActiveChecks` (5 s), `HeartbeatFrequency` (60 s) |
| Uso típico | Rede aberta ao servidor | Agente atrás de firewall/NAT |

Fatos: protocolo unificado desde o 7.0; comandos remotos em agentes ativos desde o 7.0; dados de configuração dos checks ativos trafegam expostos se não houver criptografia.

### Parâmetros essenciais (`zabbix_agent2.conf`)

| Parâmetro | Regra confirmada |
| --- | --- |
| `Server` | Lista separada por vírgula. Vazio desativa checks passivos |
| `ServerActive` | `host:porta`; `;` separa nós de cluster/proxy group; `,` separa vários servidores |
| `Hostname` | Diferencia maiúsculas; até 128 caracteres; permitidos alfanuméricos, `.`, espaço, `_`, `-`. Padrão vem de `HostnameItem` (`system.hostname`). **Deve ser igual ao *Host name* no frontend** |
| `Timeout` | Padrão 3 s (1 a 30). Vale só para comunicação; checks usam o timeout do item no frontend |
| `ListenPort` | 10050 |
| `BufferSend` / `BufferSize` | 5 s / 1000 |
| `EnablePersistentBuffer` / `PersistentBufferFile` | 0 / arquivo do buffer |
| `HostMetadata` / `HostMetadataItem` | Até 2034 bytes (autorregistro) |
| `DenyKey` / `AllowKey` | Padrão `DenyKey=system.run[*]` |
| `AllowKeyRegexp` / `DenyKeyRegexp` | [8.0] |
| `TLSConnect` | `unencrypted`, `psk`, `cert` |
| `TLSAccept` | idem |
| `TLSPSKFile` / `TLSPSKIdentity` | PSK |
| `TLSCAFile` / `TLSCertFile` / `TLSKeyFile` | Certificado |
| `UserParameter` / `UserParameterDir` | Ver abaixo |
| `LogFile` | Windows: `c:\zabbix_agent2.log`. Linux: `/tmp/zabbix_agent2.log` |
| `Include`, `StatusPort`, `Alias` | Disponíveis |

Para o agent (C) no Linux: `StartAgents` (padrão 10; 0 desativa passivo), `AllowRoot` (0), `User` (zabbix). `EnableRemoteCommands` está *deprecated* (usar `AllowKey`/`DenyKey`).

### UserParameters

Sintaxe: `UserParameter=<chave>,<comando>`. Flexível com `[*]` e `$1`..`$9` (use `$$` para `$` literal).

```
UserParameter=mysql.ping,mysqladmin ping 2>/dev/null | grep -c alive
UserParameter=grep.count[*],grep -c "$2" "$1"
UserParameter=system.test,dir /b | find /c /v ""
```
Fonte: [userparameters](manual-oficial/config/items/userparameters.md) e [parâmetros do agent 2 no Windows](manual-oficial/concepts/agent2/agent2_params_win.md) (o terceiro exemplo é de Windows).

Regras:

- Linux: executa via `/bin/sh` com a conta do agente. Limite de retorno de 16 MB. Evite stderr no retorno de itens numéricos (`2>/dev/null`).
- Risco de injeção em parâmetros flexíveis. **`UnsafeUserParameters`** (0/1) controla os caracteres proibidos: `\ ' " ` * ? [ ] { } ~ $ ! & ; ( ) < > | # @` e nova linha. **[8.0]** o caractere `%` foi adicionado à lista (agent e agent 2).
- Recarregar: o manual documenta `zabbix_agentd -R userparameter_reload`; para o agent 2 a opção de runtime `userparameter_reload` também existe (lista de runtime control em [agent 2](manual-oficial/concepts/agent2.md)). A sintaxe completa do comando no agent 2: ver a mesma página.

### Criptografia TLS/PSK (visão geral)

- PSK = identidade (não secreta, até 128 caracteres) + valor (hexadecimal, 32 a 512 dígitos). Nunca use os valores de exemplo do manual em produção.
- Geração (OpenSSL): `openssl rand -hex 32`.
- Arquivo de PSK legível só pelo usuário do agente, valor na primeira linha.
- No agente: `TLSConnect=psk`, `TLSAccept=psk`, `TLSPSKFile=<arquivo>`, `TLSPSKIdentity=<identidade>`.
- No frontend: *Data collection > Hosts >* host *> Encryption*. A mudança vale quando o cache de configuração sincroniza.
- Teste com `zabbix_get` e as opções `--tls-connect=psk --tls-psk-identity --tls-psk-file`.
- Cada identidade PSK deve ter um único valor.
- Para minimizar indisponibilidade ao trocar o tipo de conexão: ver [gerenciamento de criptografia](manual-oficial/security.md).
- Certificados: [usar certificados](manual-oficial/security/using_certificates.md).
- Instalação no Windows via MSI: ver [MSI](manual-oficial/installation/install/win_msi.md). Parâmetros do instalador **não confirmados neste guia** (página não consultada).

### Restringir chaves

`AllowKey`/`DenyKey` e (8.0) `AllowKeyRegexp`/`DenyKeyRegexp` limitam as chaves aceitas pelo agente: [restringir checks](manual-oficial/config/items/restrict_checks.md).

### Armadilhas

- `Hostname` diferente do host no frontend: checks ativos não retornam dados.
- `Server` vazio: passivo desativado sem aviso evidente.
- `ServerActive` apontando só para o servidor quando o host é monitorado por proxy.
- PSK com identidade igual e valores diferentes: falhas imprevisíveis.
- [8.0] Os templates de SO que fazem descoberta de sistemas de arquivos exigem agente 8.0 ou superior.

**Fontes:** [Agent](manual-oficial/concepts/agent.md) · [Agent 2](manual-oficial/concepts/agent2.md) · [Passivo/ativo](manual-oficial/concepts/agent/active_passive_protocol.md) · [Parâmetros agent](manual-oficial/concepts/agent/agentd_params.md) · [Parâmetros agent 2](manual-oficial/concepts/agent2/agent2_params.md) · [UserParameters](manual-oficial/config/items/userparameters.md) · [PSK](manual-oficial/security/using_pre_shared_keys.md) · [Segurança](manual-oficial/security.md)

---

## 10. Usuários, grupos, perfis e tokens de API

**Objetivo.** Dar a cada pessoa só o que precisa, no escopo certo.

### Camadas de permissão

| Camada | Onde | Função |
| --- | --- | --- |
| Tipo de usuário | *Users > Users* (via perfil) | *User*, *Admin*, *Super admin* |
| Perfil (*role*) | *Users > User roles* | Menus visíveis, ações permitidas, acesso à API |
| Grupo de usuários | *Users > User groups* | Permissões por grupo de hosts/templates, filtros de tags |
| Usuário | *Users > Users* | Perfil obrigatório, mídia, grupos |

### Grupos de usuários

- Campos: *Frontend access*, *Enabled*, *Debug mode*. Abas: *Template permissions*, *Host permissions*, *Proxy access list* [8.0], *Problem tag filter*, filtro APM.
- Permissões: *Read-write*, *Read*, *Deny*. Dentro da mesma lista do grupo vale o mais restritivo; *Deny* prevalece entre grupos; entre os demais, read-write vence read.
- Filtro de tags de problema: aplicado como OU entre grupos.
- Acesso é **sempre via grupo** de hosts/templates. Use grupo pai com subgrupos (herança). Comando de runtime `permissions_rebuild`.
- **[8.0]** Aba *Proxy access list* (lista de proxies/grupos de proxy permitidos ou negados).

### Perfis (user roles)

- Perfis padrão: *User role*, *Admin role*, *Super admin role* (não pode ser editado nem excluído) e *Guest role*.
- *Access to API*: *Enabled* ou não; lista de métodos *Allow list* ou *Deny list* com curingas (`*`, `dashboard.*`, `*.export`).
- *Access to actions*: lista com itens como *Manage API tokens*, *Manage scheduled reports*, *Invoke Execute now on read-only hosts*.
- **[8.0]** Opção *Select "server" for monitoring and discovery* (permite escolher o servidor em *Monitored by*).
- **[8.0]** URL de redirecionamento após login (propriedades `profile.redirect.*` na API).

### Mudanças da API no 8.0 que afetam perfis e automação

Fatos de [mudanças da API](manual-oficial/api/changes.md):

| Mudança | Efeito |
| --- | --- |
| `*.massupdate` removido para `host`, `hostgroup`, `template`, `templategroup` | Use `*.update` (e `massadd`/`massremove` onde indicado) |
| Métodos de escrita de `hostinterface` removidos | `create`, `update`, `delete`, `massadd`, `massremove`: use métodos de `host` |
| `history.get` com `maxValueSize` | Itens binários: use `maxValueSize` = `null`, senão o valor vem truncado em 64 KiB |
| Lista *Allow list* vazia | Passa a **negar todos** os métodos. O upgrade acrescentou `*` aos perfis com *Allow list* vazia |
| Novas instalações | Acesso à API desativado por padrão em todos os perfis (em upgrade, só para perfis criados depois) |
| `usergroup` | Novos parâmetros `proxies`, `proxy_groups` e filtros APM |
| `role` | Nome de ação `select_server_for_monitoring` |

Consequência prática: scripts que usam `host.massupdate` ou `hostinterface.create/update` **quebram** no 8.0. Revise integrações antes de mudar de versão.

### Tokens de API

- *Users > API tokens > Create API token*: *Name*, *User*, *Description*, expiração, *Enabled*.
- O token é mostrado **uma única vez**. *Regenerate* invalida o anterior. O token herda as permissões do usuário. Exige a ação de perfil *Manage API tokens*.
- Boa prática (recomendação): um token por integração, com usuário e perfil mínimos, expiração definida e nunca guardado em arquivo de documentação.

### Armadilhas

- Dar *Read-write* num grupo pai com *Apply permissions ... to all subgroups* marcado sobrescreve exceções dos subgrupos.
- Usuário em dois grupos com *Deny* num deles perde o acesso, mesmo com *Read-write* no outro.
- Mudar a senha de um usuário encerra as sessões dele.
- Integração com API que dependia de método removido falha silenciosamente se o erro não for tratado.

**Fontes:** [Tipos de permissão](manual-oficial/config/users_and_usergroups/permissions.md) · [Grupo de usuários](manual-oficial/config/users_and_usergroups/usergroup.md) · [Usuário](manual-oficial/config/users_and_usergroups/user.md) · [Perfis](manual-oficial/web_interface/frontend_sections/users/user_roles.md) · [Tokens](manual-oficial/web_interface/frontend_sections/users/api_tokens.md) · [Autenticação](manual-oficial/web_interface/frontend_sections/users/authentication.md) · [Mudanças da API](manual-oficial/api/changes.md) · [whatsnew](manual-oficial/whatsnew.md)

---

## 11. Dashboards, mapas, relatórios, serviços e SLA

**Objetivo.** Visão geral de configuração. Detalhes ficam nas páginas indicadas.

### Dashboards e widgets

- Dashboards globais em *Dashboards* (botão *Create dashboard*); dashboards de host em *Monitoring > Hosts*. Dashboards de template ficam no template.
- Lista de widgets: [widgets](manual-oficial/web_interface/frontend_sections/dashboards/widgets.md).
- **[8.0]** Novidades: widget de gráfico de dispersão (*Scatter plot*), agregação nas colunas do *Top items*, layouts de tabela personalizados, exportar/importar dashboards (YAML/JSON/XML) em [dashboards](manual-oficial/config/xml_export_import/dashboards.md).

### Mapas

*Monitoring > Maps > Create map* (passo a passo na página de mapas). Elementos e links em [mapas](manual-oficial/config/visualization/maps/map.md) e [links](manual-oficial/config/visualization/maps/links.md).

### Relatórios agendados (PDF)

- *Reports > Scheduled reports > Create report*. Campos: *Owner*, *Name*, *Dashboard* (um por relatório), *Period*, *Cycle*, *Start time* (fuso do servidor), *Subject*/*Message* (macros `{TIME}`, `{TIMESTAMP}`), *Subscriptions*, *Enabled*.
- Pré-requisitos: **Zabbix web service** instalado e configurado; perfil *Admin* ou *Super admin* com *Scheduled reports* (UI) e *Manage scheduled reports* (ação). Destinatários precisam de mídia de e-mail.

### Serviços e SLA

- Árvore em *Services > Services* (modo de edição com *Create service*). Estado do serviço é calculado pelos filhos conforme a regra (*Status calculation rule*): *Most critical if all children have problems*, *Most critical of child services*, *Set status to OK*, mais regras adicionais que só **aumentam** a severidade.
- Problemas são mapeados ao serviço por *Problem tags* (operadores *Equals* e *Contains*; nome de tag sempre com diferenciação de maiúsculas).
- SLA: *Services > SLA > Create SLA*. Campos: *Name*, *SLO* (%), *Reporting period* (diário/semanal/mensal etc.), *Time zone*, *Schedule* (24x7 ou personalizado), *Effective date*, *Service tags*, *Description*, *Enabled*. Aba *Excluded downtimes* para paradas planejadas. SLA e serviço se associam por *service tags*.
- Relatório: *Services > SLA report* ou widget *SLA report*.
- Ações de serviço (notificar mudança de estado) em *Alerts > Actions* com fonte *Service*.
- Regra do ambiente (memória do usuário): o SLA é calculado pela união dos downtimes dos fatores filhos. O manual descreve o cálculo por regras de status dos filhos; a metodologia de "união dos downtimes" do relatório da Capricórnio **não está confirmada no manual**.

### Armadilhas

- Relatório agendado sem web service configurado não gera PDF.
- Tag de serviço com caixa diferente do tag do problema não casa.
- SLA sem *Effective date* correto calcula a partir da data errada.

**Fontes:** [Dashboards](manual-oficial/web_interface/frontend_sections/dashboards.md) · [Visualização de dashboards](manual-oficial/config/visualization/dashboard.md) · [Mapas](manual-oficial/config/visualization/maps/map.md) · [Relatórios agendados](manual-oficial/config/reports.md) · [Web service](manual-oficial/appendix/install/web_service.md) · [Serviços](manual-oficial/it_services.md) · [Árvore de serviços](manual-oficial/it_services/service_tree.md) · [SLA](manual-oficial/it_services/sla.md) · [Relatório de SLA](manual-oficial/web_interface/frontend_sections/services/sla_report.md)

---

## 12. Checklists operacionais

### 12.1 Equipamento/serviço novo em 10 passos

1. **Definir o grupo**: confirme que o *host group* existe (só Super admin cria) e que o grupo de usuários tem permissão nele.
2. **Escolher o método de coleta**: agente (ativo/passivo), SNMP, ICMP ou HTTP. SNMP: confirme versão e credenciais SNMPv3 no equipamento.
3. **Escolher o template** (ver [seção 3](#3-templates)). Se não há template pronto, comece pelo *Generic by SNMP* ou *ICMP Ping* e ajuste.
4. **Criar o host** (*Data collection > Hosts > Create host* ou Host Wizard [8.0]) com *Host name* único, grupo e *Monitored by* (servidor/proxy do site).
5. **Configurar a interface**: IP/DNS, porta, e para SNMPv3 os campos de segurança com **macros secretas** (ver [seção 4](#4-macros)).
6. **Definir macros do host** (limiares, comunidade/credenciais, contexto).
7. **Criptografia**: PSK para agente; gere com `openssl rand -hex 32`, grave no agente e na aba *Encryption*.
8. **Validar a coleta**: use **Test** no item, *Execute now* (itens passivos), e confira *Monitoring > Latest data* e a fila (*Administration > Queue*).
9. **Validar triggers e notificação**: confira severidade, tags e que a ação cobre o grupo (condição de *Host group* ou *Tag*); teste o media type com **Test**.
10. **Documentar e inscrever**: tags (ex.: site, criticidade) para filtros, manutenção e serviços; vincule ao serviço/SLA por tags, se aplicável.

### 12.2 Mudança em produção

1. **Descrever e dimensionar** a mudança: quais templates/hosts, quantos hosts são afetados (templates replicam para todos os vinculados; macros globais forçam recarga total).
2. **Exportar antes** (*Data collection > Templates* ou *Hosts*, marcar e *Export*; YAML padrão). Guarde o arquivo. Limites do export (fatos): entidades herdadas de templates vinculados e entidades criadas por LLD **não** são exportadas; valores de macros secretas não são exportados.
3. **Testar em um host** isolado (clone ou host de teste), com *Test* de item e *Execute now*.
4. **Janela de manutenção** quando a mudança puder gerar alarme: *Data collection > Maintenance* (com ou sem coleta de dados) ou manutenção sob demanda [8.0].
5. **Aplicar**: edição do template/host ou importação. Na importação, escolha as regras (*Create new*, *Update existing*, *Delete missing*) e **revise a tela de comparação** (verde = novo, vermelho = removido, cinza = sem mudança) antes de confirmar. Importação para no primeiro erro.
6. **Cuidado com `Delete missing`**: remove entidades que não estão no arquivo e perde o histórico delas.
7. **Aguardar a sincronização do cache** (ver `CacheUpdateFrequency`; para proxy, `ProxyConfigFrequency`, ou o botão *Refresh configuration*).
8. **Verificar**: *Monitoring > Latest data*, fila, *Monitoring > Problems* e logs; confirme que não surgiram itens *unsupported*.
9. **Rollback**: reimportar o arquivo exportado no passo 2 com *Update existing* (e *Delete missing* se a mudança criou entidades novas). Recomendação deste guia, derivada das regras de importação; itens e histórico apagados não voltam.
10. **Registrar**: o que mudou, quando, por quem. Nota: *Administration > Audit log* ([página](manual-oficial/web_interface/frontend_sections/administration/audit_log.md)) registra alterações de configuração; detalhes de escopo do log não foram lidos para este guia.

Fontes: [Export/import](manual-oficial/config/xml_export_import.md) · [Import/export de templates](manual-oficial/config/xml_export_import/templates.md) · [Import/export de hosts](manual-oficial/config/xml_export_import/hosts.md) · [Compatibilidade de formatos](manual-oficial/appendix/compatibility.md) · [Manutenção](manual-oficial/events/maintenance.md)

---

## 13. Itens "não confirmado no manual"

- Detalhes de parâmetros do webhook **MS Teams Workflow** (o manual só cita o template e aponta README externo).
- Template pronto para **UniFi** (só há *Ubiquiti AirOS by SNMP* e templates Aruba CX).
- MIBs/OIDs e criação de usuário SNMPv3 por fabricante (Cisco, FortiGate, UniFi/Aruba, APC, iDRAC): o manual só lista os templates.
- Valor ideal de `StartPingers`, pollers e buffers para os volumes dos 3 sites (nenhuma fórmula de dimensionamento no manual).
- Parâmetros de instalação do agente via MSI no Windows (página não consultada).
- Sintaxe exata do comando de runtime `userparameter_reload` no agent 2 (o manual lista a opção; o exemplo de uso está só para `zabbix_agentd`).
- Cálculo de SLA pela "união dos downtimes dos filhos" como regra do relatório (o manual descreve regras de status por filhos, sem usar essa expressão).
- Estado real do ambiente da Capricórnio (versões, hosts, proxies): este guia não o afirma.
