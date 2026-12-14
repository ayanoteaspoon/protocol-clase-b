#!/usr/bin/env python3
"""
Build data/clase-b.sqlite (with FTS5 full-text search) from:
  - manual/*.md (CONASET 2024 Libro para la Conducción en Chile, 9 chapters)
  - src/data/questions.json (609 deduplicated Class B questions)

Links every question to its most relevant official handbook page/excerpt using
SQLite FTS5 BM25 ranking, and exports enriched JSON datasets for the APDS web app.
"""

import json
import os
import re
import sqlite3
import unicodedata

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MANUAL_DIR = os.path.join(ROOT, "manual")
DATA_DIR = os.path.join(ROOT, "data")
SRC_DATA_DIR = os.path.join(ROOT, "src", "data")
DB_PATH = os.path.join(DATA_DIR, "clase-b.sqlite")

os.makedirs(DATA_DIR, exist_ok=True)

CHAPTERS = [
    (1, "siniestros-transito", "01-los-siniestros-de-transito", "Los siniestros de tránsito", "5-9"),
    (2, "principios-conduccion", "02-principios-de-la-conduccion", "Los principios de la conducción", "10-31"),
    (3, "convivencia-vial", "03-convivencia-vial", "Convivencia Vial", "32-35"),
    (4, "persona-transito", "04-la-persona-en-el-transito", "La persona en el tránsito", "36-66"),
    (5, "usuarios-vulnerables", "05-usuarios-vulnerables", "Las y los usuarios vulnerables", "67-75"),
    (6, "normas-circulacion", "06-normas-de-circulacion", "Normas de circulación", "76-107"),
    (7, "circunstancias-especiales", "07-circunstancias-especiales", "Conducción en circunstancias especiales", "108-125"),
    (8, "conduccion-eficiente", "08-conduccion-eficiente", "Conducción eficiente", "126-134"),
    (9, "informaciones-importantes", "09-informaciones-importantes", "Informaciones importantes", "135-170"),
]

TOPIC_TO_CHAPTER = {slug_topic: num for num, slug_topic, _, _, _ in CHAPTERS}

STOPWORDS = {
    "que", "cual", "cuales", "como", "cuando", "donde", "quien", "para", "por", "con", "sin",
    "una", "uno", "unos", "unas", "los", "las", "del", "al", "este", "esta", "estos", "estas",
    "ese", "esa", "esos", "esas", "usted", "debe", "deberia", "puede", "pueden", "sobre",
    "entre", "hacia", "desde", "hasta", "mas", "menos", "muy", "solo", "todo", "toda", "todos",
    "todas", "otro", "otra", "otros", "otras", "siguiente", "siguientes", "afirmacion",
    "afirmaciones", "correcta", "correctas", "verdadera", "falsa", "respuesta", "vehiculo",
    "conducir", "conductor", "conduccion", "transito", "chile", "segun", "manual", "caso",
    "forma", "manera", "siempre", "nunca", "antes", "despues", "mientras", "durante", "porque",
}


def extract_keywords(text: str, limit: int = 6) -> list[str]:
    norm = unicodedata.normalize("NFKD", text.lower())
    norm = "".join(c for c in norm if not unicodedata.combining(c))
    tokens = re.findall(r"[a-z0-9]{4,}", norm)
    seen = set()
    out = []
    for tok in tokens:
        if tok in STOPWORDS or tok in seen or tok.isdigit():
            continue
        seen.add(tok)
        out.append(tok)
        if len(out) >= limit:
            break
    return out


def make_excerpt(text: str, max_len: int = 280) -> str:
    clean = re.sub(r"\s+", " ", text).strip()
    if len(clean) <= max_len:
        return clean
    cut = clean[:max_len].rsplit(" ", 1)[0]
    return cut.rstrip(",;:") + "…"


