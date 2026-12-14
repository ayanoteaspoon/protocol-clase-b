---
name: clase-b-chile
description: Study, quiz, explain rules, and generate verified practice questions for the Chilean Class B driving license exam (Licencia Clase B — CONASET 2024) grounded in the official Libro para la Conducción en Chile and SQLite FTS5 question bank.
---

# Licencia Clase B Chile (CONASET 2024)

Use this skill whenever the user wants to study for the Chilean **Licencia de Conducir Clase B**, take a realistic CONASET mock exam, look up a Chilean traffic rule, or generate new verified practice questions grounded in the official July 2024 *Libro para la Conducción en Chile*.

## Official CONASET Class B Exam Rules

- **Total questions:** 35
- **Double-point questions (×2):** 3 (always drawn from alcohol/drugs, speed limits, seatbelt, and child restraint systems / SRI)
- **Max score:** 38 points
- **Passing score:** 33 / 38 points
- **Time limit:** 45 minutes

## Knowledge Sources

1. **MCP Server (`protocol-clase-b-mcp`)** — preferred when connected:
   - `search_manual(query, chapter?, limit?)` — FTS5 search over all 156 pages of the 2024 CONASET manual.
   - `get_chapter(chapter, page_offset?, page_limit?)` — Read chapter sections (1–9).
   - `get_practice_questions(chapter?, double_points_only?, with_image_only?, count?)` — Pull randomized drills.
   - `start_official_mock_exam()` — Generate a regulation 35-question / 38-point exam.
   - `explain_question(question_id)` — Fetch answer key + exact handbook page excerpt.
   - `add_generated_question(...)` — Persist a new verified question into `data/clase-b.sqlite`.
2. **Decomposed Handbook Markdowns (`manual/`)** — fallback when MCP is not connected:
   - `manual/01-los-siniestros-de-transito.md` (pp. 5–9)
   - `manual/02-principios-de-la-conduccion.md` (pp. 10–31)
   - `manual/03-convivencia-vial.md` (pp. 32–35)
   - `manual/04-la-persona-en-el-transito.md` (pp. 36–66)
   - `manual/05-usuarios-vulnerables.md` (pp. 67–75)
   - `manual/06-normas-de-circulacion.md` (pp. 76–107)
   - `manual/07-circunstancias-especiales.md` (pp. 108–125)
   - `manual/08-conduccion-eficiente.md` (pp. 126–134)
   - `manual/09-informaciones-importantes.md` (pp. 135–170)

## Workflows

### 1. Interactive Quiz / Mock Exam
- Ask the user one question at a time (or a short batch of 5) **without** revealing the answer first.
- Flag double-point questions clearly with `[×2 PTS]`.
- After the user answers, state whether they were right, explain *why* in 1–2 crisp sentences, and cite the exact CONASET 2024 page (`p. XX`).
- Track score out of 38 in mock-exam mode and summarize weakest chapters at the end.

### 2. Explaining a Chilean Traffic Rule
- Always ground numbers (urban speed limit **50 km/h**, rural **100 / 120 km/h**, alcohol **0.3 g/L** bajo la influencia / **0.8 g/L** ebriedad, SRI mandatory up to **9 years** or **135 cm / 33 kg**, etc.) by searching the 2024 manual first — never guess outdated pre-2018 limits.
- Cite the chapter and page number (`Cap. X, p. Y`).

### 3. Generating New Practice Questions
- Search or read a specific page of the 2024 CONASET manual first.
- Write a clear, unambiguous Spanish question with **3–4 plausible alternatives** and **1 clearly correct answer** (anyone who holds a license or studied the manual should be able to answer without trick wording).
- Mark `double_points: true` only for alcohol/drugs, speed limits, seatbelt, or child restraint rules.
- Save to SQLite with `add_generated_question` and remind the user to run `npm run data:export` to publish to the static web app.
