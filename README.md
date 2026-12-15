# Protocol / CLASE-B

A free, offline-first **Chilean Class B Driving License (CONASET 2024)** exam trainer, decomposed official handbook, SQLite FTS5 knowledge base, **MCP server**, and **Agent Skill** — built on [Protocol APDS](https://github.com/ayanoteaspoon/protocol-apds) (Arknights: Endfield inspired industrial HUD design system).

## What's Inside

| Layer | Path | Description |
| --- | --- | --- |
| **Static Web App** | `src/` | Pure Protocol APDS React + Vite + Tailwind v4 app. Zero backend — deploys straight to Cloudflare Pages. |
| **SQLite + FTS5 DB** | `data/clase-b.sqlite` | 156 indexed pages of the July 2024 CONASET *Libro para la Conducción en Chile* + 609 deduplicated Class B questions (every question BM25-linked to its official handbook page). |
| **Handbook Markdowns** | `manual/` | All 9 chapters (50,245 words) decomposed into clean Markdown files with page anchors. |
| **Zero-Dep MCP Server** | `mcp/server.mjs` | Stdio JSON-RPC 2.0 MCP server using Node 22's built-in `node:sqlite`. Works with Claude Desktop, Claude Code, Codex, Cursor, T3 Code, and ChatGPT MCP clients. |
| **Agent Skill** | `skill/clase-b-chile/SKILL.md` | Drop-in skill for quizzing, citing exact 2024 CONASET pages, and generating new verified questions into SQLite. |

## Web App Features

- **Official CONASET Class B Simulator:** 35 questions (32 single-point + 3 double-point = 38 pts max), pass at ≥33/38, 45-minute timer, keyboard shortcuts (`1–6`, `Enter`, `←/→`, `F` flag, `B` bookmark).
- **Custom Practice Drills:** Filter by any of the 9 CONASET chapters, **Doble Puntaje (×2)**, **Señales e Imágenes (110 local images)**, **Falladas**, or **Guardadas**, with instant handbook citations.
- **609-Question Explorer:** Searchable bank with Quiz Mode toggle, bookmarks, and per-question accuracy tracking (`localStorage`).
- **Guided study:** Search 31 lessons adapted from the 2024 CONASET manual and pass each of nine chapter quizzes to continue.

## Quick Start (Web App → Cloudflare Pages)

```bash
npm install
npm run dev          # Local dev server
npm run data:export  # Re-export src/data/*.json from data/clase-b.sqlite
npm run build        # Typecheck + static production bundle in dist/
```

Production runs at [claseb.teaspoon.cl](https://claseb.teaspoon.cl). Pushes to main build and test the app, then upload dist to the Cloudflare Pages project `claseb` using the Actions variable `CLOUDFLARE_ACCOUNT_ID` and repository secret `CLOUDFLARE_API_TOKEN` (Cloudflare Pages Edit). For a manual release after building, run `npx wrangler@4.173.1 pages deploy dist --project-name=claseb --branch=main` with an authenticated Wrangler session. Cloudflare Web Analytics is configured for the custom hostname.

## MCP Server Setup (Claude Desktop / Cursor / T3 Code)

Requires **Node.js 22+** (uses built-in `node:sqlite`, zero extra dependencies):

```json
{
  "mcpServers": {
    "clase-b-chile": {
      "command": "node",
      "args": ["/ABSOLUTE/PATH/TO/mcp/server.mjs"]
    }
  }
}
```

### Exposed MCP Tools

- `db_stats` — Chapter, handbook page, and question counts.
- `search_manual` — FTS5 BM25 search across all 156 handbook pages.
- `get_chapter` — Read chapter pages (1–9).
- `get_practice_questions` — Randomized drills by chapter, double-points, or images.
- `start_official_mock_exam` — Regulation 35-question / 38-point CONASET Class B exam.
- `explain_question` — Answer key, explanation, and linked CONASET 2024 handbook page.
- `add_generated_question` — Validate and insert a new handbook-grounded question into `data/clase-b.sqlite` (run `npm run data:export` afterward to publish it to the static web app).

## Agent Skill

Copy or symlink `skill/clase-b-chile` into `~/.claude/skills/clase-b-chile` (or `.agents/skills/clase-b-chile`).

## License & Attribution

Handbook text is sourced from CONASET's *Libro para la Conducción en Chile — Automovilistas Licencia Clase B* (July 2024), explicitly authorized for free reproduction and storage by CONASET.
