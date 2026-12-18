#!/usr/bin/env python3
"""Espelha o manual oficial do Zabbix (HTML) em arquivos Markdown locais.

Uso (Python 3.10+; dependências: requests, beautifulsoup4, markdownify, lxml):

    python espelhar_manual.py --saida ../manual-oficial [--limite N] [--filtro config/hosts]

Comportamento:
- Lê o índice https://www.zabbix.com/documentation/current/en/manual e coleta todos os links
  de /manual/... (o menu lateral lista o manual inteiro).
- Baixa cada página (4 conexões, pausa curta entre requisições, retry com backoff).
- Converte apenas o corpo (div.main-content) para Markdown, remove o "On this page",
  reescreve links internos do manual para caminhos relativos (.md) e imagens para URL absoluta.
- Cada arquivo começa com um cabeçalho com título, URL de origem, versão e data de captura.
- Gera INDICE-AUTOMATICO.md (árvore completa) e _falhas.txt (páginas que não baixaram).
- O menu lateral da home não lista todos os níveis (ex.: LLD/examples). Por isso, depois do
  download use --reparar: ele procura links internos quebrados no espelho, baixa as páginas
  que faltam (repete até estabilizar) e regenera o índice a partir dos arquivos em disco.

Os arquivos gerados são cópia do manual oficial para consulta interna/offline. Para
redistribuição fora da empresa, confira os termos de licença da documentação em zabbix.com.
"""
from __future__ import annotations

import argparse
import datetime as dt
import os
import re
import sys
import time
from concurrent.futures import ThreadPoolExecutor, as_completed
from urllib.parse import urljoin, urlparse

import requests
from bs4 import BeautifulSoup
from markdownify import MarkdownConverter

BASE = "https://www.zabbix.com"
MANUAL_PREFIX = "/documentation/current/en/manual"
INDEX_URL = BASE + MANUAL_PREFIX
UA = "Mozilla/5.0 (compatible; doc-mirror-interno/1.0)"
VERSAO = "8.0"


class Conversor(MarkdownConverter):
    """Markdownify com blocos de código cercados (```) e linguagem quando houver."""

    def convert_pre(self, el, text, parent_tags=None, **kwargs):  # noqa: D401
        code = el.find("code")
        lang = ""
        if code is not None:
            for cls in code.get("class", []):
                if cls.startswith("language-"):
                    lang = cls[len("language-"):]
            raw = code.get_text()
        else:
            raw = el.get_text()
        raw = raw.strip("\n")
        return f"\n\n```{lang}\n{raw}\n```\n\n"


def baixar(sessao: requests.Session, url: str, tentativas: int = 4) -> str | None:
    for i in range(tentativas):
        try:
            r = sessao.get(url, timeout=40)
            if r.status_code == 200:
                return r.text
            if r.status_code in (404, 410):
                return None
        except requests.RequestException:
            pass
        time.sleep(1.5 * (i + 1))
    return None


def coletar_links(html: str) -> list[str]:
    links: list[str] = []
    for href in re.findall(r'href="([^"#]*)"', html):
        if href.startswith(MANUAL_PREFIX) and href not in links:
            links.append(href.rstrip("/"))
    return links


def caminho_local(href: str) -> str:
    """URL do manual -> caminho relativo do .md (a raiz vira _raiz.md)."""
    rel = href[len(MANUAL_PREFIX):].strip("/")
    return (rel or "_raiz") + ".md"


