import { optionLabel } from '@/lib/answer-options'
import { useMemo, useState } from 'react'
import {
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
  ToggleGroup,
} from '@teaspoonlabs/protocol-apds'
import { AI_GENERATED_COUNT, IMAGE_QUESTION_COUNT, QUESTIONS, SIGN_QUESTION_COUNT } from '@/data/question-bank'
import { TOPIC_MAP } from '@/data/topics'
import type { ExamConfig, PracticeFilter, TopicSlug, UserProgress } from '@/types/exam'

export interface QuestionBankViewProps {
  topic: TopicSlug | 'all'
  onTopicChange: (topic: TopicSlug | 'all') => void
  progress: UserProgress
  onToggleBookmark: (questionId: string) => void
  onLaunchExam: (config: ExamConfig) => void
  onOpenManual: (chapter: number, page?: number | null) => void
}

const PAGE_SIZE = 20

export function QuestionBankView({
  topic,
  onTopicChange,
  progress,
  onToggleBookmark,
  onLaunchExam,
  onOpenManual,
}: QuestionBankViewProps) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<PracticeFilter>('all')
  const [mode, setMode] = useState<'quiz' | 'solutions'>('quiz')
  const quizMode = mode === 'quiz'
  const [revealed, setRevealed] = useState<Record<string, boolean>>({})
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const filtered = useMemo(() => {
    const qLower = query.trim().toLowerCase()
    return QUESTIONS.filter((q) => {
      if (topic !== 'all' && q.topic !== topic) return false
      if (filter === 'double-points' && !q.doublePoints) return false
      if (filter === 'signs' && q.visualKind !== 'sign') return false
      if (filter === 'images' && !q.image) return false
      if (filter === 'ai-generated' && q.source !== 'generated') return false
      if (filter === 'bookmarked' && !progress.bookmarks[q.id]) return false
      if (filter === 'missed') {
        const stat = progress.questions[q.id]
        if (!stat || (stat.lastCorrect && stat.correct === stat.attempts)) return false
      }
      if (qLower) {
        const inPrompt = q.prompt.toLowerCase().includes(qLower)
        const inOpts = q.options.some((o) => o.toLowerCase().includes(qLower))
        if (!inPrompt && !inOpts) return false
      }
      return true
    })
  }, [filter, progress.bookmarks, progress.questions, query, topic])

  const shown = filtered.slice(0, visibleCount)
  const topicLabel =
    topic === 'all' ? 'Todas las preguntas' : `Cap. ${TOPIC_MAP[topic].chapter} · ${TOPIC_MAP[topic].shortTitle}`

  return (
    <>
      <Page.Header inset="px-4">
        <Page.Leading>
          <Page.Title>Banco</Page.Title>
          <Badge variant="tonal">{filtered.length}</Badge>
        </Page.Leading>
        <Page.Actions>
          <Button
            variant="filled"
            size="sm"
            disabled={filtered.length === 0}
            onClick={() =>
              onLaunchExam({
                mode: 'practice',
                topic,
                filter,
                count: Math.min(20, filtered.length),
                title: `Práctica · ${topicLabel}`,
              })
            }
          >
            <Icon name="play_arrow" size={16} />
            <span className="hidden sm:inline">Practicar filtro</span>
            <span className="sm:hidden">Practicar</span>
          </Button>
        </Page.Actions>
      </Page.Header>

      <div className="min-h-0 flex-1 overflow-y-auto">
        <Page.Body inset="none" className="p-4 sm:p-6">
          <Page.Center className="max-w-5xl space-y-4 sm:space-y-5">
            <ToggleGroup.Root
              type="single"
              value={mode}
              aria-label="Modo del banco"
              className="grid grid-cols-2 rounded-full bg-surface-container p-1 sm:flex sm:w-fit"
              onValueChange={(value) => {
                if (value) setMode(value)
                setRevealed({})
              }}
            >
              <ToggleGroup.Item value="quiz">Quiz</ToggleGroup.Item>
              <ToggleGroup.Item value="solutions">Solucionario</ToggleGroup.Item>
            </ToggleGroup.Root>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1">
                <Input
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value)
                    setVisibleCount(PAGE_SIZE)
                  }}
                  placeholder="Buscar por palabra clave (ej: alcohol, adelantamiento, rotonda, 50 km/h)…"
                />
              </div>
              {topic !== 'all' && (
                <Button variant="surface" size="sm" onClick={() => onTopicChange('all')}>
                  <Icon name="close" size={15} />
                  <span>{topicLabel}</span>
                </Button>
              )}
            </div>

            <ToggleGroup.Root
              type="single"
              value={filter}
              onValueChange={(next) => {
                if (next) {
                  setFilter(next)
                  setVisibleCount(PAGE_SIZE)
                }
              }}
              aria-label="Filtrar banco de preguntas"
            >
              <ToggleGroup.Item value="all">Todas</ToggleGroup.Item>
              <ToggleGroup.Item value="double-points">Doble Puntaje ×2</ToggleGroup.Item>
              <ToggleGroup.Item value="signs">Señales ({SIGN_QUESTION_COUNT})</ToggleGroup.Item>
              <ToggleGroup.Item value="images">Visuales ({IMAGE_QUESTION_COUNT})</ToggleGroup.Item>
              <ToggleGroup.Item value="ai-generated">IA Generadas ({AI_GENERATED_COUNT})</ToggleGroup.Item>
              <ToggleGroup.Item value="missed">Falladas</ToggleGroup.Item>
              <ToggleGroup.Item value="bookmarked">Guardadas</ToggleGroup.Item>
            </ToggleGroup.Root>

            {shown.length === 0 ? (
              <EmptyState
                icon="search_off"
                title="No hay preguntas para este filtro"
                description="Prueba limpiar la búsqueda o cambiar de capítulo."
                action={
                  <Button
                    variant="tonal"
                    size="sm"
                    onClick={() => {
                      setQuery('')
                      setFilter('all')
                      onTopicChange('all')
                    }}
                  >
                    Restablecer filtros
                  </Button>
                }
              />
            ) : (
              <div className="space-y-4">
                {shown.map((q) => {
                  const meta = TOPIC_MAP[q.topic]
                  const stat = progress.questions[q.id]
                  const isBookmarked = Boolean(progress.bookmarks[q.id])
                  const showAnswer = !quizMode || Boolean(revealed[q.id])
                  const correctSet = new Set(q.correctIndices)

                  return (
                    <Card key={q.id} variant="tonal">
                      <CardHeader className="pb-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-mono text-[11px] text-on-surface-muted">{q.id.toUpperCase()}</span>
                            <Badge variant="surface">
                              Cap. {meta.chapter} · {meta.shortTitle}
                            </Badge>
                            {q.doublePoints && <Badge variant="warning">×2 PTS</Badge>}
                            {q.source === 'generated' && (
                              <Badge variant="tonal">
                                <Icon name="auto_awesome" size={12} />
                                <span>IA Generada</span>
                              </Badge>
                            )}
                            {q.multiSelect && <Badge variant="tonal">Múltiple</Badge>}
                            {stat && (
                              <Badge variant={stat.lastCorrect ? 'success' : 'danger'}>
                                {stat.correct}/{stat.attempts} aciertos
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-1">
                            {quizMode && !showAnswer && (
                              <Button
                                variant="surface"
                                size="sm"
                                onClick={() => setRevealed((r) => ({ ...r, [q.id]: true }))}
                              >
                                <Icon name="visibility" size={15} />
                                <span>Ver respuesta</span>
                              </Button>
                            )}
                            <Button
                              variant="ghost"
                              size="icon-sm"
                              onClick={() => onToggleBookmark(q.id)}
                              aria-label="Guardar pregunta"
                            >
                              <Icon
                                name={isBookmarked ? 'bookmark' : 'bookmark_border'}
                                size={17}
                                className={isBookmarked ? 'text-primary-ink' : undefined}
                              />
                            </Button>
                          </div>
                        </div>
                        <CardTitle className="pt-1 text-[14.5px] leading-snug">{q.prompt}</CardTitle>
                      </CardHeader>

                      <CardContent className="space-y-3">
                        {q.image && (
                          <img
                            src={`${import.meta.env.BASE_URL}${q.image.replace(/^\//, '')}`}
                            alt={q.imageAlt ?? 'Imagen de la pregunta'}
                            loading="lazy"
                            className="max-h-48 rounded-xl border border-outline-variant bg-white object-contain p-1.5"
                          />
                        )}

                        <div className="space-y-1.5">
                          {q.options.map((opt, idx) => {
                            const isCorrect = correctSet.has(idx)
                            return (
                              <div
                                key={idx}
                                className={cn(
                                  'flex flex-col gap-1 rounded-xl px-3 py-2 text-[13px]',
                                  showAnswer && isCorrect
                                    ? 'bg-tertiary-container/70 text-on-tertiary-container ring-1 ring-tertiary/40'
                                    : 'bg-surface-container-high/50 text-on-surface-variant'
                                )}
                              >
                                <div className="flex items-start gap-2.5">
                                  <span className="font-mono text-xs font-semibold">{optionLabel(idx)}.</span>
                                  <span className="flex-1">{opt}</span>
                                  {showAnswer && isCorrect && (
                                    <Icon name="check_circle" size={16} className="shrink-0" />
                                  )}
                                </div>
                                {showAnswer && q.optionExplanations?.[idx] && (
                                  <p className="pl-6 text-[12px] leading-snug opacity-85">
                                    {q.optionExplanations[idx]}
                                  </p>
                                )}
                              </div>
                            )
                          })}
                        </div>

                        {showAnswer && (q.explanation || q.manualExcerpt) && (
                          <div className="flex flex-wrap items-start justify-between gap-2 rounded-xl bg-surface-container-high/70 p-3 text-[12px] leading-relaxed text-on-surface-variant">
                            <div className="min-w-0 flex-1 space-y-1">
                              {q.explanation && <p className="font-medium text-on-surface">{q.explanation}</p>}
                              {q.manualExcerpt && (
                                <p>
                                  <strong className="text-on-surface">Referencia de la pregunta (p. {q.manualPage}):</strong>{' '}
                                  {q.manualExcerpt}
                                </p>
                              )}
                            </div>
                            <Button variant="ghost" size="sm" onClick={() => onOpenManual(q.chapter, q.manualPage)}>
                              <Icon name="menu_book" size={14} />
                              <span>Ver pág. {q.manualPage ?? q.chapter}</span>
                            </Button>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  )
                })}

                {visibleCount < filtered.length && (
                  <div className="flex justify-center pt-2">
                    <Button variant="tonal" size="md" onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}>
                      Cargar más ({filtered.length - visibleCount} restantes)
                    </Button>
                  </div>
                )}
              </div>
            )}
          </Page.Center>
        </Page.Body>
      </div>
    </>
  )
}
