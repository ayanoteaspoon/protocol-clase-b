#!/usr/bin/env node
/**
 * Protocol / CLASE-B — Zero-dependency MCP Server (JSON-RPC 2.0 over stdio)
 *
 * Backed by data/clase-b.sqlite using Node 22+'s built-in `node:sqlite`.
 * Works with Claude Desktop, Claude Code, Codex, Cursor, T3 Code, and ChatGPT MCP clients.
 */

import { DatabaseSync } from 'node:sqlite'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import readline from 'node:readline'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const DB_PATH = process.env.CLASE_B_DB || path.join(ROOT, 'data', 'clase-b.sqlite')

const db = new DatabaseSync(DB_PATH)
db.exec('PRAGMA foreign_keys = ON;')

const SERVER_INFO = {
  name: 'protocol-clase-b-mcp',
  version: '0.1.0',
}

const PROTOCOL_VERSION = '2024-11-05'

const TOPIC_TO_CHAPTER = {
  'siniestros-transito': 1,
  'principios-conduccion': 2,
  'convivencia-vial': 3,
  'persona-transito': 4,
  'usuarios-vulnerables': 5,
  'normas-circulacion': 6,
  'circunstancias-especiales': 7,
  'conduccion-eficiente': 8,
  'informaciones-importantes': 9,
}

const TOOLS = [
  {
    name: 'db_stats',
    description:
      'Return summary statistics of the Chilean Class B SQLite database (chapters, handbook pages, total questions, generated questions, double-point questions).',
    inputSchema: { type: 'object', properties: {} },
  },
  {
    name: 'search_manual',
    description:
      'Full-text search (SQLite FTS5 BM25) across all 156 pages of the official July 2024 CONASET "Libro para la Conducción en Chile" (Licencia Clase B).',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Spanish search terms (e.g. "alcoholemia ley emilia", "velocidad maxima urbana", "rotonda").' },
        chapter: { type: 'integer', minimum: 1, maximum: 9, description: 'Optional CONASET chapter number (1-9).' },
        limit: { type: 'integer', minimum: 1, maximum: 20, description: 'Max pages to return (default 5).' },
      },
      required: ['query'],
    },
  },
  {
    name: 'get_chapter',
    description:
      'Retrieve metadata and page contents for one chapter (1-9) of the official 2024 CONASET Class B handbook.',
    inputSchema: {
      type: 'object',
      properties: {
        chapter: { type: 'integer', minimum: 1, maximum: 9, description: 'CONASET chapter number (1-9).' },
        page_offset: { type: 'integer', minimum: 0, description: 'Zero-based page offset within the chapter (default 0).' },
        page_limit: { type: 'integer', minimum: 1, maximum: 15, description: 'Max pages to return (default 5).' },
      },
      required: ['chapter'],
    },
  },
  {
    name: 'get_practice_questions',
    description:
      'Fetch randomized Chilean Class B practice questions from SQLite, optionally filtered by chapter/topic, double-point status, or image presence.',
    inputSchema: {
      type: 'object',
      properties: {
        chapter: { type: 'integer', minimum: 1, maximum: 9, description: 'Optional chapter filter (1-9).' },
        double_points_only: { type: 'boolean', description: 'Return only double-point (×2) questions.' },
        with_image_only: { type: 'boolean', description: 'Return only questions with sign/scenario images.' },
        include_answers: { type: 'boolean', description: 'Include correctIndices and explanation (default false for quizzing).' },
        count: { type: 'integer', minimum: 1, maximum: 35, description: 'Number of questions (default 5).' },
      },
    },
  },
  {
    name: 'start_official_mock_exam',
    description:
      'Generate a regulation Chilean CONASET Class B mock exam: 35 questions (32 single-point + 3 double-point = 38 max points, pass >= 33/38, 45 minutes).',
    inputSchema: {
      type: 'object',
      properties: {
        include_answers: { type: 'boolean', description: 'Include answer key in output (default false).' },
      },
    },
  },
  {
    name: 'explain_question',
    description:
      'Look up a question by ID (e.g. "cl-b-001") and return its full options, correct answer(s), explanation, and linked 2024 CONASET handbook page excerpt.',
    inputSchema: {
      type: 'object',
      properties: {
        question_id: { type: 'string', description: 'Question ID (e.g. "cl-b-001").' },
      },
      required: ['question_id'],
    },
  },
  {
    name: 'add_generated_question',
    description:
      'Validate and insert a newly generated, handbook-grounded Chilean Class B question into data/clase-b.sqlite (run `npm run data:export` afterward to refresh the static web app JSON).',
    inputSchema: {
      type: 'object',
      properties: {
        topic_slug: {
          type: 'string',
          enum: Object.keys(TOPIC_TO_CHAPTER),
          description: 'CONASET chapter topic slug.',
        },
        prompt: { type: 'string', description: 'Question text in Spanish.' },
        options: {
          type: 'array',
          items: { type: 'string' },
          minItems: 3,
          maxItems: 5,
          description: '3 to 5 answer alternatives.',
        },
        correct_indices: {
          type: 'array',
          items: { type: 'integer', minimum: 0 },
          minItems: 1,
          description: 'Zero-based indices of the correct option(s).',
        },
        double_points: { type: 'boolean', description: 'True if alcohol/drugs, speed limit, seatbelt, or child restraint.' },
        explanation: { type: 'string', description: 'Concise explanation grounded in the 2024 CONASET manual.' },
        manual_page: { type: 'integer', minimum: 1, maximum: 170, description: 'Official 2024 handbook page number.' },
        manual_excerpt: { type: 'string', description: 'Short verbatim or near-verbatim citation from that page.' },
      },
      required: ['topic_slug', 'prompt', 'options', 'correct_indices', 'explanation', 'manual_page'],
    },
  },
]

