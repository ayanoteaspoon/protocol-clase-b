import { startTransition, Suspense, useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import {
  ARCHIVED_ACCENTS,
  Badge,
  BrandMark,
  Button,
  CommandPalette,
  Icon,
  lazyNamed,
  nextThemeMode,
  Page,
  THEME_ICONS,
  ThemeProvider,
  ToastViewport,
  Tooltip,
  TooltipProvider,
  useFirstVisit,
  useOpenedOnce,
  useOverlay,
  usePersistentTheme,
  useTheme,
  useThemeActions,
  type CommandItemSpec,
  type ThemeAccent,
  type ThemeMode,
  type ToastItem,
} from '@teaspoonlabs/protocol-apds'
import { THEME_LABELS } from '@/data/appearance'
import { HeroView } from '@/components/HeroView'
import { FINAL_EXAM_POOL } from '@/data/final-exam-pool'
import { QUESTIONS } from '@/data/question-bank'
import { TOPICS } from '@/data/topics'
import {
  buildPracticeQuestions,
  examReducer,
  OFFICIAL_EXAM_QUESTIONS,
} from '@/lib/exam-engine'
import { buildFinalExamQuestions, getWeakTopicsFromAttempt } from '@/lib/final-exam'
import { useExamProgress } from '@/lib/use-exam-progress'
import type { ExamConfig, NavSection, TopicSlug } from '@/types/exam'

const ExamView = lazyNamed(() => import('@/components/ExamView'), 'ExamView')
const QuestionBankView = lazyNamed(() => import('@/components/QuestionBankView'), 'QuestionBankView')
const ManualView = lazyNamed(() => import('@/components/ManualView'), 'ManualView')
const SettingsDialog = lazyNamed(() => import('@/components/SettingsDialog'), 'SettingsDialog')

let preloadedCore = false
function preloadSecondarySurfaces() {
  if (preloadedCore) return
  preloadedCore = true
  void ExamView.preload()
  void QuestionBankView.preload()
  void ManualView.preload()
  void SettingsDialog.preload()
}

export default function App() {
  const theme = usePersistentTheme({
    prefix: 'protocol-clase-b',
    legacyPrefixes: ['protocol-apds'],
    unavailableAccents: ARCHIVED_ACCENTS,
  })
  return (
    <ThemeProvider state={theme.state} actions={theme.actions}>
      <DrivingApp />
    </ThemeProvider>
  )
}

function DrivingApp() {
  const { theme, accent, density } = useTheme()
  const { setTheme, setAccent, setDensity } = useThemeActions()

  const overlay = useOverlay()
  const { send: sendOverlay, bind: bindOverlay } = overlay
  const settingsOpen = overlay.active === 'settings'
  const commandOpen = overlay.active === 'command'

  const [activeSection, setActiveSection] = useState<NavSection>('dashboard')
  const isFirstVisit = useFirstVisit(activeSection)

  const [bankTopic, setBankTopic] = useState<TopicSlug | 'all'>('all')
  const [manual, setManual] = useState<{ chapter?: number; page?: number | null; visit: number }>({ visit: 0 })

  const {
    progress,
    recordExamCompletion,
    recordFinalExamAttempt,
    toggleBookmark,
    markLessonRead,
    markChapterPassed,
    resetProgress,
  } = useExamProgress()
  const [exam, dispatchExam] = useReducer(examReducer, { phase: 'idle' })
  const recordedExamIdRef = useRef<string | null>(null)

  const [toasts, setToasts] = useState<ToastItem[]>([])
  const notify = useCallback((toast: Omit<ToastItem, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    setToasts((prev) => [...prev.slice(-3), { ...toast, id }])
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 3600)
  }, [])

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  useEffect(() => {
    if (exam.phase !== 'review') return
    if (recordedExamIdRef.current === exam.id) return
    recordedExamIdRef.current = exam.id

    const durationSec = Math.max(1, Math.round((exam.finishedAt - exam.startedAt) / 1000))
    const kind = exam.config.kind ?? (exam.config.mode === 'official' ? 'simulator' : 'practice')
    recordExamCompletion(
      {
        id: exam.id,
        mode: exam.config.mode,
        kind,
        title: exam.config.title,
        score: exam.score,
        maxScore: exam.maxScore,
        passed: exam.passed,
        questionCount: exam.questions.length,
        durationSec,
        finishedAt: exam.finishedAt,
      },
      exam.questions.map((q) => ({
        questionId: q.id,
        correct: Boolean(exam.answers[q.id]?.correct),
      }))
    )

    if (kind === 'final-exam') {
      recordFinalExamAttempt({
        score: exam.score,
        maxScore: exam.maxScore,
        passed: exam.passed,
        finishedAt: exam.finishedAt,
        weakTopics: getWeakTopicsFromAttempt(exam.questions, exam.answers),
      })
      notify({
        title: exam.passed
          ? `¡Curso completado! Simulacro final aprobado (${exam.score}/${exam.maxScore} pts)`
          : `Simulacro final: ${exam.score}/${exam.maxScore} pts (mín. ${exam.passThreshold}). Tu progreso sigue intacto.`,
      })
    } else if (exam.passed && exam.config.chapterCheck) {
      markChapterPassed(exam.config.chapterCheck)
      notify({
        title:
          exam.config.chapterCheck < 9
            ? `¡Cap. ${exam.config.chapterCheck} superado! Cap. ${exam.config.chapterCheck + 1} desbloqueado`
            : `¡Completaste todos los capítulos! Ya puedes rendir el Simulacro final`,
      })
    } else {
      notify({
        title: exam.passed
          ? `Aprobado: ${exam.score}/${exam.maxScore} pts`
          : `Resultado: ${exam.score}/${exam.maxScore} pts (mín. ${exam.passThreshold})`,
      })
    }
  }, [exam, markChapterPassed, notify, recordExamCompletion, recordFinalExamAttempt])

  const navigate = useCallback((section: NavSection) => {
    startTransition(() => setActiveSection(section))
  }, [])

  const selectBankTopic = useCallback((topic: TopicSlug | 'all') => {
    setBankTopic(topic)
    startTransition(() => setActiveSection('bank'))
  }, [])

  const selectManualChapter = useCallback((chapter?: number, page?: number | null) => {
    setManual((prev) => ({ chapter, page, visit: prev.visit + 1 }))
    startTransition(() => setActiveSection('manual'))
  }, [])

  const launchExam = useCallback(
    (config: ExamConfig) => {
      const isFinal = config.kind === 'final-exam'
      const picked = isFinal ? buildFinalExamQuestions(FINAL_EXAM_POOL) : buildPracticeQuestions(QUESTIONS, config, progress)
      if (picked.length === 0) {
        notify({
          title: isFinal
            ? 'El banco del Simulacro final aún no está disponible'
            : config.mode === 'official'
              ? 'El simulacro espera preguntas normativas verificadas. Puedes seguir practicando por tema.'
              : 'No hay preguntas disponibles para ese filtro',
        })
        return
      }
      dispatchExam({ type: 'START', config, questions: picked })
      startTransition(() => setActiveSection('exam'))
    },
    [notify, progress]
  )

  const startOfficialExam = useCallback(() => {
    launchExam({
      mode: 'official',
      topic: 'all',
      filter: 'all',
      count: OFFICIAL_EXAM_QUESTIONS,
      title: 'Simulacro Clase B',
    })
  }, [launchExam])

  const startDoublePointsDrill = useCallback(() => {
    launchExam({
      mode: 'practice',
      topic: 'all',
      filter: 'double-points',
      count: 20,
      title: 'Drill Doble Puntaje (×2)',
    })
  }, [launchExam])

  const startMissedDrill = useCallback(() => {
    launchExam({
      mode: 'practice',
      topic: 'all',
      filter: 'missed',
      count: 25,
      title: 'Repaso de Preguntas Falladas',
    })
  }, [launchExam])

  const missedCount = useMemo(
    () => Object.values(progress.questions).filter((s) => !s.lastCorrect || s.correct < s.attempts).length,
    [progress.questions]
  )

  const openSettings = useCallback(() => sendOverlay({ type: 'open', overlay: 'settings' }), [sendOverlay])
  const openCommand = useCallback(() => sendOverlay({ type: 'open', overlay: 'command' }), [sendOverlay])
  const cycleTheme = useCallback(() => setTheme(nextThemeMode(theme)), [setTheme, theme])
  const selectTheme = useCallback(
    (mode: ThemeMode, nextAccent: ThemeAccent) => {
      setTheme(mode)
      setAccent(nextAccent)
    },
    [setAccent, setTheme]
  )

  useEffect(() => {
    const trigger = () => {
      if (typeof window.requestIdleCallback === 'function') {
        window.requestIdleCallback(preloadSecondarySurfaces, { timeout: 2000 })
      } else {
        window.setTimeout(preloadSecondarySurfaces, 400)
      }
    }
    window.addEventListener('pointerdown', trigger, { once: true, passive: true })
    window.addEventListener('keydown', trigger, { once: true, passive: true })
    return () => {
      window.removeEventListener('pointerdown', trigger)
      window.removeEventListener('keydown', trigger)
    }
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        sendOverlay({ type: 'toggle', overlay: 'command' })
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [sendOverlay])

  const settingsOpened = useOpenedOnce(settingsOpen)
  const commandOpened = useOpenedOnce(commandOpen)
  const toastsOpened = useOpenedOnce(toasts.length > 0)

  const commandItems = useMemo<CommandItemSpec[]>(
    () => [
      {
        id: 'act-official',
        group: 'Simulador',
        label: 'Iniciar Simulacro Oficial (35 preguntas · 45 min)',
        icon: 'play_arrow',
        onSelect: startOfficialExam,
      },
      {
        id: 'act-double',
        group: 'Simulador',
        label: 'Practicar Doble Puntaje (×2)',
        icon: 'bolt',
        onSelect: startDoublePointsDrill,
      },
      {
        id: 'act-missed',
        group: 'Simulador',
        label: `Repasar preguntas falladas (${missedCount})`,
        icon: 'replay',
        onSelect: startMissedDrill,
      },
      {
        id: 'nav-home',
        group: 'Navegación',
        label: 'Ir al Inicio',
        icon: 'home',
        onSelect: () => navigate('dashboard'),
      },
      {
        id: 'nav-bank',
        group: 'Navegación',
        label: `Explorar Banco de Preguntas (${QUESTIONS.length})`,
        icon: 'library_books',
        onSelect: () => selectBankTopic('all'),
      },
      ...TOPICS.map((t) => ({
        id: `manual-ch-${t.chapter}`,
        group: 'Manual CONASET 2024',
        label: `Cap. ${t.chapter}: ${t.title}`,
        icon: t.icon,
        onSelect: () => selectManualChapter(t.chapter),
      })),
      {
        id: 'act-theme',
        group: 'Preferencias',
        label: `Cambiar a tema ${THEME_LABELS[nextThemeMode(theme)]}`,
        icon: THEME_ICONS[nextThemeMode(theme)],
        shortcut: 'Theme',
        onSelect: () => {
          const next = nextThemeMode(theme)
          setTheme(next)
          notify({ title: `Tema cambiado a ${THEME_LABELS[next]}` })
        },
      },
    ],
    [
      missedCount,
      navigate,
      notify,
      selectBankTopic,
      selectManualChapter,
      setTheme,
      startDoublePointsDrill,
      startMissedDrill,
      startOfficialExam,
      theme,
    ]
  )

  const isDarkCanvas = theme === 'dark'

  return (
    <TooltipProvider>
      <div className="flex h-dvh w-full flex-col overflow-hidden bg-surface-dim text-on-surface">
        {/* Clean, minimal Endfield-style Top Bar */}
        <header className="z-30 flex h-13 shrink-0 items-center justify-between gap-2 border-b border-outline-variant/60 bg-surface-dim/90 px-4 backdrop-blur-md sm:h-14 sm:px-6">
          <button
            type="button"
            onClick={() => navigate('dashboard')}
            className="flex min-w-0 cursor-pointer items-center gap-2 text-left focus-visible:outline-none"
          >
            <BrandMark className="h-5 w-5 shrink-0 text-primary-ink" />
            <span className="type-display truncate text-[13.5px] uppercase tracking-wider text-on-surface sm:text-[14px]">
              <span className="max-[360px]:hidden">Protocol<span className="text-on-surface-muted">/</span></span>CLASE-B
            </span>
          </button>

          {/* Desktop/Tablet 4-tab nav */}
          <nav aria-label="Navegación principal" className="hidden items-center gap-1 sm:flex">
            <Button
              variant={activeSection === 'dashboard' ? 'tonal' : 'ghost'}
              size="sm"
              onClick={() => navigate('dashboard')}
            >
              <Icon name="home" size={16} />
              <span>Inicio</span>
            </Button>
            <Button
              variant={activeSection === 'exam' ? 'tonal' : 'ghost'}
              size="sm"
              onClick={() => navigate('exam')}
            >
              <Icon name="quiz" size={16} />
              <span>Simulador</span>
              {exam.phase === 'active' && <Badge variant="warning">Live</Badge>}
            </Button>
            <Button
              variant={activeSection === 'bank' ? 'tonal' : 'ghost'}
              size="sm"
              onClick={() => selectBankTopic('all')}
            >
              <Icon name="library_books" size={16} />
              <span>Banco</span>
            </Button>
            <Button
              variant={activeSection === 'manual' ? 'tonal' : 'ghost'}
              size="sm"
              onClick={() => selectManualChapter()}
            >
              <Icon name="menu_book" size={16} />
              <span>Manual</span>
            </Button>
          </nav>

          {/* Right controls */}
          <div className="flex shrink-0 items-center gap-0.5 sm:gap-1">
            <Tooltip content="Buscar (Ctrl+K)">
              <Button variant="ghost" size="icon-sm" onClick={openCommand} aria-label="Buscar">
                <Icon name="search" size={18} />
              </Button>
            </Tooltip>
            <Tooltip content={`Tema: ${THEME_LABELS[theme]}`}>
              <Button variant="ghost" size="icon-sm" onClick={cycleTheme} aria-label="Cambiar tema">
                <Icon name={THEME_ICONS[theme]} size={18} />
              </Button>
            </Tooltip>
            <Tooltip content="Ajustes">
              <Button variant="ghost" size="icon-sm" onClick={openSettings} aria-label="Ajustes">
                <Icon name="tune" size={18} />
              </Button>
            </Tooltip>
          </div>
        </header>

        {/* Active View */}
        <main className="flex min-h-0 flex-1 flex-col overflow-hidden">
          {activeSection === 'dashboard' ? (
            <HeroView
              isDark={isDarkCanvas}
              progress={progress}
              hasActiveExam={exam.phase === 'active'}
              onLaunchExam={launchExam}
              onResumeExam={() => navigate('exam')}
              onOpenBank={(t) => selectBankTopic(t ?? 'all')}
              onOpenManual={selectManualChapter}
            />
          ) : (
            <Page.Root key={activeSection} animateIn={isFirstVisit} className="bg-surface">
              <Suspense fallback={null}>
                {activeSection === 'exam' && (
                  <ExamView
                    exam={exam}
                    dispatch={dispatchExam}
                    progress={progress}
                    onLaunchExam={launchExam}
                    onToggleBookmark={toggleBookmark}
                    onOpenManual={selectManualChapter}
                  />
                )}
                {activeSection === 'bank' && (
                  <QuestionBankView
                    topic={bankTopic}
                    onTopicChange={setBankTopic}
                    progress={progress}
                    onToggleBookmark={toggleBookmark}
                    onLaunchExam={launchExam}
                    onOpenManual={selectManualChapter}
                  />
                )}
                {activeSection === 'manual' && (
                  <ManualView
                    key={manual.visit}
                    chapter={manual.chapter}
                    targetPage={manual.page}
                    readLessons={progress.readLessons}
                    passedChapters={progress.passedChapters}
                    finalExam={progress.finalExam}
                    onMarkLessonRead={markLessonRead}
                    onLaunchExam={launchExam}
                  />
                )}
              </Suspense>
            </Page.Root>
          )}
        </main>

        {/* Mobile Bottom Tab Bar */}
        <nav
          aria-label="Navegación móvil"
          className="z-30 grid shrink-0 grid-cols-4 border-t border-outline-variant/60 bg-surface-dim/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md sm:hidden"
        >
          {(
            [
              ['dashboard', 'home', 'Inicio'],
              ['exam', 'quiz', 'Simulador'],
              ['bank', 'library_books', 'Banco'],
              ['manual', 'menu_book', 'Manual'],
            ] as const
          ).map(([section, icon, label]) => {
            const active = activeSection === section
            return (
              <button
                key={section}
                type="button"
                onClick={() => {
                  if (section === 'bank') selectBankTopic('all')
                  else if (section === 'manual') selectManualChapter()
                  else navigate(section)
                }}
                className={`relative flex h-14 cursor-pointer flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
                  active ? 'text-primary-ink' : 'text-on-surface-muted'
                }`}
              >
                <span className="relative">
                  <Icon name={icon} size={20} />
                  {section === 'exam' && exam.phase === 'active' && (
                    <span className="absolute -right-1 -top-0.5 h-2 w-2 rounded-full bg-warning" />
                  )}
                </span>
                <span>{label}</span>
                {active && <span className="absolute inset-x-4 top-0 h-0.5 rounded-full bg-primary" />}
              </button>
            )
          })}
        </nav>

        {settingsOpened && (
          <Suspense fallback={null}>
            <SettingsDialog
              open={settingsOpen}
              onOpenChange={bindOverlay.settings}
              theme={theme}
              accent={accent}
              onSelectTheme={selectTheme}
              density={density}
              onDensityChange={setDensity}
              hasActiveQuiz={exam.phase === 'active'}
              onResetProgress={() => {
                resetProgress()
                notify({ title: 'Progreso local reiniciado' })
              }}
            />
          </Suspense>
        )}

        {commandOpened && (
          <Suspense fallback={null}>
            <CommandPalette open={commandOpen} onOpenChange={bindOverlay.command} items={commandItems} />
          </Suspense>
        )}

        {toastsOpened && (
          <Suspense fallback={null}>
            <div className="max-sm:[&>div]:bottom-[calc(4rem+env(safe-area-inset-bottom))]">
              <ToastViewport toasts={toasts} onDismiss={dismissToast} />
            </div>
          </Suspense>
        )}
      </div>
    </TooltipProvider>
  )
}
