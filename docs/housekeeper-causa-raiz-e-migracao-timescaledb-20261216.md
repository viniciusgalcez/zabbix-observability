# Housekeeper saturado — causa raiz e plano de correção (TimescaleDB)

**Data:** 2026-12-16
**Ambiente:** Zabbix 8.0.0 em 172.17.2.51 (Ubuntu 24.04), banco PostgreSQL 17.12 + TimescaleDB 2.26.3 em 172.17.2.52 (banco remoto).
**Credencial SSH:** usuário `administrator` (sudo) funciona nos dois hosts.

## Causa raiz (confirmada por inspeção)

- `MaxHousekeeperDelete=500000` e `HousekeepingFrequency=1` **já estavam** no conf
  (ajustados em 11/12 — backups `bak_hk_*`). O conf não é mais o problema.
- **TimescaleDB está instalado no servidor de banco, mas NUNCA foi aplicado às tabelas:**
  `timescaledb_information.hypertables` vazio. `history_uint` (41 GB) e `history`
  (16 GB) são tabelas comuns — o housekeeper apaga linha por linha com DELETE.
- Agravante: **vacuum atrasado** — `history_uint` com 55,8 M de dead tuples e
  `history` com 26,5 M; último autovacuum tinha 7 dias.
- Tentativa de migração em 11/12 falhou: foi usado SQL manual com nome de setting
  antigo (`hk_history_mode` não existe; o correto no 8.0 é `hk_history_global`).
  O log da tentativa ficou em `/tmp/vacuum_hk.log.old-20261211` no .51.
- Volume: 27.165 itens monitorados (16.600 SNMPv3), 69 GB de banco.
  Retenção: 24 mil itens com 31d de history; 18,8 mil com 365d de trends.

## Mitigação aplicada em 16/12 (sem janela, online)

1. `ALTER TABLE history_uint/history SET (autovacuum_vacuum_scale_factor=0.02,
   autovacuum_analyze_scale_factor=0.01)` — autovacuum passa a atuar a cada ~2% de
   mudança em vez de 20%.
2. `VACUUM (ANALYZE, VERBOSE)` nas duas tabelas, em background no .51
   (log: `/tmp/vacuum_hoje.log`).
3. Trigger housekeeper já estava com janela de 1h (feito antes via API).

## Estado da migração (16/12 à noite)

- Migração iniciada às ~20h26 e **interrompida a pedido do usuário** ainda no
  `schema.sql` (reescrita de tabela em transação). Rollback do banco confirmado:
  sem locks em history/history_uint, hypertables continuam vazias.
- Zabbix-server **reiniciado e saudável**: API responde 8.0.0, sem erros no log,
  sem problemas housekeeper/http-poller ativos.
- Para retomar amanhã: executar a sequência completa da seção abaixo do zero
  (os scripts são idempotentes). Zabbix parado de novo por 1–3h.
- Log da tentativa interrompida: `/tmp/tsdb_migracao.log` no .51 (pode ser zerado).

## Migração definitiva (requer janela com Zabbix parado)

Converte as 4 tabelas de monitoramento em hypertables com compressão. Depois disso
o housekeeper vira DROP de chunks (instantâneo) e o banco comprime ~69 GB para
estimado 15–20 GB. Espaço no .52: 209 GB livres (suficiente).

Scripts oficiais já presentes no .51:
`/usr/share/zabbix/sql-scripts/postgresql/timescaledb/`
- `schema.sql` (cria hypertables, `migrate_data`)
- `option-patches/with-compression/history_upgrade_prepare.sql`
- `option-patches/with-compression/history_upgrade{,_uint,_log,_str,_text}.sql`
- `option-patches/with-compression/trends_upgrade.sql`

### Passos

```bash
# 1. No .51: parar o Zabbix ( frontend fica fora; agentes continuam coletando )
systemctl stop zabbix-server

# 2. Rodar os scripts, conectando como o usuário zabbix do banco:
export PGPASSWORD='<senha do DBPassword do conf>'
S=/usr/share/zabbix/sql-scripts/postgresql/timescaledb
cat $S/schema.sql                                | psql -h 172.17.2.52 -U zabbix -d zabbix
cat $S/option-patches/with-compression/history_upgrade_prepare.sql | psql -h 172.17.2.52 -U zabbix -d zabbix
cat $S/option-patches/with-compression/history_upgrade.sql      | psql -h 172.17.2.52 -U zabbix -d zabbix
cat $S/option-patches/with-compression/history_upgrade_uint.sql | psql -h 172.17.2.52 -U zabbix -d zabbix
cat $S/option-patches/with-compression/history_upgrade_log.sql  | psql -h 172.17.2.52 -U zabbix -d zabbix
cat $S/option-patches/with-compression/history_upgrade_str.sql  | psql -h 172.17.2.52 -U zabbix -d zabbix
cat $S/option-patches/with-compression/history_upgrade_text.sql | psql -h 172.17.2.52 -U zabbix -d zabbix
cat $S/option-patches/with-compression/trends_upgrade.sql       | psql -h 172.17.2.52 -U zabbix -d zabbix

# 3. Reiniciar e validar
systemctl start zabbix-server
psql -h 172.17.2.52 -U zabbix -d zabbix -c \
  "SELECT hypertable_name, compression_enabled FROM timescaledb_information.hypertables"
```

### Validação pós-migração

- `timescaledb_information.hypertables` deve listar history, history_uint, trends,
  trends_uint (e history_log/str/text se existirem) com `compression_enabled = true`.
