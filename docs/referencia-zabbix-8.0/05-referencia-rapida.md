# Zabbix 8.0 - Referência rápida (cola de consulta)

> Equipe de monitoramento - Capricórnio Têxtil. Fonte única: espelho local do manual oficial 8.0 (`manual-oficial/`, capturado em 2026-12-18). Nada aqui foi escrito de memória; o que não foi localizado no manual aparece como **"não confirmado no manual"**.

**Convenções**

| Marca | Significado |
| --- | --- |
| **[8.0]** | Novo ou alterado no 8.0, conforme [What's new](manual-oficial/whatsnew.md). |
| **[8.0.1+]** | O espelho já traz conteúdo de 8.0.1/8.0.2 ([What's new 8.0.x](manual-oficial/whatsnew/whatsnew_minor.md)). A versão em produção é **8.0.0**: confirme antes de depender destes itens/defaults. |
| `<param>` | Parâmetro opcional (notação do manual). |
| `(sec\|#num)` | Janela em tempo (`sec`, aceita sufixos) ou em quantidade de valores (`#num`). |

**Aviso de versão:** o espelho é a documentação "current" do 8.0 e mistura conteúdo de 8.0.0, 8.0.1 e 8.0.2. Exemplos: `StartInternalPollers` (default 3), `permissions_rebuild`, retries do SNMP contados por request e os limites superiores de MariaDB/PostgreSQL/TimescaleDB são de 8.0.1.

---

## Sumário

1. [Portas e fluxos](#1-portas-e-fluxos)
2. [Expressões de trigger](#2-expressões-de-trigger)
3. [Macros](#3-macros)
4. [Chaves de item](#4-chaves-de-item)
5. [Pré-processamento](#5-pré-processamento)
6. [LLD (descoberta de baixo nível)](#6-lld-descoberta-de-baixo-nível)
7. [Parâmetros de configuração e defaults](#7-parâmetros-de-configuração-e-defaults)
8. [Processos do server e do proxy](#8-processos-do-server-e-do-proxy)
9. [Linhas de comando](#9-linhas-de-comando)
10. [Escape, execução de comandos, compatibilidade e requisitos](#10-escape-execução-de-comandos-compatibilidade-e-requisitos)
11. [Glossário PT-BR e interface em inglês](#11-glossário-pt-br-e-interface-em-inglês)
12. [Novidades do 8.0 que mais afetam a operação](#12-novidades-do-80-que-mais-afetam-a-operação)
13. [Não confirmado no manual e divergências](#13-não-confirmado-no-manual-e-divergências)

---

## 1. Portas e fluxos

### 1.1 Portas padrão

**Fonte:** [Requirements - Default ports](manual-oficial/installation/requirements.md); portas configuráveis em [server_params](manual-oficial/concepts/server/server_params.md), [proxy_params](manual-oficial/concepts/proxy/proxy_params.md), [agentd_params](manual-oficial/concepts/agent/agentd_params.md), [agent2_params](manual-oficial/concepts/agent2/agent2_params.md).

| Componente | Protocolo/porta | Conexão iniciada por | Parâmetro (faixa) |
| --- | --- | --- | --- |
| Zabbix agent | TCP 10050 | server ou proxy (só checks passivos) | `ListenPort` (1024-32767) |
| Zabbix agent 2 | TCP 10050 | server ou proxy (só checks passivos) | `ListenPort` (1024-32767) |
| Zabbix server | TCP 10051 | agents ativos, proxy ativo, zabbix_sender, frontend | `ListenPort` (1024-32767) |
| Zabbix proxy | TCP 10051 | agents ativos, zabbix_sender, server (só proxy passivo) | `ListenPort` (1024-32767) |
| Java gateway | TCP 10052 | server ou proxy | `LISTEN_PORT` / `zabbix.listenPort` (1024-32767), ver [java_gateway_params](manual-oficial/concepts/java/java_gateway_params.md) |
| Web service | TCP 10053 | server | `ListenPort` (1024-32767), ver [web_service_params](manual-oficial/concepts/web_service/web_service_params.md) |
| MCP server **[8.0]** | TCP 8443 | clientes MCP (agentes de IA) | `ListenPort` (1024-32767), ver [mcp_server_params](manual-oficial/concepts/mcp_server/mcp_server_params.md) |
| Frontend | TCP 80 e 443 | navegadores, web service (relatórios agendados), clientes de API, bridge adapter | n/a |
| SNMP traps (snmptrapd) | UDP 162 | dispositivos SNMP | n/a |
| Bridge adapter **[8.0]** | TCP 10054 | server | `ListenPort` (1024-32767); health-check em `ListenHealthPort` (default 8081), ver [bridge_adapter_params](manual-oficial/concepts/bridge_adapter/bridge_adapter_params.md) |
| Zabbix Bridge (hospedado pela Zabbix) | TCP 443 | bridge adapter, app mobile | n/a |
| APM collector no proxy **[8.0]** | TCP 4317 (OTLP/gRPC) | aplicações ou OpenTelemetry collectors | `APMListenPort` (default 4317, 1024-32767), `APMListenIP` (default 0.0.0.0) |
| Banco de dados | 3306 (MySQL) / 5432 (PostgreSQL) | server, proxy, frontend | `DBPort` (1024-65535) |

Observações:

- Consulta SNMP vai para a porta UDP 161 do dispositivo; traps chegam em UDP 162 (ver [SNMP traps](manual-oficial/config/items/itemtypes/snmptrap.md)).
- O manual manda abrir só as portas dos componentes em uso, restringir por origem e não expor portas Zabbix à internet.
- O APM collector só sobe com `StartAPMCollector=1` no proxy e proxy compilado/empacotado com APM.
- OTLP/HTTP (4318) e portas de JMX/ClickHouse: **não confirmado no manual** (a porta do ClickHouse e do endpoint JMX vão na URL/endpoint configurado).

### 1.2 Fluxos de dados

**Fonte:** [Active/passive protocol](manual-oficial/concepts/agent/active_passive_protocol.md), [Distributed monitoring](manual-oficial/concepts/proxy/distributed_monitoring.md), [Proxy params](manual-oficial/concepts/proxy/proxy_params.md), [Bridge adapter](manual-oficial/concepts/bridge_adapter.md), [SNMP traps](manual-oficial/config/items/itemtypes/snmptrap.md).

| Fluxo | Sentido | Porta | Como configurar / observar |
| --- | --- | --- | --- |
| Check passivo de agent | server/proxy -> agent | TCP 10050 | `Server=` no agent lista quem pode consultar; processo `poller` ou `agent poller` |
| Check ativo de agent | agent -> server/proxy | TCP 10051 | `ServerActive=` no agent; lista de checks atualizada a cada `RefreshActiveChecks` |
| Proxy ativo (`ProxyMode=0`) | proxy -> server | TCP 10051 | `Server=` no proxy = endereço do server (aceita `address:port` e cluster `a:p;b:p`); server atende no `trapper` |
| Proxy passivo (`ProxyMode=1`) | server -> proxy | TCP 10051 | `Server=` no proxy = lista de IPs/DNS do server autorizados; no frontend, *Interface* do proxy; processo `proxy poller` |
| zabbix_sender / trapper | sender -> server/proxy | TCP 10051 | item *Zabbix trapper* + *Allowed hosts* (default `{$TRAPPER.ALLOWED_HOSTS}` **[8.0]**) |
| Frontend -> server | frontend -> server | TCP 10051 | `NodeAddress` no server (default `localhost:10051`) sobrescreve como o frontend conecta |
| Remote commands | server/proxy -> agent | TCP 10050 | agent precisa de `EnableRemoteCommands=1` (default 0) |
| SNMP poll | server/proxy -> dispositivo | UDP 161 | `StartSNMPPollers`; itens `walk[]`/`get[]` são assíncronos |
| SNMP trap | dispositivo -> snmptrapd -> arquivo -> server/proxy | UDP 162 | `SNMPTrapperFile` + `StartSNMPTrapper=1` |
| Java gateway | server/proxy -> gateway -> JMX | TCP 10052 até o gateway | `JavaGateway`, `JavaGatewayPort`, `StartJavaPollers` |
| Relatórios agendados | server -> web service -> frontend | 10053 e 80/443 | `WebServiceURL` no server (exemplo do manual: `http://localhost:10053/report`) |
| APM **[8.0]** | app/OTel collector -> proxy (APM collector) -> fonte de telemetria | TCP 4317 até o proxy | `StartAPMCollector=1`, aba *APM* do proxy, `TelemetryProvider`; consulta via item *Telemetry query* |
| App mobile **[8.0]** | server -> bridge adapter -> Zabbix API e Zabbix Bridge (443) | 10054 e 443 | `BridgeAdapterURL`, `EnableMobileDevices` no server |
| MCP **[8.0]** | cliente MCP -> MCP server -> frontend/API | 8443 | URL do cliente: `https://<host>:<ListenPort>/mcp` (Streamable HTTP) |

---

## 2. Expressões de trigger

### 2.1 Sintaxe e operadores

**Fonte:** [Trigger expression and functions](manual-oficial/config/triggers/expression.md), [Trigger examples](manual-oficial/config/triggers/trigger_examples.md), [Triggers - cálculo](manual-oficial/config/triggers.md).

Formato: `função(/host/chave,período)<operador><constante>`. Exemplo do manual: `min(/Zabbix server/net.if.in[eth0,bytes],5m)>100K` (dispara se, nos últimos 5 min, o valor ficou sempre acima de 100 KB).

| Prioridade | Operador | Observação |
| --- | --- | --- |
| 1 | `-` (unário) | não associativo: use `-(-1)` |
| 2 | `not` | minúsculo, entre espaços/parênteses; `not (not 1)` |
| 3 | `*` `/` | `Unknown * 0` = Unknown; divisão por 0 é erro |
| 4 | `+` `-` | |
| 5 | `<` `<=` `>` `>=` | comparação com tolerância de 0.000001 |
| 6 | `=` `<>` | strings só comparam com `=` e `<>` |
| 7 | `and` | `0 and Unknown` = 0 |
| 8 | `or` | `1 or Unknown` = 1 |

Pontos de atenção:

- Item referenciado precisa estar *suportado*; exceção: `nodata()`.
- Omitir o host (`//chave`) só vale em itens calculados, expression macros (nome do evento, nome de gráfico, rótulo de mapa); fora disso dá erro.
- Funções de histórico não aceitam outra expressão no parâmetro de período (`min(/host/key,#5*10)` é inválido).
- `Unknown` (item não suportado ou erro de função) não muda o estado Problema/OK do trigger.
- Sem dados no cache e sem período definido, o server busca até 1 semana no banco.
- Recálculo: a cada valor novo de item da expressão; a cada 30 s se houver função de data/hora ou `nodata()`; funções de tendência rodam em agenda (1x por menor unidade usada no time shift).

### 2.2 Período, `#N`, time shift e sufixos

**Fonte:** [Expression - time period/time shift](manual-oficial/config/triggers/expression.md), [Unit symbols](manual-oficial/appendix/suffixes.md).

| Forma | Significado |
| --- | --- |
| `10m` / `600` | últimos 10 minutos (segundos ou sufixo) |
| `#10` | últimos 10 valores; em `last()`, `#3` é o **terceiro** valor mais recente |
| `1h:now-1d` | 1 hora, deslocada 1 dia para trás (time shift) |
| `1d:now/d` | ontem (período absoluto, meia-noite a meia-noite) |
| `1d:now/d+1d` | hoje |
| `1w:now/w` / `1w:now/w+1w` | semana passada / esta semana |
| `1M:now/M-1y` | (só em funções de tendência) mês anterior, um ano atrás |

| Tipo | Sufixos |
| --- | --- |
| Tempo | `s` `m` `h` `d` `w` `M` `y` (só inteiros: `90m`, não `1.5h`); `M` e `y` valem só em funções de tendência, time shift/tempo relativo e alguns campos de configuração listados na página |
| Tamanho | `K` `M` `G` `T` |
| Unidade do item (campo *Units*) | `B`, `Bps`, `s`, `uptime`, `unixtime`; prefixo `!` impede conversão (ex.: `!B`) |

### 2.3 `time_period` (apêndice)

**Fonte:** [Time period syntax](manual-oficial/appendix/time_period.md).

Não é o período das funções. É a sintaxe de **janelas semanais** usada, por exemplo, em intervalos flexíveis de item, condição de ação *Time period*, *When active* da mídia e *Working time*.

| Formato | Exemplo | Nota |
| --- | --- | --- |
| `d-d,hh:mm-hh:mm` | `1-5,09:00-18:00` | `d`: 1=segunda ... 7=domingo; limite superior excluído (09:00-18:00 vai até 17:59:59) |
| várias janelas com `;` | `1-5,09:00-18:00;6-7,10:00-16:00` | vazio equivale a `1-7,00:00-24:00` |

### 2.4 Funções mais usadas (visão rápida)

**Fonte:** [Functions](manual-oficial/appendix/functions.md) (redireciona para [Trigger expression](manual-oficial/config/triggers/expression.md)); detalhes nas subpáginas citadas em cada tabela.

| Necessidade | Função (assinatura) |
| --- | --- |
| Último valor / valor anterior | `last(/host/key)`, `last(/host/key,#2)` |
| Média/mín/máx numa janela | `avg(/host/key,5m)`, `min(...)`, `max(...)` |
| Quantas vezes ocorreu | `count(/host/key,30m,,"0")`, `count(/host/key,10m,"like","error")` |
| Variação entre os dois últimos valores | `change(/host/key)` |
| Reboot | `change(/host/system.uptime)<0` |
| Sem dados | `nodata(/host/key,5m)=1` (mín. 30 s; `"strict"` ignora disponibilidade do proxy) |
| Procurar texto | `find(/host/key,10m,"like","error")=1` |
| Percentil | `percentile(/host/key,1h,95)` |
| Média histórica (sazonalidade) | `trendavg(/host/key,1h:now/h-1d)` |
| Previsão / tempo até limite | `forecast(/host/key,1h,30m)`, `timeleft(/host/key,1h,0)` |
| Janela de horário | `dayofweek()<6`, `time()`, `date()` (ver 2.4.6; exigem outra função de item) |
| Bits | `bitand(last(/host/key),12)=8` |
| Log do Windows | `logeventid(/host/eventlog[Security],,"^4625$")=1` |

#### 2.4.1 Funções de histórico

**Fonte:** [History functions](manual-oficial/config/triggers/expression/history.md).

| Função | Assinatura | O que faz |
| --- | --- | --- |
| `change` | `change(/host/key)` | Diferença entre o valor anterior e o último; em string: 0 igual, 1 diferente. |
| `changecount` | `changecount(/host/key,(sec\|#num)<:time shift>,<mode>)` | Nº de mudanças entre valores adjacentes; `mode`: `all` (default), `dec`, `inc`. |
| `count` | `count(/host/key,(sec\|#num)<:time shift>,<operator>,<pattern>)` | Nº de valores na janela; operadores `eq` `ne` `gt` `ge` `lt` `le` `like` `bitand` `regexp` `iregexp` (entre aspas). |
| `countunique` | `countunique(/host/key,(sec\|#num)<:time shift>,<operator>,<pattern>)` | Nº de valores distintos na janela. |
| `find` | `find(/host/key,(sec\|#num)<:time shift>,<operator>,<pattern>)` | 1 se algum valor casa, senão 0; padrão: último valor. |
| `first` | `first(/host/key,sec<:time shift>)` | Valor mais antigo da janela. |
| `firstclock` | `firstclock(/host/key,sec<:time shift>)` | Timestamp do valor mais antigo da janela. |
| `fuzzytime` | `fuzzytime(/host/key,sec)` | 1 se a diferença entre o relógio do host (ex.: `system.localtime`) e do server/proxy é <= `sec`. |
| `jsonpath` | `jsonpath(/host/key,(sec\|#num)<:time shift>,pattern)` | Resultado de consulta JSONPath sobre o histórico. |
| `last` | `last(/host/key,<#num<:time shift>>)` | Valor mais recente; `#N` = N-ésimo valor mais recente. |
| `lastclock` | `lastclock(/host/key,<#num<:time shift>>)` | Timestamp do N-ésimo valor mais recente. |
| `logeventid` | `logeventid(/host/key,<#num<:time shift>>,<pattern>)` | 1 se o Event ID do último log casa com a regex. |
| `logseverity` | `logseverity(/host/key,<#num<:time shift>>)` | Severidade da última entrada de log. |
| `logsource` | `logsource(/host/key,<#num<:time shift>>,<pattern>)` | 1 se a origem do último log casa com a regex. |
| `logtimestamp` | `logtimestamp(/host/key,<#num<:time shift>>)` | Timestamp da mensagem de log. |
| `monodec` | `monodec(/host/key,(sec\|#num)<:time shift>,<mode>)` | 1 se os valores só decrescem; `mode`: `weak` (default) ou `strict`. |
| `monoinc` | `monoinc(/host/key,(sec\|#num)<:time shift>,<mode>)` | 1 se os valores só crescem; `weak`/`strict`. |
| `nodata` | `nodata(/host/key,sec,<mode>)` | 1 se não chegou dado no período; `sec` >= 30 s; `mode`=`"strict"`. |
| `percentile` | `percentile(/host/key,(sec\|#num)<:time shift>,percentage)` | Percentil P (0-100, até 4 casas). |
| `rate` | `rate(/host/key,sec<:time shift>)` | Taxa média por segundo de um contador monotônico (como `rate` do PromQL). |
| `xmlxpath` | `xmlxpath(/host/key,(sec\|#num)<:time shift>,pattern)` | Resultado de XPath sobre o histórico. |

#### 2.4.2 Funções agregadas e foreach

**Fonte:** [Aggregate functions](manual-oficial/config/triggers/expression/aggregate.md), [Foreach functions](manual-oficial/config/triggers/expression/aggregate/foreach.md).

| Função | Assinatura | O que faz |
| --- | --- | --- |
| `avg` `min` `max` `sum` | `avg(/host/key,(sec\|#num)<:time shift>)` | Média, mínimo, máximo, soma na janela. |
| `kurtosis` `skewness` | `kurtosis(/host/key,(sec\|#num)<:time shift>)` | Forma da distribuição. |
| `mad` | `mad(/host/key,(sec\|#num)<:time shift>)` | Desvio absoluto mediano. |
| `stddevpop` `stddevsamp` | `stddevpop(/host/key,(sec\|#num)<:time shift>)` | Desvio padrão populacional / amostral. |
| `varpop` `varsamp` | `varpop(/host/key,(sec\|#num)<:time shift>)` | Variância populacional / amostral. |
| `sumofsquares` | `sumofsquares(/host/key,(sec\|#num)<:time shift>)` | Soma dos quadrados. |
| `count` (foreach) | `count(func_foreach(item filter,<time period>),<operator>,<pattern>)` | Conta valores de um array de foreach. |
| `bucket_percentile` | `bucket_percentile(item filter,time period,percentage)` | Percentil a partir de buckets de histograma. |
| `histogram_quantile` | `histogram_quantile(quantile,bucket1,value1,bucket2,value2,...)` | Quantil φ de buckets de histograma (usa `bucket_rate_foreach`). |
| `item_count` | `item_count(item filter)` | Nº de itens que casam com o filtro; só em itens calculados. |

Foreach (**somente em itens calculados** de agregação): `avg_foreach`, `bucket_rate_foreach`, `count_foreach`, `exists_foreach`, `last_foreach`, `max_foreach`, `min_foreach`, `sum_foreach`. Sintaxe: `foreach_function(item filter,time period)`; filtro `/host/key[parametros]?[condições]` com `group="..."`, `tag="nome:valor"`, `and`/`or`/`not`; `*` pode substituir host, chave ou um parâmetro (`/*/*` é inválido). Exemplo: `avg_foreach(/*/mysql.qps?[group="MySQL Servers"],5m)`.

#### 2.4.3 Funções de tendência (trends)

**Fonte:** [Trend functions](manual-oficial/config/triggers/expression/trends.md).

Período mínimo `1h`; unidades `h d w M y`; avaliadas em agenda (não a cada valor). Exemplo: `trendavg(/host/key,1h:now/h)` = média da hora anterior.

| Função | Assinatura | O que faz |
| --- | --- | --- |
| `trendavg` | `trendavg(/host/key,time period:time shift)` | Média das tendências no período. |
| `trendcount` | `trendcount(/host/key,time period:time shift)` | Nº de valores de histórico usados nas tendências. |
| `trendmax` `trendmin` `trendsum` | `trendmax(/host/key,time period:time shift)` | Máximo, mínimo, soma. |
| `baselinedev` | `baselinedev(/host/key,data period:time shift,season unit,num seasons)` | Nº de desvios (stddevpop) entre o período atual e os mesmos períodos de estações anteriores. |
| `baselinewma` | `baselinewma(/host/key,data period:time shift,season unit,num seasons)` | Linha de base por média móvel ponderada. |
| `trendstl` | `trendstl(/host/key,eval period:time shift,detection period,season,<deviations>,<devalg>,<s window>)` | Taxa de anomalias (0 a 1) no período de detecção. |

#### 2.4.4 Funções preditivas

**Fonte:** [Predictive functions](manual-oficial/config/triggers/expression/prediction.md), [detalhes](manual-oficial/config/triggers/expression/prediction/predictive_functions.md).

| Função | Assinatura | O que faz |
| --- | --- | --- |
| `forecast` | `forecast(/host/key,(sec\|#num)<:time shift>,time,<fit>,<mode>)` | Valor futuro; `fit`: `linear` (default), `polynomialN` (N 1-6), `exponential`, `logarithmic`, `power`; `mode`: `value` (default), `max`, `min`, `delta`, `avg`. |
| `timeleft` | `timeleft(/host/key,(sec\|#num)<:time shift>,threshold,<fit>)` | Segundos até atingir `threshold`; 1.7976931348623158E+308 se nunca atinge; -1 em erro. |

#### 2.4.5 Matemáticas, bitwise, operador e string

**Fonte:** [Mathematical](manual-oficial/config/triggers/expression/math.md), [Bitwise](manual-oficial/config/triggers/expression/bitwise.md), [Operator](manual-oficial/config/triggers/expression/operator.md), [String](manual-oficial/config/triggers/expression/string.md).

| Grupo | Funções (assinatura) |
| --- | --- |
| Matemáticas | `abs(value)` `acos(value)` `asin(value)` `atan(value)` `atan2(value,abscissa)` `cbrt(value)` `ceil(value)` `cos(value)` `cosh(value)` `cot(value)` `degrees(value)` `exp(value)` `expm1(value)` `floor(value)` `log(value)` `log10(value)` `mod(value,denominator)` `power(value,power value)` `radians(value)` `round(value,decimal places)` `signum(value)` `sin(value)` `sinh(value)` `sqrt(value)` `tan(value)` `truncate(value,decimal places)` |
| Matemáticas (variádicas/constantes) | `avg(<value1>,<value2>,...)` `max(...)` `min(...)` `sum(...)`; sem argumentos: `e` (2.718281828459045), `pi`, `rand` (inteiro pseudoaleatório) |
| Bitwise | `bitand(value,mask)` `bitor(value,mask)` `bitxor(value,mask)` `bitnot(value)` `bitlshift(value,bits to shift)` `bitrshift(value,bits to shift)` (valores sempre em decimal: 3º bit = 4) |
| Operador | `between(value,min,max)` (1 se dentro do intervalo), `in(value,value1,value2,...valueN)` (1 se igual a algum) |
| String | `ascii(value)` `bitlength(value)` `bytelength(value)` `char(value)` `concat(<value1>,<value2>,...)` `contains(value, search value)` `insert(value,start,length,replacement)` `jsonpath(value,path,<default>)` `left(value,count)` `length(value)` `ltrim(value,<chars>)` `mid(value,start,length)` `repeat(value,count)` `replace(value,pattern,replacement)` `right(value,count)` `rtrim(value,<chars>)` `substring(value,start,length)` `trim(value,<chars>)` `xmlxpath(value,path,<default>)` |

Parâmetros string aceitam strings entre aspas duplas com `\"` e `\\` escapados (ver [seção 10](#101-escape-de-chaves-de-item-parâmetros-e-macros)).

#### 2.4.6 Funções de data e hora

**Fonte:** [Date and time functions](manual-oficial/config/triggers/expression/time.md).

Não podem ser a única função da expressão: precisa haver ao menos uma função de outro grupo que referencie item (exceto `nodata()`). Recalculadas a cada 30 s.

| Função | Retorno | Exemplo do manual |
| --- | --- | --- |
| `date()` | data atual `YYYYMMDD` | `date()<20220101` |
| `dayofmonth()` | dia do mês 1-31 | `dayofmonth()=1` |
| `dayofweek()` | 1 (segunda) a 7 (domingo) | `dayofweek()<6` (dias úteis), `dayofweek()>5` (fim de semana) |
| `now()` | segundos desde a Epoch | n/a |
| `time()` | hora atual `HHMMSS` | n/a |

### 2.5 Funções de macro

**Fonte:** [Macro functions](manual-oficial/config/macros/macro_functions.md), [Escaping](manual-oficial/appendix/escaping.md).

Sintaxe: `{macro.func(params)}`, por exemplo `{{ITEM.VALUE}.regsub(pattern, output)}`, `{{$USERMACRO}.regsub(...)}`, `{{#LLDMACRO}.regsub(...)}`, `{{TIME}.fmttime(format,time_shift)}`. Uma função por macro (sem encadear). Parâmetros entre aspas duplas se começam com espaço/aspas ou contêm `)` ou vírgula. Valem para macros built-in, user macros, macros LLD e expression macros.

| Função | Assinatura | Uso |
| --- | --- | --- |
| `regsub` | `regsub(pattern,output)` | Extrai por regex (case-sensitive); `\1`-`\9` grupos, `\0` texto casado; sem match = string vazia. |
| `iregsub` | `iregsub(pattern,output)` | Igual, case-insensitive. |
| `regrepl` | `regrepl(pattern,replacement,<pattern2>,<replacement2>,...)` | Substitui todas as ocorrências, pares aplicados em sequência. |
| `fmtnum` | `fmtnum(digits)` | Casas decimais (0-20), sem zeros à direita. |
| `fmttime` | `fmttime(format,<time_shift>)` | Formata `hh:mm:ss`, ISO8601 ou timestamp UNIX (formato `strftime`); shift tipo `-1w/w+1d`. |
| `jsonpath` | `jsonpath(pattern,<default>)` | Resultado JSONPath; **não suportada no frontend** (vira *UNKNOWN*). |
| `xmlxpath` | `xmlxpath(pattern,<default>)` | Resultado XPath (assinatura conforme a lista de funções da página). |
| `tr` | `tr(characters,replacement)` | Transliteração (aceita faixas `A-Z`). |
| `lowercase` `uppercase` | sem parâmetros | Caixa baixa/alta (só ASCII de byte único; não UTF-8 no `lowercase`). |
| `urlencode` `urldecode` `htmlencode` `htmldecode` `btoa` | sem parâmetros | Codificações URL, HTML e Base64. |

Exemplos do manual: `{{ITEM.VALUE}.regsub("^([0-9]+)", Problem ID: \1)}`; `{{ITEM.VALUE}.fmtnum(2)}` (24.3483523 vira 24.35); `{{IFALIAS}...}` em LLD: `net.if.in["{{#IFALIAS}.regsub(\"(.*)_([0-9]+)\", \1)}",bytes]`.

### 2.6 Expression macros

**Fonte:** [Expression macros](manual-oficial/config/macros/expression_macros.md).

`{?EXPRESSÃO}` usa a mesma sintaxe e funções das triggers. Útil em nome do evento, nome de gráfico e rótulos de mapa. Exemplos: `{?max(/{HOST.HOST}/{ITEM.KEY},3h)}`, `{?{FUNCTION.VALUE2} - {FUNCTION.VALUE3}}`. Em templates, use `{HOST.HOST<1-9>}` ou omita o host (`//key`) em vez do nome do template.

---

## 3. Macros

### 3.1 Macros built-in por finalidade

**Fonte:** [Macros supported by location](manual-oficial/appendix/macros/supported_by_location.md) (tabela por local + detalhe de cada macro).

| Finalidade | Macros | Descrição |
| --- | --- | --- |
| Host | `{HOST.NAME}` `{HOST.HOST}` `{HOST.IP}` `{HOST.DNS}` `{HOST.CONN}` `{HOST.PORT}` `{HOST.ID}` `{HOST.DESCRIPTION}` `{HOST.METADATA}` | Nome visível; nome técnico; IP; DNS; IP ou DNS conforme config; porta; ID; descrição; metadata (só autorregistro de agent ativo). Aceitam índice `{HOST.NAME1}`..`{HOST.NAME9}` (ver 3.4). |
| Host alvo (scripts) | `{HOST.TARGET.NAME}` `{HOST.TARGET.HOST}` `{HOST.TARGET.IP}` `{HOST.TARGET.DNS}` `{HOST.TARGET.CONN}` | Host alvo da ação. |
| Grupo / inventário | `{HOSTGROUP.ID}` `{INVENTORY.*}` | Ex.: `{INVENTORY.LOCATION}`, `{INVENTORY.CONTACT}`. |
| Evento - identificação | `{EVENT.ID}` `{EVENT.NAME}` `{EVENT.STATUS}` `{EVENT.VALUE}` `{EVENT.SOURCE}` `{EVENT.OBJECT}` | ID; nome; "PROBLEM"/"OK" verbal; 1=problema, 0=recuperação; origem (0 trigger, 1 discovery, 2 autoregistration, 3 internal, 4 service); objeto (0 trigger, 1 host descoberto, 2 serviço descoberto, 3 autoregistro, 4 item, 5 regra LLD). |
| Evento - severidade | `{EVENT.SEVERITY}` `{EVENT.NSEVERITY}` `{EVENT.OPDATA}` | Nome; número (0 Not classified, 1 Information, 2 Warning, 3 Average, 4 High, 5 Disaster); dados operacionais. |
| Evento - tempo | `{EVENT.DATE}` `{EVENT.TIME}` `{EVENT.TIMESTAMP}` `{EVENT.AGE}` `{EVENT.DURATION}` | `yyyy.mm.dd`; `hh:mm:ss`; UNIX; idade (útil em escalonamento); duração (útil na recuperação). |
| Evento - tags/ack | `{EVENT.TAGS}` `{EVENT.TAGSJSON}` `{EVENT.TAGS.<nome>}` `{EVENT.ACK.STATUS}` | Lista, array JSON, valor da tag (nome com caracteres especiais entre aspas), Yes/No. |
| Evento - recuperação | `{EVENT.RECOVERY.ID}` `.NAME` `.STATUS` `.VALUE` `.DATE` `.TIME` `.TIMESTAMP` `.TAGS` `.TAGSJSON` | Dados do evento OK; usar em notificação de recuperação. |
| Evento - atualização | `{EVENT.UPDATE.ACTION}` `.ACTIONJSON` `.DATE` `.TIME` `.TIMESTAMP` `.HISTORY` `.MESSAGE` `.SEVERITY` `.NSEVERITY` `.STATUS` | Ação do update (reconhecer, comentar, mudar severidade, fechar), mensagem e histórico; `STATUS` 0 = problema/recuperação, 1 = update (útil em webhook). |
| Causa / sintoma | `{EVENT.CAUSE.*}` `{EVENT.SYMPTOMS}` | Mesmos campos do evento, para o evento-causa; lista de sintomas. |
| Trigger | `{TRIGGER.NAME}` `{TRIGGER.NAME.ORIG}` `{TRIGGER.ID}` `{TRIGGER.SEVERITY}` `{TRIGGER.NSEVERITY}` `{TRIGGER.STATUS}` `{TRIGGER.VALUE}` `{TRIGGER.DESCRIPTION}` `{TRIGGER.URL}` `{TRIGGER.URL.NAME}` `{TRIGGER.HOSTGROUP.NAME}` `{TRIGGER.TEMPLATE.NAME}` | Nome resolvido / original; ID; severidade; status "Problem"/"OK" na execução do passo; valor 0/1; descrição; URL e rótulo; grupos; templates. |
| Trigger - expressão | `{TRIGGER.EXPRESSION}` `{TRIGGER.EXPRESSION.EXPLAIN}` `{TRIGGER.EXPRESSION.RECOVERY}` `{TRIGGER.EXPRESSION.RECOVERY.EXPLAIN}` `{TRIGGER.STATE}` `{TRIGGER.STATE.ERROR}` | Expressão; parcialmente avaliada (funções de item viram resultado); estado Unknown/Normal e motivo do erro. |
| Funções da expressão | `{FUNCTION.VALUE}` `{FUNCTION.RECOVERY.VALUE}` (e `{FUNCTION.VALUE1}`..`9`) | Valor da N-ésima função com `/host/key` da expressão. |
| Item | `{ITEM.NAME}` `{ITEM.NAME.ORIG}` `{ITEM.KEY}` `{ITEM.KEY.ORIG}` `{ITEM.ID}` `{ITEM.DESCRIPTION}` `{ITEM.VALUE}` `{ITEM.LASTVALUE}` `{ITEM.VALUETYPE}` `{ITEM.STATE}` `{ITEM.STATE.ERROR}` | `ITEM.VALUE` = valor no momento do evento; `LASTVALUE` = último (vira *UNKNOWN* no frontend se mais velho que *Max history display period*); tipo: 0 float, 1 char, 2 log, 3 unsigned, 4 text. |
| Item - tempo | `{ITEM.VALUE.AGE}` `.DATE` `.TIME` `.TIMESTAMP` e `{ITEM.LASTVALUE.AGE}` `.DATE` `.TIME` `.TIMESTAMP` | Idade e instante da coleta (`YYYYMMDD`, `HHMMSS`). |
| Log (Windows event log) | `{ITEM.LOG.EVENTID}` `.SOURCE` `.SEVERITY` `.NSEVERITY` `.DATE` `.TIME` `.TIMESTAMP` `.AGE` | Campos do evento de log. |
| Regra LLD (notificação interna) | `{LLDRULE.NAME}` `.KEY` `.ID` `.DESCRIPTION` `.STATE` `.STATE.ERROR` (+ `.ORIG`) | Regra LLD que gerou a notificação. |
| Ação / alerta | `{ACTION.ID}` `{ACTION.NAME}` `{ALERT.SENDTO}` `{ALERT.SUBJECT}` `{ALERT.MESSAGE}` | Ação disparada; destinatário, assunto e mensagem (parâmetros de webhook/script de alerta). |
| Escalonamento | `{ESC.HISTORY}` | Log das notificações já enviadas e status. |
| Data/hora atuais | `{DATE}` `{TIME}` `{TIMESTAMP}` | `yyyy.mm.dd`, `hh:mm:ss`, UNIX. |
| Descoberta (ações) | `{DISCOVERY.RULE.NAME}` `{DISCOVERY.DEVICE.IPADDRESS}` `.DNS` `.STATUS` `.UPTIME` `{DISCOVERY.SERVICE.NAME}` `.PORT` `.STATUS` `.UPTIME` | Dados do dispositivo/serviço descoberto. |
| Proxy / serviço / mapa | `{PROXY.NAME}` `{PROXY.DESCRIPTION}`; `{SERVICE.NAME}` `.ID` `.DESCRIPTION` `.ROOTCAUSE` `.TAGS`; `{MAP.NAME}` `{MAP.ID}` | Contextos de proxy, serviços (SLA) e mapas. |
| Scripts globais | `{MANUALINPUT}` `{USER.FULLNAME}` `{USER.NAME}` `{USER.SURNAME}` | Valor digitado na execução; dados do usuário que executou. |
| Contadores de mapa/trigger | `{TRIGGER.EVENTS.ACK}` `{TRIGGER.EVENTS.UNACK}` `{TRIGGERS.UNACK}` `{TRIGGERS.PROBLEM.UNACK}` ... | Contagens de eventos/triggers reconhecidos ou não. |

Macros removidas no 8.0 **[8.0]** (use a nova): `{ACK.DATE}`/`{ACK.TIME}`/`{ACK.MESSAGE}` -> `{EVENT.UPDATE.DATE}`/`.TIME`/`.MESSAGE`; `{EVENT.ACK.HISTORY}` -> `{EVENT.UPDATE.HISTORY}`; `{HOSTNAME<1-9>}` -> `{HOST.HOST}`; `{IPADDRESS<1-9>}` -> `{HOST.IP}`; `{PROFILE.*}` -> `{INVENTORY.*}`; `{TRIGGER.COMMENT}` -> `{TRIGGER.DESCRIPTION}`; `{TRIGGER.KEY}` -> `{ITEM.KEY}`; `{STATUS}` -> `{TRIGGER.STATUS}`; `{USER.ALIAS}` -> `{USER.USERNAME}` (fonte: [Upgrade notes](manual-oficial/whatsnew.md)).

### 3.2 Onde cada tipo vale (os casos que mais pegam)

**Fonte:** [Macros supported by location](manual-oficial/appendix/macros/supported_by_location.md), [User macros supported by location](manual-oficial/appendix/macros/supported_by_location_user.md).

| Local | Regra |
| --- | --- |
| Mensagens de ação (trigger-based) | Macros de ação, data/hora, evento (inclui causa/sintoma), `{ESC.HISTORY}`, host, item, trigger, inventário, user macros (**só globais** em ações). |
| Mensagem de recuperação | Macros de evento de recuperação (`{EVENT.RECOVERY.*}`), `{FUNCTION.RECOVERY.VALUE}`, `{TRIGGER.EXPRESSION.RECOVERY.EXPLAIN}`. |
| Parâmetros de **webhook** | Macros de alerta e todas as de notificação por trigger; **uma macro deve ocupar o campo inteiro** (sem misturar com texto). |
| Nome do evento (*Event name*) | `{?EXPRESSION}`, `{FUNCTION.*}`, host, item (`{ITEM.LASTVALUE*}`, `{ITEM.LOG.*}`, `{ITEM.VALUE*}`), `{TIME}`, `{TIMESTAMP}`, user macros. |
| Dados operacionais (*Operational data*) | Host, `{ITEM.LASTVALUE*}`, `{ITEM.LOG.*}`, `{ITEM.VALUE*}`, user macros. Limite do campo: 2048 caracteres **[8.0]** (era 255). |
| Expressão do trigger | Só `{$MACRO}` em constantes e parâmetros de função (não em host, chave, função ou operador); macros secretas não valem. |
| Parâmetros de chave de item | Macros de host, user macros e LLD; ver lista completa na página. |
| Nome de gráfico / rótulo de mapa | `{?EXPRESSION}`; `{HOST.HOST<1-9>}` indexado. |

### 3.3 User macros, contexto, LLD e secretas

**Fonte:** [User macros](manual-oficial/config/macros/user_macros.md), [Contexto](manual-oficial/config/macros/user_macros_context.md), [Secret macros](manual-oficial/config/macros/secret_macros.md), [LLD macros](manual-oficial/config/macros/lld_macros.md).

| Tema | Regra |
| --- | --- |
| Nome | `{$MACRO}`; só `A-Z`, `0-9`, `_` e `.` (maiúsculas). |
| Precedência | host > templates diretos (por ID menor) > templates de 2º nível ... > global. Mesmo nome em templates do mesmo nível: vence o de menor ID (risco de configuração). |
| Não resolvida | Fica literal; na configuração as macros ficam sem resolver de propósito. |
| Contexto estático | `{$LOW_SPACE_LIMIT:/tmp}` ou `{$LOW_SPACE_LIMIT:"/tmp"}` (aspas opcionais). |
| Contexto regex | `{$LOW_SPACE_LIMIT:regex:"^/var/log/.*$"}` (regex só na definição da macro; em outros lugares vira contexto estático). |
| Com LLD | `last(/host/vfs.fs.size[{#FSNAME},pfree])<{$LOW_SPACE_LIMIT:"{#FSNAME}"}` - só macros LLD são aceitas no contexto. |
| Fallback | Se `{$M:ctx}` não existe, usa `{$M}` sem contexto. |
| Valor "só contagem" | Para `max(/host/key,#3)` defina a macro como `#3`. |
| Tipos de valor | Text, Secret text (mascarado), Vault secret (caminho no cofre); macros secretas não vão em expressão de trigger. |
| Macro LLD | `{#MACRO}`; só tipos string, number, boolean (array/objeto/null não expandem). Nomes: `0-9`, `A-Z`, `_`, `.`. |
| Recomendação do manual | Preferir macros de **host** a globais: mexer em global força atualização incremental de configuração de todos os hosts. |

### 3.4 Macros indexadas

**Fonte:** [Indexed macros](manual-oficial/appendix/macros/supported_by_location.md).

`{HOST.IP1}`, `{ITEM.VALUE2}`, `{FUNCTION.VALUE3}` referenciam o N-ésimo host/item/função do campo *Expression* do trigger (nunca da *Recovery expression*). Fora desses casos, use a forma sem índice.

---

## 4. Chaves de item

Regras gerais de chave (**Fonte:** [Item key format](manual-oficial/config/items/item/key.md)): nome só com `0-9a-zA-Z_-.`; até 2048 caracteres; único por host; parâmetros separados por vírgula; parâmetro vazio usa o default (`icmpping[,,200,,500]`); aspas **duplas** apenas; arrays em `[]` sem multinível.

### 4.1 Zabbix agent (Linux/Unix; muitas valem no Windows)

**Fonte:** [Zabbix agent items](manual-oficial/config/items/itemtypes/zabbix_agent.md) (suporte por SO na própria página; Windows: [Windows keys](manual-oficial/config/items/itemtypes/zabbix_agent/win_keys.md)).

| Família | Chaves principais (assinatura) |
| --- | --- |
| CPU/sistema | `system.cpu.util[<cpu>,<type>,<mode>,<logical or physical>]` (type default `user`, mode `avg1`) · `system.cpu.load[<cpu>,<mode>]` · `system.cpu.num[<type>]` · `system.cpu.discovery` · `system.hostname[<type>,<transform>]` · `system.uptime` · `system.boottime` · `system.localtime[<type>]` · `system.uname` · `system.sw.os[<info>]` · `system.swap.size[<device>,<type>]` · `system.users.num` · `system.run[command,<mode>]` |
| Memória | `vm.memory.size[<mode>]` (`total` default; `used`, `pused`, `available`, `pavailable`, `free`, `cached`, `buffers`...) |
| Disco/arquivos | `vfs.fs.size[fs,<mode>]` (`total` default, `free`, `used`, `pfree`, `pused`) · `vfs.fs.inode[fs,<mode>]` · `vfs.fs.discovery` · `vfs.fs.get[<mode>,<mountpoint>]` **[8.0]** · `vfs.dev.read\|write[<device>,<type>,<mode>]` · `vfs.dev.discovery` · `vfs.dev.get[<mode>,<regexp>]` **[8.0]** · `vfs.file.exists[file,<types incl>,<types excl>]` · `vfs.file.contents[file,<encoding>]` · `vfs.file.size[file,<mode>]` · `vfs.file.time[file,<mode>]` · `vfs.file.regexp[file,regexp,<encoding>,<start line>,<end line>,<output>]` · `vfs.file.regmatch[...]` · `vfs.dir.count[...]` · `vfs.dir.size[...]` |
| Rede | `net.if.in\|out\|total[if,<mode>]` · `net.if.discovery` · `net.if.get[<regexp>]` **[8.0]** · `net.if.collisions[if]` · `net.tcp.port[<ip>,port]` (0/1) · `net.tcp.service[service,<ip>,<port>]` · `net.tcp.service.perf[service,<ip>,<port>]` · `net.tcp.listen[port]` · `net.tcp.socket.count[<laddr>,<lport>,<raddr>,<rport>,<state>]` · `net.udp.listen[port]` · `net.udp.service[...]` · `net.dns[<ip>,name,<type>,<timeout>,<count>,<protocol>]` · `net.dns.record[...]` · `net.dns.perf[...]` |
| Processos | `proc.num[<name>,<user>,<state>,<cmdline>,<zone>]` · `proc.cpu.util[<name>,<user>,<type>,<cmdline>,<mode>,<zone>]` · `proc.mem[<name>,<user>,<mode>,<cmdline>,<memtype>]` · `proc.get[<name>,<user>,<cmdline>,<mode>]` |
| Logs | `log[file,<regexp>,<encoding>,<maxlines>,<mode>,<output>,<maxdelay>,<options>,<persistent dir>]` · `logrt[...]` · `log.count[...]` · `logrt.count[...]` (detalhes: [Log monitoring](manual-oficial/config/items/itemtypes/zabbix_agent/log_items.md)) |
| Web | `web.page.get[host,<path>,<port>,<redirect_limit>]` · `web.page.perf[...]` · `web.page.regexp[host,<path>,<port>,regexp,<length>,<output>,<redirect_limit>]` - `redirect_limit` (0-1000, default 0) **[8.0]** |
| Agent / Zabbix | `agent.ping` (1 ou sem valor; use `nodata()`) · `agent.version` · `agent.hostname` · `agent.hostmetadata` · `agent.variant` (1 agent, 2 agent 2) · `zabbix.stats[<ip>,<port>]` · `zabbix.stats[<ip>,<port>,queue,<from>,<to>]` |
| Outros | `kernel.maxfiles` `kernel.maxproc` `kernel.openfiles` · `sensor[device,sensor,<mode>]` · `modbus.get[endpoint,...]` · `system.stat[resource,<type>]` · `system.sw.packages[...]` |

Chaves de descoberta no agent: `vfs.fs.discovery`, `vfs.dev.discovery`, `net.if.discovery`, `system.cpu.discovery` continuam disponíveis por compatibilidade; no 8.0 os exemplos do manual usam `vfs.fs.get`, `net.if.get` e `vfs.dev.get` + LLD dependente ([seção 6](#6-lld-descoberta-de-baixo-nível)).

### 4.2 Windows (chaves exclusivas)

**Fonte:** [Windows keys](manual-oficial/config/items/itemtypes/zabbix_agent/win_keys.md), [Performance counters](manual-oficial/config/items/perfcounters.md).

| Chave | Assinatura | Uso |
| --- | --- | --- |
| Contador de performance | `perf_counter[counter,<interval>]` · `perf_counter_en[counter,<interval>]` | `interval` 1-900 s (default 1) para média; `_en` usa nomes em inglês (independe do idioma do SO). |
| Instâncias de contador | `perf_instance.discovery[object]` · `perf_instance_en.discovery[object]` | LLD com `{#INSTANCE}`. |
| Serviços | `service.info[service,<param>]` · `services[<type>,<state>,<exclude>]` · `service.discovery` | `param`: `state` (default), `displayname`, `path`, `user`, `startup`, `description`. `state`: 0 running, 1 paused, 2 start pending, 3 pause pending, 4 continue pending, 5 stop pending, 6 stopped, 7 unknown, 255 não existe. |
| Event log | `eventlog[name,<regexp>,<severity>,<source>,<eventid>,<maxlines>,<mode>]` · `eventlog.count[...]` | Monitoramento do Windows Event Log. |
| Outros | `proc_info[process,<attribute>,<type>]` · `registry.data[key,<value name>]` · `registry.get[key,<mode>,<name regexp>]` · `wmi.get[<namespace>,<query>]` · `wmi.getall[<namespace>,<query>]` · `vm.vmemory.size[<type>]` · `net.if.list` | WMI: `wmi.getall` devolve JSON (serve para LLD). |

No Windows, `net.tcp.service` com LDAP/HTTPS só funciona no agent 2.

### 4.3 Zabbix agent 2 (plugins)

**Fonte:** [Agent 2 keys](manual-oficial/config/items/itemtypes/zabbix_agent/zabbix_agent2.md), [Built-in plugins](manual-oficial/concepts/agent2/builtin_plugins.md), [Loadable plugins](manual-oficial/concepts/agent2/loadable_plugins.md), [Agent comparison](manual-oficial/concepts/agent2/agent_comparison.md).

O agent 2 aceita todas as chaves do agent e acrescenta, por plugin: `docker.*`, `systemd.unit.discovery|get|info`, `mysql.*`, `pgsql.*`, `mssql.*`, `oracle.*`, `mongodb.*`, `redis.*`, `memcached.*`, `mqtt.get`, `smart.*`, `web.certificate.get`, `ceph.*` (plugin **carregável** a partir do 8.0 **[8.0]**), entre outros. Chaves: `ZabbixAsync`/`ZabbixSync` agrupam as chaves padrão; `net.udp.listen`, `system.boottime` e `system.localtime` passaram a plugins nativos (UDP, Boottime, Localtime) **[8.0]**, então parâmetros `Plugins.ZabbixAsync.System.*` não valem mais para elas.

### 4.4 Simple checks (executados pelo server/proxy, sem agent)

**Fonte:** [Simple checks](manual-oficial/config/items/itemtypes/simple_checks.md), [Service check details](manual-oficial/appendix/items/service_check_details.md), [VMware keys](manual-oficial/config/items/itemtypes/simple_checks/vmware_keys.md).

| Chave | Assinatura | Retorno |
| --- | --- | --- |
| `icmpping` | `icmpping[<target>,<packets>,<interval>,<size>,<timeout>,<options>]` | 1 se ao menos 1 pacote volta; 0 caso contrário. |
| `icmppingsec` | `icmppingsec[<target>,<packets>,<interval>,<size>,<timeout>,<mode>,<options>]` | Tempo de resposta em segundos; `mode` `min`/`max`/`avg` (default); host fora = 0; mínimo 0.0001. |
| `icmppingloss` | `icmppingloss[<target>,<packets>,<interval>,<size>,<timeout>,<options>]` | % de pacotes perdidos. |
| `icmppingretry` | `icmppingretry[<target>,<retries>,<backoff>,<size>,<timeout>,<options>]` | 0/1; para ao primeiro sucesso (menos tráfego). |
| `net.tcp.service` | `net.tcp.service[service,<ip>,<port>]` | 0/1; `service`: `ssh` `ldap` `smtp` `ftp` `http` `pop` `nntp` `imap` `tcp` `https` `telnet` (com `tcp` a porta é obrigatória). |
| `net.tcp.service.perf` | `net.tcp.service.perf[service,<ip>,<port>]` | Segundos para conectar (0 = fora). |
| `net.udp.service` / `.perf` | `net.udp.service[service,<ip>,<port>]` | 0/1 e desempenho. |

Defaults de ICMP (pacotes, intervalo, tamanho, timeout) dependem de fping: `packets` 3 (1-10000), `interval` 1000 ms (min 20), `size` 56 ou 68 bytes (24-65507), `retries` 1 (0 a ilimitado), `backoff` 1.0 (1.0-5.0). Exige `fping` (ver [7.1](#71-zabbix-server) `FpingLocation`). Opção `allow_redirect` trata resposta redirecionada como host no ar.

### 4.5 SNMP

**Fonte:** [SNMP agent](manual-oficial/config/items/itemtypes/snmp.md), [MIBs](manual-oficial/config/items/itemtypes/snmp/mibs.md), [Índices dinâmicos](manual-oficial/config/items/itemtypes/snmp/dynamicindex.md), [OIDs especiais](manual-oficial/config/items/itemtypes/snmp/special_mibs.md), [SNMP traps](manual-oficial/config/items/itemtypes/snmptrap.md).

No 8.0 **não existem chaves `snmpget[]`/`snmpwalk[]`**: o item é do tipo *SNMP agent* e o formato vem do campo **SNMP OID** (a *Key* é livre e única no host).

| Formato no campo *SNMP OID* | Comportamento |
| --- | --- |
| `walk[OID1,OID2,...]` | Bulk nativo (GetBulk no SNMPv2/v3, GetNext no v1), assíncrono; aceita nomes MIB (`walk[ifDescr]`); retorna saída estilo `snmpwalk -Oe -Ot -On`; use como **item mestre** para dependentes e para LLD. |
| `get[OID]` | Um valor, assíncrono. |
| `OID` (legado) | Um valor, síncrono; timeout vem do `Timeout` do server. |
| `discovery[{#MACRO1},oid1,{#MACRO2},oid2,...]` | Regra LLD SNMP clássica; cria `{#SNMPINDEX}`. |

Parâmetros da interface: *Max repetition count* (default 10, só `walk[]` em v2/v3), *Retries* (default 5, `walk[]`/`get[]`; macros aceitas **[8.0]**; 8.0.1+ conta por request **[8.0.1+]**), *Use combined requests*. Para tráfego (contadores) adicione o passo **Change per second**, senão vem o valor acumulado. Assíncronos: concorrência máxima 1000 (`MaxConcurrentChecksPerPoller`), pollers via `StartSNMPPollers`. SNMPv3: EngineID agora é cacheado e reutilizado **[8.0]**; `snmp_cache_reload` limpa o cache.

### 4.6 HTTP agent

**Fonte:** [HTTP agent](manual-oficial/config/items/itemtypes/http.md), [Prometheus](manual-oficial/config/items/itemtypes/http/prometheus.md).

Campos: *URL*, *Query fields*, *Request type* (GET/POST/PUT/HEAD), *Request body type* (Raw/JSON/XML), *Request body*, *Headers*, *Follow redirects* (máx. 10), *Retrieve mode* (Body/Headers/Body and headers), *Convert to JSON*, *Enable trapping* (aceita dados do sender; *Allowed hosts* default `{$TRAPPER.ALLOWED_HOSTS}` **[8.0]**). Execução assíncrona (concorrência 1000; `StartHTTPAgentPollers`). Validação de JSON/XML do corpo foi removida **[8.0]**. Templates e media types HTTP agora verificam TLS por padrão; macro `{$HTTP.TLS.VERIFY}` (`none`/`peer`/`full`) **[8.0]**.

### 4.7 Internal (`zabbix[...]`)

**Fonte:** [Internal checks](manual-oficial/config/items/itemtypes/internal.md).

Calculados pelo server (host monitorado pelo server) ou proxy (host do proxy). **Mais pesados** (evite alta frequência): `zabbix[host,,items]`, `zabbix[host,,items_unsupported]`, `zabbix[hosts]`, `zabbix[items]`, `zabbix[items_unsupported]`, `zabbix[queue,,]`, `zabbix[requiredperformance]`, `zabbix[stats,,,queue,,]`, `zabbix[triggers]`.

| Chave | Retorno / uso |
| --- | --- |
| `zabbix[process,<type>,<mode>,<state>]` | % do último minuto em `busy` (default) ou `idle`; `mode`: `avg` (default), `count`, `max`, `min` ou nº do processo. Ver [seção 8](#8-processos-do-server-e-do-proxy). |
| `zabbix[queue,<from>,<to>]` | Itens atrasados entre `from` (default 6 s) e `to`; aceita sufixos. |
| `zabbix[rcache,buffer,<mode>]` | Cache de configuração: `total` `free` `pfree` `used` `pused`. |
| `zabbix[wcache,<cache>,<mode>]` | `values` (contadores `all`, `float`, `uint`, `str`, `log`, `text`, `bin`, `json`, `not supported`); `history`, `index`, `trend` (`pfree` default, `total`, `free`, `used`, `pused`). |
| `zabbix[vcache,buffer,<mode>]` | Value cache (não suportado em proxy): `total` `free` `pfree` `used` `pused`. |
| `zabbix[vcache,cache,<parameter>]` | Efetividade do value cache; `mode`: 0 normal, 1 pouca memória. |
| `zabbix[tcache,cache,<parameter>]` | Cache de funções de tendência: `all` `hits` `phits` `misses` `pmisses` `items` `requests` `pitems` `paccessed` **[8.0]**. |
| `zabbix[host,,available]` · `zabbix[host,active_agent,available]` · `zabbix[host,,maintenance]` | Disponibilidade da interface principal / checks ativos / manutenção do host. |
| `zabbix[proxy,<name>,<param>]` · `zabbix[proxy,discovery]` | Info e LLD de proxies; **não suportado em host monitorado por proxy/grupo** **[8.0]**. |
| `zabbix[proxy group,<name>,available\|pavailable\|proxies\|state]` · `zabbix[proxy group,discovery]` | Estado de proxy groups; idem restrição acima. |
| `zabbix[proxy_history]` · `zabbix[proxy_buffer,buffer,<mode>]` · `zabbix[proxy_buffer,state,current\|changes]` | Fila e buffer do proxy. |
| `zabbix[preprocessing_queue]` · `zabbix[lld_queue]` · `zabbix[discovery_queue]` · `zabbix[connector_queue]` | Filas internas. |
| `zabbix[stats,<ip>,<port>]` · `zabbix[stats,<ip>,<port>,queue,<from>,<to>]` | Métricas internas local ou remoto (`StatsAllowedIP` no alvo). |
| `zabbix[apm,export]` **[8.0]** | JSON do APM collector (proxy): linhas gravadas e requests aceitos/descartados. |
| `zabbix[cep]` **[8.0]** | Estatísticas do processamento complexo de eventos (JSON). |
| `zabbix[boottime]` `zabbix[uptime]` `zabbix[version]` `zabbix[vps,written]` `zabbix[requiredperformance]` | Início, uptime, versão, VPS gravados, desempenho requerido. |

### 4.8 Calculated, dependent, trapper, script, external e demais

**Fonte:** páginas em [itemtypes](manual-oficial/config/items/itemtypes.md).

| Tipo | Como usar | Fonte |
| --- | --- | --- |
| Calculated | Campo *Formula* com a sintaxe de trigger: `function(/host/key,<param>,...)`; host atual pode ser omitido (`//key`); roda no server (`history poller`, `StartHistoryPollers`; `0` desativa); intervalo próprio (não é disparado por valor novo); agregação por filtro com foreach; não aceita itens binários/JSON. | [Calculated](manual-oficial/config/items/itemtypes/calculated.md) |
| Dependent | Item mestre coleta em uma consulta; dependentes extraem por pré-processamento; **sem intervalo próprio**. Também serve de mestre para regra LLD dependente. | [Dependent items](manual-oficial/config/items/itemtypes/dependent_items.md) |
| Zabbix trapper | Recebe dados; envio por `zabbix_sender`, protocolo sender ou API `history.push`; *Allowed hosts* default `{$TRAPPER.ALLOWED_HOSTS}` = `127.0.0.1,::1` **[8.0]**; pode levar até 60 s após salvar até o server aceitar. | [Trapper](manual-oficial/config/items/itemtypes/trapper.md) |
| Script | JavaScript no server/proxy com *Parameters* (pares nome/valor) e *Timeout* (1-600 s). | [Script](manual-oficial/config/items/itemtypes/script.md) |
| Browser | JavaScript com WebDriver (`WebDriverURL`); marcado como experimental no manual. | [Browser](manual-oficial/config/items/itemtypes/browser.md) |
| Telemetry query **[8.0]** | Consulta traces/metrics/logs na fonte de telemetria (`StartTelemetryQueryPollers`, `TelemetryProvider`); campos: *Category*, *Columns*, *Aggregated columns*, *Conditions*, *Time shift*, *Lookback limit*, *Granularity*. Também disponível em regra LLD. | [Telemetry query](manual-oficial/config/items/itemtypes/telemetry_query.md) |
| External check | Chave `script[<param1>,<param2>,...]` (script/binário em `ExternalScripts`). | [External](manual-oficial/config/items/itemtypes/external.md) |
| Database monitor (ODBC) | `db.odbc.select[<descrição única>,<dsn>,<connection string>]` (1 valor), `db.odbc.get[...]` (JSON), `db.odbc.discovery[...]` (LLD). | [ODBC](manual-oficial/config/items/itemtypes/odbc_checks.md) |
| SSH / Telnet | `ssh.run[<descrição única>,<ip>,<port>,<encoding>,<ssh options>,<subsystem>]` · `telnet.run[<descrição única>,<ip>,<port>,<encoding>]` | [SSH](manual-oficial/config/items/itemtypes/ssh_checks.md), [Telnet](manual-oficial/config/items/itemtypes/telnet_checks.md) |
| JMX | `jmx[object name,attribute name]` via Java gateway. | [JMX](manual-oficial/config/items/itemtypes/jmx_monitoring.md) |
| IPMI | Itens IPMI (`StartIPMIPollers`). | [IPMI](manual-oficial/config/items/itemtypes/ipmi.md) |
| User parameter | `UserParameter=<key>,<comando>`; flexível com `[*]` e `$1`..`$9` (`$$2` escapa); `UserParameterDir`; ver `UnsafeUserParameters`. | [User parameters](manual-oficial/config/items/userparameters.md) |

Tipo de informação **JSON** (novo) **[8.0]**: armazena JSON nativo (limite 128 MiB), rejeita JSON inválido, vale para todos os tipos exceto *Calculated*; **não pode ser usado em trigger** (extraia campos com itens dependentes). Detalhes: [Item configuration](manual-oficial/config/items/item.md).

---

## 5. Pré-processamento

**Fonte:** [Item value preprocessing](manual-oficial/config/items/preprocessing.md), [detalhes](manual-oficial/config/items/preprocessing/preprocessing_details.md), [exemplos](manual-oficial/config/items/preprocessing/examples.md), [JSONPath](manual-oficial/config/items/preprocessing/jsonpath_functionality.md), [JavaScript](manual-oficial/config/items/preprocessing/javascript.md), [CSV to JSON](manual-oficial/config/items/preprocessing/csv_to_json.md), [teste](manual-oficial/config/items/preprocessing/testing.md).

Regras: passos rodam na ordem configurada, no server (ou proxy); valores entram como string e a conversão para o tipo do item é no fim; falha de passo deixa o item *unsupported*, a menos que *Custom on fail* esteja marcado (*Discard value*, *Set value to*, *Set error to*). Passos de *Change* e *Throttling* guardam o último valor: após reinício ou mudança dos passos, o próximo valor é ignorado (change) ou nunca descartado (throttling). Só **um** passo de mudança (*Simple change* ou *Change per second*) e só **um** de throttling por item.

| Categoria | Nome exato do passo | Quando usar / observação |
| --- | --- | --- |
| Text | *Regular expression* (`pattern`, `output` com `\1`-`\9`, `\0`) | Extrair parte do texto; sem match deixa o item unsupported. |
| Text | *Replace* (`search string`, `replacement`) | Trocar/remover texto; aceita `\n \r \t \s`. |
| Text | *Trim* · *Right trim* · *Left trim* | Remover caracteres das pontas. |
| Structured data | *XML XPath* | Extrair valor/fragmento de XML (ex.: `number(/document/item/value)`). |
| Structured data | *JSON Path* | Extrair de JSON (principal passo de itens dependentes). |
| Structured data | *CSV to JSON* · *XML to JSON* | Converter para JSON antes de extrair. |
| SNMP | *SNMP walk value* | Extrair por OID/MIB de um `walk[]`; formato: Unchanged, UTF-8 from Hex-STRING, MAC from Hex-STRING, Integer from BITS. |
| SNMP | *SNMP walk to JSON* | Transformar `walk[]` em JSON de campos (`{#MACRO}` + prefixo OID); base da descoberta SNMP. |
| SNMP | *SNMP get value* | Formatar o valor de um `get[]` (mesmos formatos, sem Unchanged). |
| Arithmetic | *Custom multiplier* | Converter unidades (KB para B, bytes para bits x8); aceita notação científica e macros; em *Numeric (unsigned)* a parte fracionária é truncada. |
| Change | *Simple change* | `valor - anterior`; valor menor que o anterior é descartado. |
| Change | *Change per second* | `(valor - anterior)/(tempo - tempo anterior)`; use para contadores (tráfego); tipo *Numeric (float)* recomendado; contador que reinicia/overflow é descartado. |
| Numeral systems | *Boolean to decimal* · *Octal to decimal* · *Hexadecimal to decimal* | `true/yes/on/up/running/enabled/ok...` vira 1; `false/no/off/down/...` vira 0 (case-insensitive). |
| Custom scripts | *JavaScript* | Lógica livre; métodos nativos dos protótipos JS são somente leitura **[8.0]**; `HttpRequest` pode verificar TLS (`SSLVerifyPeer`, `SSLVerifyHost`) **[8.0]**. |
| Validation | *In range* · *Matches regular expression* · *Does not match regular expression* | Validar o valor (mín/máx inclusivos; macros aceitas). |
| Validation | *Check for error in JSON* · *Check for error in XML* · *Check for error using a regular expression* | Detectar mensagem de erro da aplicação e falhar o item com ela. |
| Validation | *Check for not supported value* (`scope`: any error / error matches / error does not match) | Tratar falha de coleta; sempre executado como primeiro grupo de passos. |
| Throttling | *Discard unchanged* | Descarta valor igual ao anterior (não grava; trigger e tendências não veem). |
| Throttling | *Discard unchanged with heartbeat* | Idem, mas grava ao menos 1 valor a cada N s (sufixos e macros aceitos; mín. 1 s). **Preferir ao anterior em itens com `nodata()`**. |
| Prometheus | *Prometheus pattern* · *Prometheus to JSON* | Extrair métrica de endpoint Prometheus / converter para JSON (LLD). |

Dica operacional do manual: valores descartados por *Discard unchanged* não existem para o server; funções e `nodata()` só enxergam o que foi gravado.

---

## 6. LLD (descoberta de baixo nível)

**Fonte:** [Low-level discovery](manual-oficial/discovery/low_level_discovery.md), [LLD macros](manual-oficial/config/macros/lld_macros.md), [Regras customizadas](manual-oficial/discovery/low_level_discovery/custom_rules.md), [Protótipos de item](manual-oficial/discovery/low_level_discovery/item_prototypes.md), [de trigger](manual-oficial/discovery/low_level_discovery/trigger_prototypes.md), [de gráfico](manual-oficial/discovery/low_level_discovery/graph_prototypes.md), [de host](manual-oficial/discovery/low_level_discovery/host_prototypes.md), [de discovery](manual-oficial/discovery/low_level_discovery/discovery_prototypes.md), [Notas](manual-oficial/discovery/low_level_discovery/notes.md).

### 6.1 Formato JSON

Array de objetos, um por entidade, com chaves `{#MACRO}` (nome só `A-Z`, `0-9`, `_`, `.`; valores string, número ou booleano). Se o JSON não vier com chaves `{#...}`, mapeie na aba *LLD macros* por JSONPath (`{#FSNAME}` = `$.fsname`). A raiz deve ser array (um objeto com único array `"data"` ainda é aceito).

```json
[
  {"{#FSNAME}": "/",    "{#FSTYPE}": "rootfs"},
  {"{#FSNAME}": "/sys", "{#FSTYPE}": "sysfs"}
]
```

Para enviar por `zabbix_sender` a uma regra *Zabbix trapper*: `zabbix_sender -z <server> -s "<host>" -k trapper.discovery.item -o '[{"{#FSNAME}":"/","{#FSTYPE}":"rootfs"}]'`.

### 6.2 Macros por tipo de descoberta

| Descoberta | Chave/passo | Macros | Fonte |
| --- | --- | --- | --- |
| Filesystems (via `vfs.fs.get`, dependente) **[8.0]** | mestre `vfs.fs.get` + regra dependente | você define: `{#FSNAME}` = `$.fsname`, `{#FSTYPE}` = `$.fstype` | [Filesystems](manual-oficial/discovery/low_level_discovery/examples/mounted_filesystems.md) |
| Filesystems (chave clássica) | `vfs.fs.discovery` | `{#FSNAME}`, `{#FSTYPE}`; no Windows também `{#FSDRIVETYPE}` (filtro, ex.: `fixed`) e `{#FSLABEL}` | [LLD](manual-oficial/discovery/low_level_discovery.md), [Windows keys](manual-oficial/config/items/itemtypes/zabbix_agent/win_keys.md) |
| Interfaces de rede (Linux) **[8.0]** | mestre `net.if.get[<regexp>]` + dependente | `{#IFNAME}` = `$.name` (mapeado por você) | [Network interfaces](manual-oficial/discovery/low_level_discovery/examples/network_interfaces.md) |
| Interfaces (chave clássica) | `net.if.discovery` | `{#IFNAME}` | [lld_macros](manual-oficial/config/macros/lld_macros.md) |
| Dispositivos de bloco (Linux/AIX) **[8.0]** | mestre `vfs.dev.get[device_stats,.*]` + dependente | `{#DEVNAME}` = `$.name` | [Devices](manual-oficial/discovery/low_level_discovery/examples/devices.md) |
| CPU | `system.cpu.discovery` | `{#CPU.NUMBER}` (0 a N-1), `{#CPU.STATUS}` (`online`/`offline`; no Windows também `unknown`) | [CPU](manual-oficial/discovery/low_level_discovery/examples/cpu.md) |
| SNMP (OID simples) | campo OID `discovery[{#M1},oid1,{#M2},oid2,...]` | `{#SNMPINDEX}` (embutida) + as que você nomear | [SNMP OIDs](manual-oficial/discovery/low_level_discovery/examples/snmp_oids.md) |
| SNMP (walk) | mestre `walk[...]` + regra dependente + passo *SNMP walk to JSON* | `{#SNMPINDEX}` + campos que você nomear (ex.: `{#SENSORNAME}`) | [SNMP walk](manual-oficial/discovery/low_level_discovery/examples/snmp_oids_walk.md) |
| Serviços Windows | `service.discovery` | `{#SERVICE.NAME}` `.DISPLAYNAME` `.DESCRIPTION` `.STATE` `.STATENAME` `.PATH` `.USER` `.STARTUP` `.STARTUPNAME` `.STARTUPTRIGGER` | [Windows services](manual-oficial/discovery/low_level_discovery/examples/windows_services.md) |
| Contadores do Windows | `perf_instance.discovery[object]` / `perf_instance_en.discovery[object]` | `{#INSTANCE}` | [Perf instances](manual-oficial/discovery/low_level_discovery/examples/windows_perf_instances.md) |
| WMI | `wmi.getall[<namespace>,<query>]` | colunas da query viram campos JSON (você mapeia) | [WMI](manual-oficial/discovery/low_level_discovery/examples/wmi.md) |
| systemd (agent 2) | `systemd.unit.discovery` | `{#UNIT.NAME}` `.DESCRIPTION` `.LOADSTATE` `.ACTIVESTATE` `.SUBSTATE` `.UNITFILESTATE` `.PATH` `.FOLLOWED` `.JOBID` `.JOBTYPE` `.JOBPATH` `.SERVICETYPE` | [systemd](manual-oficial/discovery/low_level_discovery/examples/systemd.md) |
| SQL (ODBC) | `db.odbc.discovery[...]` | nomes das colunas viram macros (`{#HOST}`, `{#COUNT}` no exemplo); `db.odbc.get[...]` mantém colunas como campos JSON | [SQL queries](manual-oficial/discovery/low_level_discovery/examples/sql_queries.md) |
| JMX | discovery de JMX | `{#JMXDOMAIN}` `{#JMXOBJ}` `{#JMXNAME}` `{#JMXATTR}` `{#JMXTYPE}` `{#JMXVALUE}` `{#JMXDESC}` | [JMX](manual-oficial/discovery/low_level_discovery/examples/jmx.md) |
| IPMI | discovery de sensores | `{#SENSOR_ID}` | [IPMI sensors](manual-oficial/discovery/low_level_discovery/examples/ipmi_sensors.md) |
| Prometheus | passo *Prometheus to JSON* | `{#VOLUME}` `{#METRIC}` `{#HELP}` (exemplo) | [Prometheus](manual-oficial/discovery/low_level_discovery/examples/prometheus.md) |
| Interfaces de host (VM/host prototype) | host interfaces | `{#IF.CONN}` `{#IF.IP}` `{#IF.DNS}` `{#IF.PORT}` `{#IF.TYPE}` `{#IF.DEFAULT}` `{#IF.SNMP.BULK}` | [Host interfaces](manual-oficial/discovery/low_level_discovery/examples/host_interfaces.md) |

Pré-embaladas segundo o manual: `{#FSNAME}`, `{#FSTYPE}`, `{#IFNAME}`, `{#SNMPINDEX}`, `{#SNMPVALUE}`; mas nomes são livres em regras customizadas. Macros LLD também funcionam em regras LLD aninhadas (JSONPath do pré-processamento e campo JSONPath de macros customizadas) **[8.0]**.

### 6.3 Regra, filtro, overrides

| Elemento | Parâmetros-chave |
| --- | --- |
| Regra | *Key*, *Update interval* (30 min ou mais costuma bastar), *Timeout* (Global ou Override, 1-600 s), *Delete lost resources* (Never/Immediately/After; deve ser maior que *Disable lost resources*), *Disable lost resources*, *Enabled*. Checkbox *Convert to JSON* (HTTP agent) **[8.0]**. |
| Pré-processamento | Mesmos passos da [seção 5](#5-pré-processamento); atenção a *SNMP walk to JSON* e *JSON Path*. |
| Macros customizadas | *LLD macro* `{#MACRO}` + *JSONPath*. |
| Filtro | *Type of calculation*: And, Or, And/Or, Custom expression (até 255 símbolos). Operadores: *matches*, *does not match*, *exists*, *does not exist* (PCRE ou regex global `@nome`). Filtros **não** são aplicados no botão *Test*. |
| Override | *Name*, *If filter matches* (*Continue overrides* / *Stop processing*), *Filters*, *Operations* (objeto: *Item prototype*, *Trigger prototype*, *Graph prototype*, *Host prototype*, *Discovery prototype*; condição: equals, does not equal, contains, does not contain, matches, does not match). |
| Operações por objeto | Item prototype: *Create enabled*, *Discover*, *Update interval*, *History*, *Trends*, *Tags*. Trigger prototype: *Create enabled*, *Discover*, *Severity*, *Tags*. Graph prototype: *Discover*. Host prototype: *Create enabled*, *Discover*, *Link templates*, *Tags*, *Host inventory*. Discovery prototype: *Create enabled*, *Discover*, *Update interval*. |

Alerta do manual: erro de regex no filtro pode apagar milhares de itens, histórico e eventos de muitos hosts. Tags de triggers descobertos agora podem ser editadas manualmente **[8.0]**. Banco MySQL precisa ser case-sensitive para descobrir nomes que diferem só por caixa.

---

## 7. Parâmetros de configuração e defaults

Todos os parâmetros são opcionais salvo indicação. Fonte dos números: cada página de parâmetros (links por tabela).

### 7.1 Zabbix server

**Fonte:** [server_params](manual-oficial/concepts/server/server_params.md), [Server](manual-oficial/concepts/server.md).

| Grupo | Parâmetro | Default | Faixa / nota |
| --- | --- | --- | --- |
| Rede | `ListenPort` | 10051 | 1024-32767 |
| Rede | `ListenIP` | 0.0.0.0 | |
| Rede | `ListenBacklog` | SOMAXCONN | 0 a INT_MAX |
| Rede | `NodeAddress` | localhost:10051 | como o frontend alcança o server (HA) |
| Rede | `StatsAllowedIP` | vazio | sem isso, requests de stats são recusados |
| Banco | `DBHost` / `DBName` / `DBUser` / `DBPassword` | `localhost` / **obrigatório** | no PostgreSQL, `DBHost` aceita lista `host:port` (tenta em ordem até achar conexão read-write) |
| Banco | `DBPort` | 3306 MySQL / 5432 PostgreSQL | 1024-65535 |
| Cache | `CacheSize` (configuração) | 32M | 128K-64G |
| Cache | `HistoryCacheSize` | 16M | 128K-16G |
| Cache | `HistoryIndexCacheSize` | 4M | 128K-16G |
| Cache | `TrendCacheSize` | 4M | 128K-16G |
| Cache | `TrendFunctionCacheSize` | 4M | 128K-2G |
| Cache | `ValueCacheSize` | 8M | 0 ou 128K-64G |
| Cache | `VMwareCacheSize` | 8M | 256K-2G |
| Cache | `CacheUpdateFrequency` | 10 | 1-3600 s |
| Tempo | `Timeout` | 3 | 1-30 s (proxy, agent, web service, SNMP legado, comandos remotos) |
| Tempo | `TrapperTimeout` | 300 | 1-300 s |
| Tempo | `UnreachablePeriod` / `UnreachableDelay` / `UnavailableDelay` | 45 / 15 / 60 | 1-3600 s |
| Housekeeping | `HousekeepingFrequency` | 1 (horas) | 0-24; `0` desliga o automático (usar `-R housekeeper_execute`); 1ª execução 30 min após o start; limite por ciclo = 4x a frequência |
| Housekeeping | `MaxHousekeeperDelete` | 5000 | 0-1000000 linhas por tarefa/ciclo |
| Housekeeping | `ProblemHousekeepingFrequency` | 60 | 1-3600 s |
| Log | `LogType` | `file` | `file`, `system`, `console` |
| Log | `LogFile` | sem default no manual | obrigatório se `LogType=file` |
| Log | `LogFileSize` | 1 (MB) | 0-1024 |
| Log | `DebugLevel` | 3 | 0 básico, 1 crítico, 2 erro, 3 warning, 4 debug, 5 debug estendido |
| Log | `LogSlowQueries` | 0 | 0-3600000 ms |
| Proxies | `ProxyConfigFrequency` | 10 | 1-604800 s (server -> proxy passivo) |
| Proxies | `ProxyDataFrequency` | 1 | 1-3600 s |
| Assíncrono | `MaxConcurrentChecksPerPoller` | 1000 | 1-1000 (agent, HTTP agent, SNMP) |
| TLS | `TLSCAFile` `TLSCertFile` `TLSKeyFile` `TLSCRLFile` `TLSCipher*` | vazio | certificados do server |
| TLS | `TLSFrontendAccept` | `unencrypted` | níveis aceitos do frontend; `TLSFrontendCertIssuer`/`Subject` |
| TLS | `TLSListen` | vazio | `required` = só TLS no trapper |
| Histórico | `HistoryProvider` **[8.0]** | `sql` | `sql`, `elasticsearch`, `clickhouse`, formato `<provider>[;<opções>]` (`value_types`, `precache`); substitui `HistoryStorageURL/Types/DateIndex` (descontinuados) |
| Telemetria | `TelemetryProvider` **[8.0]** | vazio | `clickhouse;url=...,db=...,username=...` |
| Mobile | `BridgeAdapterURL` / `EnableMobileDevices` **[8.0]** | n/a / 1 | em HA, definir em todos os nós |
| Segurança | `AllowRoot` / `EnableGlobalScripts` / `User` | 0 / 1 / `zabbix` | |
| Segurança | `AllowSoftwareUpdateCheck` / `AllowUnsupportedDBVersions` | 1 / 0 | |
| Caminhos | `AlertScriptsPath` / `ExternalScripts` / `FpingLocation` / `Fping6Location` | `/usr/lib/zabbix/alertscripts` / `/usr/lib/zabbix/externalscripts` / `/usr/sbin/fping` / `/usr/sbin/fping6` | de fontes: `/usr/local/share/zabbix/...` |
| Caminhos | `SNMPTrapperFile` / `SocketDir` / `TmpDir` / `PidFile` | `/tmp/zabbix_traps.tmp` / `/tmp` / `/tmp` / `/tmp/zabbix_server.pid` | |
| Outros | `JavaGateway` / `JavaGatewayPort` | vazio / 10052 | |
| Outros | `WebServiceURL` / `WebDriverURL` | vazio | relatórios agendados / browser items |

**Processos `Start*` do server** (mesmo nome do tipo no log; detalhes na [seção 8](#8-processos-do-server-e-do-proxy)):

| Parâmetro | Default | Faixa | Parâmetro | Default | Faixa |
| --- | --- | --- | --- | --- | --- |
| `StartPollers` | 5 | 0-1000 | `StartPollersUnreachable` | 1 | 0-1000 |
| `StartTrappers` | 5 | 0-1000 | `StartPingers` | 1 | 0-1000 |
| `StartDBSyncers` | 4 | 1-100 | `StartHistoryPollers` | 5 | 0-1000 |
| `StartPreprocessors` | 16 | 1-1000 | `StartDiscoverers` | 5 | 0-1000 |
| `StartLLDProcessors` | 2 | 1-100 | `StartAlerters` | 3 | 1-100 |
| `StartEscalators` | 1 | 1-100 | `StartTimers` | 1 | 1-1000 |
| `StartHTTPPollers` | 1 | 0-1000 | `StartHTTPAgentPollers` | 1 | 0-1000 |
| `StartAgentPollers` | 1 | 0-1000 | `StartSNMPPollers` | 1 | 0-1000 |
| `StartInternalPollers` **[8.0.1+]** | 3 (era 1) | 1-1000 | `StartProxyPollers` | 1 | 0-250 |
| `StartODBCPollers` | 1 | 0-1000 | `StartBrowserPollers` | 1 | 0-1000 |
| `StartJavaPollers` | 0 | 0-1000 | `StartIPMIPollers` | 0 | 0-1000 |
| `StartVMwareCollectors` | 0 | 0-250 | `StartSNMPTrapper` | 0 | 0-1 |
| `StartConnectors` | 0 | 0-1000 | `StartReportWriters` | 0 | 0-100 |
| `StartTelemetryQueryPollers` **[8.0]** | 1 | 0-1000 | | | |

Cuidado (nota do manual): pollers, unreachable, ODBC, HTTP, Java, pingers, trappers, proxypollers + IPMI manager, SNMP trapper, preprocessing e discovery workers podem esgotar o limite de descritores de arquivo do processo e derrubar o server.

### 7.2 Zabbix proxy

**Fonte:** [proxy_params](manual-oficial/concepts/proxy/proxy_params.md), [Proxy](manual-oficial/concepts/proxy.md), [Distributed monitoring](manual-oficial/concepts/proxy/distributed_monitoring.md), [Sync](manual-oficial/concepts/proxy/sync.md).

| Parâmetro | Default | Faixa / nota |
| --- | --- | --- |
| `ProxyMode` | 0 | **0 = ativo, 1 = passivo** |
| `Server` | **obrigatório** | ativo: `address[:port]` do server (cluster `a:p;b:p`); passivo: IPs/DNS autorizados a conectar (aceita CIDR) |
| `Hostname` / `HostnameItem` | via `HostnameItem` / `system.hostname` | deve ser igual ao *Proxy name* no frontend; máx. 128; só `a-zA-Z0-9 . _ -` |
| `ListenPort` / `ListenIP` | 10051 / 0.0.0.0 | |
| `ProxyConfigFrequency` | 10 | 1-604800 s; só proxy ativo |
| `ConfigFrequency` | 3600 | **descontinuado** (usar `ProxyConfigFrequency`) |
| `DataSenderFrequency` | 1 | 1-3600 s; só proxy ativo (ainda consulta tarefas a cada 1 s) |
| `ProxyLocalBuffer` | 0 | 0-720 h; guarda dados mesmo já enviados (uso por terceiros) |
| `ProxyOfflineBuffer` | 1 | 1-720 h; retenção sem conexão com o server (mais antigo é perdido) |
| `ProxyBufferMode` | `disk` | `disk`, `memory`, `hybrid` |
| `ProxyMemoryBufferSize` | 0 | 0 ou 128K-2G; não combina com `ProxyLocalBuffer` |
| `ProxyMemoryBufferAge` | 0 | 0 ou 600-864000 s; deve ser <= `ProxyOfflineBuffer` |
| `CacheSize` / `HistoryCacheSize` / `HistoryIndexCacheSize` | 32M / 16M / 4M | mesmas faixas do server |
| `Timeout` / `TrapperTimeout` | 3 / 300 | 1-30 / 1-300 s; ignorado se a versão do proxy difere do server (usa o do arquivo) |
| `HousekeepingFrequency` | 1 | 0-24 h |
| `EnableRemoteCommands` / `LogRemoteCommands` | 0 / 0 | |
| `TLSConnect` | `unencrypted` (default) | proxy ativo: um valor (`unencrypted`, `psk`, `cert`) |
| `TLSAccept` | `unencrypted` (default) | proxy passivo: um ou mais valores |
| `StartPollers` / `StartPollersUnreachable` / `StartTrappers` / `StartPingers` | 5 / 1 / 5 / 1 | idem server |
| `StartDBSyncers` / `StartPreprocessors` / `StartDiscoverers` | 4 / 16 / 5 | idem server |
| `StartAgentPollers` / `StartHTTPAgentPollers` / `StartHTTPPollers` / `StartSNMPPollers` | 1 / 1 / 1 / 1 | idem server |
| `StartInternalPollers` **[8.0.1+]** | 3 | 1-1000 |
| `StartAPMCollector` **[8.0]** | 0 | 0-1 (liga `apm manager` e `apm worker`) |
| `APMListenIP` / `APMListenPort` **[8.0]** | 0.0.0.0 / 4317 | `APMTLSCAFile`, `APMTLSCertFile`, `APMTLSKeyFile`: com CA definida só aceita conexões TLS |
| `TelemetryProvider` / `StartTelemetryQueryPollers` **[8.0]** | vazio / 1 | |

### 7.3 Zabbix agent e agent 2

**Fonte:** [agentd_params](manual-oficial/concepts/agent/agentd_params.md), [agent2_params](manual-oficial/concepts/agent2/agent2_params.md), [Restricting checks](manual-oficial/config/items/restrict_checks.md), [parâmetros por plugin](manual-oficial/concepts/agent2/agent2_params_plugin.md), [Windows](manual-oficial/concepts/agent/agentd_params_win.md).

| Parâmetro | Agent | Agent 2 | Nota |
| --- | --- | --- | --- |
| `Server` | obrigatório se `StartAgents` != 0 | opcional; **sem ele os checks passivos ficam desativados** | IPs/CIDR/DNS autorizados a consultar (passivo) |
| `ServerActive` | vazio (ativo desligado) | idem | `host[:porta]`; vários separados por vírgula; cluster/proxy group com `;`; no máx. 1 proxy por server (sem proxy group) |
| `Hostname` / `HostnameItem` | via `HostnameItem` / `system.hostname` | idem | deve bater com o host no Zabbix (checks ativos) |
| `HostMetadata` / `HostMetadataItem` | 0-2034 bytes | idem | autorregistro; só a 1ª linha; UTF-8 |
| `HostInterface` / `HostInterfaceItem` | até 255 caracteres | idem | |
| `RefreshActiveChecks` | 5 | 5 | 1-86400 s (após falha, nova tentativa em 60 s) |
| `Timeout` | 3 | 3 | 1-30 s |
| `ListenPort` / `ListenIP` | 10050 / 0.0.0.0 | 10050 / 0.0.0.0 | |
| `StartAgents` | 10 | n/a | 0 desliga passivo e não escuta TCP |
| `BufferSend` / `BufferSize` | 5 / 100 | 5 / 1000 | |
| `HeartbeatFrequency` | 60 | 60 | 0-3600 s; 0 desliga heartbeat |
| `AllowKey` / `DenyKey` | curinga `*` | idem | `DenyKey=system.run[*]` é o default (system.run negado) |
| `AllowKeyRegexp` / `DenyKeyRegexp` **[8.0]** | regex | idem | ordem das regras importa; no Windows escape de espaço: `^` em `AllowKey`/`DenyKey`, `\s` nas Regexp |
| `UnsafeUserParameters` | 0 | 0 | 1 libera caracteres especiais nos argumentos; `%` entrou na lista bloqueada **[8.0]** |
| `UserParameter` / `UserParameterDir` | n/a | n/a | `UserParameter=<key>,<comando>` |
| `EnableRemoteCommands` / `LogRemoteCommands` | 0 / 0 | n/a / via `Plugins.SystemRun.LogRemoteCommands` (0) | |
| `MaxLinesPerSecond` | 20 (1-1000) | `Plugins.Log.MaxLinesPerSecond` = 20 | |
| `LogType` / `LogFile` / `LogFileSize` | `file` / sem default / 1 | `file` / `/tmp/zabbix_agent2.log` / 1 | |
| `DebugLevel` | 3 | 3 | 0-5 |
| `ControlSocket` | n/a | `/tmp/agent.sock` | usado por `-R` |
| `PluginSocket` / `PluginTimeout` | n/a | `/tmp/agent.plugin.sock` / = `Timeout` | plugins carregáveis |
| `Plugins.<Nome>.System.Capacity` | n/a | 1000 | 1-1000; também `Plugins.<Nome>.System.ForceActiveChecksOnStart` |
| `ForceActiveChecksOnStart` | n/a | 0 | |
| `EnablePersistentBuffer` / `PersistentBufferPeriod` | n/a | 0 / `1h` | `PersistentBufferFile` obrigatório para usar |
| `StatusPort` | n/a | vazio | `http://localhost:<porta>/status` |
| `TLSConnect` / `TLSAccept` | obrigatório se há PSK/cert | idem | `unencrypted`/`psk`/`cert`; também `TLSPSKFile`, `TLSPSKIdentity`, `TLSCAFile`, `TLSCertFile`, `TLSKeyFile` |
| `AllowRoot` / `User` | 0 / `zabbix` | 0 / `zabbix` | |

Regra de regras: `AllowKey`/`DenyKey` são avaliadas na ordem do arquivo; **a primeira que casa decide**; use Allow específicos e termine com um Deny. Itens negados viram *unsupported* sem aviso (parecem chave inexistente). Não afetam `HostnameItem`, `HostMetadataItem`, `HostInterfaceItem`.

### 7.4 Outros componentes

**Fonte:** [Java gateway](manual-oficial/concepts/java/java_gateway_params.md), [Web service](manual-oficial/concepts/web_service/web_service_params.md), [Bridge adapter](manual-oficial/concepts/bridge_adapter/bridge_adapter_params.md), [MCP server](manual-oficial/concepts/mcp_server/mcp_server_params.md).

| Componente | Parâmetros-chave (default) |
| --- | --- |
| Java gateway | `LISTEN_IP` (0.0.0.0), `LISTEN_PORT` (10052), `START_POLLERS` (5), `TIMEOUT` (3, 1-30), `PID_FILE` (`/tmp/zabbix_java.pid`) |
| Web service | `ListenPort` (10053), `AllowedIP` (**obrigatório**), `Timeout` (10, 1-30), `TLSAccept` (`unencrypted`), `IgnoreURLCertErrors` (0) |
| Bridge adapter **[8.0]** | `ListenPort` (10054), `ListenHealthPort` (8081), `ServerId` (obrigatório), `ZabbixAPIURL` (obrigatório), `ZabbixAPITLSConnect` (`required`), `TLSConfig.Mode` (`none`), `AllowedAPIMethods` (vazio = todos negados) |
| MCP server **[8.0]** | `ListenPort` (8443), `ListenIP` (0.0.0.0), `AllowedIP` e `FrontendURL` (obrigatórios), `Timeout` (10, 3-30), `MaxResponseSize` (64K), `TLSAccept` (`unencrypted`); regras `AllowTool`/`DenyTool` e `...Regexp`, `ToolPrefix` |

---

## 8. Processos do server e do proxy

**Fonte:** [Server process types](manual-oficial/concepts/server.md), [Proxy process types](manual-oficial/concepts/proxy.md), [Internal checks - zabbix[process]](manual-oficial/config/items/itemtypes/internal.md).

Os nomes abaixo aparecem no log, em `ps` (`zabbix_server: poller #1 [...]`) e como `<type>` em `zabbix[process,<type>,<mode>,<state>]`. Item de exemplo para ver o que está ocupado: `zabbix[process,poller,avg,busy]` (**sustentado perto de 100% = falta processo**); com `mode` = `count` conta quantos existem; `state` = `idle` mostra a folga.

| Tipo de processo | Função | Parâmetro | Server | Proxy |
| --- | --- | --- | --- | --- |
| `poller` | Checks passivos "normais" (agent legado, SSH, etc.) | `StartPollers` | sim | sim |
| `unreachable poller` | Hosts indisponíveis | `StartPollersUnreachable` | sim | sim |
| `agent poller` | Checks passivos assíncronos de agent | `StartAgentPollers` | sim | sim |
| `snmp poller` | SNMP assíncrono (só `walk[]`/`get[]`) | `StartSNMPPollers` | sim | sim |
| `http agent poller` | Itens HTTP agent assíncronos | `StartHTTPAgentPollers` | sim | sim |
| `http poller` | Web scenarios | `StartHTTPPollers` | sim | sim |
| `icmp pinger` | `icmpping*` | `StartPingers` | sim | sim |
| `internal poller` | Itens `zabbix[...]` | `StartInternalPollers` **[8.0.1+]** | sim | sim |
| `java poller` / `ipmi poller` / `odbc poller` | JMX / IPMI / ODBC | `StartJavaPollers` / `StartIPMIPollers` / `StartODBCPollers` | sim | sim |
| `ipmi manager` | Gerente dos IPMI pollers | (com IPMI pollers) | sim | sim |
| `browser poller` | Browser items | `StartBrowserPollers` | sim | sim |
| `telemetry query poller` | Telemetry query **[8.0]** | `StartTelemetryQueryPollers` | sim | sim |
| `history poller` | Itens calculados (precisa de conexão ao banco) | `StartHistoryPollers` | sim | não |
| `trapper` | Checks ativos, sender, proxies, traps | `StartTrappers` | sim | sim |
| `snmp trapper` | Lê o arquivo de SNMP traps | `StartSNMPTrapper` | sim | sim |
| `proxy poller` | Proxies passivos | `StartProxyPollers` | sim | n/a |
| `vmware collector` | Coleta VMware | `StartVMwareCollectors` | sim | sim |
| `history syncer` | Grava histórico no banco | `StartDBSyncers` | sim | sim |
| `preprocessing manager` / `preprocessing worker` | Pré-processamento | workers: `StartPreprocessors` | sim | sim |
| `discovery manager` / `discovery worker` | Discovery de rede | `StartDiscoverers` | sim | sim |
| `lld manager` / `lld worker` | Tarefas de LLD | `StartLLDProcessors` | sim | n/a |
| `alert manager` / `alert syncer` / `alerter` | Fila, gravação e envio de notificações | `StartAlerters` (alerter) | sim | n/a |
| `escalator` | Escalonamento de ações | `StartEscalators` | sim | n/a |
| `timer` | Manutenções | `StartTimers` | sim | n/a |
| `service manager` | Serviços / SLA | n/a | sim | n/a |
| `housekeeper` / `trigger housekeeper` | Limpeza de dados / de problemas de triggers apagados | `HousekeepingFrequency` | sim / sim | só `housekeeper` |
| `configuration syncer` / `configuration syncer worker` | Cache de configuração / macros em nomes de item | `CacheSize`, `CacheUpdateFrequency` | sim | só `configuration syncer` |
| `availability manager` | Disponibilidade de hosts | n/a | sim | sim |
| `task manager` | Tarefas remotas (fechar/reconhecer problema, *Execute now*, comandos remotos) | n/a | sim | sim |
| `connector manager` / `connector worker` | Conectores de streaming | `StartConnectors` | sim | n/a |
| `proxy group manager` | Balanceamento/HA de proxy groups | n/a | sim | n/a |
| `ha manager` | Alta disponibilidade do server | `HANodeName` | sim | n/a |
| `report manager` / `report writer` | Relatórios agendados | `StartReportWriters` | sim (ver 13) | n/a |
| `CEP manager` / `CEP worker` | Processamento complexo de eventos **[8.0]** | n/a | sim (ver 13) | n/a |
| `apm manager` / `apm worker` | APM **[8.0]** | `StartAPMCollector` | n/a | sim |
| `data sender` | Envio de dados ao server | `DataSenderFrequency` | n/a | sim |
| `self-monitoring` | Estatísticas internas | n/a | sim | sim |
| `supervisor` **[8.0]** | Coordena start/stop dos processos | n/a | sim | sim |

Processos do agent: `listener` (passivos), `active checks` (ativos), `collector` (coleta de CPU/disco etc.). Fonte: [Agent](manual-oficial/concepts/agent.md).

---

## 9. Linhas de comando

### 9.1 zabbix_server e zabbix_proxy

**Fonte:** [Server](manual-oficial/concepts/server.md), [Proxy](manual-oficial/concepts/proxy.md).

| Opção | Função |
| --- | --- |
| `-c`, `--config <arquivo>` | Arquivo de configuração |
| `-f`, `--foreground` | Executa em primeiro plano |
| `-R`, `--runtime-control <opção>` | Controle em tempo de execução |
| `-T`, `--test-config` | Valida o arquivo e sai |
| `-h`, `--help` / `-V`, `--version` | Ajuda / versão |

Runtime control do **server** (`zabbix_server -R <opção>`):

| Opção | Efeito |
| --- | --- |
| `config_cache_reload` | Recarrega o cache de configuração |
| `proxy_config_cache_reload[=<proxy1,proxy2>]` | Recarrega a configuração dos proxies (todos se sem alvo) |
| `diaginfo[=<seção>]` | Despeja diagnóstico no log (`historycache`, `valuecache`, `preprocessing`, `alerting`, `lld`, `locks`, ...) |
| `history_cache_clear=<itemid>` | Limpa o history cache de um item |
| `housekeeper_execute` / `trigger_housekeeper_execute` | Dispara o housekeeping / o de triggers |
| `snmp_cache_reload` | Limpa o cache SNMP (engine id, boots, credenciais) |
| `service_cache_reload` / `secrets_reload` | Recarrega serviços / segredos do cofre |
| `ha_status` / `ha_remove_node=<nó>` / `ha_set_failover_delay=<tempo>` | Gestão de HA |
| `log_level_increase[=<alvo>]` / `log_level_decrease[=<alvo>]` | Alvo: tipo de processo (`poller`, `"http poller"`), `tipo,N` ou PID |
| `prof_enable[=<alvo>]` / `prof_disable[=<alvo>]` | Profiling de mutex/rwlock |
| `permissions_rebuild` **[8.0.1+]** | Reconstrói o cache de permissões de grupos |

Runtime control do **proxy**: `config_cache_reload`, `history_cache_clear=<itemid>`, `diaginfo[=historycache\|preprocessing\|locks]`, `snmp_cache_reload`, `housekeeper_execute`, `log_level_increase|decrease[=<alvo>]`, `prof_enable|disable[=<alvo>]`.

Exemplos do manual:

```
zabbix_server -c /usr/local/etc/zabbix_server.conf -R config_cache_reload
zabbix_server -R proxy_config_cache_reload=Proxy1,Proxy2
zabbix_server -R diaginfo=historycache
zabbix_server -R log_level_increase=poller,2
zabbix_server -R log_level_decrease="http poller"
zabbix_proxy -c /usr/local/etc/zabbix_proxy.conf -R config_cache_reload
```

Alvo de processo inexistente retorna `Cannot redirect signal: "<tipo>" process does not exist`. Mudanças do 8.0: o alvo `supervisor` foi adicionado e `discovery worker`/`preprocessing worker` deixaram de ser alvos **[8.0]**.

### 9.2 zabbix_agentd e zabbix_agent2

**Fonte:** [Agent](manual-oficial/concepts/agent.md), [Agent 2](manual-oficial/concepts/agent2.md).

| Opção | Agent | Agent 2 |
| --- | --- | --- |
| `-c`, `--config <arquivo>` | sim | sim |
| `-f`, `--foreground` | sim | sim |
| `-p`, `--print` (lista chaves conhecidas) | sim | sim |
| `-t`, `--test <chave>` | sim | sim |
| `-T`, `--test-config` | sim | sim |
| `-v`, `--verbose` (com `-p`/`-t`) | não | sim |
| `-R`, `--runtime-control <opção>` | só Unix | sim |
| `-V`, `--version`, `-h`, `--help` | sim | sim |
| Windows: `-i` instala, `-d` remove, `-s` inicia, `-x` para, `-m` múltiplas instâncias, `-S <automatic\|delayed...>` tipo de start | sim | sim |

Runtime control do agent: `log_level_increase|decrease[=<alvo>]` (alvos `listener`, `active checks`, `collector`, N, PID), `userparameter_reload`. Agent 2: `log_level_increase`, `log_level_decrease`, `metrics`, `version`, `userparameter_reload`, `help`, `periodic_prof_enable|disable|execute|set_interval`.

```
zabbix_agentd --print
zabbix_agentd -t "mysql.ping" -c /etc/zabbix/zabbix_agentd.conf
zabbix_agentd -R log_level_increase=listener,3
zabbix_agentd.exe -i -m -c zabbix_agentd.conf
zabbix_agent2 -t "mysql.ping" -c /etc/zabbix/zabbix_agent2.conf
zabbix_agent2 -R help
```

Dica: `-t` com `proc.num` e filtro de linha de comando conta um processo a mais (o próprio agent). `system.cpu.discovery` não funciona com `-t` (coletor não inicia).

### 9.3 zabbix_get

**Fonte:** [Zabbix get](manual-oficial/concepts/get.md).

| Opção | Função |
| --- | --- |
| `-s`, `--host <nome ou IP>` | Host do agent |
| `-p`, `--port <porta>` | Porta do agent (default 10050) |
| `-I`, `--source-address <IP>` | IP de origem |
| `-t`, `--timeout <s>` | 1-600 s (default 30) **[8.0]** (máx. subiu para 600) |
| `-k`, `--key <chave>` | Chave a consultar |
| `-P`, `--protocol <auto\|json\|plaintext>` | `auto` (default) tenta JSON e cai para texto puro |
| `--tls-connect <unencrypted\|psk\|cert>` | Criptografia; demais: `--tls-ca-file`, `--tls-crl-file`, `--tls-agent-cert-issuer`, `--tls-agent-cert-subject`, `--tls-cert-file`, `--tls-key-file`, `--tls-psk-identity`, `--tls-psk-file`, `--tls-cipher13`, `--tls-cipher` |

```
./zabbix_get -s 127.0.0.1 -p 10050 -k system.cpu.load[all,avg1]
./zabbix_get -s 192.168.1.1 -p 10050 -k "web.page.regexp[www.example.com,,,\"USA: ([a-zA-Z0-9.-]+)\",,\1]"
```

Chave não suportada devolve código de saída 1. Só funciona contra agent (não contra o server).

### 9.4 zabbix_sender

**Fonte:** [Zabbix sender](manual-oficial/concepts/sender.md), [Protocolo](manual-oficial/concepts/sender/sender_protocol.md), [Trapper](manual-oficial/config/items/itemtypes/trapper.md).

| Opção confirmada | Função |
| --- | --- |
| `-z` | Server/proxy de destino (IP ou nome) |
| `-p` | Porta do server (10051 por padrão) |
| `-s` | Nome técnico do host no Zabbix |
| `-k` | Chave do item (trapper) |
| `-o` | Valor a enviar |

```
./zabbix_sender -z zabbix -s "Linux DB3" -k db.connections -o 43
zabbix_sender -z <server IP> -p 10051 -s "New host" -k trap -o "test value"
```

Com arquivo de configuração, usa todos os endereços de `ServerActive` (falhou em um, tenta os outros). Aceita UTF-8 sem BOM. Lista completa de opções (arquivo de entrada, TLS etc.): **não confirmado no manual** (a página remete à manpage externa). Requisição JSON: `{"request":"sender data","data":[{"host":"<host>","key":"trap","value":"test value"}]}`, com `clock`/`ns` opcionais.

### 9.5 zabbix_js

**Fonte:** [Zabbix JS](manual-oficial/concepts/js.md).

| Opção | Função |
| --- | --- |
| `-s`, `--script <arquivo>` | Script a executar (`-` = stdin) |
| `-p`, `--param <valor>` | Valor passado ao script (exclusivo com `-i`) |
| `-i`, `--input <arquivo>` | Conteúdo do arquivo vira o valor (exclusivo com `-p`) |
| `-l`, `--loglevel <0-5>` | Nível de log |
| `-t`, `--timeout <s>` | 1-600 s (default 10) **[8.0]** |
| `-w <webdriver url>` | Habilita browser monitoring |
| `-h` / `-V` | Ajuda / versão |

```
zabbix_js -s script-file.js -p example_value
zabbix_js -s script-file.js -i example.txt
```

Erro de compilação/execução vai para stderr com código de saída 1.

---

## 10. Escape, execução de comandos, compatibilidade e requisitos

### 10.1 Escape de chaves de item, parâmetros e macros

**Fonte:** [Item key](manual-oficial/config/items/item/key.md), [Escaping](manual-oficial/appendix/escaping.md), [User macros com contexto](manual-oficial/config/macros/user_macros_context.md).

| Situação | Regra |
| --- | --- |
| Parâmetro de chave com vírgula ou aspas | Entre aspas duplas; aspas internas com `\"`. Aspas simples não valem. |
| Parâmetro sem aspas | Qualquer Unicode, exceto vírgula e `]`; não pode começar com `[`. |
| Parâmetro vazio | Mantém o default; conserve as vírgulas (`icmpping[,,200,,500]`). |
| Contexto de user macro | Barras invertidas **não** são escapadas, aspas são: `{$MACRO:regex:"\.+\\"[a-z]+"}`. |
| Função de macro dentro de parâmetro de chave | Regex entre aspas se tiver `)`; e o parâmetro inteiro entre aspas se tiver vírgula: `net.tcp.service[tcp,,"{{$ENDPOINT}.regsub(\".+:(\d+)$\",\1)}"]`. |
| Função de macro LLD | `{{#MACRO}.iregsub("\.+\\"([a-z]+)", \1)}` (barras não escapadas). |
| Parâmetro **string** de função de trigger | Escapa barras **e** aspas: `concat("abc", "\\.\\\"[a-z]+")`. |
| Macros dentro de string de função | Camada extra de escape (a macro só resolve depois de desquotar a string). |
| Macro LLD dentro de contexto de user macro | Põe entre aspas e escapa: `{$MACRO:"{{#MACRO}.iregsub(\"\.+\\\"[a-z]+\", \1)}"}`. |
| Windows, `AllowKey`/`DenyKey` | Espaço no caminho com `^`; nas Regexp com `\s`. |
| Constructor de expressão do frontend | Adiciona o escape correto de regex automaticamente. |

Regra mental do manual: cada camada (contexto de macro, função de macro, string de função) acrescenta o seu próprio nível de escape; barras só são escapadas na camada de **string de função**.

### 10.2 Execução de comandos e scripts

**Fonte:** [Command execution](manual-oficial/appendix/command_execution.md).

- Mesma mecânica para *external checks*, *user parameters*, `system.run`, scripts de alerta, comandos remotos e scripts globais; executa como o usuário do agent/server, sempre via `sh` (não dá para trocar o shell; use um script que chame o shell desejado).
- O processo filho entra em novo grupo/job; o Zabbix lê o pipe até timeout ou até todos os handles fecharem, e ao fim **mata toda a árvore de processos**.
- Código de saída diferente de 0 é falha **apenas** para scripts de alerta, comandos remotos e scripts de usuário no server/proxy; stdout/stderr da falha aparecem no frontend.
- Mensagens possíveis: `Process exited with code: N.`, `Process killed by signal: N.` (só Linux), `Process terminated unexpectedly.`
- `LogRemoteCommands=1` (agent/proxy) registra comandos remotos no log.

### 10.3 Compatibilidade de versões

**Fonte:** [Version compatibility](manual-oficial/appendix/compatibility.md).

| Componente | Regra para server 8.0 |
| --- | --- |
| Agent | Não mais antigo que 1.6 e não mais novo que 8.0 (agents pré-1.6 deixam de ser suportados **[8.0]**). Revisar parâmetros de agents antigos. |
| Agent 2 | De 4.4 em diante; não mais novo que 8.0. Agent 2 4.4/5.0 usa 10 min para reavaliar itens unsupported. |
| Proxy *Current* | Mesma versão maior (8.0.x): dados, configuração e tarefas. |
| Proxy *Outdated* | 7.0, 7.2, 7.4: coleta dados e executa comandos remotos/*Execute now*, **mas não recebe configuração** (itens novos não chegam). |
| Proxy *Unsupported* | Mais antigo que 7.0 ou mais novo que 8.0: nada funciona. |
| XML de importação | Versão 1.8 ou superior. Dependências de trigger no XML guardam só o nome (nomes duplicados com dependência não importam). |

O log do server/proxy avisa sobre versões incompatíveis. Com versão maior diferente entre proxy e server, o frontend desativa *Timeouts* por tipo e o proxy usa o `Timeout` do arquivo.

### 10.4 Requisitos de sistema e banco (8.0)

**Fonte:** [Requirements](manual-oficial/installation/requirements.md), [Upgrade notes](manual-oficial/whatsnew.md), [Known issues](manual-oficial/installation/known_issues.md).

| Item | Requisito |
| --- | --- |
| MySQL / Percona | 8.4.0 a 9.7.X (mínimo subiu de 8.0.30 **[8.0]**); InnoDB; recomenda-se só LTS; charset `utf8mb4_bin` (converter se estiver em `utf8mb3`) |
| MariaDB | 10.11.00 a 13.0.X (mínimo subiu de 10.5.00 **[8.0]**; 13.0 desde 8.0.1 **[8.0.1+]**) |
| PostgreSQL | 15.0 a 19.X (mínimo subiu de 13.0 **[8.0]**; 19 desde 8.0.1 **[8.0.1+]**) |
| TimescaleDB | 2.20.X a 2.32.X (mínimo subiu de 2.13.0 **[8.0]**; teto 2.32 desde 8.0.1 **[8.0.1+]**); Community Edition; nova hypertable `history_json` manual **[8.0]** |
| Elasticsearch | 8.0.0 a 9.5.X (mínimo subiu de 7.0.0 **[8.0]**; server não sobe com versão menor, nem com `AllowUnsupportedDBVersions`); só histórico, só server |
| ClickHouse **[8.0]** | 26.3.0.0 a 26.9.X.X; histórico (só server) e fonte de telemetria |
| SQLite | 3.3.5 a 3.53.X, só em proxy |
| PHP (frontend) | 8.2.0 a 8.5.X (mínimo subiu de 8.0.0 **[8.0]**); manual recomenda 8.3+ e lembra CVEs corrigidos só em 8.2.35, 8.3.36, 8.4.27, 8.5.12 |
| Servidor web | Apache 2.4+ ou Nginx 1.20+ |
| Navegador / tela | Cookies e JavaScript ligados; largura mínima 1200 px |
| Server/proxy | libpcre2 (obrigatória), libevent 2.0.10+, libcurl (web, VMware, HTTP agent), net-snmp 5.3.0+ (AES192/256 exigem 5.8+), fping (ICMP), libssh2 1.8.0+ ou libssh 0.9.0+, unixODBC (db monitor), OpenSSL 3.5.0+ ou GnuTLS 3.1.18+ para criptografia; APM no proxy: gRPC, protobuf, Abseil, g++ (`--with-apm`) |
| Agent 2 | Go 1.25+ (build); OpenSSL 3.5.0+ em Unix; `smartmontools` 7.1+ para o plugin Smart |
| Java gateway | Logback 1.5.25 mínimo **[8.0]**; OpenJDK 8+ |
| Web service | Google Chrome estável (no mesmo host) |
| MCP server | Go 1.25+; oficialmente só Linux; clientes com Streamable HTTP |
| Bridge adapter | Relógio sincronizado; saída HTTPS 443 para o Zabbix Bridge |
| Tempo | Relógio sincronizado em todos os componentes (ex.: ntpd) |
| Plataformas | Server: Linux, macOS, AIX, FreeBSD, OpenBSD, Solaris, NetBSD, HP-UX (UNIX é o único SO recomendado para server; **Windows não roda server**). Agent: também Windows (Windows XP/Server 2003+ 64-bit). Agent 2: Linux e Windows 10/Server 2016+ |

Dimensionamento de partida (1 métrica ≈ 1 item + 1 trigger + 1 gráfico): Small 1 000 métricas, 2 vCPU, 8 GiB; Medium 10 000, 4 vCPU, 16 GiB; Large 100 000, 16 vCPU, 64 GiB; Very large 1 000 000, 32 vCPU, 96 GiB. Fórmula de disco do manual: histórico `dias * (itens/intervalo) * 86400 * ~90 bytes`; tendências `dias * (itens/3600) * 86400 * ~90 bytes`; eventos `dias * eventos/s * 86400 * ~330 bytes + tags`.

---

## 11. Glossário PT-BR e interface em inglês

**Fonte dos termos em inglês:** menus e páginas do manual ([Frontend sections](manual-oficial/web_interface/frontend_sections.md), [Trigger](manual-oficial/config/triggers/trigger.md), [Eventos](manual-oficial/events.md), [Hosts](manual-oficial/config/hosts.md)). A coluna PT-BR é **sugestão de padronização interna** (o manual não tem versão em português).

| Inglês (interface) | PT-BR recomendado | Observação |
| --- | --- | --- |
| Trigger | gatilho (trigger) | Em conversa técnica, "trigger" é aceito; escreva "gatilho" em documentos. |
| Trigger prototype | protótipo de gatilho | Gerado por LLD. |
| Problem | problema | Estado gerado quando a expressão vira verdadeira. |
| Event | evento | Origem: trigger, discovery, autoregistration, internal, service. |
| Recovery expression / OK event | expressão de recuperação / evento OK | Histerese; *OK event generation*: Expression, Recovery expression, None. |
| Operational data | dados operacionais | Campo da trigger; até 2048 caracteres **[8.0]**. |
| Severity: Not classified, Information, Warning, Average, High, Disaster | severidade: Não classificada, Informação, Atenção, Média, Alta, Desastre | Nomes em inglês são os do manual; tradução é padrão interno. |
| Acknowledge | reconhecer | Também: comentar, mudar severidade, fechar. |
| Suppress / Suppression | suprimir / supressão | Problema ocultado temporariamente. |
| Cause / Symptom | causa / sintoma | Agrupamento de eventos (CEP) **[8.0]**. |
| Event processing (CEP) | processamento de eventos | Menu *Data collection > Event processing* **[8.0]**. |
| Item | item | Unidade de coleta. |
| Item prototype | protótipo de item | |
| Master item / Dependent item | item mestre / item dependente | Sem intervalo próprio no dependente. |
| Calculated item | item calculado | Roda no server. |
| Unsupported / Not supported | não suportado | Estado de item/trigger/regra com erro. |
| Update interval / Custom intervals | intervalo de atualização / intervalos personalizados | Flexible e Scheduling. |
| Preprocessing | pré-processamento | |
| Value mapping | mapeamento de valores | |
| History / Trends | histórico / tendências | Tendências = min/max/avg/count por hora. |
| Host / Host group | host / grupo de hosts | |
| Template / Template group | template (modelo) / grupo de templates | |
| Tag | tag | Em hosts, templates, itens, triggers e eventos. |
| Macro / User macro / LLD macro | macro / macro de usuário / macro LLD | `{$X}`, `{#X}`. |
| Low-level discovery (LLD) | descoberta de baixo nível (LLD) | Regras, filtros, overrides. |
| Network discovery | descoberta de rede | Menu *Data collection > Discovery*. |
| Autoregistration | autorregistro | Agent ativo + `HostMetadata`. |
| Proxy / Proxy group | proxy / grupo de proxies | Grupo faz balanceamento/HA. |
| Active / passive proxy | proxy ativo / passivo | `ProxyMode` 0 / 1. |
| Active / passive agent check | check ativo / passivo | |
| Trapper | trapper (receptor de dados) | Recebe de `zabbix_sender`. |
| Maintenance | manutenção | Agora também para triggers e nomes de evento **[8.0]**; estado *Approaching* virou *Upcoming*. |
| Action / Operation / Escalation | ação / operação / escalonamento | Tipos: Trigger, Service, Discovery, Autoregistration, Internal. |
| Media type | tipo de mídia | Email, Script, SMS, Webhook, Push notification **[8.0]**. |
| Global script | script global | Menu *Alerts > Scripts*. |
| Service / SLA / SLA report | serviço / SLA / relatório de SLA | Menu *Services*. |
| Dashboard / Widget | dashboard (painel) / widget | |
| Map | mapa | |
| Latest data | últimos dados | Menu *Monitoring*. |
| Queue | fila | Itens atrasados; *Administration > Queue*. |
| Housekeeping / Housekeeper | limpeza de dados (housekeeping) | Parâmetros `Housekeeping*`. |
| User group / User role / API token | grupo de usuários / perfil de usuário / token de API | Menu *Users*. |
| Data collection | coleta de dados | Menu onde ficam hosts, templates, manutenção e discovery. |
| APM (traces, metrics, logs) | APM (traces, métricas, logs) | OpenTelemetry **[8.0]**. |
| Connector | conector | Streaming de dados. |

---

## 12. Novidades do 8.0 que mais afetam a operação

**Fonte:** [What's new 8.0](manual-oficial/whatsnew.md), [8.0.x](manual-oficial/whatsnew/whatsnew_minor.md), [Mudanças de API](manual-oficial/api/changes.md).

| Tema | O que mudou | Ação sugerida |
| --- | --- | --- |
| Pré-requisitos | PHP 8.2+, MySQL 8.4+, MariaDB 10.11+, PostgreSQL 15+, TimescaleDB 2.20+, Elasticsearch 8+; agents pré-1.6 deixam de funcionar | Validar antes de upgrades. |
| Proxy | `zabbix[proxy,*]` e `zabbix[proxy group,*]` não valem para hosts monitorados por proxy; regras de throttling do proxy ajustadas | Revisar itens/LLD de proxies. |
| LLD | `net.if.get`, `vfs.fs.get[<mode>,<mountpoint>]`, `vfs.dev.get`; *Convert to JSON*; tags editáveis em triggers descobertos | Templates OS passaram a usar o modo curto (`short`). |
| Itens | Tipo JSON; `redirect_limit` em `web.page.*`; retries de SNMP configuráveis; `{$TRAPPER.ALLOWED_HOSTS}` | Trapper sem host permitido nega tudo. |
| Segurança | `AllowKeyRegexp`/`DenyKeyRegexp`; `%` em `UnsafeUserParameters`; TLS verificado por padrão em templates HTTP e webhooks (`{$HTTP.TLS.VERIFY}`); acesso à API desativado por padrão (todos os papéis em instalações novas; só papéis novos em instalações existentes); *Allow list* de API vazia passa a negar todos os métodos | Revisar papéis de usuário e webhooks. |
| Macros | `{ACK.*}`, `{HOSTNAME<1-9>}`, `{IPADDRESS<1-9>}`, `{PROFILE.*}`, `{TRIGGER.COMMENT}`, `{TRIGGER.KEY}`, `{STATUS}`, `{USER.ALIAS}`, `{EVENT.ACK.HISTORY}` removidas | Procurar em ações, webhooks e templates próprios. |
| Triggers | Recovery expression avaliada também para eventos não-problema; opdata até 2048 caracteres; tags herdadas após fechamento manual | |
| Novos recursos | APM/OTLP, ClickHouse, CEP, MCP server, app mobile + bridge adapter, manutenção por trigger, dashboards/export, scatter plot | Avaliar caso a caso. |
| Plugins agent 2 | Ceph virou carregável; Oracle ignora `Plugins.Oracle.CallTimeout`; MongoDB exige 4.2+ | |

---

## 13. Não confirmado no manual e divergências

| Item | Situação |
| --- | --- |
| Chaves `snmpget[]` / `snmpwalk[]` | **Não existem no manual 8.0**; o SNMP usa os formatos `walk[]`, `get[]`, OID legado e `discovery[]` no campo *SNMP OID* (seção 4.5). |
| Lista completa de opções do `zabbix_sender` | **Não confirmado no manual**: a página só mostra `-z -s -k -o` (e `-p` na página do trapper) e remete à manpage externa. |
| `LogFile` default (server, proxy, agent) | **Não confirmado no manual** (só "obrigatório se `LogType=file`"); no agent 2 o manual traz `/tmp/zabbix_agent2.log`. |
| OTLP/HTTP (4318); porta do ClickHouse; porta do endpoint JMX | **Não confirmado no manual** (apenas 4317/gRPC; as demais vão em URL/endpoint). |
| Macros exatas devolvidas por `vfs.fs.discovery` e `net.if.discovery` | Parcial: `{#FSNAME}`, `{#FSTYPE}`, `{#FSDRIVETYPE}` e `{#FSLABEL}` (Windows) e `{#IFNAME}` aparecem em filtros/exemplos; a página das chaves não lista o JSON retornado. |
| `{USER.USERNAME}` | O título da macro está vazio no espelho; o nome vem da tabela de macros removidas ([whatsnew](manual-oficial/whatsnew.md)). |
| Divergência de tipos de processo | A lista de `<type>` de `zabbix[process,...]` (internal.md) não inclui `CEP manager`, `CEP worker`, `report manager`, `report writer`, `supervisor` nem `telemetry query poller`, que aparecem em [server.md](manual-oficial/concepts/server.md). **Não confirmado** se esses nomes são aceitos como `<type>`. |
| `StartInternalPollers` | O espelho mostra default 3 e "suportado desde 8.0.1": **em 8.0.0 o parâmetro não existe** (1 poller interno fixo, conforme [whatsnew 8.0.x](manual-oficial/whatsnew/whatsnew_minor.md)). |
| Marcas [8.0.1+] | `permissions_rebuild`, retries SNMP por request, limites superiores de MariaDB/PostgreSQL/TimescaleDB e o menu *APM* em *Administration > General* só existem a partir de 8.0.1. |
| `xmlxpath` como função de macro | Constava na lista de funções da página de macros; a assinatura `xmlxpath(pattern,<default>)` foi inferida do padrão de `jsonpath`: conferir na página antes de usar. |
| Caracteres corrompidos no espelho | Alguns símbolos (setas, `≤`, `φ`) aparecem como mojibake nas páginas de operadores/agregação; os textos desta cola foram reescritos sem eles. |
| Link `acknowledgment/suppression` | Quebrado na origem (registrado em `manual-oficial/_falhas.txt`). |
