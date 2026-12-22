"""Registro dos coletores.

Contrato de cada módulo (um arquivo por coletor):
  NOME: str                       identificador (usado em --coletores)
  DESCRICAO: str                  uma linha
  coletar(api) -> dict            dados serializáveis em JSON (sem segredos)
  metricas(dados) -> dict         {nome: número} para a série histórica
  ids(dados) -> dict              {id_estável: rótulo} para novo/resolvido (opcional)
  resumo(dados) -> list[str]      linhas Markdown para o relatório

Para adicionar um coletor: crie o módulo aqui e inclua o nome em ORDEM.
"""
import importlib

ORDEM = ["hosts", "proxies", "itens_nao_suportados", "triggers_unknown",
         "problemas", "fila", "templates"]


def carregar(nomes=None):
    nomes = nomes or ORDEM
    desconhecidos = [n for n in nomes if n not in ORDEM]
    if desconhecidos:
        raise SystemExit(f"coletor(es) desconhecido(s): {', '.join(desconhecidos)} "
                         f"(disponíveis: {', '.join(ORDEM)})")
    return [importlib.import_module(f"{__name__}.{n}") for n in nomes]
