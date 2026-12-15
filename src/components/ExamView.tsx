import { QuestionSource } from './QuestionSource'
import { optionLabel, optionShortcut } from '@/lib/answer-options'
import { useCallback, useEffect, useMemo, useState } from 'react'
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
  ConfirmDialog,
  Icon,
  Page,
  Progress,
  SegmentedControl,
  Separator,
  ToggleGroup,
} from '@teaspoonlabs/protocol-apds'
import {
  AI_GENERATED_COUNT,
  DOUBLE_POINT_COUNT,
  IMAGE_QUESTION_COUNT,
  QUESTION_COUNTS_BY_TOPIC,
  QUESTIONS,
  SIGN_QUESTION_COUNT,
} from '@/data/question-bank'
import { TOPIC_MAP, TOPICS } from '@/data/topics'
import {
  computeTopicBreakdown,
  filterPracticeQuestions,
  OFFICIAL_EXAM_QUESTIONS,
  OFFICIAL_MAX_SCORE,
  OFFICIAL_PASS_SCORE,
  questionPoints,
  type ExamAction,
} from '@/lib/exam-engine'
import type { ExamConfig, ExamState, PracticeFilter, TopicSlug, UserProgress } from '@/types/exam'

export interface ExamViewProps {
  exam: ExamState
  dispatch: React.Dispatch<ExamAction>
  progress: UserProgress
  onLaunchExam: (config: ExamConfig) => void
  onToggleBookmark: (questionId: string) => void
  onOpenManual: (chapter?: number, page?: number | null) => void
}