- Item `zabbix[process,housekeeper,avg,busy]` deve cair para perto de 0% fora dos
  ciclos (DELETE por linha deixa de existir).
- Confirmar em Administration → Housekeeping que Compression está ativo (7d).

### Riscos

- Janela: reescrita de 41 GB no `create_hypertable(migrate_data)` — estimativa
  30–90 min só nessa tabela; total 1–3h com Zabbix parado.
- Se falhar no meio: os scripts do Zabbix são idempotentes por tabela
  (`create_hypertable ... if_not_exists`); reexecutar a tabela que falhou.
- Backup do banco antes seria ideal (pg_dump de 69 GB não cabe na janela;
  alternativa: snapshot de VM do .52 se existir).

## Execução real (17/12 — janela com Zabbix parado)

- 10:14 UTC: `systemctl stop zabbix-server` no .51.
- `schema.sql` concluído em 2h42. `history_upgrade_prepare.sql` OK: tabelas
  renomeadas para `*_old` e novas tabelas vazias criadas. O `schema.sql` já
  converteu as tabelas novas/vazias (`auditlog`, `history_bin`, `history_json`,
  `trends_uint`); as grandes ficaram para os scripts de upgrade.
- `history_upgrade.sql` (tentativa 1) falhou em `set_integer_now_func`:
  `zbx_ts_unix_now` não existia — essa função é criada pelo binário
  zabbix_server em operação normal e não existe em nenhum script SQL.
  **Fix:** criada manualmente:
  `CREATE FUNCTION zbx_ts_unix_now() RETURNS integer LANGUAGE sql STABLE AS $$ SELECT extract(epoch from now())::integer $$;`
  (persiste no banco; sem ela o `set_integer_now_func` de todos os scripts falha.)
- Retomada do `history` via recorte de linhas do script original falhou (o
  recorte por linha cortou um `CREATE TABLE` no meio). Concluída com o
  `/tmp/fix_history.sql` (script integral, sem re-exportar o CSV) em 14:37 UTC:
  `COPY 154345757`, hypertable com compressão e 91 chunks.
- **Patch obrigatório aplicado aos scripts restantes** (`/tmp/patched/`): a base
  antiga não tinha política de compressão, então o SELECT de `compress_after`
  vinha NULL e o `CALL add_columnstore_policy(..., after => NULL)` falhava
  ("need to specify one of compress_after or compress_created_before"),
  revertendo o DO block inteiro (custou 1 tentativa perdida do history_uint com
  421M linhas). Correção: `after => COALESCE(compress_after, 604800)` (7 dias).
- Cadeia final (`/tmp/migrar_tsdb4.sh`, log `/tmp/tsdb_migracao4.log`):
  uint OK 17:04, log OK 17:04, str OK 17:06, text OK 17:08,
  **trends OK 17:16 — MIGRACAO CONCLUIDA**.
- 16:03 UTC: o zabbix-server foi iniciado manualmente no meio da migração (não
  por este agente); parado de novo para evitar perda de dados — writers
  enfileirados contra o lock do DO block descartariam valores do history cache.
  Voltou ao ar definitivo ~17:17 UTC.
- Lições: recortar linhas de script SQL oficial por número de linha quebra
  (CREATE TABLE cortado no meio); scripts de upgrade do Zabbix assumem que a
  tabela `_old` tem política de compressão — sem ela, patchear com COALESCE.

## Resultado final (17/12 17:16 UTC)

- 10 hypertables com `compression_enabled = t`: history (91 chunks), history_uint
  (91), history_log (3), history_str (38), history_text (32), trends (9),
  trends_uint (9), auditlog, history_bin, history_json.
- Zabbix-server ativo, API 8.0.0 respondendo.
- **Utilização do housekeeper: 0%** (item 23258; http poller 2,8% — normal).
  A causa raiz (DELETE linha a linha) deixou de existir: housekeeper agora é
  DROP de chunks e a compressão columnstore roda por política (7 dias).
- Compressão em background reduzirá o banco (~69 GB) progressivamente.
- CSVs temporários de /tmp do .51 removidos (~25 GB liberados; 26G livres).

## Pendência opcional

- As tabelas `*_old` (history_old, history_uint_old, etc.) permanecem no banco
  ocupando ~60 GB. Podem ser descartadas (`DROP TABLE ... CASCADE`) após um
  período de validação de dados/gráficos. **Agendado: segunda-feira 21/12/2026**,
  após o usuário validar gráficos no fim de semana. Passo a passo completo
  (pré-checagens, DROPs, pós-drop) na sessão de 17/12 e resumo abaixo:

```sql
-- executar conectado ao banco (psql -h 172.17.2.52 -U zabbix -d zabbix)
DROP TABLE IF EXISTS history_old CASCADE;
DROP TABLE IF EXISTS history_uint_old CASCADE;
DROP TABLE IF EXISTS history_log_old CASCADE;
DROP TABLE IF EXISTS history_str_old CASCADE;
DROP TABLE IF EXISTS history_text_old CASCADE;
DROP TABLE IF EXISTS trends_old CASCADE;
```

- Após o DROP, conferir `pg_database_size` e, se o espaço não retornar ao SO,
  rodar `VACUUM` (chunks comprimidos podem deixar espaço pendente).

## Observações de operação

- O log antigo `/tmp/vacuum_hk.log` continha a tentativa de 11/12; preservado como
  `/tmp/vacuum_hk.log.old-20261211`.
- Consulta `count(*)` direta nas tabelas de history leva 30+ min (418 M linhas) —
  usar `reltuples` do catálogo para estimativas.
