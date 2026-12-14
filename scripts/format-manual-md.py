#!/usr/bin/env python3
"""
Upgrade manual/0*.md from raw pdftotext dumps into clean, readable Markdown:
  - Unwraps hard PDF line breaks into flowing paragraphs
  - Promotes section headers into ## / ### headings
  - Normalizes PDF bullets into Markdown lists
  - Formats Recuerda / Importante / ¿Sabías que...? callouts as blockquotes
  - Bolds key Chilean Class B numbers and laws (50 km/h, 0,3 g/l, Ley Emilia, etc.)
  - Updates manual_sections & manual_sections_fts in data/clase-b.sqlite
"""

import glob
import os
import re
import sqlite3

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MANUAL_DIR = os.path.join(ROOT, "manual")
DB_PATH = os.path.join(ROOT, "data", "clase-b.sqlite")

KEY_TERMS_RE = re.compile(
    r"(?<!\*)\b("
    r"\d+(?:[.,]\d+)?\s*(?:km/h|m/s|g/l|gr/l|metros?|cm|kg|años|meses|días|minutos|%)"
    r"|Ley\s+Emilia"
    r"|Ley\s+Tolerancia\s+Cero"
    r"|Ley\s+de\s+Tránsito"
    r"|Sistema(?:s)?\s+de\s+Retención\s+Infantil"
    r"|Convivencia\s+Vial"
    r"|Educación\s+Vial"
    r"|Seguridad\s+Vial"
    r"|Entorno\s+Vial"
    r"|Sistema\s+Seguro"
    r"|CONASET"
    r"|SOAP"
    r")\b(?!\*)",
    re.UNICODE,
)


def is_heading_candidate(line: str) -> bool:
    s = line.strip()
    if not s or len(s) > 78 or len(s) < 4:
        return False
    if s.startswith(("-", "*", "•", "·", ">", "#")) or re.match(r"^\d+[\.)]\s", s):
        return False
    # Ends with terminal punctuation -> probably a sentence, not a heading
    if s[-1] in ".,;:":
        return False
    # All lowercase short label like "principales factores de riesgo" or Title Case short line
    words = s.split()
    if len(words) > 10:
        return False
    if s.isupper() and len(s) >= 4:
        return True
    if s.islower() and len(words) >= 2 and len(words) <= 6:
        return True
    if s[0].isupper() and not s.endswith("?") and len(words) <= 8:
        # Exclude lines that look like mid-sentence fragments
        if re.search(r"\b(que|como|cuando|donde|porque|para|por|con|sin|pero|aunque|mientras)\s*$", s.lower()):
            return False
        return True
    return False


def format_page_markdown(raw_page: str) -> tuple[str, str]:
    lines = [l.rstrip() for l in raw_page.splitlines()]
    # Strip leading/trailing empty lines and trailing ---
    while lines and not lines[0].strip():
        lines.pop(0)
    while lines and (not lines[-1].strip() or lines[-1].strip() == "---"):
        lines.pop()

    blocks: list[str] = []
    para: list[str] = []

    def flush_para():
        nonlocal para
        if not para:
            return
        text = " ".join(para).strip()
        text = re.sub(r"\s{2,}", " ", text)
        if re.match(r"^(Recuerda|Importante|Atención|Nota|¿Sabías que|Ten presente)\b", text, re.I):
            blocks.append(f"> {text}")
        else:
            blocks.append(text)
        para = []

    for i, raw_line in enumerate(lines):
        s = raw_line.strip()
        if not s:
            flush_para()
            continue

        # Normalize bullet lines
        bullet_m = re.match(r"^[•·▪◦–—]\s*(.+)$", s)
        if bullet_m:
            flush_para()
            blocks.append(f"- {bullet_m.group(1).strip()}")
            continue

        # Already a markdown bullet or numbered item
        if re.match(r"^[-*]\s+\S", s) or re.match(r"^\d+[\.)]\s+\S", s):
            flush_para()
            blocks.append(re.sub(r"^(\d+)\)\s+", r"\1. ", s))
            continue

        # Heading detection: standalone line preceded by blank/start and followed by blank or paragraph
        prev_blank = (i == 0) or (not lines[i - 1].strip())
        next_blank = (i == len(lines) - 1) or (not lines[i + 1].strip())
        if prev_blank and is_heading_candidate(s) and (next_blank or len(s) < 55):
            flush_para()
            title = s[0].upper() + s[1:] if s.islower() else (s.title() if s.isupper() and len(s) > 6 else s)
            blocks.append(f"## {title}")
            continue

        # Continuation of a bullet if previous block was a bullet and current line starts lowercase
        if not para and blocks and blocks[-1].startswith("- ") and s[0].islower():
            blocks[-1] = blocks[-1] + " " + s
            continue

        para.append(s)

    flush_para()

    # Apply subtle bolding of key Chilean numbers/laws (only outside headings)
    formatted_blocks = []
    heading = None
    for b in blocks:
        if b.startswith("## "):
            if heading is None:
                heading = b[3:].strip()
            formatted_blocks.append(b)
        else:
            formatted_blocks.append(KEY_TERMS_RE.sub(r"**\1**", b))

    md = "\n\n".join(formatted_blocks).strip()
    if heading is None:
        first_plain = re.sub(r"[#>*_`-]+", "", formatted_blocks[0] if formatted_blocks else "").strip()
        heading = first_plain[:85] + ("…" if len(first_plain) > 85 else "")
    return heading, md


def main() -> None:
    db = sqlite3.connect(DB_PATH)
    md_files = sorted(glob.glob(os.path.join(MANUAL_DIR, "0*.md")))
    total_pages = 0

    for md_path in md_files:
        ch_num = int(os.path.basename(md_path)[:2])
        with open(md_path, encoding="utf-8") as f:
            raw = f.read()

        # Preserve header before first <!-- p.N -->
        first_marker = re.search(r"<!--\s*p\.(\d+)\s*-->", raw)
        if not first_marker:
            continue
        header = raw[: first_marker.start()].strip()
        parts = re.split(r"<!--\s*p\.(\d+)\s*-->\s*", raw[first_marker.start() :])

        rebuilt = [header]
        for i in range(1, len(parts), 2):
            page_num = int(parts[i])
            page_body = parts[i + 1]
            heading, formatted = format_page_markdown(page_body)
            if not formatted:
                continue
            rebuilt.append(f"<!-- p.{page_num} -->\n{formatted}")
            db.execute(
                "UPDATE manual_sections SET heading = ?, content = ? WHERE chapter_id = ? AND page_number = ?",
                (heading, formatted, ch_num, page_num),
            )
            total_pages += 1

        with open(md_path, "w", encoding="utf-8") as f:
            f.write("\n\n---\n\n".join(rebuilt) + "\n")

    # Rebuild FTS5 index cleanly
    db.execute("INSERT INTO manual_sections_fts(manual_sections_fts) VALUES('rebuild')")
    db.commit()
    db.close()
    print(f"Formatted {total_pages} pages across {len(md_files)} chapters into clean Markdown and rebuilt FTS5.")


if __name__ == "__main__":
    main()
