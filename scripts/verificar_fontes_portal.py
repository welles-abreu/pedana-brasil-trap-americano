#!/usr/bin/env python3
"""Monitoramento semanal das fontes oficiais (CAC/PF, Decreto 11.615/2023, LGPD, CBTE e LNTP)
do Portal Pedana Brasil.

- Verifica disponibilidade HTTP e hash SHA-256 do conteúdo textual normalizado.
- Extrai referências a Instruções Normativas da PF na página oficial e sinaliza novas INs.
- Atualiza o baseline em data/monitoramento_fontes.json e o carimbo mensal de conferência
  em js/reports-data.js e fontes.html quando as fontes legais principais respondem normalmente.
- Gera arquivo Markdown de alerta opcional (--alert-out) para abertura de Issue no GitHub.
"""

from __future__ import annotations

import argparse
import hashlib
import html
import json
import os
import re
import ssl
import urllib.error
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path

try:
    from zoneinfo import ZoneInfo

    SP_TZ = ZoneInfo("America/Sao_Paulo")
except Exception:
    SP_TZ = timezone(timedelta(hours=-3))

MONTHS_PT = [
    "",
    "Janeiro",
    "Fevereiro",
    "Março",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro",
]

MONTHS_EN = [
    "",
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
]

SOURCES: list[dict] = [
    {
        "id": "lei-10826",
        "label": "Lei nº 10.826/2003 (Estatuto do Desarmamento)",
        "url": "https://www.planalto.gov.br/ccivil_03/leis/2003/l10.826.htm",
        "track_hash": True,
        "core": True,
    },
    {
        "id": "decreto-11615",
        "label": "Decreto nº 11.615/2023",
        "url": "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/decreto/d11615.htm",
        "track_hash": True,
        "core": True,
    },
    {
        "id": "lei-13709-lgpd",
        "label": "Lei nº 13.709/2018 (LGPD)",
        "url": "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm",
        "track_hash": True,
        "core": True,
    },
    {
        "id": "pf-legislacao",
        "label": "Portal de Armas da PF (Sinarm-CAC)",
        "url": "https://www.gov.br/pf/pt-br/assuntos/armas/normativos/legislacao",
        "track_hash": True,
        "extract_in": True,
        "core": True,
    },
    {
        "id": "cbte",
        "label": "CBTE (Confederação Brasileira de Tiro Esportivo)",
        "url": "https://www.cbte.org.br",
        "track_hash": False,
        "core": False,
    },
    {
        "id": "lntp",
        "label": "LNTP / Tiro Brasil",
        "url": "https://www.tirobrasil.com.br",
        "track_hash": False,
        "core": False,
    },
]

USER_AGENT = (
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
)


def normalize_html_to_text(raw_html: str) -> str:
    cleaned = re.sub(r"(?is)<(script|style|noscript).*?>.*?</\1>", " ", raw_html)
    cleaned = re.sub(r"(?s)<!--.*?-->", " ", cleaned)
    cleaned = re.sub(r"(?s)<[^>]+>", " ", cleaned)
    cleaned = html.unescape(cleaned)
    return re.sub(r"\s+", " ", cleaned).strip()


def extract_in_refs(text: str) -> set[str]:
    refs: set[str] = set()
    pattern = re.compile(
        r"(?:Instru[cç][aã]o\s+Normativa|IN)\s*(?:DG/PF|PF|DG)?\s*(?:n[º°o.]*\s*)?(\d{1,4})\s*/\s*(202\d)",
        re.IGNORECASE,
    )
    for num, year in pattern.findall(text):
        refs.add(f"{int(num)}/{year}")
    return refs


