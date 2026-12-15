import { Fragment, useLayoutEffect, useMemo, useRef, useState } from 'react'
import {
  Alert,
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  cn,
  EmptyState,
  Icon,
  Input,
  Page,
  Switch,
} from '@teaspoonlabs/protocol-apds'
import { ReadingProgress } from './ReadingProgress'
import { ChapterPath } from './ChapterPath'
import {
  CHECKPOINT_SIZE,
  findLessonForTargetPage,
  getGuidedPasses,
  getNextPathStep,
  isChapterBossUnlocked,
  isChapterUnlocked,
  isLessonUnlocked,
} from '@/lib/learning-path'
import rawLessons from '@/data/lessons.json'
import { TOPICS } from '@/data/topics'
import type { ExamConfig, StudyChapter, StudyLesson } from '@/types/exam'

const STUDY_CHAPTERS = rawLessons as StudyChapter[]
export const TOTAL_LESSONS = STUDY_CHAPTERS.reduce((sum, ch) => sum + ch.lessons.length, 0)

export interface ManualViewProps {
  chapter?: number
  targetPage?: number | null
  readLessons: Record<string, boolean>
  passedChapters: Record<number, boolean>
  onMarkLessonRead: (lessonId: string) => void
  onLaunchExam: (config: ExamConfig) => void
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
  const lines = block
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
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
          const lines = block
            .split('\n')
            .map((l) => l.trim())
            .filter(Boolean)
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
              <Icon name={isExamKey ? 'bolt' : isWarning ? 'warning' : 'info'} size={18} className="mt-0.5 shrink-0" />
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
  onLaunchExam,
}: ManualViewProps) {
  const [search, setSearch] = useState('')
  const [freeMode, setFreeMode] = useState(false)
  const [visibleChapter, setVisibleChapter] = useState(1)
  const sideRef = useRef<HTMLElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const passes = getGuidedPasses(STUDY_CHAPTERS, readLessons, passedChapters)
  const next = getNextPathStep(STUDY_CHAPTERS, readLessons, passedChapters)
  const resume = next.kind === 'complete' ? STUDY_CHAPTERS.at(-1)! : next.chapter
  const [view, setView] = useState(() => {
    if (targetPage) return { ...findLessonForTargetPage(STUDY_CHAPTERS, chapter ?? 1, targetPage), highlight: '' }
    const requested = STUDY_CHAPTERS.find((ch) => ch.chapter === chapter)
    return { chapter: requested ?? resume, lessonIndex: -1, highlight: '' }
  })
  const { chapter: current, lessonIndex: lessonIdx } = view
  const activeLesson = current.lessons[lessonIdx]
  const unlocked = isChapterUnlocked(current.chapter, passes, freeMode)
  const canRead = isLessonUnlocked(current, lessonIdx, readLessons, passes, freeMode)
  const open = (ch: StudyChapter, index = -1) => {
    setView({ chapter: ch, lessonIndex: index, highlight: search.trim() })
    setSearch('')
  }

  const searching = search.trim().length >= 2
  useLayoutEffect(() => {
    const container = scrollRef.current
    if (!container) return
    container.scrollTop = 0
    if (activeLesson && !searching) {
      sideRef.current?.querySelector('[aria-current="location"]')?.scrollIntoView({ block: 'center' })
      return
    }
    if (searching) return
    const sections = Array.from(container.querySelectorAll<HTMLElement>('[data-chapter]'))
    const section = sections.find((el) => Number(el.dataset.chapter) === current.chapter)
    if (current.chapter !== 1) section?.scrollIntoView({ block: 'start' })
    const step = section?.querySelector<HTMLElement>('ol button[aria-current="step"]')
    if (step && step.getBoundingClientRect().bottom > container.getBoundingClientRect().bottom) {
      step.scrollIntoView({ block: 'center' })
    }
    function updateChapter() {
      const top = container!.getBoundingClientRect().top + 120
      const visible = sections.filter((el) => el.getBoundingClientRect().top <= top).pop()
      setVisibleChapter(Number(visible?.dataset.chapter ?? 1))
    }
    updateChapter()
    container.addEventListener('scroll', updateChapter, { passive: true })
    return () => container.removeEventListener('scroll', updateChapter)
  }, [view, searching, current, activeLesson])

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

  const totalRead = STUDY_CHAPTERS.reduce((sum, ch) => sum + ch.lessons.filter((l) => readLessons[l.id]).length, 0)

  const reading = Boolean(activeLesson && !searchResults)
  const previousChapter = STUDY_CHAPTERS[current.chapter - 2]
  const nextChapter = STUDY_CHAPTERS[current.chapter]
  const last = lessonIdx === current.lessons.length - 1
  const passed = passes[current.chapter]
  function resumePath() {
    if (next.kind === 'lesson') open(next.chapter, next.lessonIndex)
    else if (next.kind === 'boss-quiz') launchChapterQuiz(next.chapter)
    else open(resume)
  }

  function previousLesson() {
    if (lessonIdx > 0) open(current, lessonIdx - 1)
    else if (previousChapter) open(previousChapter, previousChapter.lessons.length - 1)
  }
  function advance() {
    if (!last) open(current, lessonIdx + 1)
    else if (!passed) launchChapterQuiz(current)
    else if (nextChapter) open(nextChapter, 0)
    else open(current)
  }

  function launchChapterQuiz(current: StudyChapter) {
    if (!isChapterBossUnlocked(current, readLessons, passes, freeMode)) return
    const credit = isChapterBossUnlocked(current, readLessons, passes, false)
    onLaunchExam({
      mode: 'practice',
      topic: current.topic,
      filter: 'ai-generated',
      count: CHECKPOINT_SIZE,
      title: `${credit ? 'Control' : 'Práctica libre'} Cap. ${current.chapter} · ${current.title}`,
      chapterCheck: credit ? current.chapter : undefined,
    })
  }

  return (
    <>
      <Page.Header inset="px-4">
        <Page.Leading>
          <Page.Title>Teoría</Page.Title>
          <Badge variant="tonal">
            {totalRead}/{TOTAL_LESSONS}
          </Badge>
        </Page.Leading>
        <Page.Actions>
          {!activeLesson && (
            <Button variant="tonal" size="sm" className="min-h-[44px]" onClick={resumePath}>
              <Icon name="route" size={15} /> {next.kind === 'complete' ? 'Meta' : 'Retomar'}
            </Button>
          )}
          <label className="flex min-h-[44px] cursor-pointer items-center gap-2 text-xs text-on-surface-variant">
            Modo libre
            <Switch checked={freeMode} onCheckedChange={setFreeMode} />
          </label>
        </Page.Actions>
      </Page.Header>
      <div className={cn('mx-auto flex min-h-0 w-full flex-1', reading && 'max-w-[1260px]')}>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="relative flex min-h-0 flex-1 flex-col">
            {reading && (
              <ReadingProgress
                key={activeLesson.id}
                viewport={scrollRef}
                onRead={canRead && !readLessons[activeLesson.id] ? () => onMarkLessonRead(activeLesson.id) : undefined}
              />
            )}
            <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto" tabIndex={reading ? 0 : undefined}>
              <Page.Body inset="none" className={cn('p-4 sm:p-6', reading && 'sm:pl-8')}>
                <Page.Center className="max-w-5xl space-y-4">
                  <div className="mx-auto max-w-3xl">
                    <Input
                      type="search"
                      aria-label="Buscar en el manual"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Buscar en el manual…"
                    />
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
                                <Button variant="tonal" size="sm" onClick={() => open(ch, lessonIndex)}>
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
                  ) : activeLesson ? (
                    <article className="mx-auto max-w-3xl space-y-4">
                      {!canRead && (
                        <Alert variant="info" title="Solo consulta">
                          Puedes leer esta referencia. Para registrar tu avance, sigue la ruta o activa el modo libre.
                        </Alert>
                      )}
                      <Card variant="elevated">
                        <CardHeader className="space-y-3 border-b border-outline-variant/50">
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge variant="tonal">
                              Cap. {current.chapter} · Lección {lessonIdx + 1}/{current.lessons.length}
                            </Badge>
                            <Badge variant="surface">
                              Pág. {activeLesson.pages} · {activeLesson.readMinutes} min
                            </Badge>
                            {readLessons[activeLesson.id] && <Badge variant="success">Leída</Badge>}
                          </div>
                          <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">{activeLesson.title}</h1>
                        </CardHeader>
                        <CardContent className="pt-5">
                          <NotionMarkdown content={activeLesson.markdown} highlight={view.highlight} />
                        </CardContent>
                      </Card>
                      <div role="status" className="min-h-5 text-center text-sm font-semibold text-path-done">
                        {canRead && readLessons[activeLesson.id] && (
                          last && !passed
                            ? 'Leída · Control disponible'
                            : last && !nextChapter ? 'Leída · Fin del manual' : 'Leída · Siguiente lección disponible'
                        )}
                      </div>
                      <p className="text-center text-xs text-on-surface-muted">
                        Apuntes del Libro para la Conducción en Chile · Clase B · CONASET, julio de 2024
                      </p>
                    </article>
                  ) : (
                    <div className="grid items-start gap-2 lg:gap-5 lg:grid-cols-[17rem_minmax(0,1fr)]">
                      <nav
                        aria-label="Capítulos"
                        className="sticky top-0 z-10 flex min-w-0 gap-1 overflow-x-auto bg-surface py-1 lg:top-4 lg:grid lg:grid-cols-1"
                      >
                        {TOPICS.map((topic, i) => {
                          const ch = STUDY_CHAPTERS[i]!
                          const locked = !isChapterUnlocked(ch.chapter, passes, freeMode)
                          const selected = visibleChapter === ch.chapter
                          return (
                            <button
                              key={ch.chapter}
                              type="button"
                              onClick={() => open(ch)}
                              aria-current={selected ? 'step' : undefined}
                              aria-label={`Capítulo ${ch.chapter}, ${ch.title}${locked ? ', bloqueado' : passes[ch.chapter] ? ', aprobado' : ''}`}
                              className={cn(
                                'flex min-h-[44px] min-w-[44px] flex-1 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl text-sm font-medium lg:flex-row lg:justify-start lg:gap-3 lg:px-3 lg:py-3',
                                selected
                                  ? 'bg-primary-container text-on-primary-container'
                                  : 'text-on-surface-variant hover:bg-surface-container-high'
                              )}
                            >
                              <span className="font-mono text-xs">{ch.chapter}</span>
                              <span className="hidden flex-1 text-left lg:block">{topic.shortTitle}</span>
                              <Icon
                                name={locked ? 'lock' : passes[ch.chapter] ? 'check_circle' : topic.icon}
                                size={16}
                              />
                            </button>
                          )
                        })}
                      </nav>
                      <div className="min-w-0 space-y-2">
                        {freeMode && (
                          <p className="mb-4 text-sm text-on-surface-variant">
                            Puedes explorar cualquier lección. Los controles solo cuentan si completaste las lecturas y
                            aprobaste los capítulos anteriores.
                          </p>
                        )}
                        {STUDY_CHAPTERS.map((ch, i) => {
                          const chapterRead = ch.lessons.filter((l) => readLessons[l.id]).length
                          const locked = !isChapterUnlocked(ch.chapter, passes, freeMode)
                          if (locked) {
                            return (
                              <section key={ch.chapter} data-chapter={ch.chapter} className="scroll-mt-16 lg:scroll-mt-4">
                                <h2 className="flex items-center gap-3 rounded-xl bg-surface-container px-3 py-3 text-sm text-on-surface-variant">
                                  <Icon name="lock" size={18} />
                                  <span><span className="block text-xs">Capítulo {ch.chapter} · Bloqueado</span>{ch.title}</span>
                                </h2>
                              </section>
                            )
                          }
                          return (
                            <section key={ch.chapter} data-chapter={ch.chapter} className="scroll-mt-16 lg:scroll-mt-4">
                              <div className="relative z-[1] rounded-2xl bg-surface-container px-3 py-2 sm:px-5 sm:py-4">
                                <div className="flex items-center justify-between gap-2 text-xs font-medium">
                                  <span className={cn(
                                    'flex items-center gap-2 uppercase tracking-widest',
                                    passes[ch.chapter] ? 'text-path-done' : 'text-primary-ink'
                                  )}>
                                    <Icon
                                      name={passes[ch.chapter] ? 'check_circle' : TOPICS[i].icon}
                                      size={16}
                                    />
                                    Capítulo {ch.chapter}
                                  </span>
                                  <span>
                                    {chapterRead}/{ch.lessons.length} lecciones
                                  </span>
                                </div>
                                <h2 className="my-1 text-base font-semibold tracking-tight sm:text-2xl">{ch.title}</h2>
                                <div className="h-1.5 overflow-hidden rounded-full bg-outline-variant" aria-hidden="true">
                                  <div className="h-full bg-path-done" style={{ width: `${100 * chapterRead / ch.lessons.length}%` }} />
                                </div>
                              </div>
                              <ChapterPath
                                chapter={ch}
                                readLessons={readLessons}
                                passedChapters={passes}
                                freeMode={freeMode}
                                onLesson={(index) => open(ch, index)}
                                onQuiz={() => launchChapterQuiz(ch)}
                              />
                            </section>
                          )
                        })}
                        {next.kind === 'complete' && (
                          <Alert variant="success" title="¡Ruta completada!">
                            Leíste las {TOTAL_LESSONS} lecciones y aprobaste los 9 controles.
                          </Alert>
                        )}
                      </div>
                    </div>
                  )}
                </Page.Center>
              </Page.Body>
            </div>
          </div>
          {reading && (
            <nav
              aria-label="Navegación de la lección"
              className="flex shrink-0 items-center justify-between gap-1 border-t border-outline-variant/60 bg-surface p-2 sm:p-4"
            >
              <Button
                variant="ghost"
                aria-label="Volver a la ruta"
                onClick={() => open(unlocked ? current : resume)}
                className="min-h-[44px] px-2"
              >
                <Icon name="route" size={18} />
                <span className="hidden sm:inline">Volver a la ruta</span>
                <span className="sm:hidden">Ruta</span>
              </Button>
              {canRead && (
                <div className="flex items-center gap-1 sm:gap-2">
                  <Button
                    variant="surface"
                    aria-label="Lección anterior"
                    disabled={!lessonIdx && !previousChapter}
                    onClick={previousLesson}
                    className="min-h-[44px] min-w-[44px] px-3"
                  >
                    <Icon name="arrow_back" size={18} />
                    <span className="hidden sm:inline">Anterior</span>
                  </Button>
                  <Button
                    variant="filled"
                    onClick={advance}
                    disabled={!readLessons[activeLesson.id]}
                    className="min-h-[44px] px-3 sm:px-5"
                  >
                    {last && !passed ? 'Iniciar control' : last && !nextChapter ? 'Ver ruta' : 'Siguiente lección'}
                    <Icon name={last && !passed ? 'quiz' : 'arrow_forward'} size={17} />
                  </Button>
                </div>
              )}
            </nav>
          )}
        </div>
        {reading && (
          <aside
            aria-label="Ruta de aprendizaje"
            ref={sideRef}
            className="hidden w-[32%] max-w-[390px] shrink-0 overflow-y-auto overscroll-contain border-l border-outline-variant/60 bg-surface-dim px-4 pb-10 lg:block"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between bg-surface-dim py-4 font-semibold">
              Ruta de aprendizaje{' '}
              <Badge variant="tonal">
                {totalRead}/{TOTAL_LESSONS}
              </Badge>
            </div>
            {STUDY_CHAPTERS.map((ch) => (
              <section key={ch.chapter}>
                <h2 className="rounded-xl bg-surface-container p-3 text-sm font-semibold">
                  <span className="mb-1 block text-xs text-primary-ink">Capítulo {ch.chapter}</span>
                  {ch.title}
                </h2>
                <ChapterPath
                  chapter={ch}
                  readLessons={readLessons}
                  passedChapters={passes}
                  selectedLesson={activeLesson.id}
                  freeMode={freeMode}
                  onLesson={(index) => open(ch, index)}
                  onQuiz={() => launchChapterQuiz(ch)}
                />
              </section>
            ))}
          </aside>
        )}
      </div>
    </>
  )
}
