# Referência Zabbix 8.0 — configurar, adicionar funcionalidades e diagnosticar

Documentação de consulta da equipe de monitoramento da Capricórnio Têxtil, baseada no manual oficial:
<https://www.zabbix.com/documentation/current/en/manual>

**Capturado em:** 18/12/2026 · **Versão do manual:** 8.0 (conteúdo até 8.0.2) · **Servidor Capricórnio:** 8.0.0 (ver [aviso de versão](#aviso-de-versão-importante))

## Por onde começar

| Quero… | Abra |
| --- | --- |
| Configurar host, template, item, trigger, action, proxy, usuário | [01 — Configuração](01-configuracao.md) |
| Adicionar LLD, web monitoring, SNMPv3, webhook, CEP, SLA, APM, MCP… | [02 — Funcionalidades](02-funcionalidades.md) |
| Investigar host indisponível, item *unsupported*, fila, Teams mudo, server lento | [03 — Troubleshooting](03-troubleshooting.md) |
| Automatizar por API, escrever scripts, usar o MCP server | [04 — API e automação](04-api-automacao.md) |
| Consultar sintaxe: funções de trigger, macros, chaves, parâmetros e defaults, portas | [05 — Referência rápida](05-referencia-rapida.md) |
| Ligar tudo isso ao nosso ambiente, padrões e incidentes anteriores | [06 — Contexto Capricórnio](06-contexto-capricornio.md) |
| Ler a página original do manual sobre qualquer assunto | [Índice do manual espelhado](manual-oficial/INDICE-AUTOMATICO.md) |

## O que há nesta pasta

```text
referencia-zabbix-8.0/
├── 01-configuracao.md … 06-contexto-capricornio.md   guias curados em português (síntese + links)
├── manual-oficial/                                   espelho do manual: 917 páginas em Markdown
│   ├── INDICE-AUTOMATICO.md                          árvore completa com títulos
│   └── (mesma hierarquia de URLs do site: config/, concepts/, api/reference/, web_interface/, appendix/ …)
└── _tools/espelhar_manual.py                         script que gera/atualiza o espelho
```

- **Guias (01–06):** respondem "como faço" e "onde olhar". Cada seção termina com **Fontes**, com links para as páginas do espelho.
- **Espelho (`manual-oficial/`):** texto integral das páginas, para busca offline (`grep`, editor, agentes de IA). O caminho espelha a URL: `…/manual/config/triggers/trigger` → `manual-oficial/config/triggers/trigger.md`. Cada arquivo traz a URL de origem e a data de captura no topo. As imagens continuam apontando para o site (não foram baixadas).

## Convenções de marcação nos guias

| Marca | Significado |
| --- | --- |
| **[8.0]** | novo ou alterado no 8.0 em relação ao 7.x (confirmado em [whatsnew](manual-oficial/whatsnew.md)) |
| **[8.0.1+]** | só existe a partir do 8.0.1 ou 8.0.2 — **não** use no servidor 8.0.0 |
| *inferência* | conclusão do autor do guia, não afirmação do manual |
| *não confirmado no manual* | o manual espelhado não traz a informação; não foi preenchida de memória |

## Aviso de versão importante

O manual "current" já documenta **8.0.1 e 8.0.2**. O servidor da Capricórnio estava em **8.0.0** (04/12/2026; confirme com o item `zabbix[version]`). Recursos que **não existem no 8.0.0**:

- `StartInternalPollers` (server e proxy) e o comando de runtime control `permissions_rebuild`;
- `{#REPLICATION_ID}` na descoberta de replicação PostgreSQL do agent 2;
- limites máximos de banco: MariaDB 13.0.X, PostgreSQL 19.X, TimescaleDB 2.32.X;
- a seção de fonte de dados de telemetria passou de *Administration > Data Source* (antes do 8.0.1) para *Administration > General*.

Lista oficial: [What's new 8.0.x](manual-oficial/whatsnew/whatsnew_minor.md).

## Pontos de atenção que mais pegam a equipe

Resumo do que os guias descobriram ao ler o manual 8.0 (detalhes e fontes dentro de cada guia):

1. **Teams:** o conector de entrada *Office 365* foi aposentado pela Microsoft em 22/05/2026 e o media type antigo não funciona mais; usar *MS Teams Workflow* ([whatsnew](manual-oficial/whatsnew.md)).
2. **TLS em templates HTTP e webhooks:** agora verificam o certificado por padrão; macro `{$HTTP.TLS.VERIFY}` (`none` / `peer` / `full`). Templates e media types **não** são atualizados automaticamente no upgrade.
3. **API:** *allow list* vazio em user role passa a **negar tudo** (o upgrade insere `*` nas roles afetadas); métodos `hostinterface.*` foram removidos; o método de SLA é `sla.getsli`.
4. **Nome de parâmetro:** o cache de configuração do server é `CacheSize` (não existe `ConfigCacheSize`).
5. **SNMP:** no item, o campo *SNMP OID* usa `walk[OID,...]` (bulk nativo, SNMP v2/v3) e `get[OID]`, combinados com dependent items; `snmpwalk`/`snmpget` são só ferramentas de linha de comando (net-snmp) para descobrir OIDs.
6. **UserParameters:** `%` entrou na lista de `UnsafeUserParameters` (agent e agent 2).
7. **Requisitos mínimos 8.0:** PHP 8.2, PostgreSQL 15, MySQL 8.4, MariaDB 10.11, TimescaleDB 2.20.

## Limites desta documentação (leia antes de confiar)

- Os guias foram redigidos **somente a partir do espelho** e tiveram links e âncoras validados automaticamente (0 quebrados). O **conteúdo** foi conferido por amostragem; antes de uma mudança de impacto, abra a página-fonte linkada e valide em homologação.
- READMEs de templates e de media types oficiais ficam em `git.zabbix.com` e **não** estão no espelho. Cada guia lista na última seção o que ficou "não confirmado no manual".
- O espelho difere do site em 1 ponto deliberado: o token de exemplo do HashiCorp Vault (`hvs.…`) das páginas `security/secrets/hashicorp` e `web_interface/frontend_conf_params` foi trocado por `hvs.<TOKEN_DE_EXEMPLO_REMOVIDO>`, porque o secret scanning do GitHub bloqueia o push. O script repete essa troca em toda atualização.
- Há 1 link quebrado na própria origem (`events/maintenance` → `acknowledgment/suppression`); está registrado em `manual-oficial/_falhas.txt`.
- O glossário em português (guia 05, seção 11) é sugestão de padronização interna; o manual só existe em inglês.
- O texto do manual é de autoria da Zabbix. Mantenha esta cópia para uso interno e confira os termos de licença da documentação em zabbix.com antes de redistribuir.

## Como atualizar o espelho (a cada upgrade)

Requer Python 3.10+ com `requests`, `beautifulsoup4`, `markdownify` e `lxml`. Exemplo com `uv` (ambiente isolado, sem tocar no Python do sistema):

```powershell
uv venv .venv-docs
uv pip install --python .venv-docs\Scripts\python.exe requests beautifulsoup4 markdownify lxml
.venv-docs\Scripts\python.exe _tools\espelhar_manual.py --saida manual-oficial     # ~6 min, 4 conexões
.venv-docs\Scripts\python.exe _tools\espelhar_manual.py --saida manual-oficial --reparar   # baixa páginas que o menu lateral não lista
```

Depois de atualizar o espelho: revise [whatsnew](manual-oficial/whatsnew.md) e a página de [whatsnew 8.0.x](manual-oficial/whatsnew/whatsnew_minor.md), atualize a data de captura deste README e reconfira os pontos marcados **[8.0.1+]** nos guias. O script usa pausa curta entre requisições; não aumente o número de conexões.

## Manutenção

- Ao mudar o ambiente (versão, proxies, decisões), atualize **só** o [guia 06](06-contexto-capricornio.md); os guias 01–05 são genéricos de propósito.
- Padrões e runbooks da Capricórnio continuam em [`docs/`](../) — o guia 06 mostra qual usar para cada tarefa.