def fetch_source(url: str, timeout: int = 25) -> tuple[int, str, str]:
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": USER_AGENT,
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
            "Accept-Language": "pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7",
        },
    )
    ctx = ssl.create_default_context()
    try:
        with urllib.request.urlopen(req, context=ctx, timeout=timeout) as resp:
            status = int(resp.status)
            charset = resp.headers.get_content_charset() or "utf-8"
            raw_bytes = resp.read()
            try:
                raw_text = raw_bytes.decode(charset, errors="replace")
            except LookupError:
                raw_text = raw_bytes.decode("latin-1", errors="replace")
            return status, raw_text, ""
    except urllib.error.HTTPError as exc:
        return int(exc.code), "", str(exc)
    except Exception as exc:
        return 0, "", f"{exc.__class__.__name__}: {exc}"


def update_verification_stamps(root: Path, now_sp: datetime) -> list[str]:
    month_pt = MONTHS_PT[now_sp.month]
    month_en = MONTHS_EN[now_sp.month]
    year = now_sp.year
    changed: list[str] = []

    reports_path = root / "js" / "reports-data.js"
    if reports_path.exists():
        text = reports_path.read_text(encoding="utf-8")
        new_text = re.sub(
            r"updatedAt:\s*'Verificado em [^']+'",
            f"updatedAt: 'Verificado em {month_pt} de {year}'",
            text,
        )
        if new_text != text:
            reports_path.write_text(new_text, encoding="utf-8")
            changed.append("js/reports-data.js")

    fontes_path = root / "fontes.html"
    if fontes_path.exists():
        text = fontes_path.read_text(encoding="utf-8")
        new_text = re.sub(
            r"Last full verification: [A-Za-z]+ \d{4}\.",
            f"Last full verification: {month_en} {year}.",
            text,
        )
        new_text = re.sub(
            r"Data da última conferência integral: <strong>[^<]+</strong>\.",
            f"Data da última conferência integral: <strong>{month_pt} de {year}</strong>.",
            new_text,
        )
        if new_text != text:
            fontes_path.write_text(new_text, encoding="utf-8")
            changed.append("fontes.html")

    return changed