function formatClock(totalSec: number): string {
  const clamped = Math.max(0, totalSec)
  const m = Math.floor(clamped / 60)
  const s = clamped % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export function ExamView({
  exam,
  dispatch,
  progress,
  onLaunchExam,
  onToggleBookmark,
  onOpenManual,
}: ExamViewProps) {
  const [customTopic, setCustomTopic] = useState<TopicSlug | 'all'>('all')
  const [customFilter, setCustomFilter] = useState<PracticeFilter>('all')
  const [customCount, setCustomCount] = useState<'10' | '20' | '35'>('20')
  const [confirmFinishOpen, setConfirmFinishOpen] = useState(false)
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong' | 'flagged'>('all')
  const [nowMs, setNowMs] = useState(() => Date.now())

  // Tick timer only while an exam is active
  useEffect(() => {
    if (exam.phase !== 'active') return
    const id = window.setInterval(() => setNowMs(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [exam.phase])

  const elapsedSec = exam.phase === 'active' ? Math.max(0, Math.floor((nowMs - exam.startedAt) / 1000)) : 0
  const remainingSec =
    exam.phase === 'active' && exam.timeLimitSec !== null
      ? Math.max(0, exam.timeLimitSec - elapsedSec)
      : null

  // Auto-finish if official 45-min countdown hits 0
  useEffect(() => {
    if (exam.phase === 'active' && remainingSec === 0) {
      dispatch({ type: 'FINISH' })
    }
  }, [dispatch, exam.phase, remainingSec])

  const currentQuestion = exam.phase === 'active' ? exam.questions[exam.currentIndex] : undefined
  const currentAnswer =
    exam.phase === 'active' && currentQuestion ? exam.answers[currentQuestion.id] : undefined

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (exam.phase !== 'active' || !currentQuestion) return
      const target = e.target as HTMLElement | null
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return
      }
      if ((e.key === 'Enter' || e.key === ' ') && target?.closest('button, a, summary')) return
      if (e.metaKey || e.ctrlKey || e.altKey) return

      const optionIndex = optionShortcut(e.key, currentQuestion.options.length)
      if (optionIndex !== undefined) {
        e.preventDefault()
        dispatch({ type: 'SELECT_OPTION', optionIndex })
        return
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        dispatch({ type: 'NEXT' })
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        dispatch({ type: 'PREV' })
      } else if (e.key === 'Enter') {
        e.preventDefault()
        if (exam.config.mode === 'practice' && currentQuestion.multiSelect && currentAnswer && !currentAnswer.submitted) {
          dispatch({ type: 'SUBMIT_CURRENT' })
        } else if (exam.currentIndex < exam.questions.length - 1) {
          dispatch({ type: 'NEXT' })
        }
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault()
        dispatch({ type: 'TOGGLE_FLAG' })
      } else if (e.key.toLowerCase() === 'b') {
        e.preventDefault()
        onToggleBookmark(currentQuestion.id)
      }
    },
    [currentAnswer, currentQuestion, dispatch, exam, onToggleBookmark]
  )

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  const hasPracticeQuestions = useMemo(
    () => filterPracticeQuestions(QUESTIONS, { topic: customTopic, filter: customFilter }, progress).length > 0,
    [customTopic, customFilter, progress]
  )
  const missedCount = useMemo(
    () => Object.values(progress.questions).filter((s) => !s.lastCorrect || s.correct < s.attempts).length,
    [progress.questions]
  )
  const bookmarkedCount = useMemo(() => Object.keys(progress.bookmarks).length, [progress.bookmarks])

  // --- PHASE 1: IDLE CONFIGURATOR ---
  if (exam.phase === 'idle') {
    return (
      <>
        <Page.Header>
          <Page.Leading>
              <Page.Title>Simulador de Examen</Page.Title>
            <Badge variant="tonal">CONASET CLASE B</Badge>
          </Page.Leading>
        </Page.Header>

        <div className="min-h-0 flex-1 overflow-y-auto">
          <Page.Body inset="none" className="p-4 sm:p-6">
            <Page.Center className="max-w-5xl space-y-5 sm:space-y-6">
              <div className="grid gap-6 lg:grid-cols-2">
                {/* Official Mode */}
                <Card variant="elevated" className="flex flex-col justify-between">
                  <CardHeader className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="tonal">FORMATO SIMULACRO</Badge>
                      <Badge variant="warning">45 MINUTOS</Badge>
                    </div>
                    <CardTitle className="text-lg">Simulacro Clase B</CardTitle>
                    <CardDescription>
                      Práctica con el formato de puntuación del examen teórico municipal. Los resultados
                      y citas al manual se revelan al finalizar.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2.5 text-[13px] text-on-surface-variant">
                    <div className="flex items-center justify-between rounded-xl bg-surface-container px-3.5 py-2.5">
                      <span>Preguntas totales</span>
                      <span className="font-mono font-semibold text-on-surface">{OFFICIAL_EXAM_QUESTIONS}</span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-surface-container px-3.5 py-2.5">
                      <span>Preguntas de doble puntaje (×2)</span>
                      <span className="font-mono font-semibold text-on-surface">3 preguntas</span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-surface-container px-3.5 py-2.5">
                      <span>Puntaje de aprobación</span>
                      <span className="font-mono font-semibold text-on-surface">
                        {OFFICIAL_PASS_SCORE} / {OFFICIAL_MAX_SCORE} pts
                      </span>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button
                      variant="filled"
                      size="lg"
                      className="w-full"
                      disabled={DOUBLE_POINT_COUNT < 3}
                      onClick={() =>
                        onLaunchExam({
                          mode: 'official',
                          topic: 'all',
                          filter: 'all',
                          count: OFFICIAL_EXAM_QUESTIONS,
                          title: 'Simulacro Clase B',
                        })
                      }
                    >
                      <Icon name="play_arrow" size={18} />
                      <span>{DOUBLE_POINT_COUNT < 3 ? 'Pendiente de revisión normativa' : 'Iniciar Simulacro (35P)'}</span>
                    </Button>
                  </CardFooter>
                </Card>

                {/* Practice Mode */}
                <Card variant="tonal" className="flex flex-col justify-between">
                  <CardHeader className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="surface">MODO PRÁCTICA</Badge>
                      <Badge variant="success">FEEDBACK INMEDIATO</Badge>
                    </div>
                    <CardTitle className="text-lg">Entrenamiento Personalizado</CardTitle>
                    <CardDescription>
                      Sin límite de tiempo. Revisa inmediatamente si acertaste junto con la cita exacta del Manual
                      CONASET.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-1.5">
                      <div className="text-xs font-medium uppercase tracking-wider text-on-surface-muted">Filtro</div>
                      <ToggleGroup.Root
                        type="single"
                        value={customFilter}
                        onValueChange={(next) => {
                          if (next) setCustomFilter(next)
                        }}
                        aria-label="Filtro de preguntas"
                        className="grid grid-cols-2 gap-1.5 sm:grid-cols-3"
                      >
                        <ToggleGroup.Item value="all">Todas</ToggleGroup.Item>
                        <ToggleGroup.Item value="double-points">×2 ({DOUBLE_POINT_COUNT})</ToggleGroup.Item>
                        <ToggleGroup.Item value="signs">Señales ({SIGN_QUESTION_COUNT})</ToggleGroup.Item>
                        <ToggleGroup.Item value="images">Visuales ({IMAGE_QUESTION_COUNT})</ToggleGroup.Item>
                        <ToggleGroup.Item value="ai-generated">IA ({AI_GENERATED_COUNT})</ToggleGroup.Item>
                        <ToggleGroup.Item value="missed">Falladas ({missedCount})</ToggleGroup.Item>
                        <ToggleGroup.Item value="bookmarked">Guardadas ({bookmarkedCount})</ToggleGroup.Item>
                      </ToggleGroup.Root>
                    </div>

                    <div className="space-y-1.5">
                      <div className="text-xs font-medium uppercase tracking-wider text-on-surface-muted">
                        Cantidad de preguntas
                      </div>
                      <SegmentedControl
                        value={customCount}
                        onChange={setCustomCount}
                        options={[
                          { value: '10', label: '10 preg.' },
                          { value: '20', label: '20 preg.' },
                          { value: '35', label: '35 preg.' },
                        ]}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <div className="text-xs font-medium uppercase tracking-wider text-on-surface-muted">
                        Capítulo CONASET
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        <Button
                          variant={customTopic === 'all' ? 'tonal' : 'surface'}
                          size="sm"
                          onClick={() => setCustomTopic('all')}
                        >
                          Todos ({QUESTIONS.length})
                        </Button>
                        {TOPICS.map((t) => (
                          <Button
                            key={t.slug}
                            variant={customTopic === t.slug ? 'tonal' : 'surface'}
                            size="sm"
                            onClick={() => setCustomTopic(t.slug)}
                          >
                            {t.chapter}. {t.shortTitle} ({QUESTION_COUNTS_BY_TOPIC[t.slug]})
                          </Button>
                        ))}
                      </div>
                    </div>
                    <div role="status" className="text-sm text-on-surface-variant empty:hidden">
                      {!hasPracticeQuestions && (
                        customFilter === 'missed' && !missedCount
                          ? 'Aún no tienes preguntas falladas. Elige otro filtro para practicar.'
                          : customFilter === 'bookmarked' && !bookmarkedCount
                            ? 'Aún no tienes preguntas guardadas. Guarda una en el banco o elige otro filtro.'
                            : 'No hay preguntas para esta combinación. Cambia el filtro o el capítulo.'
                      )}
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button
                      disabled={!hasPracticeQuestions}
                      variant="tonal"
                      size="lg"
                      className="w-full"
                      onClick={() => {
                        const topicTitle =
                          customTopic === 'all' ? 'Todos los capítulos' : TOPIC_MAP[customTopic].shortTitle
                        onLaunchExam({
                          mode: 'practice',
                          topic: customTopic,
                          filter: customFilter,
                          count: Number(customCount),
                          title: `Práctica · ${topicTitle}`,
                        })
                      }}
                    >
                      <Icon name="bolt" size={18} />
                      <span>Iniciar Práctica</span>
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </Page.Center>
          </Page.Body>
        </div>
      </>
    )
  }

  // --- PHASE 3: REVIEW SCREEN ---
  if (exam.phase === 'review') {
    const durationSec = Math.max(1, Math.round((exam.finishedAt - exam.startedAt) / 1000))
    const breakdown = computeTopicBreakdown(exam.questions, exam.answers)
    const correctCount = exam.questions.filter((q) => exam.answers[q.id]?.correct).length
    const wrongCount = exam.questions.length - correctCount
    const flaggedCount = exam.questions.filter((q) => exam.flagged[q.id]).length

    const filteredReview = exam.questions.filter((q) => {
      if (reviewFilter === 'wrong') return !exam.answers[q.id]?.correct
      if (reviewFilter === 'flagged') return Boolean(exam.flagged[q.id])
      return true
    })

    return (
      <>
        <Page.Header>
          <Page.Leading>
            <Page.Title className="hidden sm:inline">Resultado del Examen</Page.Title>
            <Badge variant={exam.passed ? 'success' : 'danger'}>
              {exam.passed ? 'APROBADO' : 'REPROBADO'}
            </Badge>
          </Page.Leading>
          <Page.Actions>
            {exam.config.kind === 'final-exam' && (
              <Button
                variant="tonal"
                size="sm"
                className="min-h-11"
                onClick={() => {
                  dispatch({ type: 'RESET' })
                  onOpenManual()
                }}
              >
                <Icon name="route" size={16} />
                <span>Ruta</span>
              </Button>
            )}
            {exam.passed && exam.config.chapterCheck && (
              <Button
                variant="filled"
                size="sm"
                onClick={() => {
                  const nextCh = Math.min(9, exam.config.chapterCheck! + 1)
                  dispatch({ type: 'RESET' })
                  onOpenManual(nextCh)
                }}
              >
                <span>{exam.config.chapterCheck === 9 ? 'Ver ruta' : `Ir al Cap. ${exam.config.chapterCheck + 1}`}</span>
                <Icon name="arrow_forward" size={16} />
              </Button>
            )}
            {exam.config.kind !== 'final-exam' && (
              <Button variant="ghost" size="sm" aria-label="Configurar otro" onClick={() => dispatch({ type: 'RESET' })}>
                <Icon name="tune" className="sm:hidden" size={16} />
                <span className="hidden sm:inline">Configurar otro</span>
              </Button>
            )}
            <Button
              variant={exam.passed && exam.config.chapterCheck ? 'surface' : 'filled'}
              size="sm"
              className="min-h-11"
              onClick={() => onLaunchExam(exam.config)}
            >
              <Icon name="replay" size={16} />
              <span>Repetir</span>
            </Button>
          </Page.Actions>
        </Page.Header>

        <div key="review" className="min-h-0 flex-1 overflow-y-auto">
          <Page.Body inset="none" className="p-4 sm:p-6">
            <Page.Center className="max-w-5xl space-y-5 sm:space-y-6">
              <Alert
                variant={exam.passed ? 'success' : 'danger'}
                title={
                  exam.config.kind === 'final-exam'
                    ? exam.passed
                      ? `¡Curso completado! Simulacro final aprobado: ${exam.score} de ${exam.maxScore} pts (mínimo ${exam.passThreshold})`
                      : `Simulacro final no aprobado — ${exam.score} de ${exam.maxScore} pts (necesitabas ${exam.passThreshold})`
                    : exam.passed
                      ? `¡APROBADO! Obtuviste ${exam.score} de ${exam.maxScore} puntos (mínimo ${exam.passThreshold})`
                      : `REPROBADO — Obtuviste ${exam.score} de ${exam.maxScore} puntos (necesitabas ${exam.passThreshold})`
                }
              >
                {correctCount} de {exam.questions.length} preguntas correctas en {formatClock(durationSec)}.
                {exam.config.kind === 'final-exam'
                  ? wrongCount > 0
                    ? ' Tu avance se conserva. Revisa las respuestas y refuerza los capítulos con errores.'
                    : ' ¡Puntaje perfecto!'
                  : wrongCount > 0
                    ? ` Tus ${wrongCount} preguntas falladas quedaron guardadas automáticamente en "Repasar Falladas".`
                    : ' ¡Puntaje perfecto!'}
              </Alert>

              {/* Topic breakdown */}
              <Card variant="tonal">
                <CardHeader>
                  <CardTitle>Rendimiento por Capítulo</CardTitle>
                  <CardDescription>Ordenado desde tus áreas más débiles a las más fuertes.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-3 sm:grid-cols-2">
                  {breakdown.map((b) => {
                    const meta = TOPIC_MAP[b.topic]
                    const pct = Math.round((b.correct / b.total) * 100)
                    return (
                      <div key={b.topic} className="rounded-2xl bg-surface-container-high/60 p-3">
                        <div className="flex items-center justify-between gap-2 text-[13px]">
                          <span className="truncate font-medium text-on-surface">
                            Cap. {meta.chapter} · {meta.shortTitle}
                          </span>
                          <span className="shrink-0 font-mono text-xs text-on-surface-variant">
                            {b.correct}/{b.total} ({pct}%)
                          </span>
                        </div>
                        <Progress value={pct} className="mt-2" />
                        {b.correct < b.total && (
                          <div className="mt-2 flex justify-end">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                dispatch({ type: 'RESET' })
                                onOpenManual(meta.chapter)
                              }}
                            >
                              <Icon name="menu_book" size={14} />
                              <span>Repasar Cap. {meta.chapter}</span>
                            </Button>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </CardContent>
              </Card>

              {/* Question-by-question review */}
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <h2 className="text-[15px] font-semibold text-on-surface">Revisión Detallada</h2>
                <ToggleGroup.Root
                  type="single"
                  value={reviewFilter}
                  onValueChange={(next) => {
                    if (next) setReviewFilter(next)
                  }}
                  aria-label="Filtrar revisión"
                >
                  <ToggleGroup.Item value="all">Todas ({exam.questions.length})</ToggleGroup.Item>
                  <ToggleGroup.Item value="wrong">Malas ({wrongCount})</ToggleGroup.Item>
                  <ToggleGroup.Item value="flagged">Marcadas ({flaggedCount})</ToggleGroup.Item>
                </ToggleGroup.Root>
              </div>

              <div className="space-y-4">
                {filteredReview.map((q) => {
                  const ans = exam.answers[q.id]
                  const ok = Boolean(ans?.correct)
                  const selectedSet = new Set(ans?.selected ?? [])
                  const correctSet = new Set(q.correctIndices)
                  const topic = TOPIC_MAP[q.topic]
                  const bookmarked = Boolean(progress.bookmarks[q.id])

                  return (
                    <Card key={q.id} variant="outlined">
                      <CardHeader className="pb-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <Badge variant={ok ? 'success' : 'danger'}>{ok ? 'Correcta' : 'Incorrecta'}</Badge>
                            {q.doublePoints && <Badge variant="warning">×2 PTS</Badge>}
                            {q.source === 'generated' && (
                              <Badge variant="tonal">
                                <Icon name="auto_awesome" size={12} />
                                <span>IA Generada</span>
                              </Badge>
                            )}
                            <Badge variant="surface">
                              Cap. {topic.chapter} · {topic.shortTitle}
                            </Badge>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon-sm"
                            onClick={() => onToggleBookmark(q.id)}
                            aria-label="Guardar pregunta"
                          >
                            <Icon
                              name={bookmarked ? 'bookmark' : 'bookmark_border'}
                              size={17}
                              className={bookmarked ? 'text-primary-ink' : undefined}
                            />
                          </Button>
                        </div>
                        <CardTitle className="pt-1 text-[14.5px] leading-snug">{q.prompt}</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        {q.image && (
                          <img
                            src={`${import.meta.env.BASE_URL}${q.image.replace(/^\//, '')}`}
                            alt={q.imageAlt ?? 'Imagen de la pregunta'}
                            className="max-h-48 rounded-xl border border-outline-variant bg-white object-contain p-1.5"
                          />
                        )}
                        <div className="space-y-1.5">
                          {q.options.map((opt, idx) => {
                            const isCorrect = correctSet.has(idx)
                            const isSelected = selectedSet.has(idx)
                            return (
                              <div
                                key={idx}
                                className={cn(
                                  'flex flex-col gap-1 rounded-xl px-3 py-2 text-[13px]',
                                  isCorrect
                                    ? 'bg-tertiary-container/60 text-on-tertiary-container ring-1 ring-tertiary/40'
                                    : isSelected
                                      ? 'bg-danger-container/60 text-on-danger-container ring-1 ring-danger/40'
                                      : 'bg-surface-container text-on-surface-variant'
                                )}
                              >
                                <div className="flex items-start gap-2.5">
                                  <span className="font-mono text-xs font-semibold">{optionLabel(idx)}.</span>
                                  <span className="flex-1">{opt}</span>
                                  {isCorrect && <Icon name="check_circle" size={16} className="shrink-0" />}
                                  {!isCorrect && isSelected && <Icon name="cancel" size={16} className="shrink-0" />}
                                </div>
                                {q.optionExplanations?.[idx] && (
                                  <p className="pl-6 text-[12px] leading-snug opacity-85">
                                    {q.optionExplanations[idx]}
                                  </p>
                                )}
                              </div>
                            )
                          })}
                        </div>

                        {(q.explanation || q.manualExcerpt || q.manualPage) && (
                          <div className="rounded-xl bg-surface-container-high/70 p-3 text-[12.5px] leading-relaxed text-on-surface-variant">
                            {q.explanation && (
                              <p className="mb-1.5 font-medium text-on-surface">{q.explanation}</p>
                            )}
                            <QuestionSource question={q} onOpenManual={onOpenManual} />
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </Page.Center>
          </Page.Body>
        </div>
      </>
    )
  }

  // --- PHASE 2: ACTIVE EXAM ---
  const q = currentQuestion!
  const ans = currentAnswer
  const answeredCount = Object.values(exam.answers).filter((answer) => answer.selected.length > 0).length
  const showFeedback = exam.config.mode === 'practice' && Boolean(ans?.submitted)
  const selectedSet = new Set(ans?.selected ?? [])
  const correctSet = new Set(q.correctIndices)
  const topicMeta = TOPIC_MAP[q.topic]
  const isFlagged = Boolean(exam.flagged[q.id])
  const isBookmarked = Boolean(progress.bookmarks[q.id])
  const pctDone = Math.round((answeredCount / exam.questions.length) * 100)

  return (
    <>
      <Page.Header inset="px-4">
        <Page.Leading>
          <Page.Title className="hidden truncate sm:inline">{exam.config.title}</Page.Title>
          <Badge variant="surface">
            {exam.currentIndex + 1} / {exam.questions.length}
          </Badge>
          {remainingSec !== null && (
            <Badge variant={remainingSec < 300 ? 'danger' : 'tonal'}>
              <Icon name="schedule" size={13} />
              <span className="font-mono">{formatClock(remainingSec)}</span>
            </Badge>
          )}
        </Page.Leading>
        <Page.Actions>
          <Button variant="danger" size="sm" onClick={() => setConfirmFinishOpen(true)}>
            <Icon name="flag" size={15} />
            <span>Finalizar</span>
          </Button>
        </Page.Actions>
      </Page.Header>

      <div className="min-h-0 flex-1 overflow-y-auto">
        <Page.Body inset="none" className="p-4 sm:p-6">
          <Page.Center className="max-w-5xl space-y-4 sm:space-y-5">
            {exam.config.kind === 'final-exam' && (
              <p className="text-sm text-on-surface-variant">
                Simulacro final · {answeredCount} de {exam.questions.length} respondidas · Meta 33/38 pts
              </p>
            )}
            <Progress value={pctDone} />

            <div className="grid gap-6 lg:grid-cols-[1fr_240px]">
              {/* Main question card */}
              <Card variant="elevated">
                <CardHeader className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Badge variant="surface">
                        Cap. {topicMeta.chapter} · {topicMeta.shortTitle}
                      </Badge>
                      {q.doublePoints && <Badge variant="warning">×{questionPoints(q)} DOBLE PUNTAJE</Badge>}
                      {q.source === 'generated' && (
                        <Badge variant="tonal">
                          <Icon name="auto_awesome" size={12} />
                          <span>IA Generada</span>
                        </Badge>
                      )}
                      {q.multiSelect && <Badge variant="tonal">Selección múltiple</Badge>}
                    </div>
                    <div className="flex items-center gap-1">
                      <Button
                        variant={isFlagged ? 'tonal' : 'ghost'}
                        size="sm"
                        onClick={() => dispatch({ type: 'TOGGLE_FLAG' })}
                        title="Marcar para revisar (F)"
                      >
                        <Icon name="flag" size={15} />
                        <span className="hidden sm:inline">{isFlagged ? 'Marcada' : 'Marcar'}</span>
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => onToggleBookmark(q.id)}
                        title="Guardar en favoritos (B)"
                      >
                        <Icon
                          name={isBookmarked ? 'bookmark' : 'bookmark_border'}
                          size={17}
                          className={isBookmarked ? 'text-primary-ink' : undefined}
                        />
                      </Button>
                    </div>
                  </div>

                  <h2 className="text-[17px] font-semibold leading-snug text-on-surface">{q.prompt}</h2>
                </CardHeader>

                <CardContent className="space-y-4">
                  {q.image && (
                    <div className="flex justify-center rounded-2xl bg-surface-container p-3">
                      <img
                        src={`${import.meta.env.BASE_URL}${q.image.replace(/^\//, '')}`}
                        alt={q.imageAlt ?? 'Imagen de señal o situación de tránsito'}
                        className="max-h-64 rounded-xl bg-white object-contain p-1.5"
                      />
                    </div>
                  )}

                  <div className="space-y-2">
                    {q.options.map((opt, idx) => {
                      const isSelected = selectedSet.has(idx)
                      const isCorrect = correctSet.has(idx)

                      let toneClass =
                        'bg-surface-container text-on-surface hover:bg-surface-container-highest ring-1 ring-transparent'
                      if (showFeedback) {
                        if (isCorrect) {
                          toneClass =
                            'bg-tertiary-container text-on-tertiary-container ring-1 ring-tertiary/50'
                        } else if (isSelected) {
                          toneClass = 'bg-danger-container text-on-danger-container ring-1 ring-danger/50'
                        } else {
                          toneClass = 'bg-surface-container/60 text-on-surface-muted'
                        }
                      } else if (isSelected) {
                        toneClass =
                          'bg-primary-container text-on-primary-container ring-1 ring-primary-container-edge'
                      }

                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => dispatch({ type: 'SELECT_OPTION', optionIndex: idx })}
                          className={cn(
                            'flex w-full cursor-pointer items-start gap-3 rounded-2xl px-4 py-3 text-left text-[13.5px] leading-snug transition-colors duration-100',
                            toneClass
                          )}
                        >
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-surface-container-highest font-mono text-xs font-semibold text-on-surface">
                            {optionLabel(idx)}
                          </span>
                          <span className="flex-1 pt-0.5">
                            <span className="block">{opt}</span>
                            {showFeedback && q.optionExplanations?.[idx] && (
                              <span className="mt-1 block text-[12px] leading-snug opacity-85">
                                {q.optionExplanations[idx]}
                              </span>
                            )}
                          </span>
                          {showFeedback && isCorrect && (
                            <Icon name="check_circle" size={18} className="mt-0.5 shrink-0" />
                          )}
                          {showFeedback && !isCorrect && isSelected && (
                            <Icon name="cancel" size={18} className="mt-0.5 shrink-0" />
                          )}
                        </button>
                      )
                    })}
                  </div>

                  {exam.config.mode === 'practice' && q.multiSelect && !showFeedback && (
                    <Button
                      variant="filled"
                      size="md"
                      disabled={!ans || ans.selected.length === 0}
                      onClick={() => dispatch({ type: 'SUBMIT_CURRENT' })}
                    >
                      Confirmar selección
                    </Button>
                  )}

                  {showFeedback && (
                    <Alert
                      variant={ans?.correct ? 'success' : 'danger'}
                      title={ans?.correct ? '¡Respuesta correcta!' : 'Respuesta incorrecta'}
                    >
                      {q.explanation && <p className="mb-1.5">{q.explanation}</p>}
                      <QuestionSource question={q} onOpenManual={onOpenManual} />
                    </Alert>
                  )}
                </CardContent>

                <Separator />

                <CardFooter className="flex flex-wrap items-center justify-between gap-2 pt-4">
                  <div className="flex items-center gap-2">
                    <Button
                      variant="surface"
                      size="md"
                      disabled={exam.currentIndex === 0}
                      onClick={() => dispatch({ type: 'PREV' })}
                    >
                      <Icon name="arrow_back" size={16} />
                      <span>Anterior</span>
                    </Button>
                    <span className="hidden font-mono text-[11px] text-on-surface-muted md:inline">
                      Atajos: {q.options.length >= 10 ? '1–9 y 0' : `1–${q.options.length}`} elegir · ←/→ navegar · F marcar
                    </span>
                  </div>

                  {exam.currentIndex < exam.questions.length - 1 ? (
                    <Button variant="filled" size="md" onClick={() => dispatch({ type: 'NEXT' })}>
                      <span>Siguiente</span>
                      <Icon name="arrow_forward" size={16} />
                    </Button>
                  ) : (
                    <Button variant="filled" size="md" onClick={() => setConfirmFinishOpen(true)}>
                      <Icon name="check_circle" size={16} />
                      <span>Entregar Examen</span>
                    </Button>
                  )}
                </CardFooter>
              </Card>

              {/* Question Navigator Grid */}
              <Card variant="tonal" className="h-fit">
                <CardHeader className="pb-3">
                  <CardTitle className="text-[13.5px]">Mapa de Preguntas</CardTitle>
                  <CardDescription>
                    {answeredCount} / {exam.questions.length} respondidas
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-7 gap-1.5 lg:grid-cols-5">
                    {exam.questions.map((item, idx) => {
                      const rec = exam.answers[item.id]
                      const active = idx === exam.currentIndex
                      const flagged = Boolean(exam.flagged[item.id])

                      let cellClass = 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'
                      if (exam.config.mode === 'practice' && rec?.submitted) {
                        cellClass = rec.correct
                          ? 'bg-tertiary-container text-on-tertiary-container'
                          : 'bg-danger-container text-on-danger-container'
                      } else if (rec?.selected.length) {
                        cellClass = 'bg-primary-container text-on-primary-container'
                      }

                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => dispatch({ type: 'JUMP', index: idx })}
                          className={cn(
                            'relative flex h-9 cursor-pointer items-center justify-center rounded-xl font-mono text-xs font-medium transition-colors',
                            cellClass,
                            active && 'ring-2 ring-primary-ink'
                          )}
                        >
                          {idx + 1}
                          {flagged && (
                            <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-warning" />
                          )}
                          {item.doublePoints && !flagged && (
                            <span className="absolute bottom-0.5 right-1 text-[8px] font-bold opacity-75">×2</span>
                          )}
                        </button>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          </Page.Center>
        </Page.Body>
      </div>

      <ConfirmDialog
        open={confirmFinishOpen}
        onOpenChange={setConfirmFinishOpen}
        title="¿Finalizar y evaluar el examen?"
        description={
          answeredCount < exam.questions.length
            ? `Te quedan ${exam.questions.length - answeredCount} preguntas sin responder. Se evaluarán como incorrectas.`
            : 'Has respondido todas las preguntas. Se calculará tu puntaje.'
        }
        confirmLabel="Evaluar ahora"
        cancelLabel="Seguir respondiendo"
        onConfirm={() => {
          setConfirmFinishOpen(false)
          dispatch({ type: 'FINISH' })
        }}
      />
    </>
  )
}
