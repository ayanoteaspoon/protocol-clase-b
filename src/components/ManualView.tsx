import { Fragment, useCallback, useEffect, useMemo, useState } from 'react'
import rawManual from '@/data/manual.json'
import { Page } from '@/components/patterns/page'
import { Alert } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { EmptyState } from '@/components/ui/empty-state'
import { Icon } from '@/components/ui/icon'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { QUESTION_COUNTS_BY_TOPIC } from '@/data/question-bank'
import { TOPICS } from '@/data/topics'
import type { ExamConfig, ManualChapter } from '@/types/exam'

const MANUAL_CHAPTERS = rawManual as ManualChapter[]
const TOTAL_MANUAL_PAGES = MANUAL_CHAPTERS.reduce((sum, ch) => sum + ch.sections.length, 0)

export interface ManualViewProps {
  chapter: number
  targetPage?: number | null
  readPages: Record<number, boolean>
  onMarkPageRead: (page: number) => void
  onChapterChange: (chapter: number) => void
  onLaunchExam: (config: ExamConfig) => void
}

function pageImageUrl(page: number): string {
  return `${import.meta.env.BASE_URL}manual-pages/page-${String(page).padStart(3, '0')}.webp`
}

function renderInline(text: string, highlight?: string): React.ReactNode {
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g)
  return tokens.map((tok, i) => {
    if (tok.startsWith('**') && tok.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-on-surface">
          {highlightText(tok.slice(2, -2), highlight)}
        </strong>
      )
    }
    if (tok.startsWith('*') && tok.endsWith('*')) {
      return (
        <em key={i} className="italic text-on-surface">
          {highlightText(tok.slice(1, -1), highlight)}
        </em>
      )
    }
    return <Fragment key={i}>{highlightText(tok, highlight)}</Fragment>
  })
}

function highlightText(text: string, query?: string): React.ReactNode {
  const q = query?.trim()
  if (!q || q.length < 2) return text
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'))
  if (parts.length === 1) return text
  return parts.map((p, i) =>
    p.toLowerCase() === q.toLowerCase() ? (
      <mark key={i} className="rounded bg-primary/25 px-0.5 text-on-surface">
        {p}
      </mark>
    ) : (
      <Fragment key={i}>{p}</Fragment>
    )
  )
}

function MarkdownBlocks({ content, highlight }: { content: string; highlight?: string }) {
  const rawBlocks = content.split(/\n{2,}/)
  const nodes: React.ReactNode[] = []
  let listItems: string[] = []
  let listOrdered = false

  const flushList = (keyBase: number) => {
    if (listItems.length === 0) return
    const items = listItems
    listItems = []
    const ListTag = listOrdered ? 'ol' : 'ul'
    nodes.push(
      <ListTag
        key={`list-${keyBase}`}
        className={
          listOrdered
            ? 'list-decimal space-y-1.5 pl-5 text-[13.5px] leading-relaxed text-on-surface-variant'
            : 'list-disc space-y-1.5 pl-5 text-[13.5px] leading-relaxed text-on-surface-variant'
        }
      >
        {items.map((item, idx) => (
          <li key={idx}>{renderInline(item, highlight)}</li>
        ))}
      </ListTag>
    )
  }

  rawBlocks.forEach((raw, idx) => {
    const block = raw.trim()
    if (!block) return

    if (block.startsWith('- ') || block.startsWith('* ')) {
      if (listItems.length > 0 && listOrdered) flushList(idx)
      listOrdered = false
      for (const line of block.split('\n')) {
        const clean = line.replace(/^[-*]\s+/, '').trim()
        if (clean) listItems.push(clean)
      }
      return
    }

    if (/^\d+\.\s+/.test(block)) {
      if (listItems.length > 0 && !listOrdered) flushList(idx)
      listOrdered = true
      for (const line of block.split('\n')) {
        const clean = line.replace(/^\d+\.\s+/, '').trim()
        if (clean) listItems.push(clean)
      }
      return
    }

    flushList(idx)

    if (block.startsWith('### ')) {
      nodes.push(
        <h4 key={idx} className="pt-1 text-[13.5px] font-semibold tracking-tight text-on-surface">
          {renderInline(block.slice(4), highlight)}
        </h4>
      )
    } else if (block.startsWith('## ')) {
      nodes.push(
        <h3 key={idx} className="pt-1.5 text-[15px] font-semibold tracking-tight text-on-surface">
          {renderInline(block.slice(3), highlight)}
        </h3>
      )
    } else if (block.startsWith('> ')) {
      nodes.push(
        <blockquote
          key={idx}
          className="rounded-r-xl border-l-2 border-primary bg-surface-container-high/80 px-3.5 py-2.5 text-[13px] leading-relaxed text-on-surface-variant"
        >
          {renderInline(block.replace(/^>\s?/gm, ''), highlight)}
        </blockquote>
      )
    } else {
      nodes.push(
        <p key={idx} className="text-[13.5px] leading-relaxed text-on-surface-variant">
          {renderInline(block, highlight)}
        </p>
      )
    }
  })

  flushList(rawBlocks.length)
  return <div className="space-y-3">{nodes}</div>
}