def write_step_summary(markdown: str) -> None:
    summary_path = os.environ.get("GITHUB_STEP_SUMMARY", "").strip()
    if summary_path:
        with open(summary_path, "a", encoding="utf-8") as fh:
            fh.write(markdown + "\n")


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Monitoramento semanal de fontes do Portal Pedana Brasil"
    )
    parser.add_argument("--root", default=".", help="Diretório raiz do repositório")
    parser.add_argument(
        "--alert-out",
        default="",
        help="Arquivo Markdown opcional com alertas para abertura de Issue",
    )
    args = parser.parse_args()

    root = Path(args.root).resolve()
    now_sp = datetime.now(SP_TZ)
    baseline_path = root / "data" / "monitoramento_fontes.json"
    baseline_path.parent.mkdir(parents=True, exist_ok=True)

    prior: dict = {}
    if baseline_path.exists():
        try:
            prior = json.loads(baseline_path.read_text(encoding="utf-8"))
        except Exception:
            prior = {}
    prior_sources: dict = prior.get("sources", {}) if isinstance(prior, dict) else {}

    portal_known_text = ""
    for rel in ("js/reports-data.js", "fontes.html", "index.html"):
        p = root / rel
        if p.exists():
            portal_known_text += "\n" + p.read_text(encoding="utf-8")
    known_ins = extract_in_refs(portal_known_text)

    failed_urls: list[str] = []
    changed_hashes: list[str] = []
    new_ins_found: list[str] = []
    new_sources_state: dict = {}
    table_rows: list[str] = []
    core_ok = True

    for src in SOURCES:
        status, raw_html, err = fetch_source(src["url"])
        ok = 200 <= status < 400
        if src.get("core") and not ok:
            core_ok = False

        text = normalize_html_to_text(raw_html) if ok and raw_html else ""
        digest = hashlib.sha256(text.encode("utf-8")).hexdigest()[:16] if text else ""
        prev_entry = prior_sources.get(src["id"], {})
        prev_hash = prev_entry.get("hash", "")

        note = "OK"
        if not ok:
            note = f"Falha HTTP {status}" + (f" ({err})" if err else "")
            failed_urls.append(f"- **{src['label']}**: {src['url']} (`HTTP {status}`)")
        elif src.get("track_hash") and prev_hash and digest and digest != prev_hash:
            note = "Alteração de conteúdo detectada"
            changed_hashes.append(
                f"- **{src['label']}**: {src['url']} (hash `{prev_hash}` → `{digest}`)"
            )

        ins_detected: list[str] = []
        if ok and src.get("extract_in") and text:
            ins_set = extract_in_refs(text)
            ins_detected = sorted(ins_set)
            # Considera apenas INs recentes (>= 2025) ainda não citadas no portal
            unlisted = sorted(
                ref for ref in ins_set if ref not in known_ins and int(ref.split("/")[1]) >= 2025
            )
            if unlisted:
                note += f" | Novas INs: {', '.join(unlisted)}"
                new_ins_found.append(
                    f"- **{src['label']}**: novas referências de IN não listadas no portal: "
                    + ", ".join(f"`IN {r}`" for r in unlisted)
                )

        new_sources_state[src["id"]] = {
            "label": src["label"],
            "url": src["url"],
            "httpStatus": status,
            "hash": digest or prev_hash,
            "checkedAt": now_sp.isoformat(),
            **({"insDetectadas": ins_detected} if src.get("extract_in") else {}),
        }

        table_rows.append(
            f"| {src['label']} | HTTP {status} | `{digest or '-'}` | {note} |"
        )

    baseline_payload = {
        "ultimaVerificacaoIso": now_sp.isoformat(),
        "ultimaVerificacaoBr": now_sp.strftime("%d/%m/%Y %H:%M:%S"),
        "insCitadasNoPortal": sorted(known_ins),
        "sources": new_sources_state,
    }
    baseline_path.write_text(
        json.dumps(baseline_payload, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

    stamps_changed = update_verification_stamps(root, now_sp) if core_ok else []

    summary_md = "\n".join(
        [
            f"### Monitoramento Semanal — Portal Pedana Brasil ({now_sp.strftime('%d/%m/%Y %H:%M')})",
            "",
            "| Fonte | Status | Hash | Observação |",
            "| :--- | :---: | :---: | :--- |",
            *table_rows,
            "",
            f"- **Carimbos de data atualizados:** `{', '.join(stamps_changed) if stamps_changed else 'sem alteração'}`",
            f"- **Alertas:** falhas=`{len(failed_urls)}`, mudanças de hash=`{len(changed_hashes)}`, novas INs PF=`{len(new_ins_found)}`",
            "",
        ]
    )
    print(summary_md)
    write_step_summary(summary_md)

    if args.alert_out:
        out_path = Path(args.alert_out)
        if failed_urls or changed_hashes or new_ins_found:
            lines = [
                f"Verificação semanal executada em **{now_sp.strftime('%d/%m/%Y %H:%M')}** (America/Sao_Paulo).",
                "",
            ]
            if new_ins_found:
                lines.append("### Novas Instruções Normativas da PF detectadas")
                lines.extend(new_ins_found)
                lines.append("")
            if changed_hashes:
                lines.append("### Alteração de conteúdo nas páginas legislativas monitoradas")
                lines.extend(changed_hashes)
                lines.append("")
            if failed_urls:
                lines.append("### Fontes com falha ou instabilidade HTTP")
                lines.extend(failed_urls)
                lines.append("")
            lines.append(
                "Revise `js/reports-data.js`, `js/modules-data.js` e `fontes.html` caso alguma norma tenha sido alterada ou movida."
            )
            out_path.parent.mkdir(parents=True, exist_ok=True)
            out_path.write_text("\n".join(lines) + "\n", encoding="utf-8")
        elif out_path.exists():
            out_path.unlink()

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
