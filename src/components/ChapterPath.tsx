import { cn, Icon } from '@teaspoonlabs/protocol-apds'
import { CHECKPOINT_SIZE, getStepXPercent, isChapterBossUnlocked, isLessonUnlocked } from '@/lib/learning-path'
import type { StudyChapter } from '@/types/exam'

interface ChapterPathProps {
  selectedLesson?: string
  chapter: StudyChapter
  readLessons: Record<string, boolean>
  passedChapters: Record<number, boolean>
  freeMode: boolean
  onLesson: (index: number) => void
  onQuiz: () => void
}

function getStepContent(state: 'locked' | 'done' | 'current' | 'available', quiz: boolean) {
  if (state === 'locked') return { icon: 'lock', action: quiz ? 'Completa las lecciones' : 'Bloqueada' }
  if (state === 'done') {
    return quiz ? { icon: 'emoji_events', action: 'Aprobado · Repetir' } : { icon: 'check', action: 'Leída · Repasar' }
  }
  if (quiz) return { icon: 'flag', action: 'Iniciar control' }
  return { icon: state === 'current' ? 'play_arrow' : 'menu_book', action: 'Leer lección' }
}

function RoadSegment({ index, traveled, edge }: { index: number; traveled: boolean; edge?: 'start' | 'end' }) {
  const start = getStepXPercent(index)
  const end = edge ? start : getStepXPercent(index + 1)
  const bend = `M ${start} 0 C ${start} 60, ${end} 40, ${end} 100`

  return (
    <svg
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute left-0 w-[var(--road)]',
        edge ? 'h-1/2' : 'h-full',
        edge === 'start' ? 'top-0' : 'top-1/2'
      )}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      fill="none"
    >
      <path
        d={bend}
        vectorEffect="non-scaling-stroke"
        className={traveled ? 'stroke-path-done/20' : 'stroke-outline-variant/60'}
        strokeWidth="19"
      />
      <path
        d={bend}
        vectorEffect="non-scaling-stroke"
        className={traveled ? 'stroke-path-done' : 'stroke-on-surface-muted/70'}
        strokeWidth="2"
        strokeDasharray="7 7"
      />
    </svg>
  )
}

export function ChapterPath({
  selectedLesson,
  chapter,
  readLessons,
  passedChapters,
  freeMode,
  onLesson,
  onQuiz,
}: ChapterPathProps) {
  const steps = chapter.lessons.map((lesson, index) => ({
    key: lesson.id,
    label: `Lección ${index + 1} · ${lesson.readMinutes} min`,
    title: lesson.title,
    done: Boolean(readLessons[lesson.id]),
    unlocked: isLessonUnlocked(chapter, index, readLessons, passedChapters, freeMode),
    open: () => onLesson(index),
  }))
  steps.push({
    key: `quiz-${chapter.chapter}`,
    label: `Meta · ${CHECKPOINT_SIZE} preguntas`,
    title: `Control del capítulo ${chapter.chapter}`,
    done: Boolean(passedChapters[chapter.chapter]),
    unlocked: isChapterBossUnlocked(chapter, readLessons, passedChapters, freeMode),
    open: onQuiz,
  })
  const current =
    chapter.chapter === Object.keys(passedChapters).length + 1
      ? steps.findIndex((step) => step.unlocked && !step.done)
      : -1

  return (
    <div className="@container mx-auto w-full max-w-3xl">
      {/* Equal-height rows join the road at each node, even when a long title wraps. */}
      <ol
        aria-label={`Ruta del capítulo ${chapter.chapter}`}
        className="isolate grid auto-rows-fr [--road:4.5rem] @min-[34rem]:[--road:100%]"
      >
        {steps.map((step, index) => {
          const quiz = index === steps.length - 1
          const selected = step.key === selectedLesson
          const active = index === current
          const x = getStepXPercent(index)
          const leftLabel = x === 72 || (x === 50 && getStepXPercent(index + 1) === 72)
          const { icon, action } = getStepContent(
            !step.unlocked ? 'locked' : step.done ? 'done' : active ? 'current' : 'available',
            quiz
          )

          return (
            <li key={step.key} className="relative">
              {index === 0 && <RoadSegment index={index} edge="start" traveled={step.done && step.unlocked} />}
              <RoadSegment index={index} traveled={step.done && step.unlocked} edge={quiz ? 'end' : undefined} />
              <button
                type="button"
                disabled={!step.unlocked}
                aria-current={selected ? 'location' : active ? 'step' : undefined}
                onClick={step.open}
                className={cn(
                  'group relative flex h-full min-h-16 w-full items-center py-2 @min-[34rem]:min-h-32 @min-[34rem]:py-4 pr-1 pl-[var(--road)] text-left outline-none enabled:cursor-pointer',
                  leftLabel
                    ? '@min-[34rem]:justify-end @min-[34rem]:pr-[calc(50%+3.25rem)] @min-[34rem]:pl-1 @min-[34rem]:text-right'
                    : '@min-[34rem]:pl-[calc(50%+3.25rem)]',
                  x === 28 && '@min-[34rem]:pl-[calc(28%+3.25rem)]',
                  x === 72 && '@min-[34rem]:pr-[calc(28%+3.25rem)]'
                )}
              >
                <span
                  aria-hidden="true"
                  style={{ left: `calc(var(--road) * ${x / 100})` }}
                  className={cn(
                    'absolute grid size-9 -translate-x-1/2 place-items-center border-2 shadow-[0_5px_0_var(--outline-variant)] @min-[34rem]:size-16',
                    'group-focus-visible:outline-2 group-focus-visible:outline-offset-[7px] group-focus-visible:outline-on-surface',
                    'motion-safe:transition-transform motion-safe:group-enabled:group-hover:-translate-y-1 motion-safe:group-enabled:group-active:translate-y-0.5',
                    quiz ? 'rounded-2xl' : 'rounded-full',
                    active
                      ? 'border-primary bg-primary text-on-primary ring-4 ring-primary-ink/15 shadow-[0_5px_0_color-mix(in_srgb,var(--primary)_65%,black)]'
                      : step.done && step.unlocked
                        ? 'border-path-done bg-path-done text-white [.dark_&]:text-black'
                        : 'border-outline-variant bg-surface-container-high text-on-surface-variant'
                  )}
                >
                  <Icon name={icon} size={22} filled={active || step.done} />
                </span>
                <span className="relative flex flex-col @min-[34rem]:max-w-[18rem] @min-[34rem]:gap-1">
                  <span className="type-label text-on-surface-muted">{step.label}</span>
                  <span
                    className={cn(
                      'text-sm leading-snug font-bold text-balance @min-[34rem]:text-base',
                      step.unlocked ? 'text-on-surface' : 'text-on-surface-variant'
                    )}
                  >
                    {step.title}
                  </span>
                  <span
                    className={cn(
                      'text-xs font-semibold group-enabled:group-hover:underline',
                      step.done && step.unlocked ? 'text-path-done' : active ? 'text-primary-ink' : 'text-on-surface-variant'
                    )}
                  >
                    {selected ? `Estás aquí · ${step.done ? 'Leída' : step.unlocked ? 'En lectura' : 'Solo consulta'}` : action}
                  </span>
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
