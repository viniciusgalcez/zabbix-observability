# 04 - API JSON-RPC e automação (Zabbix 8.0)

Guia de referência para a equipe de monitoramento da Capricórnio Têxtil: como automatizar o Zabbix 8.0.0 por scripts (Python/PowerShell) usando a API JSON-RPC.

- **Fonte única:** espelho local do manual oficial 8.0 (`manual-oficial/`). Cada seção termina com **Fontes** (links relativos).
- **[8.0]** marca o que é novo ou alterado no 8.0 (base: [changes.md](manual-oficial/api/changes.md), [changes_minor.md](manual-oficial/api/changes_minor.md), [whatsnew.md](manual-oficial/whatsnew.md)).
- **"Não confirmado no manual"** = o manual espelhado não traz a informação. **"Recomendação"** = boa prática nossa, que não vem do manual.
- IDs, nomes e valores nos JSON são os ilustrativos das páginas do manual. Nenhum exemplo contém credencial real. Nada foi executado contra servidor: teste em homologação antes de produção.

## Sumário

1. [Fundamentos](#1-fundamentos)
2. [Autenticação e permissões](#2-autenticação-e-permissões)
3. [Convenções dos métodos get, paginação e desempenho](#3-convenções-dos-métodos-get-paginação-e-desempenho)
4. [Receitas](#4-receitas): [4.1 Hosts: leitura](#41-hosts-leitura) · [4.2 Hosts: escrita, templates e interfaces](#42-hosts-escrita-templates-e-interfaces) · [4.3 Itens, LLD e triggers](#43-itens-lld-e-triggers) · [4.4 Problemas e eventos](#44-problemas-e-eventos) · [4.5 Histórico e tendências](#45-histórico-e-tendências) · [4.6 Manutenção](#46-manutenção) · [4.7 Templates, valuemaps, macros, grupos e proxies](#47-templates-valuemaps-macros-grupos-e-proxies) · [4.8 Serviços, SLA, dashboards, mídias, ações e scripts](#48-serviços-sla-dashboards-mídias-ações-e-scripts) · [4.9 Usuários, roles, tokens e auditoria](#49-usuários-roles-tokens-e-auditoria) · [4.10 Export/import e backup de templates](#410-exportimport-e-backup-de-templates) · [4.11 Lote, idempotência e dry-run](#411-lote-idempotência-e-dry-run)
5. [Tratamento de erros](#5-tratamento-de-erros)
6. [Boas práticas e clientes mínimos](#6-boas-práticas-e-clientes-mínimos)
7. [Outros pontos de integração](#7-outros-pontos-de-integração)
8. [Mudanças de API no 8.0 que podem quebrar scripts](#8-mudanças-de-api-no-80-que-podem-quebrar-scripts)
9. [Itens não confirmados no manual](#9-itens-não-confirmados-no-manual)

---

## 1. Fundamentos

**Conclusão:** a API é HTTP + JSON-RPC 2.0, faz parte do frontend web e é chamada com `POST` em `api_jsonrpc.php`.

| Item | O que o manual diz |
| --- | --- |
| Endpoint | `POST <URL do frontend>/api_jsonrpc.php` (ex.: `https://example.com/zabbix/api_jsonrpc.php`) |
| `Content-Type` | `application/json-rpc`, `application/json` ou `application/jsonrequest` |
| Requisição | `jsonrpc` (`"2.0"`), `method`, `params`, `id` |
| `id` | Arbitrário. Se omitido, a API trata a chamada como *notification* |
| Resposta | `{"jsonrpc":"2.0","result":...,"id":...}` ou, em falha, `error` com `code`, `message`, `data` (seção 5) |
| Tipos | A API devolve valores **sempre como string** ou array (inclusive IDs e números): converta no cliente |
| Versão | Igual à do Zabbix (desde 2.0.4). `apiinfo.version` devolve, p.ex., `"8.0.0"` |
| Compatibilidade | Garantida dentro da versão major. Entre majors o recurso costuma ficar *deprecated* e sair na release seguinte, mas o manual admite remoção sem aviso (caso dos métodos `hostinterface` no 8.0) |

```json
{"jsonrpc": "2.0", "method": "apiinfo.version", "params": {}, "id": 1}
```

Resposta: `{"jsonrpc": "2.0", "result": "8.0.0", "id": 1}` (exemplo de [api.md](manual-oficial/api.md)).

**Métodos que dispensam autenticação**

| Método | Observação confirmada |
| --- | --- |
| `apiinfo.version` | "Only available to unauthenticated users": **não envie** `Authorization` |
| `user.login` | Só para usuário não autenticado e fora de grupo com MFA habilitado |
| `serverinfo.get` | **[8.0]** API nova. Disponível a *User*, *Admin*, *Super admin* **e** não autenticados; exige `serverid`; devolve `lastaccess` (em HA, do nó ativo) |

Todo o resto exige token. Regra do manual: **sempre liste as propriedades em `output`** (o padrão dos `.get` é `extend`).

**Fontes:** [api.md](manual-oficial/api.md) · [apiinfo.version](manual-oficial/api/reference/apiinfo/version.md) · [user.login](manual-oficial/api/reference/user/login.md) · [serverinfo.get](manual-oficial/api/reference/serverinfo/get.md) · [reference.md](manual-oficial/api/reference.md) · [reference_commentary.md](manual-oficial/api/reference_commentary.md)

---

## 2. Autenticação e permissões

### 2.1 Como autenticar

O manual lista duas formas: **API token** (UI *Users > API tokens* ou API `token.*`) ou **token de sessão** do [`user.login`](manual-oficial/api/reference/user/login.md). Em ambos o envio é o cabeçalho:

```
Authorization: Bearer <token>
```

- Cabeçalho case-insensitive; funciona em CORS. O cookie `zbx_session` é só para chamadas da própria UI (módulos/widgets): não use em scripts.
- Se o cabeçalho não chega ao Zabbix atrás de Apache/NGINX, veja *Authorization header forwarding* em [known_issues.md](manual-oficial/installation/known_issues.md) (para Apache não-CGI: `SetEnvIfNoCase ^Authorization$ "(.+)" HTTP_AUTHORIZATION=$1`).
- **Campo `auth` no corpo JSON:** o 8.0 documenta **somente** o cabeçalho e o cookie (`api.md`, `changes.md`, `changes_minor.md` não citam `auth`). Se ele ainda é aceito: **não confirmado no manual**. Padronize no cabeçalho.
- **Recomendação:** automação deve usar **API token** de conta de serviço. `user.login` obriga guardar senha no script e exige `user.logout` ao final.

### 2.2 `user.login`, logout e sessão

`user.login` (sem `Authorization`) recebe `username`/`password` e devolve o token de sessão; com `"userData": true` devolve objeto com `sessionid`, `type`, `mfaid` etc.

```json
{
    "jsonrpc": "2.0",
    "method": "user.login",
    "params": {"username": "<usuario>", "password": "<senha>"},
    "id": 1
}
```

- Manual: ao usar `user.login`, faça [`user.logout`](manual-oficial/api/reference/user/logout.md) (`params: []`, retorna `true`) para não acumular registros de sessão.
- [`user.checkAuthentication`](manual-oficial/api/reference/user/checkauthentication.md) valida a sessão e a **prolonga** por padrão; `"extend": false` só confere. Aceita `sessionid` ou `token` (API token).
- Vida da sessão = `autologout` do usuário (padrão `15m`; `0s` = nunca expira) ([user object](manual-oficial/api/reference/user/object.md)).

### 2.3 API tokens

| Aspecto | Confirmado no manual |
| --- | --- |
| Valor | Aparece **uma única vez** ao criar (*Auth token*). Perdeu: *Regenerate* (nova string; a anterior **deixa de valer**) |
| Via API | `token.create` cria o registro; `token.generate` (recebe `tokenids`) devolve a string em `token`. O objeto `token` não tem campo com o segredo |
| Propriedades | `name`, `description`, `userid` (constante), `status` (0 ativo, 1 desabilitado), `expires_at` (`0` = nunca expira), `lastaccess`, `created_at`, `creator_userid` |
| Permissões | Herda role, grupos e permissões do usuário dono |
| Tokens de terceiros | Exige a ação de role *Manage API tokens*; `token.get` de outros usuários só *Super admin* |
| Remover expiração | `token.update` (exemplo "Remove token expiry") |

```json
{"jsonrpc": "2.0", "method": "token.create", "params": {"name": "Your token", "userid": "2"}, "id": 1}
```

Depois: `{"method": "token.generate", "params": ["188"]}` (usa o `tokenid` retornado). Exemplos de [token.create](manual-oficial/api/reference/token/create.md) e [token.generate](manual-oficial/api/reference/token/generate.md).

**Recomendação:** um token por automação, com `expires_at` definido (ex.: 90 dias), rotação planejada e revisão de `lastaccess` em `token.get`. O manual do MCP server dá o mesmo padrão: token separado, de menor privilégio, com expiração, rotacionado.

### 2.4 Segurança dos tokens (recomendações)

- **Nunca** em código, arquivo versionado ou commit. Use **variável de ambiente** ou **secret store** (Credential Manager/DPAPI, Key Vault, Vault, segredos do agendador/CI).
- Não imprima o token em log, `print`/`Write-Host`, trace de erro ou linha de comando (aparece no histórico e na lista de processos).
- Vazou: `Regenerate` ou `token.update` com `status: 1`, e revisar o *Audit log* do usuário dono.
- Conta de serviço própria por automação: o *Audit log* identifica a origem.

### 2.5 Permissões por user role: *Access to API*

Propriedades da [role](manual-oficial/api/reference/role/object.md): `api.access` (`0` desabilitado, **padrão [8.0]**; `1` habilitado), `api.mode` (`0` deny list, padrão; `1` allow list) e `api` (métodos; curingas `*`, `dashboard.*`, `*.export`).

- **[8.0] Allow list vazia agora nega tudo** (antes era ignorada e liberava tudo). Lista vazia em deny list continua permitindo tudo.
- **[8.0] O upgrade insere `*`** nas roles que tinham *Allow list* vazia, para manter o acesso. **Revise** em *Users > User roles*: troque `*` pelos métodos necessários ou desmarque *Enabled*.
- **[8.0] Padrão de acesso:** instalações novas = API desabilitada em todas as roles; instalações existentes = só nas roles novas. **Divergência no manual:** a tabela de roles padrão em [user_roles.md](manual-oficial/web_interface/frontend_sections/users/user_roles.md) mostra *Enabled = Yes* para a *Super admin role*. Confira na sua UI.
- No upgrade, os métodos `hostinterface.create/update/delete/massadd/massremove` saem das listas das roles.
- Desmarcar ações em *Access to actions* revoga métodos de API ligados (ex.: *Execute scripts* revoga `script.execute`; *Manage API tokens* revoga todo `token.*`).
- Cada página de método informa o tipo mínimo de usuário (`host.create`: Admin/Super admin; `auditlog.get`, `user.create`, `hostgroup.create`, `proxy.create`: só Super admin).
- Além da role, o que cada token enxerga depende de **grupos de usuário** (permissão por host group, tag filters). **[8.0]** `proxy.get` só devolve proxies da *Proxy access list* do grupo.

Exemplo de [role.update](manual-oficial/api/reference/role/update.md): API liberada, negando `create`/`update`/`delete`:

```json
{
    "jsonrpc": "2.0",
    "method": "role.update",
    "params": [
        {
            "roleid": "5",
            "rules": {"api.access": "1", "api.mode": "0", "api": ["*.create", "*.update", "*.delete"]}
        }
    ],
    "id": 1
}
```

**Recomendação:** role de relatórios/leitura com allow list explícita (`api.mode: 1`, `api: ["*.get", "sla.getsli"]`). Mesmos campos acima; o manual não traz esse exemplo exato.

**Fontes:** [api.md](manual-oficial/api.md) · [user.login](manual-oficial/api/reference/user/login.md) · [user.logout](manual-oficial/api/reference/user/logout.md) · [user.checkAuthentication](manual-oficial/api/reference/user/checkauthentication.md) · [token object](manual-oficial/api/reference/token/object.md) · [token.get](manual-oficial/api/reference/token/get.md) · [token.update](manual-oficial/api/reference/token/update.md) · [UI API tokens](manual-oficial/web_interface/frontend_sections/users/api_tokens.md) · [role object](manual-oficial/api/reference/role/object.md) · [user roles (UI)](manual-oficial/web_interface/frontend_sections/users/user_roles.md) · [whatsnew.md](manual-oficial/whatsnew.md) · [changes.md](manual-oficial/api/changes.md) · [mcp_server.md](manual-oficial/concepts/mcp_server.md)

---

## 3. Convenções dos métodos get, paginação e desempenho

### 3.1 Parâmetros comuns a todos os `.get`

De [reference_commentary.md](manual-oficial/api/reference_commentary.md):

| Parâmetro | Efeito |
| --- | --- |
| `output` | Propriedades retornadas: lista ou `extend` (**padrão**). O ID vem sempre |
| `selectXxx` | Subconsulta (`selectInterfaces`, `selectTags`...): lista de campos, `extend` e, em alguns, `count`. `limitSelects` limita os registros |
| `filter` | Igualdade **exata**; valor ou array. Não vale para propriedades `text`. Alguns métodos aceitam extras (`host.get` aceita propriedades de interface) |
| `search` | `LIKE "%...%"`, sem diferenciar maiúsculas; só `string`/`text` |
| `searchByAny` | `true` = casa **qualquer** critério de `filter`/`search` (padrão: todos) |
| `searchWildcardsEnabled` | `true` habilita `*` no `search` |
| `startSearch` | `search` compara só o início (`LIKE "...%"`); ignorado com curinga habilitado |
| `excludeSearch` | Inverte o `search` |
| `sortfield` / `sortorder` | Campos variam por método; `ASC` (padrão) ou `DESC`. Sem `sortfield`, ordem indefinida |
| `limit` | Máximo de registros |
| `countOutput` | Só a contagem (string) |
| `preservekeys` | Resultado vira objeto indexado por ID |
| `editable` | `true` = só objetos com escrita (padrão `false`) |

- Nem todo método aceita todos: `trend.get` só tem `itemids`, `time_from`, `time_till`, `countOutput`, `limit`, `output`; `history.get` não lista `preservekeys`. Confira a página.
- ID reservado `"0"` filtra ou remove referência (`proxyid: "0"` desvincula proxy; `proxyids: "0"` filtra hosts monitorados pelo servidor).
- `flags` (LLD): `0` normal, `1` regra, `2` protótipo, `4` descoberto; somas: `6` descoberto a partir de protótipo, `3` protótipo de regra.

Exemplo do manual (curinga, ordenação e `limit`; `preservekeys: true` devolveria objeto indexado por ID):

```json
{
    "jsonrpc": "2.0",
    "method": "host.get",
    "params": {
        "output": ["hostid", "host"],
        "selectInterfaces": ["port"],
        "filter": {"port": ["10050", "10071"]},
        "search": {"host": "*server*"},
        "searchWildcardsEnabled": true,
        "searchByAny": true,
        "sortfield": "host",
        "sortorder": "DESC",
        "limit": 5
    },
    "id": 1
}
```

### 3.2 Paginação e desempenho em ambiente grande (ex.: 27 mil itens)

O manual **não descreve `offset`** nos `.get` (só `limit`) nem limites de tamanho de resposta/memória do PHP: **não confirmado no manual**. As estratégias abaixo combinam parâmetros confirmados e são **recomendação**:

1. **Conte antes:** `countOutput: true` com os mesmos filtros.
2. **Nunca `extend` em volume:** em `item.get`, só `itemid, hostid, key_, name, state, error`.
3. **Filtre no servidor:** `hostids`, `groupids`, `templateids`, `monitored`, `filter`, `with_triggers`, `tags`. Baixar tudo e filtrar no cliente é o que estoura memória.
4. **Duas fases por ID:** (a) `output: ["itemid"]` + `sortfield: "itemid"`; (b) detalhes em lotes (`itemids` com 500-1000 IDs).
5. **Particione** por `hostids` (200-500 por chamada) ou por grupo.
6. **Paginação por chave onde existe faixa:** `problem.get`/`event.get` têm `eventid_from`/`eventid_till`; ordene por `eventid` ASC, use `limit` e avance com o último `eventid` + 1. `history.get`/`trend.get`: fatias de `time_from`/`time_till`.
7. **Subconsultas pesam** (`selectItems`, `selectTriggers`...): use `limitSelects` ou `count`.
8. **Use geradores** e grave por lote; evite concorrência alta (o manual não dá limite; o MCP server avisa que não faz *rate limit*).

Fase 1 em JSON (a fase 2 repete `item.get` com `"itemids": [<lote>]`). `filter.state` aplica a regra geral de `filter` à propriedade `state`, sem exemplo pronto no manual:

```json
{
    "jsonrpc": "2.0",
    "method": "item.get",
    "params": {"output": ["itemid"], "monitored": true, "filter": {"state": 1}, "sortfield": "itemid"},
    "id": 1
}
```

**Fontes:** [reference_commentary.md](manual-oficial/api/reference_commentary.md) · [host.get](manual-oficial/api/reference/host/get.md) · [item.get](manual-oficial/api/reference/item/get.md) · [problem.get](manual-oficial/api/reference/problem/get.md) · [event.get](manual-oficial/api/reference/event/get.md) · [history.get](manual-oficial/api/reference/history/get.md) · [trend.get](manual-oficial/api/reference/trend/get.md) · [mcp_server.md](manual-oficial/concepts/mcp_server.md)

---

## 4. Receitas

Cada receita: objetivo, métodos, requisição, atenção, fonte. Todas assumem o cabeçalho `Authorization: Bearer <token>`.

### 4.1 Hosts: leitura

**Objetivo:** inventariar hosts com interfaces, templates, tags e grupos. **Método:** [`host.get`](manual-oficial/api/reference/host/get.md).

```json
{
    "jsonrpc": "2.0",
    "method": "host.get",
    "params": {
        "output": [
            "hostid",
            "host",
            "name",
            "status",
            "monitored_by",
            "proxyid",
            "proxy_groupid",
            "active_available"
        ],
        "selectInterfaces": ["interfaceid", "type", "ip", "port", "main", "available", "error"],
        "selectParentTemplates": ["templateid", "host"],
        "selectTags": ["tag", "value"],
        "selectHostGroups": ["groupid", "name"],
        "sortfield": "host",
        "limit": 200
    },
    "id": 1
}
```

(adaptado de [api.md](manual-oficial/api.md) e [host.get](manual-oficial/api/reference/host/get.md); campos conforme [host object](manual-oficial/api/reference/host/object.md))

- Grupos voltam em **`hostgroups`**; templates em **`parentTemplates`** (`link_type`: 0 manual, 1 via LLD).
- Sem filtro só vêm hosts; `templated_hosts` (flag) traz hosts **e** templates; `monitored_hosts`, só monitorados.
- Filtros: **grupo** `groupids`; **proxy** `proxyids`; **proxy group** `proxy_groupids`; **template** `templateids`; **tag** `tags: [{"tag","value","operator"}]` + `evaltype` (0 And/Or, 2 Or; operadores 0 contém, 1 igual, 2 não contém, 3 não igual, 4 existe, 5 não existe). **[8.0]** `monitored_by`: 0 servidor, 1 proxy, 2 proxy group; `assigned_proxyid` = proxy atribuído no proxy group.
- **Disponibilidade:** fica na **interface** (`available`: 0 desconhecido, 1 disponível, 2 indisponível; `error`, `errors_from`, `disable_until`). Agente **ativo**: `active_available` no host (0/1/2). O `filter` do `host.get` aceita propriedades de interface (ex.: `"filter": {"available": 2}`).
- Manutenção em vigor: `maintenance_status`, `maintenanceid`, `maintenance_type`, `maintenance_from`.
- Contar hosts por grupo: [`hostgroup.get`](manual-oficial/api/reference/hostgroup/get.md) com `with_hosts: true` e `selectHosts: "count"`.

**Fontes:** [host.get](manual-oficial/api/reference/host/get.md) · [host object](manual-oficial/api/reference/host/object.md) · [hostinterface object](manual-oficial/api/reference/hostinterface/object.md) · [hostinterface.get](manual-oficial/api/reference/hostinterface/get.md) · [hostgroup.get](manual-oficial/api/reference/hostgroup/get.md)

### 4.2 Hosts: escrita, templates e interfaces

**Métodos:** [`host.create`](manual-oficial/api/reference/host/create.md), [`host.update`](manual-oficial/api/reference/host/update.md), [`host.massadd`](manual-oficial/api/reference/host/massadd.md), [`host.massremove`](manual-oficial/api/reference/host/massremove.md), [`host.delete`](manual-oficial/api/reference/host/delete.md).

Criar host (exemplo do manual):

```json
{
    "jsonrpc": "2.0",
    "method": "host.create",
    "params": {
        "host": "Linux server",
        "interfaces": [{"type": 1, "main": 1, "useip": 1, "ip": "192.168.3.1", "dns": "", "port": "10050"}],
        "groups": [{"groupid": "50"}],
        "tags": [{"tag": "host-name", "value": "linux-server"}],
        "templates": [{"templateid": "20045"}],
        "macros": [{"macro": "{$USER_ID}", "value": "123321"}]
    },
    "id": 1
}
```

- `groups` é obrigatório (sem ele: `-32602 Invalid params`, "No groups for host ..."). Interface SNMP exige `details`.
- **[8.0]** `monitored_by` é obrigatório se a role do usuário tiver *Select "server" for monitoring* desabilitado (ação `select_server_for_monitoring`): informe `monitored_by: 1` + `proxyid` ou `2` + `proxy_groupid`.
- `create`/`update` aceitam **array** (vários hosts por chamada; IDs retornados na mesma ordem).

**`host.update` substitui listas inteiras.** Só as propriedades enviadas mudam, mas estas **substituem** o conjunto atual:

| Parâmetro | Efeito |
| --- | --- |
| `groups`, `tags`, `macros` | Os não listados são removidos |
| `interfaces` | Interfaces não listadas são **removidas** |
| `templates` | Os não listados são **apenas desvinculados** (itens/triggers herdados ficam) |
| `templates_clear` | Desvincula **e limpa** as entidades herdadas |

Desvincular e limpar (exemplo do manual):

```json
{
    "jsonrpc": "2.0",
    "method": "host.update",
    "params": {"hostid": "10126", "templates_clear": [{"templateid": "10124"}, {"templateid": "10125"}]},
    "id": 1
}
```

- Habilitar vários hosts: `params` como array `[{"hostid":"10127","status":0},{"hostid":"10128","status":0}]` (`status` 0 ativo, 1 desabilitado).
- **Acrescentar sem substituir:** `host.massadd` (`hosts` só com `hostid`; `groups`, `interfaces`, `macros`, `templates`). **Não** aceita `tags`: para somar uma tag, leia (`selectTags`) e envie a lista completa em `host.update`.
- **Remover:** `host.massremove` com `hostids` + `groupids`, `interfaces` (só `ip`, `dns`, `port`), `macros`, `templateids` (desvincula) e `templateids_clear` (desvincula e limpa).

#### Interfaces no 8.0 **[8.0]**

- **Removidos:** `hostinterface.create`, `.update`, `.delete`, `.massadd`, `.massremove`. **Permanece:** [`hostinterface.get`](manual-oficial/api/reference/hostinterface/get.md).
- **Novo modo:** pelos métodos de **host**: `host.create`/`host.update` com `interfaces` (substitui o conjunto), `host.massadd` com `interfaces` (acrescenta), `host.massremove` com `interfaces` (remove).
- No [objeto interface](manual-oficial/api/reference/hostinterface/object.md), `interfaceid` é *required* para update: inclua o `interfaceid` das interfaces mantidas/alteradas, senão elas são removidas.
- Efeito em itens ligados a uma interface recriada sem `interfaceid`: **não confirmado no manual** (teste em homologação).
- **[8.0]** `details` SNMP ganhou `retries` (0-100) e `max_repetitions` aceita macros de usuário.
- Também removidos no 8.0: `host.massupdate` (use `host.update`), `hostgroup.massupdate`, `template.massupdate`, `templategroup.massupdate` (use `update`/`massadd`/`massremove`). `host.massadd`/`host.massremove` **continuam**.

**Fontes:** [host.create](manual-oficial/api/reference/host/create.md) · [host.update](manual-oficial/api/reference/host/update.md) · [host.massadd](manual-oficial/api/reference/host/massadd.md) · [host.massremove](manual-oficial/api/reference/host/massremove.md) · [host.delete](manual-oficial/api/reference/host/delete.md) · [hostinterface object](manual-oficial/api/reference/hostinterface/object.md) · [changes.md](manual-oficial/api/changes.md) · [role object](manual-oficial/api/reference/role/object.md) · [whatsnew.md](manual-oficial/whatsnew.md)

### 4.3 Itens, LLD e triggers

#### Itens com problema (não suportados)

[`item.get`](manual-oficial/api/reference/item/get.md). No [objeto item](manual-oficial/api/reference/item/object.md): `state` (0 normal, 1 não suportado), `error` (texto), `status` (0 ativo, 1 desabilitado), `lastclock`, `lastvalue`.

```json
{
    "jsonrpc": "2.0",
    "method": "item.get",
    "params": {
        "output": ["itemid", "hostid", "name", "key_", "type", "state", "error"],
        "monitored": true,
        "filter": {"state": 1},
        "selectHosts": ["hostid", "host"],
        "sortfield": "itemid",
        "limit": 1000
    },
    "id": 1
}
```

(`monitored`, `filter` e `selectHosts` são documentados na página; `monitored: true` ignora itens desabilitados e hosts não monitorados.) Em 27 mil itens, pagine (seção 3.2). `webitems` (flag) inclui itens web. Regras LLD têm os mesmos `state`/`error` em `discoveryrule.get`.

#### Criar itens

[`item.create`](manual-oficial/api/reference/item/create.md) (aceita array). `type`: 0 agente, 2 trapper, 3 simple, 5 interno, 7 agente ativo, 9 web, 10 externo, 11 DB monitor, 12 IPMI, 13 SSH, 14 TELNET, 15 calculado, 16 JMX, 17 SNMP trap, 18 dependente, 19 HTTP agent, 20 SNMP agent, 21 script, 22 browser, **24 telemetry query [8.0]**. `value_type`: 0 float, 1 caractere, 2 log, 3 inteiro sem sinal, 4 texto, 5 binário, **6 JSON [8.0]**.

```json
{
    "jsonrpc": "2.0",
    "method": "item.create",
    "params": {
        "name": "Free disk space on /home/joe/",
        "key_": "vfs.fs.size[/home/joe/,free]",
        "hostid": "30074",
        "type": 0,
        "value_type": 3,
        "interfaceid": "30084",
        "tags": [{"tag": "component", "value": "storage"}],
        "delay": "30s"
    },
    "id": 1
}
```

- Dependente (`type 18`): `master_itemid` do mesmo `hostid`. HTTP agent (`19`): `url`, `query_fields`, `output_format`, `preprocessing`. Script (`21`): `params`, `parameters`, `timeout`. Exemplos na página.
- `interfaceid` é obrigatório para agente, IPMI, JMX, SNMP trap/agent em hosts; opcional para simple, external, SSH, TELNET, HTTP agent; ausente em template.
- Itens `value_type` 5 ou 6 **não** entram em expressão de trigger. Itens herdados/descobertos têm campos somente leitura: altere no template/protótipo.
- **[8.0]** `timeout` com comportamento atualizado (padrão `""` = usar proxy/global; 1-600s); `type 24` traz `query`, `time_shift`, `lookback_limit`, `granularity`.
- Habilitar/desabilitar: `item.update` com `{"itemid": "10092", "status": 0}`.

#### LLD: regras e protótipos

[`discoveryrule.*`](manual-oficial/api/reference/discoveryrule/create.md), [`itemprototype.*`](manual-oficial/api/reference/itemprototype/create.md), [`triggerprototype.*`](manual-oficial/api/reference/triggerprototype/create.md), [`hostprototype.*`](manual-oficial/api/reference/hostprototype/get.md). Exemplos do manual: regra `{"name":"Mounted filesystem discovery","key_":"vfs.fs.discovery","hostid":"10197","type":0,"interfaceid":"112","delay":"30s"}` e, para ela, o protótipo de trigger:

```json
{
    "jsonrpc": "2.0",
    "method": "triggerprototype.create",
    "params": {
        "description": "Free disk space is less than 20% on volume {#FSNAME}",
        "expression": "last(/Zabbix server/vfs.fs.size[{#FSNAME},pfree])<20",
        "tags": [{"tag": "volume", "value": "{#FSNAME}"}, {"tag": "type", "value": "{#FSTYPE}"}]
    },
    "id": 1
}
```

O protótipo de item usa `itemprototype.create` com `ruleid`, `hostid`, `key_` com `{#MACRO}` (ex.: `vfs.fs.size[{#FSNAME},free]`), `type`, `value_type`, `interfaceid`, `delay`. `discoveryrule.get` devolve `lifetime` (padrão `7d`: quando itens não mais descobertos são apagados). Entidades descobertas (`flags` 4/6) só mudam por regra/protótipo. **[8.0]** regras e protótipos de regra aceitam `type 24`; `itemprototype.get`, `triggerprototype.get` e `hostprototype.get` ganharam `selectInheritedTags`.

#### Triggers

[`trigger.get`](manual-oficial/api/reference/trigger/get.md), [`.create`](manual-oficial/api/reference/trigger/create.md), [`.update`](manual-oficial/api/reference/trigger/update.md), `.delete`. Em problema, por severidade (exemplo do manual): `{"output":["triggerid","description","priority"],"filter":{"value":1},"sortfield":"priority","sortorder":"DESC"}`. Criar com dependência e tag (array, exemplo do manual):

```json
{
    "jsonrpc": "2.0",
    "method": "trigger.create",
    "params": [
        {
            "description": "Processor load is too high on {HOST.NAME}",
            "expression": "last(/Linux server/system.cpu.load[percpu,avg1])>5",
            "dependencies": [{"triggerid": "17367"}]
        },
        {
            "description": "Service has stopped",
            "expression": "length(last(/Linux server/log[/var/log/system,Service .* has stopped]))<>0",
            "dependencies": [{"triggerid": "17368"}],
            "tags": [
                {
                    "tag": "service",
                    "value": "{{ITEM.VALUE}.regsub(\"Service (.*) has stopped\", \"\\1\")}"
                }
            ]
        }
    ],
    "id": 1
}
```

Com recuperação (campos do [objeto trigger](manual-oficial/api/reference/trigger/object.md); adaptado do exemplo acima): `"recovery_mode": 1, "recovery_expression": "last(/Linux server/system.cpu.load[percpu,avg1])<3"`.

- Propriedades: `recovery_mode` (0 expressão, 1 recovery expression, 2 nenhum), `correlation_mode` (0 todos, 1 se as tags casam) + `correlation_tag`, `type` (0 evento único, 1 múltiplos), `priority` (0-5), `status`, `opdata`, `comments`, `url`. Somente leitura: `value` (0 OK, 1 problema), `state`, `error`, `flags`, `templateid`.
- `trigger.update` **substitui** `tags` e `dependencies` por inteiro. Só as propriedades enviadas mudam.
- `trigger.get`: `monitored`, `active`, `only_true`, `min_severity`, `dependent`, `skipDependent`, `lastChangeSince/Till`, `tags`+`evaltype`, `expandExpression`; `selectDependencies`, `selectFunctions`, `selectLastEvent`, `selectTags`, `selectItems`, `selectHosts`.
- **[8.0]** `trigger.get`: `inheritedTags`, `selectInheritedTags`, `maintenanceids`; tag com `automatic` (somente leitura: 0 manual, 1 LLD); `opdata` passou de 255 para **2048** caracteres.
- **[8.0]** Recovery expression passa a ser avaliada também para eventos que não são problema (CEP): revise triggers com `recovery_mode` 1 ([whatsnew.md](manual-oficial/whatsnew.md)).

**Fontes:** [item.get](manual-oficial/api/reference/item/get.md) · [item.create](manual-oficial/api/reference/item/create.md) · [item object](manual-oficial/api/reference/item/object.md) · [discoveryrule.create](manual-oficial/api/reference/discoveryrule/create.md) · [discoveryrule.get](manual-oficial/api/reference/discoveryrule/get.md) · [itemprototype.create](manual-oficial/api/reference/itemprototype/create.md) · [triggerprototype.create](manual-oficial/api/reference/triggerprototype/create.md) · [trigger.get](manual-oficial/api/reference/trigger/get.md) · [trigger.create](manual-oficial/api/reference/trigger/create.md) · [trigger.update](manual-oficial/api/reference/trigger/update.md) · [trigger object](manual-oficial/api/reference/trigger/object.md) · [api.md](manual-oficial/api.md) · [whatsnew.md](manual-oficial/whatsnew.md)

### 4.4 Problemas e eventos

[`problem.get`](manual-oficial/api/reference/problem/get.md) traz problemas **não resolvidos** e resolvidos "recentemente" (janela `ok_period`, *Administration > General*); para resolvidos antigos use [`event.get`](manual-oficial/api/reference/event/get.md).

```json
{
    "jsonrpc": "2.0",
    "method": "problem.get",
    "params": {
        "output": "extend",
        "selectAcknowledges": "extend",
        "selectTags": "extend",
        "selectSuppressionData": "extend",
        "objectids": "15112",
        "recent": true,
        "sortfield": ["eventid"],
        "sortorder": "DESC"
    },
    "id": 1
}
```

(exemplo do manual; em produção troque `extend` por campos explícitos)

- Filtros: `groupids`, `hostids`, `objectids` (IDs de trigger), `severities`, `acknowledged`, `suppressed`, `symptom`, `recent` (`false` = só não resolvidos), `tags`+`evaltype`, `eventid_from/till`, `time_from/till`, `action`, `action_userids`. `sortfield` aceita só `eventid`. **[8.0]** `selectAcknowledges` ganhou `maintenanceid` (também em `event.get`).
- `event.get`: `value`, `problem_time_from/till`, `groupBy: "objectid"` com `countOutput` (ranking de triggers), `selectAlerts`, `selectHosts`, `selectRelatedObject`; `sortfield`: `eventid`, `objectid`, `clock`.

#### `event.acknowledge`

Máscara de bits em `action` (some os valores). Só eventos de **trigger** em estado de **problema**. Ações redundantes são **ignoradas** (reexecutar é seguro).

| Bit | Ação | Obrigatório junto |
| --- | --- | --- |
| 1 | Fechar | trigger com *manual close* e escrita |
| 2 | Reconhecer | |
| 4 | Mensagem | `message` |
| 8 | Alterar severidade | `severity` (0-5) |
| 16 | Remover reconhecimento | |
| 32 | Suprimir | `suppress_until` (timestamp Unix; `0` = indefinido) |
| 64 | Remover supressão | |
| 128 / 256 | Rank causa / sintoma | `cause_eventid` (sintoma) |

```json
{
    "jsonrpc": "2.0",
    "method": "event.acknowledge",
    "params": {"eventids": "20427", "action": 6, "message": "Problem resolved."},
    "id": 1
}
```

`action: 6` = reconhecer (2) + mensagem (4), exemplo do manual. Reconhecer e suprimir = `34` com `suppress_until`. A role precisa permitir a ação (*Acknowledge*, *Suppress*, *Close*, *Add comments*, *Change severity*).

**Fontes:** [problem.get](manual-oficial/api/reference/problem/get.md) · [event.get](manual-oficial/api/reference/event/get.md) · [event.acknowledge](manual-oficial/api/reference/event/acknowledge.md) · [acknowledgment](manual-oficial/events/acknowledgment.md) · [changes.md](manual-oficial/api/changes.md)

### 4.5 Histórico e tendências

[`history.get`](manual-oficial/api/reference/history/get.md), [`trend.get`](manual-oficial/api/reference/trend/get.md), [`history.push`](manual-oficial/api/reference/history/push.md), [`history.clear`](manual-oficial/api/reference/history/clear.md).

`history` (tipo) deve **casar com o `value_type` do item**: 0 float, 1 caractere, 2 log, 3 inteiro (**padrão**), 4 texto, 5 binário, **6 JSON [8.0]**. Tipo errado devolve vazio, indistinguível de "sem dados".

```json
{
    "jsonrpc": "2.0",
    "method": "history.get",
    "params": {
        "output": "extend",
        "history": 0,
        "itemids": "23296",
        "sortfield": "clock",
        "sortorder": "DESC",
        "limit": 10
    },
    "id": 1
}
```

`trend.get` (exemplo do manual): `{"output":["itemid","clock","num","value_min","value_avg","value_max"],"itemids":["23715"],"limit":"1"}`.

- **Volume:** sempre `itemids`, janela (`time_from`/`time_till`) e `limit`; fatie períodos longos (1 h/1 dia) e lotes de itens; para períodos longos prefira trends. Ambos podem devolver dados de entidades já apagadas até o housekeeper limpar.
- **[8.0] `maxValueSize`** (só `history` 5 ou 6): bytes do campo `value`; padrão **65536 (64 KiB)**; faixa 1 a 134217728; `null` = sem limite. **Quebra:** binários (`history=5`) sem `maxValueSize: null` saem truncados em 64 KiB.
- Com ClickHouse, `history.get` não ordena por `ns`; `search` em `value` não funciona em `history=6`. `trend.get` não tem `sortfield`.
- `history.push`: `itemid` **ou** `host`+`key`, `value`, `clock`, `ns`; erros por registro (ex.: "Item is disabled."); gera auditoria *Push*. `history.clear` apaga histórico de itens (destrutivo; backup e lista conferida antes).

**Fontes:** [history.get](manual-oficial/api/reference/history/get.md) · [trend.get](manual-oficial/api/reference/trend/get.md) · [history.push](manual-oficial/api/reference/history/push.md) · [history.clear](manual-oficial/api/reference/history/clear.md) · [changes.md](manual-oficial/api/changes.md)

### 4.6 Manutenção

[`maintenance.create`](manual-oficial/api/reference/maintenance/create.md), [`.update`](manual-oficial/api/reference/maintenance/update.md), [`.delete`](manual-oficial/api/reference/maintenance/delete.md), [`.get`](manual-oficial/api/reference/maintenance/get.md) (escrita: Admin/Super admin; role *Create and edit maintenance*).

Recorrente (todo domingo 18:00, 1 h, com tags de problema; exemplo do manual):

```json
{
    "jsonrpc": "2.0",
    "method": "maintenance.create",
    "params": {
        "name": "Sunday maintenance",
        "active_since": 1773720240,
        "active_till": 1805256240,
        "tags_evaltype": 0,
        "groups": [{"groupid": "20"}],
        "timeperiods": [{"period": 3600, "timeperiod_type": 3, "start_time": 64800, "every": 1, "dayofweek": 64}],
        "tags": [
            {"tag": "service", "operator": "0", "value": "mysqld"},
            {"tag": "error", "operator": "2", "value": ""}
        ]
    },
    "id": 1
}
```

**Ad hoc / sob demanda [8.0]** (exemplo "Creating ad-hoc maintenance": grupo + trigger + nome de evento, 1 h, período único):

```json
{
    "jsonrpc": "2.0",
    "method": "maintenance.create",
    "params": {
        "name": "Ad-hoc maintenance",
        "active_since": 1792057740,
        "active_till": 1792061340,
        "tags_evaltype": 0,
        "groups": [{"groupid": "4"}],
        "triggers": [{"triggerid": "12345"}],
        "timeperiods": [{"period": 3600, "timeperiod_type": 0, "start_date": 1792057740}],
        "event_names": [{"operator": "2", "value": "Printer: ink low"}]
    },
    "id": 1
}
```

- `active_since` (inclusivo) e `active_till` (exclusivo) são obrigatórios e arredondados a minutos. `timeperiods` obrigatório: `timeperiod_type` 0 única vez (`start_date`), 2 diário, 3 semanal (`dayofweek` em bitmask 1 seg ... 64 dom; `start_time` em segundos), 4 mensal (`day` ou `dayofweek`+`every`, `month` em bitmask); `period` 300 a 86399940 s.
- Informe `groups` ou `hosts` (ou, **[8.0]**, `triggers`). `maintenance_type`: 0 com coleta (padrão), 1 sem coleta; `tags`, `event_names` e `triggers` só valem **com** coleta.
- **[8.0]** Novos: `triggers`, `event_names`; `maintenance.get` com `triggerids`, `selectTriggers`, `selectEventNames`; operadores de tag "não igual"/"não contém" (0 igual, 1 não igual, 2 contém, 3 não contém).
- **`maintenance.update` substitui** `groups`, `hosts`, `triggers`, `event_names`, `tags` e `timeperiods`: para acrescentar um host, leia (`selectHosts`) e envie a lista completa.
- `maintenance.create` **não é idempotente**: busque por `filter: {"name": ...}` antes (o [MCP tools](manual-oficial/concepts/mcp_server/tools.md) dá o mesmo alerta).
- A UI também cria manutenção sob demanda pelo menu do evento ([whatsnew.md](manual-oficial/whatsnew.md)).

**Fontes:** [maintenance.create](manual-oficial/api/reference/maintenance/create.md) · [maintenance.update](manual-oficial/api/reference/maintenance/update.md) · [maintenance.get](manual-oficial/api/reference/maintenance/get.md) · [maintenance object](manual-oficial/api/reference/maintenance/object.md) · [events/maintenance](manual-oficial/events/maintenance.md) · [whatsnew.md](manual-oficial/whatsnew.md) · [changes.md](manual-oficial/api/changes.md)

### 4.7 Templates, valuemaps, macros, grupos e proxies

**Templates** ([`template.get/create/update/delete`](manual-oficial/api/reference/template/get.md), [`massadd`](manual-oficial/api/reference/template/massadd.md), [`massremove`](manual-oficial/api/reference/template/massremove.md); `templategroup.*`). Buscar por nome (exemplo do manual): `template.get` com `{"output": "extend", "filter": {"host": ["Linux by Zabbix agent", "Windows by Zabbix agent"]}}`.

- Em template, `host` = nome técnico, `name` = visível. `template.create` exige `groups` (grupos de **template**).
- `template.update`: `groups`, `tags`, `macros`, `templates` **substituem**; `templates_clear` desvincula e limpa.
- `template.massadd`: `templates_link`, `groups`, `macros`. `template.massremove`: `templateids_link` (desvincula), `templateids_clear` (desvincula e limpa), `groupids`, `macros`.
- **[8.0]** `template.get` ganhou `inheritedTags`/`selectInheritedTags`.

**Value maps** (`valuemap.create`, só Super admin): exige `hostid` (host **ou** template dono), `name`, `mappings`. `type` do mapeamento: 0 igual, 1 maior/igual, 2 menor/igual, 3 intervalo, 4 regex, 5 padrão. Exemplo: `{"hostid":"50009","name":"Service state","mappings":[{"type":"1","value":"1","newvalue":"Up"},{"type":"5","newvalue":"Down"}]}`.

**Macros** ([`usermacro.get`](manual-oficial/api/reference/usermacro/get.md); `create`/`update`/`delete` de host/template; `createglobal`/`updateglobal`/`deleteglobal` só Super admin). Exemplo: `usermacro.create` com `{"hostid":"10198","macro":"{$SNMP_COMMUNITY}","value":"public"}` (retorna `hostmacroids`; as globais, `globalmacroids`).

- `type`: 0 texto, 1 **secreta** (valor *write-only*, a API nunca devolve), 2 Vault. Credenciais: macro secreta; **nunca** senha em macro de texto nem em script.
- Macro criada por LLD (`automatic: 1`) precisa ser convertida em manual antes de alterar. `host.update` com `macros` substitui todas; para somar use `host.massadd` ou `usermacro.create`.

**Grupos de hosts:** [`hostgroup.get`](manual-oficial/api/reference/hostgroup/get.md) (`with_hosts`, `with_monitored_hosts`, `with_items`, `with_triggers`...), `hostgroup.create` (só Super admin; `name`), `update`, `delete`. `massadd` (`groups` + `hosts`) e `massremove` (`groupids` + `hostids`); [`propagate`](manual-oficial/api/reference/hostgroup/propagate.md) copia permissões e/ou tag filters aos subgrupos (exige `permissions` ou `tag_filters`).

**Proxies e proxy groups:** [`proxy.get`](manual-oficial/api/reference/proxy/get.md) com `proxyids`, `proxy_groupids`, `selectHosts` (aceita `count`), `selectAssignedHosts`, `selectProxyGroup`, **[8.0]** `selectApm`. Campos de estado: `state` (0 desconhecido, 1 offline, 2 online), `lastaccess`, `version` (`70002` = 7.0.2), `compatibility` (0 indefinida, 1 atual, 2 desatualizada, 3 não suportada ou pior), `operating_mode` (0 ativo, 1 passivo).

```json
{
    "jsonrpc": "2.0",
    "method": "proxy.get",
    "params": {
        "output": [
            "proxyid",
            "name",
            "operating_mode",
            "state",
            "lastaccess",
            "version",
            "compatibility",
            "proxy_groupid"
        ],
        "selectHosts": "count",
        "sortfield": "name"
    },
    "id": 1
}
```

(adaptado de `proxy.get`.) Reatribuir hosts: `proxy.update` com `hosts` (exemplo "Change hosts monitored by a proxy"). `proxygroup.get`: `state` 0 desconhecido, 1 offline, 2 recuperando, 3 online, 4 degradando; `failover_delay` (10s-15m), `min_online` (1-1000), `selectProxies`. `proxy.create`/`proxygroup.create`: só Super admin. **[8.0]** `proxy.get` respeita a *Proxy access list* do usuário.

**Fontes:** [template.get](manual-oficial/api/reference/template/get.md) · [template.update](manual-oficial/api/reference/template/update.md) · [template.massadd](manual-oficial/api/reference/template/massadd.md) · [template.massremove](manual-oficial/api/reference/template/massremove.md) · [valuemap.create](manual-oficial/api/reference/valuemap/create.md) · [valuemap object](manual-oficial/api/reference/valuemap/object.md) · [usermacro object](manual-oficial/api/reference/usermacro/object.md) · [usermacro.create](manual-oficial/api/reference/usermacro/create.md) · [hostgroup.massadd](manual-oficial/api/reference/hostgroup/massadd.md) · [hostgroup.massremove](manual-oficial/api/reference/hostgroup/massremove.md) · [hostgroup.propagate](manual-oficial/api/reference/hostgroup/propagate.md) · [proxy object](manual-oficial/api/reference/proxy/object.md) · [proxy.update](manual-oficial/api/reference/proxy/update.md) · [proxygroup object](manual-oficial/api/reference/proxygroup/object.md) · [secret macros](manual-oficial/config/macros/secret_macros.md)

### 4.8 Serviços, SLA, dashboards, mídias, ações e scripts

**Serviços:** [`service.get`](manual-oficial/api/reference/service/get.md) (`serviceids`, `parentids`, `deep_parentids`, `childids`, `slaids`, `tags`, `problem_tags`; `selectChildren`, `selectParents`, `selectProblemEvents`, `selectStatusTimeline`), `service.create/update/delete`. `status` `-1` = OK; senão, severidade do problema mais crítico. `algorithm`: 0 OK, 1 mais crítico se **todos** os filhos têm problema, 2 mais crítico entre os filhos.

**SLA:** o método de cálculo chama-se **`sla.getsli`** (não existe `sla.getsla` na API 8.0). Exemplo do manual:

```json
{
    "jsonrpc": "2.0",
    "method": "sla.getsli",
    "params": {"slaid": "1", "serviceids": [1, 4], "periods": 1, "period_to": 1761861599},
    "id": 1
}
```

Retorno: `periods` (`period_from` inclusivo, `period_to` exclusivo), `serviceids` (ordem **indefinida**: mapeie pelo índice do `serviceids` **da resposta**) e `sli[período][serviço]` com `uptime`, `downtime`, `sli` (%), `error_budget` (s) e `excluded_downtimes`. `periods` aceita 1-100 (padrão 20); regras de partição na página. Objeto SLA: `period` (0 diário ... 4 anual), `slo` (0-100), `timezone`, `status`. `sla.create`: Admin/Super admin e role *Manage SLA*.

**Dashboards:** [`dashboard.create/update/get/delete`](manual-oficial/api/reference/dashboard/create.md). `pages` é obrigatório no `create`; widgets têm `type`, `x`, `y`, `width`, `height` e `fields` (`type`, `name`, `value`; campos por widget em `dashboard/widget_fields`). No `update`, páginas são identificadas por `dashboard_pageid` (as não reaproveitadas são **apagadas**), e `users`/`userGroups` (compartilhamento) **substituem**. Exemplo do manual: widget `problems` com `fields: [{"type":1,"name":"tags.0.tag","value":"service"}, ...]` e `userGroups: [{"usrgrpid":"7","permission":2}]`. **[8.0]** widget `scatterplot` e campos novos em widgets `graph`, `svggraph`, `piechart`, `topitems`, `geomap`, `honeycomb`. Para copiar dashboards entre ambientes use `configuration.export/import` com `dashboards` **[8.0]** (4.10). Dashboards de template: `templatedashboard.*`.

**Mídias e ações:** [`mediatype.*`](manual-oficial/api/reference/mediatype/object.md) (`type`: 0 e-mail, 1 script, 2 SMS, 4 webhook, **5 Push [8.0]**; só Super admin cria). Habilitar: `mediatype.update` `{"mediatypeid":"6","status":"0"}`. [`action.*`](manual-oficial/api/reference/action/update.md) (`eventsource` constante; `status` 0/1): desabilitar = `action.update` `{"actionid":"2","status":"1"}`. **[8.0]** `conditiontype 29` (proxy group) em ações de discovery/autoregistration.

**Scripts:** [`script.execute`](manual-oficial/api/reference/script/execute.md) com `scriptid` + (`hostid` **ou** `eventid`), opcional `manualinput`; retorna `response` ("success"), `value` (saída) e `debug` (só webhook). `script.getscriptsbyhosts`/`getscriptsbyevents` listam scripts aplicáveis. Exige a ação *Execute scripts*; quem executa comandos em servidor/agente deve ser auditado (ação *Execute* no *Audit log*).

**Fontes:** [service.get](manual-oficial/api/reference/service/get.md) · [service object](manual-oficial/api/reference/service/object.md) · [sla.getsli](manual-oficial/api/reference/sla/getsli.md) · [sla object](manual-oficial/api/reference/sla/object.md) · [SLA (UI)](manual-oficial/it_services/sla.md) · [dashboard.create](manual-oficial/api/reference/dashboard/create.md) · [dashboard.update](manual-oficial/api/reference/dashboard/update.md) · [mediatype object](manual-oficial/api/reference/mediatype/object.md) · [mediatype.update](manual-oficial/api/reference/mediatype/update.md) · [action.update](manual-oficial/api/reference/action/update.md) · [script.execute](manual-oficial/api/reference/script/execute.md) · [changes.md](manual-oficial/api/changes.md)

### 4.9 Usuários, roles, tokens e auditoria

- **`user.create`** (Super admin): `username`, `passwd` (*write-only*), `roleid`, `usrgrps`, `medias`. Para contas de serviço use token; nunca deixe senha em script. **[8.0]** `default_maintenance_period` em `user.create/get/update`.
- **`usergroup.create`:** permissão por host group em `hostgroup_rights` (`{"id": "2", "permission": 0}`) e `users`. **[8.0]** `proxies`/`proxy_groups` (*Proxy access list*, com `proxy_mode`/`proxy_group_mode`), `apm_filters`; `usergroup.get` com `selectProxies`, `selectProxyGroups`, `selectApmFilters`.
- **`role.*`:** **[8.0]** `role.get` aceita `current: true` (só a role do usuário autenticado: o script pode checar a própria permissão de API).
- **`token.*`:** seção 2.3.
- **[`auditlog.get`](manual-oficial/api/reference/auditlog/get.md) (só Super admin):** `auditids`, `userids`, `time_from`, `time_till`, `sortfield` (`auditid`, `userid`, `clock`). Campos: `action` (0 add, 1 update, 2 delete, 4 logout, 7 execute, 8 login, 9 login falho, 10 limpar histórico, 11 refresh de config, 12 push), `resourcetype`, `resourceid`, `resourcename`, `recordsetid` (agrupa os registros de uma operação), `details` (JSON). Exemplo: `{"output":"extend","sortfield":"clock","sortorder":"DESC","limit":2}`.
- O *Audit log* só grava se *Enable audit logging* estiver marcado em *Administration > Audit log*. Alteração por token é registrada contra o **usuário dono**. **Recomendação:** após carga em lote, confira `auditlog.get` por `userids` e `time_from`.

**Fontes:** [user.create](manual-oficial/api/reference/user/create.md) · [user object](manual-oficial/api/reference/user/object.md) · [usergroup.create](manual-oficial/api/reference/usergroup/create.md) · [role.get](manual-oficial/api/reference/role/get.md) · [auditlog.get](manual-oficial/api/reference/auditlog/get.md) · [auditlog object](manual-oficial/api/reference/auditlog/object.md) · [Reports > Audit log](manual-oficial/web_interface/frontend_sections/reports/audit_log.md) · [Administration > Audit log](manual-oficial/web_interface/frontend_sections/administration/audit_log.md)

### 4.10 Export/import e backup de templates

[`configuration.export`](manual-oficial/api/reference/configuration/export.md), [`configuration.importcompare`](manual-oficial/api/reference/configuration/importcompare.md), [`configuration.import`](manual-oficial/api/reference/configuration/import.md).

**Export:** `format` (`yaml`, `xml`, `json`, `raw`), `prettyprint`, `options` com listas de **IDs**: `host_groups`, `hosts`, `images`, `maps`, `mediaTypes`, `template_groups`, `templates`, `dashboards`, **`global_regexes` [8.0]**. Retorna **uma string**. Admin/User exportam só o que têm permissão e não exportam media types.

```json
{
    "jsonrpc": "2.0",
    "method": "configuration.export",
    "params": {"options": {"templates": ["10571"]}, "format": "json", "prettyprint": true},
    "id": 1
}
```

(o manual mostra `format: "xml"`; `json` e `prettyprint` são valores da tabela de parâmetros)

**Import:** `format` (`yaml`, `xml`, `json`), `source` (string), `rules` (**obrigatório**; sem regras nada é alterado), `returnMissingObjects` **[8.0]**. Todas as flags têm padrão `false`:

| Regra | Flags |
| --- | --- |
| `host_groups`, `template_groups`, `hosts`, `templates`, `maps`, `mediaTypes`, `images`, `global_regexes` **[8.0]**, `dashboards` **[8.0]** | `createMissing`, `updateExisting` |
| `items`, `triggers`, `graphs`, `discoveryRules`, `httptests`, `valueMaps`, `templateDashboards` | `createMissing`, `updateExisting`, `deleteMissing` |
| `templateLinkage` | `createMissing`, `deleteMissing` (desvincula sem apagar entidades herdadas) |

Cuidado: com `deleteMissing`, itens/triggers ausentes no arquivo são **apagados** do banco (é o que o exemplo do manual faz). `dashboards` com `updateExisting` reescreve páginas e widgets; `global_regexes` com `updateExisting` sobrescreve subexpressões.

**Dry-run nativo:** `configuration.importcompare` recebe o mesmo `format`/`source`/`rules` e devolve **o que mudaria**, sem gravar (compara só host groups e templates; triggers e gráficos só de templates importados).

```json
{
    "jsonrpc": "2.0",
    "method": "configuration.importcompare",
    "params": {
        "format": "json",
        "rules": {
            "templates": {"createMissing": true, "updateExisting": true},
            "items": {"createMissing": true, "updateExisting": true, "deleteMissing": true},
            "triggers": {"createMissing": true, "updateExisting": true, "deleteMissing": true},
            "template_groups": {"createMissing": true, "updateExisting": true}
        },
        "source": "<conteudo do arquivo exportado>"
    },
    "id": 1
}
```

Casamento por `uuid` (UUIDv4, 32 hex sem hífens). Arquivos montados à mão devem ter UUID novo por elemento; outras versões ou com hífen são **rejeitados** ([xml_export_import.md](manual-oficial/config/xml_export_import.md)).

**Receita "backup versionado de templates":**

1. `template.get` (`output: ["templateid","host"]`) e, para cada um, `configuration.export` (`json`, `prettyprint`); grave `<nome-saneado>.json` em UTF-8 com `\n`.
2. Versione a pasta no Git (um commit por execução, só se houver diferença; registre `apiinfo.version` na mensagem).
3. **Antes** de import/alteração em massa: exporte os templates afetados e rode `importcompare`.
4. Restauração: `configuration.import` com `createMissing`/`updateExisting`, **sem** `deleteMissing` (salvo se precisar do estado exato).

```python
import re
import pathlib

def backup_templates(z, outdir, names=None):          # z = cliente da seção 6.2
    params = {"output": ["templateid", "host"], "sortfield": "host"}
    if names:
        params["filter"] = {"host": names}
    out = pathlib.Path(outdir)
    out.mkdir(parents=True, exist_ok=True)
    for t in z.call("template.get", params):
        data = z.call("configuration.export", {"format": "json", "prettyprint": True,
                                               "options": {"templates": [t["templateid"]]}})
        with open(out / (re.sub(r"[^\w.-]+", "_", t["host"]) + ".json"), "w",
                  encoding="utf-8", newline="\n") as fh:
            fh.write(data)
```

Se o export é **determinístico** (ordem estável para diffs limpos): **não confirmado no manual**; compare duas execuções seguidas. Export não substitui backup do banco (não cobre histórico nem usuários).

**Fontes:** [configuration.export](manual-oficial/api/reference/configuration/export.md) · [configuration.import](manual-oficial/api/reference/configuration/import.md) · [configuration.importcompare](manual-oficial/api/reference/configuration/importcompare.md) · [XML export/import](manual-oficial/config/xml_export_import.md) · [changes.md](manual-oficial/api/changes.md)

### 4.11 Lote, idempotência e dry-run

**Batch / multicall:** o manual **não descreve** vários objetos JSON-RPC num único `POST` nem método `multicall`: **não confirmado no manual**. Confirmado como lote:

- `create`/`update` aceitam **array de objetos** (IDs do `create` na ordem da entrada); `delete` aceita array de IDs.
- Métodos "mass": `host.massadd/massremove`, `hostgroup.massadd/massremove/propagate`, `template.massadd/massremove`, `templategroup.massadd/massremove/propagate`.
- Se um item do array é inválido a chamada devolve **erro** (seção 5). Atomicidade parcial: **não confirmado**; trate como tudo-ou-nada e valide antes.

**Idempotência (recomendação, com base nos comportamentos acima):**

| Operação | Idempotente? | Proteção |
| --- | --- | --- |
| `.get` | Sim | |
| `.update` com valor absoluto (`status`, `priority`) | Sim | |
| `.update` com listas (`tags`, `macros`, `templates`, `interfaces`, `groups`) | Sim, **destrutivo** (substitui o conjunto) | Ler, mesclar, enviar a lista completa |
| `event.acknowledge` | Sim (ação redundante é ignorada) | |
| `.create`, `maintenance.create` | **Não** | `.get` por chave natural (nome, `key_`) antes |
| `token.generate`/*Regenerate* | Não (invalida o anterior) | Só quando intencional |
| `.delete`, `history.clear` | Irreversível | Backup + confirmação explícita |

**Dry-run:** (1) `.get` do estado atual; (2) calcular o novo valor no cliente e imprimir o diff; (3) só com `--apply`: salvar backup JSON do objeto original, executar o `.update` e conferir o retorno; (4) para configuração, `configuration.importcompare`.

```python
import json
import time

def set_host_status(z, hostid, new_status, apply=False, backup_dir="backup"):
    cur = z.call("host.get", {"hostids": hostid, "output": ["hostid", "host", "status"]})[0]
    if str(cur["status"]) == str(new_status):
        print(f"{cur['host']}: sem mudança")
        return
    print(f"{cur['host']}: status {cur['status']} -> {new_status}" + ("" if apply else " [dry-run]"))
    if apply:
        with open(f"{backup_dir}/host-{hostid}-{time.strftime('%Y%m%d-%H%M%S')}.json", "w",
                  encoding="utf-8") as fh:
            json.dump(cur, fh, ensure_ascii=False, indent=2)
        z.call("host.update", {"hostid": hostid, "status": new_status})
```

**Auditoria:** toda alteração via API entra no *Audit log* (`auditlog.get`; `userid`, `ip`, `recordsetid`). Mantenha também seu log de execução (método, quantidade, IDs retornados, duração) **sem** token nem segredos.

**Fontes:** [api.md](manual-oficial/api.md) · [host.massadd](manual-oficial/api/reference/host/massadd.md) · [hostgroup.propagate](manual-oficial/api/reference/hostgroup/propagate.md) · [event.acknowledge](manual-oficial/api/reference/event/acknowledge.md) · [configuration.importcompare](manual-oficial/api/reference/configuration/importcompare.md) · [auditlog.get](manual-oficial/api/reference/auditlog/get.md)

---

## 5. Tratamento de erros

Em falha, a resposta traz `error` **no lugar de** `result` ([api.md](manual-oficial/api.md)):

```json
{
    "jsonrpc": "2.0",
    "error": {"code": -32602, "message": "Invalid params.", "data": "No groups for host \"Linux server\"."},
    "id": 7
}
```

- `code` = código; `message` = resumo; `data` = detalhe (é o que mais ajuda). Causas citadas: valores inválidos, **timeout de sessão** e acesso a objetos inexistentes: o script deve tratar com elegância.
- **Códigos confirmados no manual:** `-32602 Invalid params.` (`host.create` sem `groups`) e `-32500 Application error.` (`data`: "Incorrect user name or password or account is temporarily blocked.", exemplo em [userdirectory.test](manual-oficial/api/reference/userdirectory/test.md)). A tabela completa de códigos e as mensagens de "sessão expirada"/"não autorizado": **não confirmado no manual**; diagnostique pelo `data`.
- **Erro parcial:** `history.push` pode responder `success` e listar erros por registro em `data[]` ("Item is disabled.", "No permissions to referred object or it does not exist."): confira cada elemento. O MCP server devolve erros do Zabbix **sem alteração** (`code`, `message`, `data`).

| Sintoma | Causa provável (confirmada no manual) | Ação |
| --- | --- | --- |
| Token válido, mas sem autenticar | `Authorization` descartado por Apache/NGINX | Ajustar o servidor web ([known_issues.md](manual-oficial/installation/known_issues.md)) |
| Todo método negado após upgrade | **[8.0]** role com `api.access = 0` ou allow list vazia | Revisar role (2.5) |
| `hostinterface.create` etc. inexistente | **[8.0]** removidos | `host.update`/`massadd`/`massremove` |
| Token recusado | `status: 1` ou `expires_at` vencido | `token.get` (`valid_at`/`expired_at`) e renovar |
| `history.get` vazio | `history` diferente do `value_type`; janela sem dados | Conferir o tipo do item |
| `Invalid params` em `.create` | Campo *required* ausente ou fora do domínio | Ler o `data` e "Parameter behavior" da página |
| Objeto "inexistente" | Permissão de host group/role | Testar com `editable: true` e o mesmo token |
| `.get` devolve menos que a UI | Permissões do usuário; **[8.0]** *Proxy access list* | Comparar usuário do token e da UI |
| `user.login` recusado | Conta bloqueada; grupo com MFA | Usar API token; `user.unblock` (só *Super admin*) |

**Versão da API x servidor:** chame `apiinfo.version` (sem autenticação) no início, compare com a versão para a qual o script foi escrito e registre-a no log e nos backups. Falhe cedo se a major diferir. O MCP server só tem compatibilidade **oficial** com a mesma versão do Zabbix.

**Fontes:** [api.md](manual-oficial/api.md) · [userdirectory.test](manual-oficial/api/reference/userdirectory/test.md) · [history.push](manual-oficial/api/reference/history/push.md) · [user.login](manual-oficial/api/reference/user/login.md) · [token.get](manual-oficial/api/reference/token/get.md) · [known_issues.md](manual-oficial/installation/known_issues.md) · [apiinfo.version](manual-oficial/api/reference/apiinfo/version.md) · [mcp tools](manual-oficial/concepts/mcp_server/tools.md)

---

## 6. Boas práticas e clientes mínimos

### 6.1 Regras para scripts (recomendações)

1. **TLS verificado.** Se a CA é interna, aponte o cliente para o *bundle* da CA (`ZABBIX_CA_BUNDLE`). **Desabilitar a verificação é um risco aceito somente em rede interna e deve ser decisão consciente, documentada e temporária** (expõe o token a interceptação). O manual segue a mesma linha: o MCP server tem `IgnoreURLCertErrors` ("use only in a development environment") e, **[8.0]**, templates e mídias HTTP verificam TLS por padrão.
2. **Token fora do código** (variável de ambiente/secret store) e nunca em log.
3. **Timeouts** de conexão e leitura sempre.
4. **Retry só em leitura** (`.get`, `apiinfo.version`), com espera crescente. **Não** repita `create`, `maintenance.create`, `token.generate`, `history.push` (o MCP server também nunca repete escrita).
5. **Backup do objeto antes de alterar** (`.get` salvo em JSON; templates: `configuration.export`).
6. **Dry-run por padrão**, `--apply` para gravar; idempotência (4.11).
7. **Lotes pequenos** com pausas. Tamanho máximo de lote: **não confirmado no manual**.
8. **Log estruturado** (método, quantidade, IDs, duração, erro) sem token, `passwd` ou macros secretas.
9. Com `user.login`, `user.logout` em `finally`. Com API token não há sessão a encerrar.
10. Tudo vem como string: converta (`int()`); para `eventid` compare numericamente. Envie **UTF-8** (nomes com acento).
11. Valide `apiinfo.version` no início. Use conta e role dedicadas, com allow list mínima.

### 6.2 Cliente mínimo em Python (requests)

Genérico. Variáveis: `ZABBIX_URL` (URL base do frontend, ex.: `https://zabbix.exemplo.local/zabbix`), `ZABBIX_TOKEN`, opcional `ZABBIX_CA_BUNDLE`. Sem credenciais embutidas.

```python
import os
import time
import requests


class ZabbixApiError(Exception):
    def __init__(self, method, error):
        self.code, self.message, self.data = error.get("code"), error.get("message"), error.get("data")
        super().__init__(f"{method}: [{self.code}] {self.message} | {self.data}")  # sem token


class ZabbixClient:
    def __init__(self, base_url=None, token=None, ca_bundle=None, timeout=(5, 60)):
        self.endpoint = (base_url or os.environ["ZABBIX_URL"]).rstrip("/") + "/api_jsonrpc.php"
        self._token = token or os.environ["ZABBIX_TOKEN"]
        # True = CA do sistema; ou caminho do bundle da CA interna.
        self.verify = ca_bundle or os.environ.get("ZABBIX_CA_BUNDLE") or True
        self.timeout, self._id, self.session = timeout, 0, requests.Session()

    def call(self, method, params=None, auth=True, retries=3):
        self._id += 1
        payload = {"jsonrpc": "2.0", "method": method,
                   "params": {} if params is None else params, "id": self._id}
        headers = {"Content-Type": "application/json-rpc"}
        if auth:  # apiinfo.version deve ir SEM autenticação
            headers["Authorization"] = f"Bearer {self._token}"
        attempts = retries if (method.endswith(".get") or method == "apiinfo.version") else 1
        for n in range(1, attempts + 1):
            try:
                resp = self.session.post(self.endpoint, json=payload, headers=headers,
                                         verify=self.verify, timeout=self.timeout)
                resp.raise_for_status()
                break
            except (requests.ConnectionError, requests.Timeout):
                if n == attempts:
                    raise
                time.sleep(2 ** n)
        body = resp.json()
        if "error" in body:
            raise ZabbixApiError(method, body["error"])
        return body["result"]

    def version(self):
        return self.call("apiinfo.version", auth=False)


def iter_by_ids(z, method, id_param, ids, params, size=500):
    """Fase 2 da paginação por IDs (seção 3.2): detalhes em lotes."""
    ids = list(ids)
    for i in range(0, len(ids), size):
        yield from z.call(method, {**params, id_param: ids[i:i + size]})


if __name__ == "__main__":
    z = ZabbixClient()
    print("API:", z.version())
    ids = [r["itemid"] for r in z.call("item.get", {
        "output": ["itemid"], "monitored": True, "filter": {"state": 1}, "sortfield": "itemid"})]
    for it in iter_by_ids(z, "item.get", "itemids", ids, {"output": ["itemid", "hostid", "key_", "error"]}):
        pass  # processar/gravar por lote
```

Paginação por chave de eventos: laço com `event.get` (`eventid_from` = último `eventid` + 1, `sortfield: "eventid"`, `sortorder: "ASC"`, `limit`) até vir menos que `limit`. Para ignorar TLS só em laboratório, use `verify=False` conscientemente; prefira `ZABBIX_CA_BUNDLE`.

### 6.3 Cliente mínimo em PowerShell (Invoke-RestMethod)

Genérico; lê `ZABBIX_URL` e `ZABBIX_TOKEN` do ambiente.

```powershell
function Invoke-ZabbixApi {
    param([Parameter(Mandatory)][string]$Method, $Params = @{}, [switch]$NoAuth)
    $uri   = $env:ZABBIX_URL.TrimEnd('/') + '/api_jsonrpc.php'
    $json  = @{ jsonrpc = '2.0'; method = $Method; params = $Params; id = 1 } | ConvertTo-Json -Depth 20 -Compress
    $bytes = [System.Text.Encoding]::UTF8.GetBytes($json)          # garante UTF-8 (acentos)
    $headers = @{}
    if (-not $NoAuth) { $headers['Authorization'] = "Bearer $($env:ZABBIX_TOKEN)" }

    $resp = Invoke-RestMethod -Uri $uri -Method Post -Body $bytes -ContentType 'application/json-rpc' `
                              -Headers $headers -TimeoutSec 60
    if ($resp -is [string]) { $resp = $resp | ConvertFrom-Json }
    if ($resp.PSObject.Properties.Name -contains 'error') {
        throw "Zabbix API $Method falhou: [$($resp.error.code)] $($resp.error.message) | $($resp.error.data)"
    }
    return $resp.result      # nunca imprimir token/headers
}

"API: " + (Invoke-ZabbixApi -Method 'apiinfo.version' -NoAuth)
Invoke-ZabbixApi -Method 'host.get' -Params @{ output = @('hostid','host'); selectInterfaces = @('ip'); limit = 50 } |
    Format-Table hostid, host
```

Notas (práticas de PowerShell, **não são do manual**): no PowerShell 5.1 não existe `-SkipCertificateCheck` (só no 7+); a forma correta é instalar a CA corporativa no repositório de certificados do Windows. `ConvertTo-Json` exige `-Depth` alto para objetos aninhados.

**Fontes:** [api.md](manual-oficial/api.md) · [mcp_server_params.md](manual-oficial/concepts/mcp_server/mcp_server_params.md) · [mcp tools](manual-oficial/concepts/mcp_server/tools.md) · [whatsnew.md](manual-oficial/whatsnew.md) · [user.logout](manual-oficial/api/reference/user/logout.md)

---

## 7. Outros pontos de integração

### 7.1 `zabbix_sender` e trapper

- **Item trapper** (`type 2`) aceita dados enviados. Campos: chave, tipo de informação e *Allowed hosts* (IPs/CIDR/DNS; padrão `{$TRAPPER.ALLOWED_HOSTS}` = `127.0.0.1,::1`; vazio nega todos). Após salvar, até 60 s para o servidor enxergar o item.
- **`zabbix_sender`:** `zabbix_sender -z <servidor> -s "<host técnico>" -k <chave> -o <valor>`; aceita arquivo de entrada e de configuração (`ServerActive`); UTF-8 sem BOM; há DLL para Windows.
- **Protocolo** (JSON, com cabeçalho de tamanho): `{"request":"sender data","data":[{"host":"...","key":"...","value":"..."}]}` (`clock`/`ns` opcionais). Resposta: `{"response":"success","info":"processed: 1; failed: 0; total: 1; ..."}`. Vale para itens trapper e HTTP agent com *trapping*.
- **Alternativa via API:** `history.push` (4.5): usa token e registra auditoria *Push*; o `zabbix_sender` **não** gera registro de auditoria.
- **[8.0]** O trapper deixou de aceitar os protocolos legados texto/XML: agentes anteriores à 1.6 não são mais suportados.

### 7.2 `zabbix_get`

Consulta um **agente** direto (`zabbix_get -s <host> -p 10050 -k <chave>`), para troubleshooting. `-t` timeout (1-600 s, padrão 30), `-P` protocolo (`auto`, `json`, `plaintext`), opções `--tls-*`. Chave não suportada = código de saída `1`. Não passa pela API JSON-RPC.

### 7.3 Zabbix MCP server **[8.0]**

Processo (`zabbix_mcp_server`) que conecta **agentes de IA** (clientes MCP) ao Zabbix, falando com a API. É um intermediário com ferramentas pré-definidas, não substitui seus scripts.

| Aspecto | Confirmado no manual |
| --- | --- |
| Transporte | MCP *Streamable HTTP*: `https://<host>:<ListenPort>/mcp` (`ListenPort` padrão **8443**, `ListenIP` `0.0.0.0`) |
| Autenticação | `Authorization: Bearer <API token>` em **toda** requisição; cada usuário usa o seu token. O servidor repassa o token sem armazenar nem registrar. Stateless |
| Autorização | 100% do Zabbix: só host groups do dono do token; ações não permitidas são rejeitadas |
| Auditoria | Mudanças ficam no *Audit log* contra o **dono do token** |
| Configuração | Obrigatórios `FrontendURL` (termina em `api_jsonrpc.php`) e `AllowedIP`; `/etc/zabbix/zabbix_mcp_server.conf`; `-T` valida a config; compatibilidade oficial só com a **mesma versão** do Zabbix |
| TLS | `TLSAccept=cert` (+ `TLSCertFile`/`TLSKeyFile`) ou proxy reverso TLS com `unencrypted` (padrão); HTTP puro só em rede confiável |
| Limites | `Timeout` 3-30 s (padrão 10), `MaxResponseSize` padrão 64K; **sem rate limit** |
| Aprovação | Se o cliente suporta *form elicitation*, toda mudança exige confirmação (válida 5 min, só para a mudança exata). Sem *elicitation*, a mudança é aplicada **na hora**: restrinja ferramentas de escrita e a role |
| Controle | `AllowTool`, `DenyTool`, `AllowToolRegexp`, `DenyToolRegexp` (primeira regra que casa decide; sem regra = permitido), `ToolPrefix` |
| Padrão seguro | A config entregue **nega** `item_get`, `lld_get`, `interface_get`, `macro_get`, `history_get` (podem expor credenciais, IPs, segredos) |

- **Leitura:** `hostgroup_get`, `templategroup_get`, `host_get`, `template_get`, `item_get`, `lld_get`, `interface_get`, `macro_get`, `problem_get`, `maintenance_get`, `history_get`, `trigger_get`. Resposta: `results`, `count`, `truncated`, `truncated_by`, `limit` (padrão 100, máx. 1000), `note`; **sem paginação** (restrinja a consulta). `history_get`: janela de até **7 dias**, não anterior a 7 dias atrás; `type` obrigatório (`float`, `unsigned`, `character`, `text`, `log`, `json`); binários não são lidos.
- **Problemas** (via `event.acknowledge`): `problem_acknowledge`, `problem_unacknowledge`, `problem_close`, `problem_annotate` (`message` obrigatório), `problem_change_severity`, `problem_suppress`, `problem_unsuppress`.
- **Manutenção:** `maintenance_create` (não idempotente), `maintenance_update` (listas **substituem**), `maintenance_delete` (irreversível). Negue se não forem necessárias.
- **Recursos:** `zabbix://about`, `zabbix://host|hostgroup|template|templategroup|item|trigger/<id>`; inexistente e sem permissão são indistinguíveis.
- **Boas práticas do manual:** token separado, de menor privilégio e **com expiração**, rotacionado; `AllowedIP` restrito; frontend e config do MCP **inacessíveis ao agente** (para não contornar o MCP chamando a API direto); macros secretas; a saída das ferramentas pode conter texto não confiável dos sistemas monitorados (risco de *prompt injection*), por isso a aprovação humana importa.
- **Recomendação Capricórnio:** começar só leitura (negar `maintenance_*` e `problem_*`), token por pessoa/agente, expiração curta, `AllowedIP` do cliente, TLS e revisão periódica do *Audit log*.

### 7.4 Conectores (streaming) e exportação em arquivo

- **`connector.*`** (só Super admin): o servidor envia **valores de itens** ou **eventos** por HTTP a um receptor externo (*Zabbix Streaming Protocol v1.0*). Propriedades: `url` (aceita macros), `data_type` (0 valores, 1 eventos), `item_value_type` (soma de bits: 1 float, 2 caractere, 4 log, 8 inteiro, 16 texto, 32 binário, **64 JSON [8.0]**; padrão 31), `max_records`, `max_senders` (1-100), `max_attempts` (1-5), `attempt_interval` (0-10s), `timeout` (1-60s), `authtype` (0 nenhum, 1 Basic, 2 NTLM, 3 Kerberos, 4 Digest, 5 Bearer), `verify_peer`/`verify_host` (padrão `1`), `status` e filtro de tags (`tags`, `tags_evaltype`).
- Exige `StartConnectors` no `zabbix_server.conf` (≥ nº de conectores) e recarga do cache (`zabbix_server -R config_cache_reload`). Fila monitorável pelo item interno `zabbix[connector_queue]`. O manual cita um receptor de exemplo e um conector Kafka. Segredos do receptor: macros de usuário (ex.: `{$DATA_EXPORT_BEARER_TOKEN}`, como no exemplo do manual), nunca token no script.
- **Exportação em arquivos** (tempo real): eventos de trigger, valores e trends em NDJSON; arquivo legível só ao dono e ao grupo; em erro de escrita o dado vai só ao banco ([files.md](manual-oficial/config/export/files.md)).

### 7.5 Webhooks de saída

- **Media type webhook** (`mediatype` `type 4`): chamadas HTTP com JavaScript a partir de ações (helpdesk, chat). Há integrações prontas (Slack, Jira, ServiceNow, MS Teams Workflow, GLPI, PagerDuty...). Gerencie por [`mediatype.create/update`](manual-oficial/api/reference/mediatype/create.md); teste por `script.execute` (webhook devolve `debug`).
- **[8.0]** Webhooks e templates HTTP verificam TLS por padrão; `{$HTTP.TLS.VERIFY}` aceita `none`, `peer`, `full`. Templates/mídias **não são atualizados automaticamente** no upgrade: atualize manualmente.
- **[8.0]** Novo media type `Push` (`type 5`). Segredos de webhook: macros secretas.

**Fontes:** [sender.md](manual-oficial/concepts/sender.md) · [sender_protocol.md](manual-oficial/concepts/sender/sender_protocol.md) · [trapper.md](manual-oficial/config/items/itemtypes/trapper.md) · [get.md](manual-oficial/concepts/get.md) · [mcp_server.md](manual-oficial/concepts/mcp_server.md) · [tools.md](manual-oficial/concepts/mcp_server/tools.md) · [mcp_server_params.md](manual-oficial/concepts/mcp_server/mcp_server_params.md) · [connector object](manual-oficial/api/reference/connector/object.md) · [connector.create](manual-oficial/api/reference/connector/create.md) · [streaming.md](manual-oficial/config/export/streaming.md) · [files.md](manual-oficial/config/export/files.md) · [webhook.md](manual-oficial/config/notifications/media/webhook.md) · [whatsnew.md](manual-oficial/whatsnew.md)

---

## 8. Mudanças de API no 8.0 que podem quebrar scripts

Origem: [changes.md](manual-oficial/api/changes.md) (7.4 para 8.0), [changes_minor.md](manual-oficial/api/changes_minor.md) (8.0.x) e [whatsnew.md](manual-oficial/whatsnew.md). Revise todos os scripts contra esta tabela **antes** de apontá-los ao 8.0.

### 8.1 Quebras (breaking)

| Objeto | Método / propriedade | Mudança | Ação recomendada |
| --- | --- | --- | --- |
| `host` | `host.massupdate` | **Removido** | `host.update` |
| `hostgroup` | `hostgroup.massupdate` | **Removido** | `hostgroup.update`, `massadd` ou `massremove` |
| `template` | `template.massupdate` | **Removido** (o manual cita `template_massremove`, grafia errada de `template.massremove`) | `template.update`, `massadd` ou `massremove` |
| `templategroup` | `templategroup.massupdate` | **Removido** | `templategroup.update`, `massadd` ou `massremove` |
| `hostinterface` | `create`, `update`, `delete`, `massadd`, `massremove` | **Removidos** (só `get` permanece); saem das listas *Access to API* das roles | Gerir por `host.create/update` (`interfaces`), `host.massadd/massremove` |
| `history` | `history.get`, `history=5` | Novo `maxValueSize` (padrão **64 KiB**): valor truncado | Enviar `maxValueSize: null` para binários |
| `role` | `api` com `api.mode=1` e lista vazia | **Vazia agora nega tudo**; o upgrade insere `*` | Rever roles; trocar `*` pelos métodos necessários |
| `role` | `api.access` | Padrão passa a `0` | Habilitar nas roles de automação |
| `role` / `host` | ação `select_server_for_monitoring` (nova); `monitored_by` | Sem a ação, `host.create` exige `monitored_by` + proxy/proxy group | Enviar `monitored_by` + `proxyid`/`proxy_groupid` |
| `proxy` | `proxy.get` | Só proxies da *Proxy access list* do grupo do usuário | Conferir `proxies`/`proxy_groups` do `usergroup` do token |
| `userdirectory` | `sign_assertions`, `sign_authn_requests`, `sign_messages`, `sign_logout_requests`, `sign_logout_responses` | Padrão passa a `1` | Definir explicitamente ao criar via API |

### 8.2 Alterações que afetam comportamento ou campos

| Objeto | Mudança | Ação recomendada |
| --- | --- | --- |
| `item`, `itemprototype`, `discoveryrule`, `discoveryruleprototype` | `type 24` (Telemetry query) com `query`, `time_shift`, `lookback_limit`, `granularity`; `value_type 6` (JSON) em item/protótipo; `timeout` com comportamento atualizado | Não assumir só `type` 0-22 e `value_type` 0-5 |
| `history`, `connector` | `history 6` (JSON) e objeto *JSON history*; `item_value_type 64` | Incluir 6 e 64 nos mapeamentos |
| `trigger` | `inheritedTags`, `selectInheritedTags`, `maintenanceids`; tag com `automatic` (leitura); `opdata` até 2048; recovery expression avaliada em eventos não-problema | Remover campos somente leitura ao reenviar tags; revisar `recovery_mode` 1 |
| `item`, `template`, `httptest`, `*prototype` | `inheritedTags`/`selectInheritedTags` | Opcional; aumenta volume em lote |
| `maintenance` | `triggers`, `event_names`; `get` com `triggerids`, `selectTriggers`, `selectEventNames`; operadores "não igual/não contém" | `update` substitui conjuntos: reler antes |
| `event`, `problem` | `selectAcknowledges` com `maintenanceid` | Ajustar parsers |
| `configuration` | `export`: `global_regexes`; `import`/`importcompare`: `dashboards`, `global_regexes`, `returnMissingObjects` | Revisar `rules` para não alterar dashboards/regexes sem querer |
| `usergroup` | `proxies`, `proxy_groups`, `proxy_mode`, `proxy_group_mode`, `apm_filters`; `get` com `selectProxies`, `selectProxyGroups`, `selectApmFilters` | Ao recriar grupos, definir acesso a proxies |
| `hostinterface`, `hostprototype` | `retries` em `details` SNMP; `max_repetitions` aceita macros | Preservar `details` completos ao regravar interfaces SNMP |
| `proxy`, `settings`, `user` | `apm`, `selectApm`, `timeout_telemetry_query`; `apm_global_db`, `device_link_timeout`; `default_maintenance_period`; tema `dark-blue-theme` | Opcional |
| `drule`, `regexp`, `mediatype`, `action` | `timeout` atualizado; `regexp.description`; `mediatype type 5`; `conditiontype 29` | Tratar novos valores |
| `dashboard`, `templatedashboard` | Widget `scatterplot`; campos novos em `graph`, `svggraph`, `piechart`, `topitems`, `geomap`, `honeycomb` | Revalidar dashboards gerados por script |
| `iconmap` (8.0.2) | Regex globais **obsoletas** em `expression` | Evitar regex global em mapeamento de ícones |
| APIs novas | `apmlog`, `apmmetric`, `apmspan`, `apmtrace`, `ceprule` (`create`, `delete`, `get`, `resettimewindows`, `update`), `device` (`get`, `offboard`), `serverinfo.get` | Opcional |

Fora da API, mas que afeta automação: PHP mínimo do frontend **8.2.0**; agentes anteriores à 1.6 sem suporte; TLS verificado por padrão em templates/mídias HTTP; nomes `blue-classic-theme`, `dark-classic-theme`, `dark-blue-theme` e o media type `Push notification` ficam reservados (renomeie os seus antes do upgrade).

**Fontes:** [changes.md](manual-oficial/api/changes.md) · [changes_minor.md](manual-oficial/api/changes_minor.md) · [whatsnew.md](manual-oficial/whatsnew.md) · [role object](manual-oficial/api/reference/role/object.md) · [history.get](manual-oficial/api/reference/history/get.md) · [hostinterface object](manual-oficial/api/reference/hostinterface/object.md)

---

## 9. Itens não confirmados no manual

- Se o campo `auth` no corpo JSON ainda é aceito no 8.0 (o manual só documenta cabeçalho e cookie).
- Tabela completa de códigos de erro (confirmados só `-32602` e `-32500`) e mensagens de sessão expirada/não autorizado.
- Batch JSON-RPC (array de requisições), `multicall` e atomicidade parcial em `create`/`update` com array.
- Limites de tamanho de lote, de `limit` ou de memória do PHP; paginação por `offset` nos `.get`.
- Efeito em itens existentes ao substituir interfaces via `host.update` sem `interfaceid`.
- Determinismo do `configuration.export` (ordem estável para diffs em Git).
- Divergência interna sobre acesso à API nas roles padrão (`whatsnew.md` x `user_roles.md`).
- `filter` por `state` (`item.get`) e por `available` (`host.get`): aplicação da regra geral de `filter`, sem exemplo pronto.
