import { Suspense, useMemo, useRef, useState } from 'react'
import { Button, cn, Icon, lazyNamed } from '@teaspoonlabs/protocol-apds'
import { DOUBLE_POINT_COUNT, IMAGE_QUESTION_COUNT, QUESTION_COUNTS_BY_TOPIC, QUESTIONS } from '@/data/question-bank'
import { TOPICS } from '@/data/topics'
import { OFFICIAL_EXAM_QUESTIONS, OFFICIAL_MAX_SCORE, OFFICIAL_PASS_SCORE } from '@/lib/exam-engine'
import type { ExamConfig, TopicSlug, UserProgress } from '@/types/exam'

const PointCloudCar = lazyNamed(() => import('@/components/PointCloudCar'), 'PointCloudCar')

export interface HeroViewProps {
  isDark: boolean
  progress: UserProgress
  hasActiveExam: boolean
  onLaunchExam: (config: ExamConfig) => void
  onResumeExam: () => void
  onOpenBank: (topic?: TopicSlug | 'all') => void
  onOpenManual: (chapter?: number, page?: number | null) => void
}

function ReticleSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 500 500" aria-hidden="true" className={className} fill="none">
      <circle cx="250" cy="250" r="196" stroke="currentColor" strokeWidth="1" />
      <path
        d="M 250 28 A 222 222 0 0 1 452 158"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="butt"
        opacity="0.65"
      />
      <path
        d="M 412 402 A 222 222 0 0 1 138 442"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="butt"
        opacity="0.7"
      />
      {Array.from({ length: 60 }).map((_, i) => {
        const deg = i * 6
        const major = i % 5 === 0
        const r1 = major ? 210 : 215
        const r2 = 224
        const rad = (deg * Math.PI) / 180
        const x1 = 250 + Math.cos(rad) * r1
        const y1 = 250 + Math.sin(rad) * r1
        const x2 = 250 + Math.cos(rad) * r2
        const y2 = 250 + Math.sin(rad) * r2
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="currentColor"
            strokeWidth={major ? 1.6 : 1}
            opacity={major ? 0.75 : 0.35}
          />
        )
      })}
    </svg>
  )
}

/**
 * Endfield OMV Dijiang-style Hero:
 * - Desktop (lg+): Full-screen interactive Three.js point-cloud car canvas with floating right-hand panel.
 * - Mobile (<lg): Smooth vertical scroll with a clean, unobstructed 3D car stage on top and thumb-friendly controls below.
 */