export function ManualView({
  chapter,
  targetPage,
  readPages,
  onMarkPageRead,
  onChapterChange,
  onLaunchExam,
}: ManualViewProps) {
  const [search, setSearch] = useState('')
  const [readerMode, setReaderMode] = useState<'original' | 'text'>('original')
  const current = MANUAL_CHAPTERS.find((c) => c.chapter === chapter) ?? MANUAL_CHAPTERS[0]!

  const [pageIdx, setPageIdx] = useState(0)

  // Jump to exact targetPage or first unread page when chapter / targetPage changes
  useEffect(() => {
    if (targetPage) {
      const found = current.sections.findIndex((s) => s.page === targetPage)
      if (found >= 0) {
        setSearch('')
        setPageIdx(found)
        return
      }
    }
    const firstUnread = current.sections.findIndex((s) => !readPages[s.page])
    setPageIdx(firstUnread >= 0 ? firstUnread : 0)
  }, [chapter, targetPage]) // eslint-disable-line react-hooks/exhaustive-deps

  const activeSection = current.sections[pageIdx] ?? current.sections[0]!
  const isLastPageOfChapter = pageIdx >= current.sections.length - 1

  const goNext = useCallback(() => {
    if (activeSection) onMarkPageRead(activeSection.page)
    if (pageIdx < current.sections.length - 1) {
      setPageIdx((i) => i + 1)
    }
  }, [activeSection, current.sections.length, onMarkPageRead, pageIdx])

  const goPrev = useCallback(() => {
    if (pageIdx > 0) setPageIdx((i) => i - 1)
  }, [pageIdx])

  // Keyboard navigation ← / → in guided page reader
  useEffect(() => {
    if (search.trim().length >= 2) return
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        goNext()
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        goPrev()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [goNext, goPrev, search])

  const searchResults = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (q.length < 2) return null
    const matches: Array<{ chapter: ManualChapter; page: number; heading: string; content: string }> = []
    for (const ch of MANUAL_CHAPTERS) {
      for (const sec of ch.sections) {
        if (sec.content.toLowerCase().includes(q) || sec.heading.toLowerCase().includes(q)) {
          matches.push({ chapter: ch, page: sec.page, heading: sec.heading, content: sec.content })
          if (matches.length >= 25) return matches
        }
      }
    }
    return matches
  }, [search])

  const totalRead = useMemo(() => Object.keys(readPages).length, [readPages])
  const chapterRead = useMemo(
    () => current.sections.filter((s) => readPages[s.page]).length,
    [current.sections, readPages]
  )
  const overallPct = Math.round((totalRead / TOTAL_MANUAL_PAGES) * 100)
  const chapterPct = Math.round((chapterRead / current.sections.length) * 100)
  const topicQuestionCount = QUESTION_COUNTS_BY_TOPIC[current.topic]

  const launchChapterCheck = () => {
    if (activeSection) onMarkPageRead(activeSection.page)
    onLaunchExam({
      mode: 'practice',
      topic: current.topic,
      filter: 'all',
      count: Math.min(8, topicQuestionCount),
      title: `Verificación Cap. ${current.chapter} · ${current.title}`,
    })
  }

  return (
    <>
      <Page.Header>
        <Page.Leading>
          <Page.Title>Aprender la Teoría — Manual CONASET 2024</Page.Title>
          <Badge variant="tonal">
            {totalRead}/{TOTAL_MANUAL_PAGES} págs ({overallPct}%)
          </Badge>
        </Page.Leading>
        <Page.Actions>
          <SegmentedControl
            value={readerMode}
            onChange={setReaderMode}
            options={[
              { value: 'original', label: 'Original 1:1', icon: 'auto_stories' },
              { value: 'text', label: 'Texto', icon: 'article' },
            ]}
          />
          <Button
            variant="filled"
            size="sm"
            disabled={topicQuestionCount === 0}
            onClick={launchChapterCheck}
          >
            <Icon name="quiz" size={16} />
            <span className="hidden sm:inline">Comprobar Cap. {current.chapter}</span>
          </Button>
        </Page.Actions>
      </Page.Header>

      <div className="min-h-0 flex-1 overflow-y-auto">
        <Page.Body inset="p-6">
          <Page.Center className="max-w-5xl space-y-5">
            {/* Search & Chapter progress */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex-1">
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Buscar en el Manual Oficial CONASET 2024 (ej: tacómetro, alcoholemia, 50 km/h, rotonda)…"
                />
              </div>
              {search && (
                <Button variant="ghost" size="sm" onClick={() => setSearch('')}>
                  Limpiar
                </Button>
              )}
            </div>

            {!searchResults && (
              <>
                {/* Chapter selector pills with completion indicator */}
                <div className="flex flex-wrap gap-1.5">
                  {TOPICS.map((t) => {
                    const chData = MANUAL_CHAPTERS.find((c) => c.chapter === t.chapter)
                    const chDone = chData ? chData.sections.every((s) => readPages[s.page]) : false
                    return (
                      <Button
                        key={t.chapter}
                        variant={t.chapter === current.chapter ? 'tonal' : 'surface'}
                        size="sm"
                        onClick={() => onChapterChange(t.chapter)}
                      >
                        <Icon name={chDone ? 'check_circle' : t.icon} size={14} />
                        <span>
                          {t.chapter}. {t.shortTitle}
                        </span>
                      </Button>
                    )
                  })}
                </div>

                {/* Chapter Header + Progress */}
                <Card variant="tonal">
                  <CardHeader className="pb-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <Badge variant="tonal">CAPÍTULO {current.chapter}</Badge>
                          <Badge variant="surface">
                            Pág. {activeSection.page} ({pageIdx + 1} de {current.sections.length})
                          </Badge>
                          {readPages[activeSection.page] && <Badge variant="success">Leída</Badge>}
                        </div>
                        <CardTitle className="pt-1.5 text-lg">{current.title}</CardTitle>
                      </div>
                      <span className="font-mono text-xs text-on-surface-variant">
                        Capítulo: {chapterRead}/{current.sections.length} ({chapterPct}%)
                      </span>
                    </div>
                    <Progress value={chapterPct} className="mt-2" />
                  </CardHeader>
                </Card>

                {/* Main Page Reader Card */}
                <Card variant="elevated" className="overflow-hidden">
                  <CardContent className="p-4 sm:p-6">
                    {readerMode === 'original' ? (
                      <div className="flex flex-col items-center gap-4">
                        <img
                          key={activeSection.page}
                          src={pageImageUrl(activeSection.page)}
                          alt={`Libro para la Conducción en Chile — Capítulo ${current.chapter}, página ${activeSection.page}`}
                          className="w-full max-w-[780px] rounded-xl border border-outline-variant bg-white shadow-md"
                        />
                        <p className="text-center text-[11.5px] text-on-surface-muted">
                          Reproducción autorizada por CONASET (Julio 2024) ·{' '}
                          <em>Libro para la Conducción en Chile — Licencia Clase B</em>, pág. {activeSection.page}.
                        </p>
                      </div>
                    ) : (
                      <div className="mx-auto max-w-3xl space-y-3">
                        <h3 className="text-base font-semibold text-on-surface">{activeSection.heading}</h3>
                        <MarkdownBlocks content={activeSection.content} />
                      </div>
                    )}
                  </CardContent>

                  {/* Page Footer Navigation */}
                  <CardFooter className="flex flex-wrap items-center justify-between gap-3 border-t border-outline-variant/60 pt-4">
                    <Button variant="surface" size="md" disabled={pageIdx === 0} onClick={goPrev}>
                      <Icon name="arrow_back" size={16} />
                      <span>Página anterior</span>
                    </Button>

                    <span className="hidden font-mono text-[11px] text-on-surface-muted sm:inline">
                      Atajos: ← / → cambiar página
                    </span>

                    {!isLastPageOfChapter ? (
                      <Button variant="filled" size="md" onClick={goNext}>
                        <span>{readPages[activeSection.page] ? 'Siguiente página' : 'Marcar leída y seguir'}</span>
                        <Icon name="arrow_forward" size={16} />
                      </Button>
                    ) : (
                      <div className="flex flex-wrap items-center gap-2">
                        <Button variant="filled" size="md" onClick={launchChapterCheck}>
                          <Icon name="quiz" size={16} />
                          <span>Comprobar Cap. {current.chapter} (8 preg.)</span>
                        </Button>
                        {current.chapter < MANUAL_CHAPTERS.length && (
                          <Button
                            variant="tonal"
                            size="md"
                            onClick={() => {
                              onMarkPageRead(activeSection.page)
                              onChapterChange(current.chapter + 1)
                            }}
                          >
                            <span>Ir al Cap. {current.chapter + 1}</span>
                            <Icon name="arrow_forward" size={16} />
                          </Button>
                        )}
                      </div>
                    )}
                  </CardFooter>
                </Card>

                {/* End-of-chapter reinforcement callout */}
                {isLastPageOfChapter && (
                  <Alert
                    variant="success"
                    title={`¡Terminaste el Capítulo ${current.chapter}: ${current.title}!`}
                  >
                    Pon a prueba lo que acabas de leer con un mini-control de 8 preguntas de este capítulo (con
                    explicación paso a paso) antes de avanzar al siguiente.
                  </Alert>
                )}
              </>
            )}

            {/* Search results */}
            {searchResults &&
              (searchResults.length === 0 ? (
                <EmptyState
                  icon="search_off"
                  title="Sin coincidencias en el manual"
                  description={`No se encontró "${search}" en el Libro para la Conducción en Chile.`}
                />
              ) : (
                <div className="space-y-3">
                  <div className="text-xs font-medium uppercase tracking-wider text-on-surface-muted">
                    {searchResults.length} páginas encontradas — haz clic para abrir la página oficial 1:1
                  </div>
                  {searchResults.map((hit) => (
                    <Card key={`${hit.chapter.chapter}-${hit.page}`} variant="tonal">
                      <CardHeader className="pb-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <Badge variant="tonal">Cap. {hit.chapter.chapter}</Badge>
                            <Badge variant="surface">Pág. {hit.page}</Badge>
                          </div>
                          <Button
                            variant="tonal"
                            size="sm"
                            onClick={() => {
                              onChapterChange(hit.chapter.chapter)
                              const idx = hit.chapter.sections.findIndex((s) => s.page === hit.page)
                              if (idx >= 0) setPageIdx(idx)
                              setSearch('')
                            }}
                          >
                            <Icon name="auto_stories" size={14} />
                            <span>Abrir pág. {hit.page}</span>
                          </Button>
                        </div>
                        <CardTitle className="text-[14px]">{hit.heading}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <MarkdownBlocks
                          content={hit.content.slice(0, 600) + (hit.content.length > 600 ? '…' : '')}
                          highlight={search}
                        />
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ))}
          </Page.Center>
        </Page.Body>
      </div>
    </>
  )
}
