# Coleta de dados do Zabbix (somente leitura)

Estrutura modular para coletar o estado do Zabbix 8.0 da Capricórnio e gerar,
a cada execução, um snapshot datado + relatório Markdown + série histórica.

## Uso

```powershell
$env:CAPRI_ZBX_API_TOKEN = "<seu token>"
python coleta\coletar.py                 # todos os coletores
python coleta\coletar.py --listar        # lista os coletores disponíveis
python coleta\coletar.py --coletores hosts proxies fila
python coleta\coletar.py --sem-relatorio # só grava o snapshot JSON
```

Saídas (em `docs/coletas/`):
- `snap/<yyyymmdd-hhmm>.json` — snapshot completo (dados internos: revise antes de commitar);
- `historico-metricas.csv` — uma linha por execução com as métricas de cada coletor;
- `coleta-<yyyymmdd-hhmm>.md` — relatório legível com resumos e diferenças vs. execução anterior.

## Variáveis de ambiente

- `CAPRI_ZBX_API_TOKEN` — obrigatório; use só na sessão, nunca em arquivo.
- `CAPRI_ZBX_API_URL` — padrão `https://172.17.2.51/api_jsonrpc.php`.
- `CAPRI_ZBX_VERIFY_TLS=1` — valida o certificado (padrão: não valida).

## Adicionar um coletor

Crie `coleta/coletores/<nome>.py` seguindo o contrato documentado em
`coletores/__init__.py` (NOME, DESCRICAO, coletar, metricas, ids, resumo) e
adicione o nome à lista `ORDEM`. Todo acesso à API passa por `zbx_client.Api`,
que recusa qualquer método que não seja `.get` ou `apiinfo.version`.