export function HeroView({
  isDark,
  progress,
  hasActiveExam,
  onLaunchExam,
  onResumeExam,
  onOpenBank,
  onOpenManual,
}: HeroViewProps) {
  const [chapterIndex, setChapterIndex] = useState(0)

  const stats = useMemo(() => {
    const entries = Object.values(progress.questions)
    const mastered = entries.filter((e) => e.lastCorrect).length
    const missed = entries.filter((e) => !e.lastCorrect).length
    const officialRuns = progress.history.filter((h) => h.mode === 'official')
    const passedRuns = officialRuns.filter((h) => h.passed).length
    const lessonsRead = Object.keys(progress.readLessons).length
    return { mastered, missed, officialRuns: officialRuns.length, passedRuns, lessonsRead }
  }, [progress])

  const carFrame = useRef<HTMLDivElement>(null)
  const activeChapter = TOPICS[chapterIndex]!
  const chapterCount = QUESTION_COUNTS_BY_TOPIC[activeChapter.slug]

  const prevChapter = () => setChapterIndex((i) => (i - 1 + TOPICS.length) % TOPICS.length)
  const nextChapter = () => setChapterIndex((i) => (i + 1) % TOPICS.length)

  return (
    <div className="relative flex min-h-0 flex-1 flex-col overflow-y-auto overflow-x-hidden bg-surface-dim [--panel:490px] split-hero:overflow-hidden">
      {/* FULL-SCREEN Interactive Three.js Canvas on Desktop; Dedicated Top Stage on Mobile */}
      <div className="relative h-[clamp(190px,31dvh,260px)] w-full shrink-0 sm:h-[clamp(280px,44vh,520px)] split-hero:absolute split-hero:inset-0 split-hero:z-10 split-hero:h-full">
        {/* Top-left Endfield Micro Badge */}
        <div className="pointer-events-none absolute left-4 top-3 z-30 flex items-center gap-2 sm:left-8 sm:top-5">
          <div className="flex flex-col gap-0.5">
            <div className="flex gap-0.5">
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={i} className="h-1 w-1 bg-on-surface-muted/70" />
              ))}
            </div>
            <div className="flex gap-0.5">
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={i} className="h-1 w-1 bg-on-surface-muted/40" />
              ))}
            </div>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-on-surface-muted sm:text-[10.5px]">
            UNIT // CLASE-B · CONASET 2024
          </span>
        </div>

        {/* The camera and reticle share the space left by the action panel. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 inset-y-9 mx-auto max-w-[1440px] split-hero:inset-y-14 split-hero:pl-8 split-hero:pr-14"
        >
          <div ref={carFrame} className="flex h-full items-center justify-center split-hero:mr-[var(--panel)]">
            <ReticleSvg className="h-full w-full text-on-surface-muted/35" />
          </div>
        </div>

        <Suspense
          fallback={
            <div className="flex h-full w-full items-center justify-center font-mono text-xs uppercase tracking-widest text-on-surface-muted">
              Cargando modelo 3D…
            </div>
          }
        >
          <PointCloudCar frameRef={carFrame} isDark={isDark} className="relative z-20 h-full w-full" />
        </Suspense>

        {/* Mobile drag hint */}
        <div className="pointer-events-none absolute bottom-2 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1 rounded-full bg-surface-container/75 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-on-surface-muted backdrop-blur-sm split-hero:hidden">
          <Icon name="360" size={13} />
          <span>Arrastra para rotar</span>
        </div>
      </div>

      {/* Desktop Tactical Grid + Right Readability Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 hidden overflow-hidden split-hero:block"
      >
        <div className="absolute inset-x-0 top-[21%] h-px bg-outline-variant/45" />
        <div className="absolute inset-x-0 bottom-[14%] h-px bg-outline-variant/35" />
        <div className="absolute inset-y-0 left-[12%] w-px bg-outline-variant/35" />
        <div className="absolute inset-y-0 right-[4%] w-px bg-outline-variant/35" />

        <div className="absolute inset-y-0 right-0 w-[52%] bg-gradient-to-l from-surface-dim/90 via-surface-dim/55 to-transparent" />
      </div>

      {/* Desktop Bottom-left Drag Hint */}
      <div className="pointer-events-none absolute bottom-5 left-8 z-30 hidden items-center gap-1.5 rounded-full bg-surface-container/70 px-3 py-1 font-mono text-[10.5px] uppercase tracking-wider text-on-surface-muted backdrop-blur-sm split-hero:flex">
        <Icon name="360" size={14} />
        <span>Arrastra para rotar · Usa la rueda para acercar</span>
      </div>

      {/* Content / Action Panel */}
      <div className="relative z-30 mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-4 pb-8 pt-2 sm:px-8 split-hero:pointer-events-none split-hero:h-full split-hero:flex-row split-hero:items-center split-hero:justify-end split-hero:py-8 split-hero:pr-14">
        <div className="mx-auto w-full max-w-[var(--panel)] space-y-5 split-hero:pointer-events-auto split-hero:mx-0">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-on-surface-variant">
              <span className="inline-block h-2 w-2 bg-primary" />
              <span>PROTOCOL // CLASE-B · CHILE</span>
            </div>

            <h1 className="type-display text-4xl font-light tracking-[0.06em] text-on-surface sm:text-5xl split-hero:text-6xl">
              CLASE B
            </h1>

            <p className="text-[13.5px] leading-relaxed text-on-surface-variant sm:text-[14px]">
              Estudia el manual y practica con simulacros de {OFFICIAL_EXAM_QUESTIONS} preguntas.
              <span className="hidden sm:inline">
                {' '}Necesitas {OFFICIAL_PASS_SCORE}/{OFFICIAL_MAX_SCORE} puntos en 45 minutos.
                El banco incluye <strong className="font-medium text-on-surface">{QUESTIONS.length} preguntas</strong> explicadas.
              </span>
            </p>
          </div>

          <div className="space-y-7">
            <div className="grid gap-3">
              <Button
                variant="filled"
                size="lg"
                onClick={() => onOpenManual()}
                className="h-auto min-h-18 w-full justify-start gap-4 rounded-2xl px-5 py-3 text-left"
              >
                <Icon name="menu_book" size={27} />
                <span className="flex min-w-0 flex-1 flex-col whitespace-normal">
                  <span className="text-[18px] font-bold leading-tight">
                    {stats.lessonsRead ? 'Continuar aprendiendo' : 'Empezar a aprender'}
                  </span>
                  <span className="mt-1 text-xs">Manual y controles · {stats.lessonsRead}/31 lecciones</span>
                </span>
                <Icon name="arrow_forward" size={20} />
              </Button>
              <Button
                variant="tonal"
                size="lg"
                className="h-auto min-h-14 w-full justify-start gap-4 rounded-2xl px-5 py-3 text-base font-semibold"
                onClick={
                  hasActiveExam
                    ? onResumeExam
                    : () =>
                        onLaunchExam({
                          mode: 'official',
                          topic: 'all',
                          filter: 'all',
                          count: OFFICIAL_EXAM_QUESTIONS,
                          title: 'Simulacro Oficial CONASET Clase B',
                        })
                }
              >
                <Icon name="quiz" size={23} />
                <span className="flex-1 text-left">{hasActiveExam ? 'Reanudar examen' : 'Examen de práctica'}</span>
                <Icon name="arrow_forward" size={18} />
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <Button
                variant="surface"
                size="sm"
                onClick={() =>
                  onLaunchExam({
                    mode: 'practice',
                    topic: 'all',
                    filter: 'double-points',
                    count: 20,
                    title: 'Drill Doble Puntaje (×2)',
                  })
                }
              >
                <Icon name="bolt" size={15} />
                <span>Doble Puntaje ({DOUBLE_POINT_COUNT})</span>
              </Button>

              <Button
                variant="outlined"
                size="sm"
                onClick={() =>
                  onLaunchExam({
                    mode: 'practice',
                    topic: 'all',
                    filter: 'images',
                    count: 20,
                    title: 'Drill Señales e Imágenes',
                  })
                }
              >
                <Icon name="traffic" size={15} />
                <span>Señales ({IMAGE_QUESTION_COUNT})</span>
              </Button>

              <Button variant="ghost" size="sm" onClick={() => onOpenBank('all')}>
                <Icon name="library_books" size={15} />
                <span>Banco ({QUESTIONS.length})</span>
              </Button>
            </div>
          </div>

          {/* Compact Telemetry Row */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 border-y border-outline-variant/60 py-2.5 font-mono text-[11.5px] text-on-surface-variant sm:text-xs">
            <div>
              <span className="text-on-surface-muted">DOMINADAS </span>
              <span className="font-semibold text-on-surface">
                {stats.mastered}/{QUESTIONS.length}
              </span>
            </div>
            <div>
              <span className="text-on-surface-muted">TEORÍA </span>
              <span className="font-semibold text-on-surface">{stats.lessonsRead}/31</span>
            </div>
            <div>
              <span className="text-on-surface-muted">APROBADOS </span>
              <span className="font-semibold text-on-surface">
                {stats.passedRuns}/{stats.officialRuns}
              </span>
            </div>
            {stats.missed > 0 && (
              <button
                type="button"
                onClick={() =>
                  onLaunchExam({
                    mode: 'practice',
                    topic: 'all',
                    filter: 'missed',
                    count: Math.min(25, stats.missed),
                    title: 'Repaso de Preguntas Falladas',
                  })
                }
                className="cursor-pointer font-semibold text-primary-ink underline-offset-4 hover:underline"
              >
                REPASAR FALLADAS ({stats.missed}) →
              </button>
            )}
          </div>

          {/* Endfield-style 1/9 Chapter Switcher */}
          <div className="space-y-3 pt-0.5">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-on-surface-muted">
                  <span className="truncate">
                    CAP. {activeChapter.chapter} · {activeChapter.title}
                  </span>
                  <span className="shrink-0 pl-2 text-on-surface">
                    {chapterIndex + 1} / {TOPICS.length}
                  </span>
                </div>
                <div className="grid grid-cols-9 gap-1">
                  {TOPICS.map((t, idx) => (
                    <button
                      key={t.slug}
                      type="button"
                      aria-label={`Capítulo ${t.chapter}: ${t.title}`}
                      onClick={() => setChapterIndex(idx)}
                      className={cn(
                        'h-1.5 cursor-pointer transition-colors sm:h-1',
                        idx === chapterIndex ? 'bg-primary' : 'bg-outline-variant/70 hover:bg-on-surface-muted'
                      )}
                    />
                  ))}
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1 rounded-full bg-surface-container-high p-1 ring-1 ring-outline-variant/60">
                <button
                  type="button"
                  onClick={prevChapter}
                  aria-label="Capítulo anterior"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-neutral-action text-on-neutral-action transition-opacity hover:opacity-90"
                >
                  <Icon name="chevron_left" size={18} />
                </button>
                <button
                  type="button"
                  onClick={nextChapter}
                  aria-label="Capítulo siguiente"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-neutral-action text-on-neutral-action transition-opacity hover:opacity-90"
                >
                  <Icon name="chevron_right" size={18} />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <Button
                variant="tonal"
                size="sm"
                onClick={() =>
                  onLaunchExam({
                    mode: 'practice',
                    topic: activeChapter.slug,
                    filter: 'all',
                    count: Math.min(15, chapterCount),
                    title: `Cap. ${activeChapter.chapter} · ${activeChapter.shortTitle}`,
                  })
                }
              >
                <Icon name={activeChapter.icon} size={15} />
                <span>
                  Practicar Cap. {activeChapter.chapter} ({chapterCount})
                </span>
              </Button>
              <Button variant="ghost" size="sm" onClick={() => onOpenBank(activeChapter.slug)}>
                <Icon name="library_books" size={15} />
                <span>Preguntas</span>
              </Button>
              <Button variant="ghost" size="sm" onClick={() => onOpenManual(activeChapter.chapter)}>
                <Icon name="menu_book" size={15} />
                <span>Leer (p. {activeChapter.pages})</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
