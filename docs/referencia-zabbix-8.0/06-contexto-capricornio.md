# 06 — Contexto Capricórnio: como o manual oficial se aplica ao nosso ambiente

> Este guia **liga** o manual oficial do Zabbix 8.0 (espelhado em [`manual-oficial/`](manual-oficial/INDICE-AUTOMATICO.md)) aos runbooks, padrões e decisões já existentes em `docs/`.
> Tudo aqui vem de documentos internos e da memória do projeto, **com data**. O ambiente muda: antes de agir, confirme o estado atual (ver [Como confirmar o estado atual](#como-confirmar-o-estado-atual)).

## Sumário

1. [Estado do ambiente (com datas)](#1-estado-do-ambiente-com-datas)
2. [Tarefa → documento interno → página do manual](#2-tarefa--documento-interno--página-do-manual)
3. [Convenções Capricórnio que valem sobre o padrão do Zabbix](#3-convenções-capricórnio-que-valem-sobre-o-padrão-do-zabbix)
4. [Lições aprendidas de incidentes](#4-lições-aprendidas-de-incidentes)
5. [Scripts e automação existentes](#5-scripts-e-automação-existentes)
6. [Pendências e decisões em aberto](#6-pendências-e-decisões-em-aberto)
7. [Como confirmar o estado atual](#como-confirmar-o-estado-atual)

---

## 1. Estado do ambiente (com datas)

| Item | Valor registrado | Fonte / data |
| --- | --- | --- |
| Zabbix server | **8.0.0**, host SPO-SRV-V01 (172.17.2.51), Ubuntu 24.04 | memória do projeto (04/12/2026) · [housekeeper-causa-raiz…](../housekeeper-causa-raiz-e-migracao-timescaledb-20261216.md) (16/12/2026) |
| Banco | PostgreSQL 17.12 + TimescaleDB 2.26.3 em **servidor remoto** (172.17.2.52); TimescaleDB instalado **mas não aplicado às tabelas** em 16/12 | [housekeeper-causa-raiz…](../housekeeper-causa-raiz-e-migracao-timescaledb-20261216.md) |
| API | `https://172.17.2.51/api_jsonrpc.php` (HTTPS, certificado sem verificação, `application/json-rpc`) | memória do projeto |
| Proxies | `SPO-SRV-V04` (172.17.2.54) · `SCL-SRV-V08` (172.16.2.51) · `BGP-SRV-V08` (172.18.2.51) | memória do projeto · [proxy-bgp-srv-v08-icmp-pinger…](../proxy-bgp-srv-v08-icmp-pinger-20261217.md) |
| Sites (faixas de IP) | SPO 172.17.x.x · SCL 172.16.x.x · BGP 172.18.x.x · FIA 192.168.20.x · AZ (Azure) 10.11.1.x | memória do projeto |
| Agentes Windows | 36 hosts atualizados para 8.0.0 via Action1 em 04/12/2026; MSI `zabbix_agent2-8.0.0-windows-amd64-openssl.msi` (sufixo `-openssl` obrigatório no 8.0) | memória do projeto |
| ValueCacheSize | ajustado para 256M em 04/12/2026 (estava em *low memory mode*, 96% usado) | memória do projeto |
| Notificações | Microsoft Teams via webhook (media type `MS Teams Workflow`, action de cards; só eventos com tag `notify=teams`) | [padrao-cards-teams-zabbix.md](../padrao-cards-teams-zabbix.md) |

### Linha do tempo da versão (por que os documentos "discordam")

Documentos de planejamento do upgrade foram escritos **antes** da migração e citam outras versões:

| Data | O que foi observado | Documento |
| --- | --- | --- |
| 08/11/2026 | server e 3 proxies reportando **7.0.32** (333 hosts, ~38,8 mil itens na fotografia da API) | [analise-ganhos-zabbix-8.0-ambiente-atual.md](../analise-ganhos-zabbix-8.0-ambiente-atual.md) |
| 04/12/2026 | server em **8.0.0**; templates começam a ser reimportados | memória do projeto |
| 16/12/2026 | server **8.0.0** confirmado; ~27 mil itens monitorados citados no diagnóstico do housekeeper | [housekeeper-causa-raiz…](../housekeeper-causa-raiz-e-migracao-timescaledb-20261216.md) |

> Os números de hosts/itens vêm de fotografias diferentes e **não são comparáveis entre si**. Para o número atual, consulte a API ou o frontend.
> Os documentos `migracao-zabbix-7.2-para-8.0-lts.md`, `plano-execucao-rollback-zabbix-8.0.md`, `guia-ensaio-e-corte-zabbix-8.0.md`, `coleta-pre-upgrade-zabbix-8.0.md` e `procedimento-coleta-pendente-upgrade-zabbix-8.0.md` são **históricos do planejamento**; use-os como referência de método (rollback, ensaio), não como retrato do estado atual.

---

## 2. Tarefa → documento interno → página do manual

| Preciso… | Documento interno | Manual oficial (8.0) |
| --- | --- | --- |
| Entender o que mudou no 8.0 e o que quebra | [analise-ganhos…](../analise-ganhos-zabbix-8.0-ambiente-atual.md) | [What's new / Upgrade notes](manual-oficial/whatsnew.md) |
| Fazer upgrade / rollback | [plano-execucao-rollback…](../plano-execucao-rollback-zabbix-8.0.md) · [guia-ensaio-e-corte…](../guia-ensaio-e-corte-zabbix-8.0.md) · [execucao/](../execucao/README.md) | [Upgrade](manual-oficial/installation/upgrade.md) · [Requisitos](manual-oficial/installation/requirements.md) · [Known issues](manual-oficial/installation/known_issues.md) |
| Atualizar templates oficiais (sem perder customização) | memória do projeto (status por template) | [Out-of-the-box templates / template upgrade](manual-oficial/config/templates_out_of_the_box.md) |
| Criar/renomear trigger customizada | [padrao-nomenclatura-triggers-custom.md](../padrao-nomenclatura-triggers-custom.md) | [Configuring a trigger](manual-oficial/config/triggers/trigger.md) · [Trigger expression](manual-oficial/config/triggers/expression.md) |
| Alertas de firewall / links / VPN / SD-WAN | [taxonomia-alertas-firewall-links-hk.md](../taxonomia-alertas-firewall-links-hk.md) · [roadmap-hierarquia-alertas-vpn…](../roadmap-hierarquia-alertas-vpn-20260929.md) · [sdwan-perda-elevada-guard…](../sdwan-perda-elevada-guard-20261216.md) | [Trigger dependencies](manual-oficial/config/triggers/best_practices/dependencies.md) · [Event correlation](manual-oficial/events/event_correlation.md) |
| Cards no Teams | [padrao-cards-teams-zabbix.md](../padrao-cards-teams-zabbix.md) | [Webhook](manual-oficial/config/notifications/media/webhook.md) · [Actions](manual-oficial/config/notifications/action.md) |
| Proxy sobrecarregado / processos ocupados | [proxy-bgp-srv-v08-icmp-pinger…](../proxy-bgp-srv-v08-icmp-pinger-20261217.md) · [server-utilizacao-housekeeper-httppoller…](../server-utilizacao-housekeeper-httppoller-20261216.md) | [Proxy](manual-oficial/concepts/proxy.md) · [Parâmetros do proxy](manual-oficial/concepts/proxy/proxy_params.md) |
| Housekeeper lento / banco grande | [housekeeper-causa-raiz…](../housekeeper-causa-raiz-e-migracao-timescaledb-20261216.md) | [Server](manual-oficial/concepts/server.md) · [Parâmetros do server](manual-oficial/concepts/server/server_params.md) |
| Dashboards NOC | [dashboard-noc-operacao.md](../dashboard-noc-operacao.md) · [dashboard-ricoh-impressao.md](../dashboard-ricoh-impressao.md) | [Dashboards](manual-oficial/web_interface/frontend_sections/dashboards.md) |
| Higiene / organização da configuração | [plano-correcao-higiene…](../plano-correcao-higiene-zabbix-20261215.md) · [zabbix-organization-audit…](../zabbix-organization-audit-20260909.md) | [Host groups](manual-oficial/config/hosts/host_groups.md) · [Templates](manual-oficial/config/templates.md) |
| Mudança segura em produção | [production-remediation-runbook…](../production-remediation-runbook-20260909.md) | [Export/import](manual-oficial/config/xml_export_import.md) (backup antes de mudar) |
| Usar IA/MCP com o Zabbix | [mcp-initmax.md](../mcp-initmax.md) | [Zabbix MCP server (oficial, novo no 8.0)](manual-oficial/concepts/mcp_server.md) |
| Avaliar APM / OpenTelemetry | [viabilidade-opentelemetry-apm…](../viabilidade-opentelemetry-apm-zabbix-8.0.md) | [Monitor application performance using OpenTelemetry](manual-oficial/installation/guides/more/monitor_opentelemetry.md) |

Guias desta pasta por objetivo: **configurar** → [01](01-configuracao.md) · **adicionar funcionalidade** → [02](02-funcionalidades.md) · **diagnosticar** → [03](03-troubleshooting.md) · **automatizar via API** → [04](04-api-automacao.md) · **consultar sintaxe/parâmetros** → [05](05-referencia-rapida.md).

---

## 3. Convenções Capricórnio que valem sobre o padrão do Zabbix

O manual descreve o que o Zabbix *permite*. O que a Capricórnio *padronizou* está nos documentos abaixo e **prevalece** para objetos customizados.

### 3.1 Nome de trigger customizada

Fonte: [padrao-nomenclatura-triggers-custom.md](../padrao-nomenclatura-triggers-custom.md) (v1.0, 02/12/2026). Escopo: triggers de host (`templateid=0`, `flags=0`); **não** vale para triggers herdadas de templates oficiais.

- Formato: `{domínio} {contexto}: {alvo} — {sintoma}` (ou `{domínio} {alvo} — {sintoma}` quando o contexto é óbvio).
- `description` e `event_name` **iguais**; caixa de frase; sem `|`; não repetir o nome do host.
- Domínios fixos: `Internet`, `Vpn`, `Web`, `Certificado`, `App`, `Equipamento` (SNMP = `Equipamento`).
- Exemplos: `Internet SPO ISP1 Vivo — indisponível`, `Certificado deps.capricornio.com.br — expira em 7 dias`.
- Checklist de trigger nova (do documento): domínio correto → caixa de frase → `description = event_name` → tags mínimas `class`, `component`, `scope` (+ `notify=teams` se for ao Teams) → preservar `link-cause`/`carrier`/`link-id` → **backup antes de mutar produção**.

Base no manual: [Configuring a trigger](manual-oficial/config/triggers/trigger.md) (campos *Name*, *Event name*, *Tags*).

### 3.2 Tags usadas para roteamento e correlação

Tags citadas nos documentos internos: `class`, `component`, `scope`, `notify`, `link-cause`, `carrier`, `link-id`, `service`. A semântica de causa/sintoma de link está na [taxonomia](../taxonomia-alertas-firewall-links-hk.md).
Base no manual: [Event tags](manual-oficial/events/tagging.md) · [Condições de action por tag](manual-oficial/config/notifications/action/conditions.md).

> Decisão registrada em 04/12/2026: triggers "VPN instável" foram reclassificadas para **link** (`hk_class=link`, `service=link`, evento `… | LINK | INSTAVEL`). Detalhes na memória do projeto (`zabbix_taxonomy_vpn_fix`).

### 3.3 Cards no Teams

Fonte: [padrao-cards-teams-zabbix.md](../padrao-cards-teams-zabbix.md). Só eventos com tag `notify=teams` vão ao canal; o card deve responder em < 3 s: o que quebrou, gravidade, onde, evidência, link para abrir no Zabbix.
Base no manual: [lista de macros por local](manual-oficial/appendix/macros/supported_by_location.md) (`{EVENT.*}`, `{TRIGGER.*}`, `{HOST.*}`).

### 3.4 Cálculo de SLA

Regra registrada nas preferências do projeto: o SLA é calculado pela **união dos downtimes dos fatores filhos** (downtime do pai conferido contra a união dos filhos).
> **Premissa da equipe, não do manual:** o manual descreve regras de status do serviço pai a partir dos filhos, mas **não usa** essa formulação de "união dos downtimes". Ao validar um relatório de SLA, confronte o número do Zabbix com essa regra e documente a diferença, em vez de assumir que são equivalentes. A API de SLA no 8.0 é `sla.getsli` (não existe `sla.getsla`); ver [04](04-api-automacao.md).

Base no manual: [Services and SLA](manual-oficial/it_services.md) · [SLA](manual-oficial/it_services/sla.md) · [Service tree](manual-oficial/it_services/service_tree.md).

### 3.5 Templates "Role - X"

Templates `Role - X` são agregadores customizados (templates oficiais + itens específicos). **Não** recebem upgrade automático: exigem revisão manual. Base no manual: [Template upgrade](manual-oficial/config/templates_out_of_the_box.md) · [Templates aninhados](manual-oficial/config/templates/nesting.md).

---

## 4. Lições aprendidas de incidentes

Cada linha liga um incidente real ao diagnóstico genérico do guia [03-troubleshooting](03-troubleshooting.md).

| Data | Sintoma | Causa raiz documentada | Correção aplicada | Documento |
| --- | --- | --- | --- | --- |
| 11–16/12/2026 | Alertas recorrentes de utilização do *housekeeper* | `history_uint`/`history` eram tabelas comuns (TimescaleDB instalado, **sem hypertables**) → DELETE linha a linha; vacuum atrasado (dezenas de milhões de *dead tuples*) | `autovacuum_*_scale_factor` reduzido nas duas tabelas + `VACUUM (ANALYZE)`; migração definitiva para hypertables **requer janela com Zabbix parado** (interrompida e revertida em 16/12) | [housekeeper-causa-raiz…](../housekeeper-causa-raiz-e-migracao-timescaledb-20261216.md) |
| 16/12/2026 | `Utilization of http poller processes over 75%` | 40 web scenarios (1 step, delay 1–5 min) com **timeout de 30 s** nos steps: um destino pendurado ocupava o processo por 30 s | timeout dos 40 steps reduzido para 5 s via API (backup prévio em `backups/`); alerta saiu minutos depois. Alternativa registrada se voltar: macro `{$ZABBIX.SERVER.UTIL.MAX:"http poller"}` = 90 | [server-utilizacao-housekeeper-httppoller…](../server-utilizacao-housekeeper-httppoller-20261216.md) |
| 16/12/2026 | `Utilization of housekeeper processes over 95%` (rajadas) | backlog de deleção de history/trends após faxina de itens/templates; trigger original com `avg(...,10m)>95` disparava em qualquer rajada curta | trigger do template *Zabbix server health* alterada para janela de **1 h** (propaga por herança); causa estrutural: ver linha anterior (TimescaleDB não aplicado) | mesmo documento |
| 17/12/2026 | *Utilization of icmp pinger processes over 95%* no `BGP-SRV-V08` | 393 itens ICMP com `StartPingers=1` e `Timeout=3` | `StartPingers=6` (backup do `.conf` feito); utilização caiu para ~26%. Regra adotada: ~1 pinger a cada 60–70 itens ICMP. `SPO-SRV-V04`: `StartPingers=2` aplicado; `SCL-SRV-V08` estava **pendente** (acesso SSH só por chave) | [proxy-bgp-srv-v08-icmp-pinger…](../proxy-bgp-srv-v08-icmp-pinger-20261217.md) |
| 04/12/2026 | Cache de valores em *low memory mode* | `ValueCacheSize` insuficiente (96% de uso) | aumentado para 256M em `/etc/zabbix/zabbix_server.conf` | memória do projeto |
| 11/12/2026 | Tentativa de migração para TimescaleDB falhou | SQL manual com nome de setting inexistente (`hk_history_mode`); o correto no 8.0 é `hk_history_global` | ainda não refeita: o documento prevê retomar a sequência completa do zero (scripts idempotentes) em janela com Zabbix parado | [housekeeper-causa-raiz…](../housekeeper-causa-raiz-e-migracao-timescaledb-20261216.md) |

Padrões que se repetem (use como checklist em qualquer investigação de performance):

1. **Parâmetro padrão do `.conf` subdimensionado** para a carga real (pingers, caches). Conferir `Start*` e `*CacheSize` contra o volume de itens do tipo correspondente.
2. **Configuração "no papel" diferente do estado real** (TimescaleDB instalado ≠ aplicado). Verificar o estado no banco, não só no `.conf`.
3. **Nome de setting/chave que mudou entre versões.** Confirmar sempre no manual 8.0 (aqui espelhado) antes de aplicar SQL ou editar `.conf`.
4. **Backup antes de editar**: os incidentes de 11/12 e 17/12 deixaram `.bak_*` do `.conf`; o de 16/12 (web scenarios) deixou backup JSON em `backups/`.
5. **Timeout alto em checks em massa** (web scenarios com 30 s) consome o processo inteiro; combine timeout curto com a utilização do processo correspondente.

---

## 5. Scripts e automação existentes

Caminhos relativos à raiz do repositório `Zabbix_Observality/`. Prefira reaproveitar antes de escrever script novo.

| Para… | Caminho |
| --- | --- |
| Importar templates 8.0 (Dell iDRAC, APC UPS, Apache, PostgreSQL, Docker, Linux passivo/ativo) | `automacao/import_templates_8.0.py` |
| Importar templates Windows 8.0 / manutenção Zabbix | `automacao/windows_agent_upgrade/import_windows_templates.py` · `…/zabbix_maintenance.py` |
| Upgrade do agente Windows (Action1) | `automacao/windows_agent_upgrade/upgrade_zabbix_agent_windows.ps1` (+ `hosts_windows_upgrade.csv`) |
| Upgrade do agente Linux (Action1; apt/dnf/yum) | `automacao/linux_agent_upgrade/upgrade_zabbix_agent_linux.sh` |
| Migrar FortiGate SNMP → HTTP (com gestão de actions) | `automacao/migrate_fortigate_snmp_to_http.py` |
| Catálogo de taxonomia de alertas de firewall | `scripts/build_firewall_taxonomy_catalog.py` |
| Sincronizar notificações do Teams | `automacao/sync_teams_notifications.py` |
| Lotes de requisições via MCP initMAX | `scripts/dashboard_mcp_session.py` + `zabbix-requests/*.json` |
| Backups de objetos antes de mudar | `backups/` (YAML de templates; JSON de triggers) |

Regras de segurança já adotadas nos scripts do projeto: backup do objeto antes de alterar; nunca gravar token no código (o MCP lê `ZABBIX_TOKEN` do ambiente); validar por API depois de aplicar. Ver também o capítulo de boas práticas em [04-api-automacao](04-api-automacao.md).

---

## 6. Pendências e decisões em aberto

Estado registrado na memória do projeto em 07/12/2026 e nos documentos de 15–17/12/2026. **Confirme antes de agir** — podem ter sido resolvidas depois.

| Pendência | Situação registrada | Observação |
| --- | --- | --- |
| FortiGate by SNMP → FortiGate by HTTP (7 hosts) | Mantido em SNMP por decisão do usuário em 07/12/2026 | Bloqueio: a action "Notificar MS Teams - Links de Internet imediatos" referencia triggers SNMP. Para migrar: remover as conditions FortiGate da action, migrar, recriar com triggers HTTP. Pós-migração: criar REST API Admin em cada FortiGate. Ver `automacao/migrate_fortigate_snmp_to_http.py` |
| `StartPingers` no `SCL-SRV-V08` | Pendente em 17/12/2026 (SSH só por chave) | Aplicar `StartPingers=6` quando houver acesso |
| Migração para hypertables TimescaleDB | Planejada; exige janela com Zabbix parado (1–3 h) | Seção "Migração definitiva" do [documento do housekeeper](../housekeeper-causa-raiz-e-migracao-timescaledb-20261216.md) |
| TPM / Secure Boot nos templates Windows | Itens desabilitados no template (VMs usam CrowdStrike, sem TPM/Secure Boot) | *Inferência:* reimportar o template oficial pode desfazer essa customização; confira as regras de importação em [Template upgrade](manual-oficial/config/templates_out_of_the_box.md) e reaplique se necessário |
| Notas do 8.0 que exigem revisão pós-upgrade | `{$HTTP.TLS.VERIFY}` (verificação TLS em templates HTTP/webhooks), *API allow list* vazio (o upgrade insere `*`), `UnsafeUserParameters` agora inclui `%` | Ver [whatsnew](manual-oficial/whatsnew.md#upgrade-notes) e o guia [03](03-troubleshooting.md) |

---

## Como confirmar o estado atual

| Dado | Como obter (sem alterar nada) |
| --- | --- |
| Versão do server/proxy | item interno `zabbix[version]` no host *Zabbix server* e nos hosts de proxy; ou API `apiinfo.version` (ver [04](04-api-automacao.md)) |
| Parâmetros efetivos (`StartPingers`, caches…) | arquivo `/etc/zabbix/zabbix_server.conf` ou `zabbix_proxy.conf` no servidor; lista de parâmetros e padrões em [05](05-referencia-rapida.md) |
| Saúde de processos e caches | templates de self-monitoring do server/proxy; itens `zabbix[...]` — ver [03](03-troubleshooting.md) |
| Contagem de hosts/itens/problemas | API (`host.get` com `countOutput`) ou *Monitoring > Hosts* |
| Estado de hypertables | consulta no banco (`timescaledb_information.hypertables`), conforme o documento do housekeeper |

---

*Documento de contexto interno — mantenha a tabela da seção 1 atualizada quando o ambiente mudar. O manual espelhado é a referência técnica; os documentos internos listados aqui são a referência de decisões e histórico.*