def converter_pagina(html: str, href: str, hoje: str) -> tuple[str, str]:
    soup = BeautifulSoup(html, "lxml")
    corpo = soup.select_one("div.main-content")
    if corpo is None:
        raise ValueError("div.main-content não encontrado")
    for sel in ("div.toc-container", "script", "style", "div.next-page-section"):
        for e in corpo.select(sel):
            e.decompose()
    h1 = corpo.find("h1")
    titulo = h1.get_text(strip=True) if h1 else href.rsplit("/", 1)[-1]

    destino_dir = os.path.dirname(caminho_local(href)) or "."

    for a in corpo.find_all("a", href=True):
        h = a["href"]
        if h.startswith("#") or h.startswith("mailto:"):
            continue
        # Resolução padrão de navegador: relativa ao diretório da URL da página (sem "/" final).
        absoluto = urljoin(BASE + href, h) if not h.startswith("http") else h
        try:
            p = urlparse(absoluto)
        except ValueError:  # ex.: URL de exemplo com colchetes IPv6 malformados
            a["href"] = absoluto
            continue
        if p.netloc.endswith("zabbix.com") and p.path.rstrip("/").startswith(MANUAL_PREFIX):
            alvo = caminho_local(p.path.rstrip("/"))
            novo = os.path.relpath(alvo, destino_dir).replace(os.sep, "/")
            a["href"] = novo + (f"#{p.fragment}" if p.fragment else "")
        else:
            a["href"] = absoluto
    for img in corpo.find_all("img"):
        src = img.get("src")
        if src:
            img["src"] = urljoin(BASE + href, src)

    md = Conversor(heading_style="ATX", bullets="-", strip=["span"]).convert_soup(corpo)
    md = re.sub(r"\n{3,}", "\n\n", md).strip() + "\n"
    # Tokens de exemplo do manual (ex.: HashiCorp Vault) acionam o secret scanning do GitHub
    # e bloqueiam o push; troca por marcador para o espelho poder ser versionado.
    md = re.sub(r"hvs\.[A-Za-z0-9_-]{20,}", "hvs.<TOKEN_DE_EXEMPLO_REMOVIDO>", md)
    cab = (
        f"<!-- Fonte: {BASE}{href} | Zabbix {VERSAO} | capturado em {hoje} -->\n"
        f"> Fonte oficial: <{BASE}{href}> · Zabbix {VERSAO} · capturado em {hoje}\n\n"
    )
    return titulo, cab + md


def links_quebrados(saida: str) -> set[str]:
    """Hrefs do site (ex.: /documentation/.../manual/x/y) apontados por links .md que não existem em disco."""
    faltam: set[str] = set()
    for d, _, fs in os.walk(saida):
        for f in fs:
            if not f.endswith(".md"):
                continue
            p = os.path.join(d, f)
            with open(p, encoding="utf-8") as fh:
                txt = fh.read()
            for m in re.finditer(r"\]\(((?!https?:)[^)#\s]+\.md)(?:#[^)]*)?\)", txt):
                alvo = os.path.normpath(os.path.join(d, m.group(1)))
                if not os.path.exists(alvo):
                    rel = os.path.relpath(alvo, saida).replace(os.sep, "/")
                    if rel.startswith(".."):
                        continue
                    rel = rel[:-3]
                    faltam.add(MANUAL_PREFIX if rel == "_raiz" else f"{MANUAL_PREFIX}/{rel}")
    return faltam