def main() -> None:
    if os.path.exists(DB_PATH):
        os.remove(DB_PATH)

    conn = sqlite3.connect(DB_PATH)
    cur = conn.cursor()

    cur.executescript(
        """
        PRAGMA foreign_keys = ON;

        CREATE TABLE chapters (
            id INTEGER PRIMARY KEY,
            topic_slug TEXT NOT NULL UNIQUE,
            file_slug TEXT NOT NULL UNIQUE,
            title TEXT NOT NULL,
            pages TEXT NOT NULL,
            word_count INTEGER NOT NULL DEFAULT 0
        );

        CREATE TABLE manual_sections (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            chapter_id INTEGER NOT NULL REFERENCES chapters(id),
            page_number INTEGER NOT NULL,
            heading TEXT,
            content TEXT NOT NULL
        );

        CREATE VIRTUAL TABLE manual_sections_fts USING fts5(
            content,
            heading,
            content='manual_sections',
            content_rowid='id',
            tokenize='unicode61 remove_diacritics 2'
        );

        CREATE TRIGGER manual_sections_ai AFTER INSERT ON manual_sections BEGIN
            INSERT INTO manual_sections_fts(rowid, content, heading)
            VALUES (new.id, new.content, COALESCE(new.heading, ''));
        END;

        CREATE TABLE questions (
            id TEXT PRIMARY KEY,
            source TEXT NOT NULL,
            topic_slug TEXT NOT NULL,
            chapter_id INTEGER NOT NULL REFERENCES chapters(id),
            prompt TEXT NOT NULL,
            options_json TEXT NOT NULL,
            correct_indices_json TEXT NOT NULL,
            multi_select INTEGER NOT NULL DEFAULT 0,
            double_points INTEGER NOT NULL DEFAULT 0,
            image_path TEXT,
            explanation TEXT,
            manual_section_id INTEGER REFERENCES manual_sections(id),
            manual_page INTEGER,
            manual_excerpt TEXT,
            generated INTEGER NOT NULL DEFAULT 0,
            created_at TEXT NOT NULL DEFAULT (datetime('now'))
        );

        CREATE VIRTUAL TABLE questions_fts USING fts5(
            prompt,
            options_text,
            explanation,
            content='questions',
            content_rowid='rowid',
            tokenize='unicode61 remove_diacritics 2'
        );
        """
    )

    manual_export = []

    # 1. Load chapters & page-chunked sections from manual/*.md
    for num, topic_slug, file_slug, title, pages in CHAPTERS:
        md_path = os.path.join(MANUAL_DIR, f"{file_slug}.md")
        with open(md_path, encoding="utf-8") as f:
            raw_md = f.read()

        # Split by <!-- p.N -->
        parts = re.split(r"<!--\s*p\.(\d+)\s*-->\s*", raw_md)
        sections_for_export = []
        total_words = 0

        cur.execute(
            "INSERT INTO chapters (id, topic_slug, file_slug, title, pages, word_count) VALUES (?, ?, ?, ?, ?, 0)",
            (num, topic_slug, file_slug, title, pages),
        )

        for i in range(1, len(parts), 2):
            page_num = int(parts[i])
            body = parts[i + 1].strip()
            body = re.sub(r"\n+---\s*$", "", body).strip()
            if not body:
                continue
            first_line = body.splitlines()[0].strip()
            heading = first_line[:90] if len(first_line) < 95 else f"{title} (p. {page_num})"
            total_words += len(body.split())

            cur.execute(
                "INSERT INTO manual_sections (chapter_id, page_number, heading, content) VALUES (?, ?, ?, ?)",
                (num, page_num, heading, body),
            )
            sections_for_export.append({
                "page": page_num,
                "heading": heading,
                "content": body,
            })

        cur.execute("UPDATE chapters SET word_count = ? WHERE id = ?", (total_words, num))
        manual_export.append({
            "chapter": num,
            "topic": topic_slug,
            "slug": file_slug,
            "title": title,
            "pages": pages,
            "wordCount": total_words,
            "sections": sections_for_export,
        })

    # 2. Load questions, link each to best matching manual section via FTS5 BM25
    q_path = os.path.join(SRC_DATA_DIR, "questions.json")
    with open(q_path, encoding="utf-8") as f:
        questions = json.load(f)

    enriched = []
    linked_count = 0

    for q in questions:
        topic_slug = q["topic"]
        chapter_id = TOPIC_TO_CHAPTER.get(topic_slug, 6)
        correct_opts = " ".join(q["options"][i] for i in q["correctIndices"] if i < len(q["options"]))
        kws = extract_keywords(q["prompt"] + " " + correct_opts, limit=6)

        section_id = None
        manual_page = None
        manual_excerpt = None

        if kws:
            fts_query = " OR ".join(kws)
            # First try within the same chapter; fall back to full handbook
            row = cur.execute(
                """
                SELECT ms.id, ms.page_number, ms.content
                FROM manual_sections_fts fts
                JOIN manual_sections ms ON ms.id = fts.rowid
                WHERE manual_sections_fts MATCH ? AND ms.chapter_id = ?
                ORDER BY bm25(manual_sections_fts)
                LIMIT 1
                """,
                (fts_query, chapter_id),
            ).fetchone()

            if not row:
                row = cur.execute(
                    """
                    SELECT ms.id, ms.page_number, ms.content
                    FROM manual_sections_fts fts
                    JOIN manual_sections ms ON ms.id = fts.rowid
                    WHERE manual_sections_fts MATCH ?
                    ORDER BY bm25(manual_sections_fts)
                    LIMIT 1
                    """,
                    (fts_query,),
                ).fetchone()

            if row:
                section_id, manual_page, content = row
                manual_excerpt = make_excerpt(content)
                linked_count += 1

        cur.execute(
            """
            INSERT INTO questions (
                id, source, topic_slug, chapter_id, prompt, options_json,
                correct_indices_json, multi_select, double_points, image_path,
                explanation, manual_section_id, manual_page, manual_excerpt, generated
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0)
            """,
            (
                q["id"],
                q["source"],
                topic_slug,
                chapter_id,
                q["prompt"],
                json.dumps(q["options"], ensure_ascii=False),
                json.dumps(q["correctIndices"]),
                1 if q.get("multiSelect") else 0,
                1 if q.get("doublePoints") else 0,
                q.get("image"),
                q.get("explanation"),
                section_id,
                manual_page,
                manual_excerpt,
            ),
        )

        enriched.append({
            **q,
            "chapter": chapter_id,
            "manualPage": manual_page,
            "manualExcerpt": manual_excerpt,
        })

    # Populate questions_fts
    cur.execute(
        """
        INSERT INTO questions_fts(rowid, prompt, options_text, explanation)
        SELECT rowid, prompt, options_json, COALESCE(explanation, '') FROM questions
        """
    )

    conn.commit()
    conn.close()

    with open(q_path, "w", encoding="utf-8") as f:
        json.dump(enriched, f, ensure_ascii=False, indent=2)

    manual_json_path = os.path.join(SRC_DATA_DIR, "manual.json")
    with open(manual_json_path, "w", encoding="utf-8") as f:
        json.dump(manual_export, f, ensure_ascii=False)

    size_kb = os.path.getsize(DB_PATH) / 1024
    print(f"Built {DB_PATH} ({size_kb:.1f} KB)")
    print(f"Indexed {sum(len(c['sections']) for c in manual_export)} handbook pages across {len(manual_export)} chapters")
    print(f"Linked {linked_count}/{len(enriched)} questions to official CONASET 2024 handbook pages")


if __name__ == "__main__":
    main()