function sanitizeFtsQuery(raw) {
  const tokens = String(raw || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .match(/[a-z0-9]{2,}/g)
  if (!tokens || tokens.length === 0) return null
  return tokens.slice(0, 8).join(' OR ')
}

function formatQuestionRow(row, includeAnswers) {
  const options = JSON.parse(row.options_json)
  const correctIndices = JSON.parse(row.correct_indices_json)
  const base = {
    id: row.id,
    chapter: row.chapter_id,
    topic: row.topic_slug,
    doublePoints: Boolean(row.double_points),
    multiSelect: Boolean(row.multi_select),
    image: row.image_path,
    prompt: row.prompt,
    options,
  }
  if (includeAnswers) {
    base.correctIndices = correctIndices
    base.correctAnswers = correctIndices.map((i) => options[i])
    base.explanation = row.explanation
    base.optionExplanations = row.option_explanations_json ? JSON.parse(row.option_explanations_json) : null
    base.manualPage = row.manual_page
    base.manualExcerpt = row.manual_excerpt
  }
  return base
}

function handleToolCall(name, args = {}) {
  switch (name) {
    case 'db_stats': {
      const chapters = db
        .prepare(
          `SELECT c.id, c.topic_slug, c.title, c.pages, c.word_count,
                  (SELECT COUNT(*) FROM questions q WHERE q.chapter_id = c.id) AS question_count
           FROM chapters c ORDER BY c.id`
        )
        .all()
      const totals = db
        .prepare(
          `SELECT COUNT(*) AS total_questions,
                  SUM(double_points) AS double_point_questions,
                  SUM(CASE WHEN image_path IS NOT NULL THEN 1 ELSE 0 END) AS image_questions,
                  SUM(generated) AS generated_questions
           FROM questions`
        )
        .get()
      const pages = db.prepare('SELECT COUNT(*) AS total_pages FROM manual_sections').get()
      return { ...totals, ...pages, chapters }
    }

    case 'search_manual': {
      const fts = sanitizeFtsQuery(args.query)
      if (!fts) return { error: 'Provide at least one valid search term.' }
      const limit = Math.min(20, Math.max(1, Number(args.limit) || 5))
      const rows = args.chapter
        ? db
            .prepare(
              `SELECT ms.id, ms.chapter_id, c.title AS chapter_title, ms.page_number, ms.heading,
                      substr(ms.content, 1, 900) AS excerpt
               FROM manual_sections_fts fts
               JOIN manual_sections ms ON ms.id = fts.rowid
               JOIN chapters c ON c.id = ms.chapter_id
               WHERE manual_sections_fts MATCH ? AND ms.chapter_id = ?
               ORDER BY bm25(manual_sections_fts)
               LIMIT ?`
            )
            .all(fts, Number(args.chapter), limit)
        : db
            .prepare(
              `SELECT ms.id, ms.chapter_id, c.title AS chapter_title, ms.page_number, ms.heading,
                      substr(ms.content, 1, 900) AS excerpt
               FROM manual_sections_fts fts
               JOIN manual_sections ms ON ms.id = fts.rowid
               JOIN chapters c ON c.id = ms.chapter_id
               WHERE manual_sections_fts MATCH ?
               ORDER BY bm25(manual_sections_fts)
               LIMIT ?`
            )
            .all(fts, limit)
      return { query: args.query, count: rows.length, results: rows }
    }

    case 'get_chapter': {
      const chNum = Number(args.chapter)
      const chapter = db.prepare('SELECT * FROM chapters WHERE id = ?').get(chNum)
      if (!chapter) return { error: `Chapter ${chNum} not found (valid: 1-9).` }
      const offset = Math.max(0, Number(args.page_offset) || 0)
      const limit = Math.min(15, Math.max(1, Number(args.page_limit) || 5))
      const sections = db
        .prepare(
          `SELECT page_number, heading, content
           FROM manual_sections
           WHERE chapter_id = ?
           ORDER BY page_number
           LIMIT ? OFFSET ?`
        )
        .all(chNum, limit, offset)
      const total = db
        .prepare('SELECT COUNT(*) AS n FROM manual_sections WHERE chapter_id = ?')
        .get(chNum)
      return { chapter, total_pages: total.n, offset, sections }
    }

    case 'get_practice_questions': {
      const where = []
      const params = []
      if (args.chapter) {
        where.push('chapter_id = ?')
        params.push(Number(args.chapter))
      }
      if (args.double_points_only) where.push('double_points = 1')
      if (args.with_image_only) where.push('image_path IS NOT NULL')
      const limit = Math.min(35, Math.max(1, Number(args.count) || 5))
      const sql = `SELECT * FROM questions ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY RANDOM() LIMIT ?`
      const rows = db.prepare(sql).all(...params, limit)
      const includeAnswers = Boolean(args.include_answers)
      return {
        count: rows.length,
        questions: rows.map((r) => formatQuestionRow(r, includeAnswers)),
      }
    }

    case 'start_official_mock_exam': {
      const doubles = db
        .prepare(`SELECT * FROM questions WHERE source = 'conaset-2024' AND double_points = 1 ORDER BY RANDOM() LIMIT 3`)
        .all()
      const singles = db
        .prepare(`SELECT * FROM questions WHERE source = 'conaset-2024' AND double_points = 0 ORDER BY RANDOM() LIMIT 32`)
        .all()
      const combined = [...doubles, ...singles].sort(() => Math.random() - 0.5)
      const includeAnswers = Boolean(args.include_answers)
      return {
        rules: {
          total_questions: 35,
          double_point_questions: 3,
          max_score: 38,
          pass_score: 33,
          time_limit_minutes: 45,
        },
        questions: combined.map((r) => formatQuestionRow(r, includeAnswers)),
      }
    }

    case 'explain_question': {
      const row = db.prepare('SELECT * FROM questions WHERE id = ?').get(String(args.question_id || ''))
      if (!row) return { error: `Question "${args.question_id}" not found.` }
      const chapter = db.prepare('SELECT id, title, pages FROM chapters WHERE id = ?').get(row.chapter_id)
      const section = row.manual_section_id
        ? db.prepare('SELECT page_number, heading, content FROM manual_sections WHERE id = ?').get(row.manual_section_id)
        : null
      return {
        ...formatQuestionRow(row, true),
        chapterMeta: chapter,
        fullManualPage: section,
      }
    }

    case 'add_generated_question': {
      const chapterId = TOPIC_TO_CHAPTER[args.topic_slug]
      if (!chapterId) return { error: `Invalid topic_slug: ${args.topic_slug}` }
      const options = Array.isArray(args.options) ? args.options.map((o) => String(o).trim()).filter(Boolean) : []
      if (options.length < 3 || options.length > 5) {
        return { error: 'options must contain 3 to 5 non-empty strings.' }
      }
      const correctIndices = Array.isArray(args.correct_indices)
        ? args.correct_indices.map(Number).filter((n) => Number.isInteger(n) && n >= 0 && n < options.length)
        : []
      if (correctIndices.length === 0) {
        return { error: 'correct_indices must contain at least one valid index.' }
      }
      const id = `cl-b-gen-${Date.now().toString(36)}`
      const sec = db
        .prepare('SELECT id, content FROM manual_sections WHERE page_number = ? LIMIT 1')
        .get(Number(args.manual_page))
      const excerpt =
        args.manual_excerpt ||
        (sec ? String(sec.content).replace(/\s+/g, ' ').slice(0, 260) + '…' : null)

      const insert = db.prepare(
        `INSERT INTO questions (
          id, source, topic_slug, chapter_id, prompt, options_json, correct_indices_json,
          multi_select, double_points, image_path, explanation, manual_section_id,
          manual_page, manual_excerpt, generated
        ) VALUES (?, 'generated', ?, ?, ?, ?, ?, ?, ?, NULL, ?, ?, ?, ?, 1)`
      )
      const info = insert.run(
        id,
        args.topic_slug,
        chapterId,
        String(args.prompt).trim(),
        JSON.stringify(options),
        JSON.stringify(correctIndices),
        correctIndices.length > 1 ? 1 : 0,
        args.double_points ? 1 : 0,
        String(args.explanation).trim(),
        sec ? sec.id : null,
        Number(args.manual_page),
        excerpt
      )
      db.prepare(
        'INSERT INTO questions_fts(rowid, prompt, options_text, explanation) VALUES (?, ?, ?, ?)'
      ).run(info.lastInsertRowid, String(args.prompt).trim(), JSON.stringify(options), String(args.explanation).trim())

      return {
        inserted: true,
        id,
        chapter: chapterId,
        note: 'Run `npm run data:export` to include this question in the static web app JSON.',
      }
    }

    default:
      throw new Error(`Unknown tool: ${name}`)
  }
}

function send(msg) {
  process.stdout.write(JSON.stringify(msg) + '\n')
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity })

rl.on('line', (line) => {
  const trimmed = line.trim()
  if (!trimmed) return
  let req
  try {
    req = JSON.parse(trimmed)
  } catch {
    send({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } })
    return
  }

  const { id, method, params } = req
  // Notifications have no id
  if (id === undefined || id === null) return

  try {
    if (method === 'initialize') {
      send({
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: PROTOCOL_VERSION,
          capabilities: { tools: {} },
          serverInfo: SERVER_INFO,
        },
      })
    } else if (method === 'ping') {
      send({ jsonrpc: '2.0', id, result: {} })
    } else if (method === 'tools/list') {
      send({ jsonrpc: '2.0', id, result: { tools: TOOLS } })
    } else if (method === 'tools/call') {
      const result = handleToolCall(params?.name, params?.arguments)
      send({
        jsonrpc: '2.0',
        id,
        result: {
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        },
      })
    } else {
      send({
        jsonrpc: '2.0',
        id,
        error: { code: -32601, message: `Method not found: ${method}` },
      })
    }
  } catch (err) {
    send({
      jsonrpc: '2.0',
      id,
      error: { code: -32603, message: err instanceof Error ? err.message : String(err) },
    })
  }
})