def gerar_indice(saida: str, ordem_menu: list[str], hoje: str) -> int:
    """INDICE-AUTOMATICO.md a partir dos .md em disco (título = primeiro H1)."""
    paginas: dict[str, str] = {}
    for d, _, fs in os.walk(saida):
        for f in fs:
            if not f.endswith(".md") or f in ("INDICE-AUTOMATICO.md",):
                continue
            p = os.path.join(d, f)
            rel = os.path.relpath(p, saida).replace(os.sep, "/")[:-3]
            href = MANUAL_PREFIX if rel == "_raiz" else f"{MANUAL_PREFIX}/{rel}"
            titulo = rel
            with open(p, encoding="utf-8") as fh:
                for linha in fh:
                    if linha.startswith("# "):
                        titulo = linha[2:].strip()
                        break
            paginas[href] = titulo
    ordem = [h for h in ordem_menu if h in paginas]
    for h in sorted(h for h in paginas if h not in ordem):
        pos = None
        pai = h
        while "/" in pai and pos is None:
            pai = pai.rsplit("/", 1)[0]
            for i in range(len(ordem) - 1, -1, -1):
                if ordem[i] == pai or ordem[i].startswith(pai + "/"):
                    pos = i + 1
                    break
        ordem.insert(pos if pos is not None else len(ordem), h)
    linhas = [
        f"# Índice automático do manual oficial do Zabbix {VERSAO}",
        "",
        f"Gerado em {hoje} por `_tools/espelhar_manual.py` — {len(paginas)} páginas.",
        "",
    ]
    for href in ordem:
        nivel = 0 if href == MANUAL_PREFIX else href[len(MANUAL_PREFIX):].strip("/").count("/")
        linhas.append(f"{'  ' * nivel}- [{paginas[href]}]({caminho_local(href)})")
    with open(os.path.join(saida, "INDICE-AUTOMATICO.md"), "w", encoding="utf-8", newline="\n") as f:
        f.write("\n".join(linhas) + "\n")
    return len(paginas)


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--saida", required=True, help="pasta de saída dos .md")
    ap.add_argument("--limite", type=int, default=0, help="processar só as N primeiras páginas (teste)")
    ap.add_argument("--filtro", default="", help="só páginas cujo caminho contenha este texto")
    ap.add_argument("--workers", type=int, default=4)
    ap.add_argument("--reparar", action="store_true",
                    help="baixa só as páginas apontadas por links quebrados no espelho e regenera o índice")
    args = ap.parse_args()

    saida = os.path.abspath(args.saida)
    os.makedirs(saida, exist_ok=True)
    hoje = dt.date.today().isoformat()
    sessao = requests.Session()
    sessao.headers["User-Agent"] = UA

    idx = baixar(sessao, INDEX_URL)
    if not idx:
        print("Falha ao baixar o índice do manual", file=sys.stderr)
        return 1
    links = coletar_links(idx)
    if args.filtro:
        links = [l for l in links if args.filtro in l]
    if args.limite:
        links = links[: args.limite]
    print(f"{len(links)} páginas para processar")

    if args.reparar:
        inexistentes: list[str] = []
        for rodada in range(1, 6):
            faltam = sorted(h for h in links_quebrados(saida) if h not in inexistentes)
            if not faltam:
                break
            print(f"rodada {rodada}: {len(faltam)} páginas ausentes")
            for h in faltam:
                time.sleep(0.2)
                html_p = baixar(sessao, BASE + h)
                if html_p is None:
                    inexistentes.append(h)
                    continue
                try:
                    _, md_p = converter_pagina(html_p, h, hoje)
                except Exception as e:  # noqa: BLE001
                    inexistentes.append(h)
                    print("  erro de conversão", h, e)
                    continue
                dest = os.path.join(saida, *caminho_local(h).split("/"))
                os.makedirs(os.path.dirname(dest), exist_ok=True)
                with open(dest, "w", encoding="utf-8", newline="\n") as fh:
                    fh.write(md_p)
        n = gerar_indice(saida, coletar_links(idx), hoje)
        if inexistentes:
            with open(os.path.join(saida, "_falhas.txt"), "w", encoding="utf-8") as fh:
                fh.write("\n".join(f"{h}\tinexistente no site (link quebrado na origem)" for h in inexistentes) + "\n")
        print(f"OK reparar: {n} páginas no índice; {len(inexistentes)} links quebrados na origem")
        return 0

    titulos: dict[str, str] = {}
    falhas: list[str] = []

    def tarefa(href: str):
        time.sleep(0.15)
        html = baixar(sessao, BASE + href)
        if html is None:
            return href, None, "download"
        try:
            titulo, md = converter_pagina(html, href, hoje)
        except Exception as e:  # noqa: BLE001
            return href, None, f"conversão: {e}"
        destino = os.path.join(saida, *caminho_local(href).split("/"))
        os.makedirs(os.path.dirname(destino), exist_ok=True)
        with open(destino, "w", encoding="utf-8", newline="\n") as f:
            f.write(md)
        return href, titulo, ""

    feitos = 0
    with ThreadPoolExecutor(max_workers=args.workers) as ex:
        for fut in as_completed([ex.submit(tarefa, h) for h in links]):
            href, titulo, erro = fut.result()
            feitos += 1
            if titulo is None:
                falhas.append(f"{href}\t{erro}")
            else:
                titulos[href] = titulo
            if feitos % 50 == 0:
                print(f"  {feitos}/{len(links)}")

    # Índice automático em árvore, na ordem do menu do site
    linhas = [
        f"# Índice automático do manual oficial do Zabbix {VERSAO}",
        "",
        f"Gerado em {hoje} por `_tools/espelhar_manual.py` — {len(titulos)} páginas.",
        "",
    ]
    for href in links:
        if href not in titulos:
            continue
        nivel = href[len(MANUAL_PREFIX):].strip("/").count("/") if href != MANUAL_PREFIX else 0
        alvo = caminho_local(href)
        linhas.append(f"{'  ' * nivel}- [{titulos[href]}]({alvo})")
    with open(os.path.join(saida, "INDICE-AUTOMATICO.md"), "w", encoding="utf-8", newline="\n") as f:
        f.write("\n".join(linhas) + "\n")
    if falhas:
        with open(os.path.join(saida, "_falhas.txt"), "w", encoding="utf-8") as f:
            f.write("\n".join(falhas) + "\n")
    print(f"OK: {len(titulos)} páginas, {len(falhas)} falhas")
    return 0 if not falhas else 2


if __name__ == "__main__":
    sys.exit(main())
