import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  Alert,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  cn,
  EmptyState,
  Icon,
  Input,
  Page,
  Progress,
  Switch,
} from '@teaspoonlabs/protocol-apds'
import rawLessons from '@/data/lessons.json'
import { QUESTION_COUNTS_BY_TOPIC } from '@/data/question-bank'
import { TOPICS } from '@/data/topics'
import type { ExamConfig, StudyChapter, StudyLesson } from '@/types/exam'

const STUDY_CHAPTERS = rawLessons as StudyChapter[]
export const TOTAL_LESSONS = STUDY_CHAPTERS.reduce((sum, ch) => sum + ch.lessons.length, 0)

export interface ManualViewProps {
  chapter: number
  targetPage?: number | null
  readLessons: Record<string, boolean>
  passedChapters: Record<number, boolean>
  onMarkLessonRead: (lessonId: string) => void
  onChapterChange: (chapter: number) => void
  onLaunchExam: (config: ExamConfig) => void
}

function pageInRange(page: number, rangeStr: string): boolean {
  // Matches strings like "50–53", "70, 73–75", "87–89, 96–98"
  for (const part of rangeStr.split(',')) {
    const clean = part.trim()
    const m = clean.match(/^(\d+)\s*[–-]\s*(\d+)$/)
    if (m) {
      const a = Number(m[1])
      const b = Number(m[2])
      if (page >= a && page <= b) return true
    } else if (/^\d+$/.test(clean) && Number(clean) === page) {
      return true
    }
  }
  return false
}

function highlightText(text: string, query?: string): React.ReactNode {
  const q = query?.trim()
  if (!q || q.length < 2) return text
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'))
  if (parts.length === 1) return text
  return parts.map((p, i) =>
    p.toLowerCase() === q.toLowerCase() ? (
      <mark key={i} className="rounded bg-primary/30 px-0.5 text-on-surface">
        {p}
      </mark>
    ) : (
      <Fragment key={i}>{p}</Fragment>
    )
  )
}

function renderInline(text: string, highlight?: string, inheritColor = false): React.ReactNode {
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g)
  return tokens.map((tok, i) => {
    if (tok.startsWith('**') && tok.endsWith('**')) {
      return (
        <strong key={i} className={inheritColor ? 'font-bold' : 'font-semibold text-on-surface'}>
          {highlightText(tok.slice(2, -2), highlight)}
        </strong>
      )
    }
    if (tok.startsWith('*') && tok.endsWith('*')) {
      return (
        <em key={i} className={inheritColor ? 'italic' : 'italic text-on-surface'}>
          {highlightText(tok.slice(1, -1), highlight)}
        </em>
      )
    }
    if (tok.startsWith('`') && tok.endsWith('`')) {
      return (
        <code
          key={i}
          className={
            inheritColor
              ? 'rounded-md bg-black/15 px-1.5 py-0.5 font-mono text-[12px]'
              : 'rounded-md bg-surface-container-highest px-1.5 py-0.5 font-mono text-[12px] text-on-surface'
          }
        >
          {highlightText(tok.slice(1, -1), highlight)}
        </code>
      )
    }
    return <Fragment key={i}>{highlightText(tok, highlight)}</Fragment>
  })
}

function parseTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((c) => c.trim())
}

function isTableBlock(block: string): boolean {
  const lines = block.split('\n').map((l) => l.trim()).filter(Boolean)
  if (lines.length < 2) return false
  return lines[0]!.includes('|') && /^\|?[\s:-]+\|[\s|:-]+$/.test(lines[1]!)
}

/**
 * Full theme-aware Notion-style GFM Markdown renderer:
 * Headings, responsive tables, styled callout boxes, bullet/numbered lists, inline formatting.
 */
function NotionMarkdown({ content, highlight }: { content: string; highlight?: string }) {
  const blocks = content.split(/\n{2,}/)

  return (
    <div className="space-y-4">
      {blocks.map((raw, idx) => {
        const block = raw.trim()
        if (!block) return null

        // Horizontal rule
        if (/^---+$/.test(block)) {
          return <hr key={idx} className="border-outline-variant/60" />
        }

        // GFM Table
        if (isTableBlock(block)) {
          const lines = block.split('\n').map((l) => l.trim()).filter(Boolean)
          const headers = parseTableRow(lines[0]!)
          const rows = lines.slice(2).map(parseTableRow)
          return (
            <div
              key={idx}
              className="overflow-x-auto rounded-2xl border border-outline-variant/70 bg-surface-container/60"
            >
              <table className="w-full min-w-[420px] border-collapse text-left text-[13px]">
                <thead>
                  <tr className="border-b border-outline-variant/70 bg-surface-container-high/80">
                    {headers.map((h, hi) => (
                      <th key={hi} className="px-3.5 py-2.5 font-semibold text-on-surface">
                        {renderInline(h, highlight)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/40">
                  {rows.map((cells, ri) => (
                    <tr key={ri} className="transition-colors hover:bg-surface-container-high/40">
                      {cells.map((cell, ci) => (
                        <td key={ci} className="px-3.5 py-2.5 align-top leading-relaxed text-on-surface-variant">
                          {renderInline(cell, highlight)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        }

        // Headings
        if (block.startsWith('### ')) {
          return (
            <h3 key={idx} className="pt-2 text-[15px] font-semibold tracking-tight text-on-surface">
              {renderInline(block.slice(4), highlight)}
            </h3>
          )
        }
        if (block.startsWith('## ')) {
          return (
            <h2
              key={idx}
              className="border-b border-outline-variant/50 pb-1.5 pt-3 text-[17.5px] font-semibold tracking-tight text-on-surface"
            >
              {renderInline(block.slice(3), highlight)}
            </h2>
          )
        }
        if (block.startsWith('# ')) {
          return (
            <h1 key={idx} className="pt-2 text-xl font-semibold tracking-tight text-on-surface">
              {renderInline(block.slice(2), highlight)}
            </h1>
          )
        }

        // Callouts / Blockquotes
        if (block.startsWith('> ')) {
          const text = block.replace(/^>\s?/gm, '').trim()
          const isExamKey = /^\*\*Clave de examen/i.test(text)
          const isWarning = /^\*\*(Atención|Peligro|Cuidado|Importante)/i.test(text)
          return (
            <div
              key={idx}
              className={cn(
                'flex items-start gap-3 rounded-2xl px-4 py-3 text-[13.5px] leading-relaxed',
                isExamKey
                  ? 'bg-primary-container text-on-primary-container inset-ring inset-ring-primary-container-edge'
                  : isWarning
                    ? 'bg-warning-container text-on-warning-container'
                    : 'border-l-2 border-primary bg-surface-container-high/70 text-on-surface-variant'
              )}
            >
              <Icon
                name={isExamKey ? 'bolt' : isWarning ? 'warning' : 'info'}
                size={18}
                className="mt-0.5 shrink-0"
              />
              <div className="min-w-0 flex-1">{renderInline(text, highlight, isExamKey || isWarning)}</div>
            </div>
          )
        }

        // Unordered list
        const lines = block.split('\n')
        if (lines.every((l) => /^\s*[-*]\s+/.test(l))) {
          return (
            <ul key={idx} className="list-disc space-y-1.5 pl-5 text-[14px] leading-relaxed text-on-surface-variant">
              {lines.map((line, li) => (
                <li key={li}>{renderInline(line.replace(/^\s*[-*]\s+/, '').trim(), highlight)}</li>
              ))}
            </ul>
          )
        }

        // Ordered list
        if (lines.every((l) => /^\s*\d+\.\s+/.test(l))) {
          return (
            <ol key={idx} className="list-decimal space-y-1.5 pl-5 text-[14px] leading-relaxed text-on-surface-variant">
              {lines.map((line, li) => (
                <li key={li}>{renderInline(line.replace(/^\s*\d+\.\s+/, '').trim(), highlight)}</li>
              ))}
            </ol>
          )
        }

        // Paragraph
        return (
          <p key={idx} className="text-[14px] leading-[1.7] text-on-surface-variant">
            {renderInline(block, highlight)}
          </p>
        )
      })}
    </div>
  )
}

export function ManualView({
  chapter,
  targetPage,
  readLessons,
  passedChapters,
  onMarkLessonRead,
  onChapterChange,
  onLaunchExam,
}: ManualViewProps) {
  const [search, setSearch] = useState('')
  const [freeMode, setFreeMode] = useState(false)
  const [lockedNotice, setLockedNotice] = useState<number | null>(null)
  const [mobileOutlineOpen, setMobileOutlineOpen] = useState(false)
  const scrollRef = useRef<HTMLDivElement | null>(null)
  const current = STUDY_CHAPTERS.find((c) => c.chapter === chapter) ?? STUDY_CHAPTERS[0]!
  const [lessonIdx, setLessonIdx] = useState(0)

  const isChapterUnlocked = useCallback(
    (chNum: number) => freeMode || chNum <= 1 || Boolean(passedChapters[chNum - 1]),
    [freeMode, passedChapters]
  )
  const currentChapterPassed = Boolean(passedChapters[current.chapter])

  // Match targetPage or first unread lesson when chapter changes
  useEffect(() => {
    if (targetPage) {
      const hit = current.lessons.findIndex((l) => pageInRange(targetPage, l.pages))
      if (hit >= 0) {
        setSearch('')
        setLessonIdx(hit)
        scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
    }
    const firstUnread = current.lessons.findIndex((l) => !readLessons[l.id])
    setLessonIdx(firstUnread >= 0 ? firstUnread : 0)
    scrollRef.current?.scrollTo({ top: 0 })
  }, [chapter, targetPage]) // eslint-disable-line react-hooks/exhaustive-deps

  const activeLesson = current.lessons[lessonIdx] ?? current.lessons[0]!
  const isLastLesson = lessonIdx >= current.lessons.length - 1

  const goNext = useCallback(() => {
    onMarkLessonRead(activeLesson.id)
    if (lessonIdx < current.lessons.length - 1) {
      setLessonIdx((i) => i + 1)
      scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [activeLesson.id, current.lessons.length, lessonIdx, onMarkLessonRead])

  const goPrev = useCallback(() => {
    if (lessonIdx > 0) {
      setLessonIdx((i) => i - 1)
      scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [lessonIdx])

  const searchResults = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (q.length < 2) return null
    const matches: Array<{ chapter: StudyChapter; lesson: StudyLesson; lessonIndex: number }> = []
    for (const ch of STUDY_CHAPTERS) {
      ch.lessons.forEach((lesson, idx) => {
        if (lesson.title.toLowerCase().includes(q) || lesson.markdown.toLowerCase().includes(q)) {
          matches.push({ chapter: ch, lesson, lessonIndex: idx })
        }
      })
    }
    return matches
  }, [search])

  const totalRead = useMemo(() => Object.keys(readLessons).length, [readLessons])
  const chapterRead = useMemo(
    () => current.lessons.filter((l) => readLessons[l.id]).length,
    [current.lessons, readLessons]
  )
  const overallPct = Math.round((totalRead / TOTAL_LESSONS) * 100)
  const chapterPct = Math.round((chapterRead / current.lessons.length) * 100)
  const topicQuestionCount = QUESTION_COUNTS_BY_TOPIC[current.topic]

  const launchChapterQuiz = () => {
    onMarkLessonRead(activeLesson.id)
    onLaunchExam({
      mode: 'practice',
      topic: current.topic,
      filter: 'all',
      count: Math.min(8, topicQuestionCount),
      title: `Control Cap. ${current.chapter} · ${current.title}`,
      chapterCheck: current.chapter,
    })
  }

  return (
    <>
      <Page.Header inset="px-4">
        <Page.Leading>
          <Page.Title className="truncate">Teoría</Page.Title>
          <Badge variant="tonal">
            {totalRead}/{TOTAL_LESSONS} ({overallPct}%)
          </Badge>
        </Page.Leading>
        <Page.Actions>
          <label className="flex cursor-pointer items-center gap-1.5 text-xs text-on-surface-variant">
            <span className="hidden sm:inline">Modo libre</span>
            <span className="sm:hidden">Libre</span>
            <Switch
              checked={freeMode}
              onCheckedChange={(v) => {
                setFreeMode(v)
                setLockedNotice(null)
              }}
            />
          </label>
          <Button variant="filled" size="sm" disabled={topicQuestionCount === 0} onClick={launchChapterQuiz}>
            <Icon name="quiz" size={16} />
            <span className="hidden sm:inline">Control Cap. {current.chapter}</span>
            <span className="sm:hidden">Quiz Cap. {current.chapter}</span>
          </Button>
        </Page.Actions>
      </Page.Header>

      <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto">
        <Page.Body inset="none" className="p-4 sm:p-6">
          <Page.Center className="max-w-5xl space-y-4 sm:space-y-5">
            {/* Global Manual Search */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex-1">
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Buscar en el Manual CONASET 2024 (ej: Ley Emilia, 50 km/h, SRI, aquaplaning, tacómetro)…"
                />
              </div>
              {search && (
                <Button variant="ghost" size="sm" onClick={() => setSearch('')}>
                  Limpiar
                </Button>
              )}
            </div>

            {searchResults ? (
              searchResults.length === 0 ? (
                <EmptyState
                  icon="search_off"
                  title="Sin coincidencias en los apuntes"
                  description={`No se encontró "${search}" en las 31 lecciones del manual.`}
                />
              ) : (
                <div className="space-y-3">
                  <div className="text-xs font-medium uppercase tracking-wider text-on-surface-muted">
                    {searchResults.length} lecciones encontradas
                  </div>
                  {searchResults.map(({ chapter: ch, lesson, lessonIndex }) => (
                    <Card key={lesson.id} variant="tonal">
                      <CardHeader className="pb-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <Badge variant="tonal">Cap. {ch.chapter}</Badge>
                            <Badge variant="surface">págs. {lesson.pages}</Badge>
                            <Badge variant="surface">{lesson.readMinutes} min</Badge>
                          </div>
                          <Button
                            variant="tonal"
                            size="sm"
                            onClick={() => {
                              onChapterChange(ch.chapter)
                              setLessonIdx(lessonIndex)
                              setSearch('')
                              scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
                            }}
                          >
                            Abrir lección
                          </Button>
                        </div>
                        <CardTitle className="text-[15px]">{lesson.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="text-[13px] text-on-surface-variant">
                        {ch.title} — {ch.summary}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )
            ) : (
              <>
                {/* Chapter Pills: horizontal swipe strip on mobile, wrap on desktop */}
                <div className="-mx-4 flex gap-1.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0 lg:flex-wrap lg:overflow-visible">
                  {TOPICS.map((t) => {
                    const unlocked = isChapterUnlocked(t.chapter)
                    const passed = Boolean(passedChapters[t.chapter])
                    return (
                      <Button
                        key={t.chapter}
                        variant={t.chapter === current.chapter ? 'tonal' : 'surface'}
                        size="sm"
                        className={cn('shrink-0', !unlocked && 'opacity-55')}
                        onClick={() => {
                          if (!unlocked) {
                            setLockedNotice(t.chapter)
                            return
                          }
                          setLockedNotice(null)
                          onChapterChange(t.chapter)
                          setMobileOutlineOpen(false)
                        }}
                      >
                        <Icon name={passed ? 'check_circle' : !unlocked ? 'lock' : t.icon} size={14} />
                        <span>
                          {t.chapter}. {t.shortTitle}
                        </span>
                      </Button>
                    )
                  })}
                </div>

                {lockedNotice !== null && (
                  <Alert
                    variant="warning"
                    title={`Capítulo ${lockedNotice} bloqueado`}
                  >
                    Aprueba el control de 8 preguntas del <strong>Capítulo {lockedNotice - 1}</strong> para desbloquear
                    el Capítulo {lockedNotice} (o activa <strong>Modo libre</strong> arriba para saltar).
                  </Alert>
                )}

                {/* Mobile Collapsible Chapter Outline Toggle */}
                <div className="lg:hidden">
                  <Button
                    variant="surface"
                    size="md"
                    className="w-full justify-between"
                    onClick={() => setMobileOutlineOpen((o) => !o)}
                  >
                    <span className="flex min-w-0 items-center gap-2 truncate">
                      <Icon name="list" size={17} />
                      <span className="truncate">
                        Cap. {current.chapter}: Lección {lessonIdx + 1}/{current.lessons.length} ({chapterPct}%)
                      </span>
                    </span>
                    <Icon name={mobileOutlineOpen ? 'expand_less' : 'expand_more'} size={18} />
                  </Button>
                </div>

                {/* Responsive Notion Layout: Lesson Outline + Rich Reader */}
                <div className="grid gap-5 lg:grid-cols-[260px_1fr] lg:gap-6">
                  {/* Lesson Outline (collapsible on mobile, always visible on desktop) */}
                  <aside className={cn('space-y-3', !mobileOutlineOpen && 'hidden lg:block')}>
                    <Card variant="tonal">
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between gap-2">
                          <Badge variant="tonal">CAP. {current.chapter}</Badge>
                          <span className="font-mono text-xs text-on-surface-muted">
                            {chapterRead}/{current.lessons.length}
                          </span>
                        </div>
                        <CardTitle className="pt-1 text-[15px]">{current.title}</CardTitle>
                        <CardDescription className="text-[12px]">{current.summary}</CardDescription>
                        <Progress value={chapterPct} className="mt-2" />
                      </CardHeader>
                      <CardContent className="space-y-1.5 pt-0">
                        {current.lessons.map((lesson, idx) => {
                          const isActive = idx === lessonIdx
                          const done = Boolean(readLessons[lesson.id])
                          return (
                            <button
                              key={lesson.id}
                              type="button"
                              onClick={() => {
                                setLessonIdx(idx)
                                setMobileOutlineOpen(false)
                                scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
                              }}
                              className={cn(
                                'flex w-full cursor-pointer items-start gap-2.5 rounded-xl px-3 py-2 text-left text-[12.5px] transition-colors',
                                isActive
                                  ? 'bg-primary-container text-on-primary-container font-medium'
                                  : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                              )}
                            >
                              <Icon
                                name={done ? 'check_circle' : isActive ? 'auto_stories' : 'article'}
                                size={16}
                                className={cn('mt-0.5 shrink-0', done && !isActive && 'text-tertiary')}
                              />
                              <span className="min-w-0 flex-1">
                                <span className="block leading-snug">{lesson.title}</span>
                                <span className="mt-0.5 block font-mono text-[10.5px] opacity-75">
                                  p. {lesson.pages} · {lesson.readMinutes} min
                                </span>
                              </span>
                            </button>
                          )
                        })}
                      </CardContent>
                    </Card>
                  </aside>

                  {/* Main Notion-Style Lesson Card */}
                  <div className="min-w-0 space-y-4">
                    <Card variant="elevated">
                      <CardHeader className="space-y-2 border-b border-outline-variant/50 pb-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <Badge variant="surface">
                              Lección {lessonIdx + 1} de {current.lessons.length}
                            </Badge>
                            <Badge variant="surface">Manual CONASET p. {activeLesson.pages}</Badge>
                            <Badge variant="surface">~{activeLesson.readMinutes} min lectura</Badge>
                            {readLessons[activeLesson.id] && <Badge variant="success">Leída</Badge>}
                          </div>
                        </div>
                        <h1 className="text-xl font-semibold tracking-tight text-on-surface sm:text-2xl">
                          {activeLesson.title}
                        </h1>
                      </CardHeader>

                      <CardContent className="pt-5">
                        <NotionMarkdown content={activeLesson.markdown} />
                      </CardContent>

                      <CardFooter className="flex flex-wrap items-center justify-between gap-3 border-t border-outline-variant/50 pt-4">
                        <Button variant="surface" size="md" disabled={lessonIdx === 0} onClick={goPrev}>
                          <Icon name="arrow_back" size={16} />
                          <span>Anterior</span>
                        </Button>

                        {!isLastLesson ? (
                          <Button variant="filled" size="md" onClick={goNext}>
                            <span>{readLessons[activeLesson.id] ? 'Siguiente lección' : 'Marcar leída y seguir'}</span>
                            <Icon name="arrow_forward" size={16} />
                          </Button>
                        ) : (
                          <div className="flex flex-wrap items-center gap-2">
                            {currentChapterPassed || freeMode ? (
                              <>
                                <Button variant="surface" size="md" onClick={launchChapterQuiz}>
                                  <Icon name="quiz" size={16} />
                                  <span>Repetir Control Cap. {current.chapter}</span>
                                </Button>
                                {current.chapter < STUDY_CHAPTERS.length && (
                                  <Button
                                    variant="filled"
                                    size="md"
                                    onClick={() => {
                                      onMarkLessonRead(activeLesson.id)
                                      onChapterChange(current.chapter + 1)
                                    }}
                                  >
                                    <span>Siguiente: Cap. {current.chapter + 1}</span>
                                    <Icon name="arrow_forward" size={16} />
                                  </Button>
                                )}
                              </>
                            ) : (
                              <Button variant="filled" size="md" onClick={launchChapterQuiz}>
                                <Icon name="quiz" size={16} />
                                <span>
                                  {current.chapter < STUDY_CHAPTERS.length
                                    ? `Rendir Control Cap. ${current.chapter} para desbloquear Cap. ${current.chapter + 1}`
                                    : `Rendir Control Final Cap. ${current.chapter} (8 preg.)`}
                                </span>
                              </Button>
                            )}
                          </div>
                        )}
                      </CardFooter>
                    </Card>

                    {isLastLesson && (
                      <Alert
                        variant={currentChapterPassed ? 'success' : 'info'}
                        title={
                          currentChapterPassed
                            ? `¡Capítulo ${current.chapter} superado!`
                            : `Última lección del Capítulo ${current.chapter} — Control requerido`
                        }
                      >
                        {currentChapterPassed
                          ? `Ya aprobaste el control del Capítulo ${current.chapter}. Puedes avanzar al siguiente capítulo cuando quieras.`
                          : `Aprueba el mini-control de 8 preguntas del Capítulo ${current.chapter} para desbloquear el Capítulo ${current.chapter + 1} y validar lo que leíste.`}
                      </Alert>
                    )}

                    <p className="text-center text-[11.5px] text-on-surface-muted">
                      Apuntes transcritos del <em>Libro para la Conducción en Chile — Licencia Clase B</em> (CONASET,
                      julio 2024). Reproducción autorizada por CONASET.
                    </p>
                  </div>
                </div>
              </>
            )}
          </Page.Center>
        </Page.Body>
      </div>
    </>
  )
}
