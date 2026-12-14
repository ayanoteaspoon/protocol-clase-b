import { startTransition, Suspense, useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import {
  ARCHIVED_ACCENTS,
  THEME_ICONS,
  THEME_LABELS,
  nextThemeMode,
  type ThemeAccent,
  type ThemeMode,
} from '@/data/theme'
import { TooltipProvider } from '@/components/ui/tooltip'
import { AppSidebar, AppSidebarDrawer } from '@/components/AppSidebar'
import { BrandMark } from '@/components/patterns/brand'
import { ProfileAvatar } from '@/components/ProfileAvatar'
import { AppShell, useAppShellActions } from '@/components/patterns/app-shell'
import { PROFILE } from '@/data/profile'
import { DashboardView } from '@/components/DashboardView'
import { QUESTIONS } from '@/data/question-bank'
import { TOPICS } from '@/data/topics'
import type { CommandItemSpec } from '@/components/ui/command'
import type { ToastItem } from '@/components/ui/toast'
import { lazyNamed, useOpenedOnce } from '@/lib/lazy'
import { Page, useFirstVisit } from '@/components/patterns/page'
import { ThemeProvider, usePersistentTheme, useTheme, useThemeActions } from '@/components/patterns/theme'
import { useOverlay } from '@/lib/use-overlay'
import {
  buildPracticeQuestions,
  examReducer,
  OFFICIAL_EXAM_QUESTIONS,
} from '@/lib/exam-engine'
import { useExamProgress } from '@/lib/use-exam-progress'
import type { ExamConfig, NavSection, TopicSlug } from '@/types/exam'

const ExamView = lazyNamed(() => import('@/components/ExamView'), 'ExamView')
const QuestionBankView = lazyNamed(() => import('@/components/QuestionBankView'), 'QuestionBankView')
const ManualView = lazyNamed(() => import('@/components/ManualView'), 'ManualView')
const SettingsDialog = lazyNamed(() => import('@/components/SettingsDialog'), 'SettingsDialog')
const CommandPalette = lazyNamed(() => import('@/components/ui/command'), 'CommandPalette')
const ToastViewport = lazyNamed(() => import('@/components/ui/toast'), 'ToastViewport')

let preloadedCore = false
function preloadSecondarySurfaces() {
  if (preloadedCore) return
  preloadedCore = true
  void CommandPalette.preload()
  void ExamView.preload()
  void QuestionBankView.preload()
  void ManualView.preload()
  void SettingsDialog.preload()
}

const SUBMENU_SECTIONS: NavSection[] = ['bank', 'manual']

export default function App() {
  const theme = usePersistentTheme({
    prefix: 'protocol-clase-b',
    legacyPrefixes: ['protocol-apds'],
    unavailableAccents: ARCHIVED_ACCENTS,
  })
  return (
    <ThemeProvider state={theme.state} actions={theme.actions}>
      <AppShell.Provider>
        <DrivingWorkbench />
      </AppShell.Provider>
    </ThemeProvider>
  )
}

function DrivingWorkbench() {
  const { theme, accent, density } = useTheme()
  const { setTheme, setAccent, setDensity } = useThemeActions()
  const { closeDrawer } = useAppShellActions()

  const overlay = useOverlay()
  const { send: sendOverlay, bind: bindOverlay } = overlay
  const settingsOpen = overlay.active === 'settings'
  const commandOpen = overlay.active === 'command'

  const [activeSection, setActiveSection] = useState<NavSection>('dashboard')
  const [navSection, setNavSection] = useState<NavSection>('dashboard')
  const activeSectionRef = useRef<NavSection>(activeSection)
  activeSectionRef.current = activeSection
  const isFirstVisit = useFirstVisit(activeSection)

  const [sidebarMenu, setSidebarMenu] = useState<NavSection | null>(null)
  const [bankTopic, setBankTopic] = useState<TopicSlug | 'all'>('all')
  const [manualChapter, setManualChapter] = useState<number>(1)
  const [manualTargetPage, setManualTargetPage] = useState<number | null>(null)

  const { progress, recordExamCompletion, toggleBookmark, resetProgress } = useExamProgress()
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

  // Persist exam results once when an exam enters 'review' phase
  useEffect(() => {
    if (exam.phase !== 'review') return
    if (recordedExamIdRef.current === exam.id) return
    recordedExamIdRef.current = exam.id

    const durationSec = Math.max(1, Math.round((exam.finishedAt - exam.startedAt) / 1000))
    recordExamCompletion(
      {
        id: exam.id,
        mode: exam.config.mode,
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

    notify({
      title: exam.passed
        ? `Aprobado: ${exam.score}/${exam.maxScore} pts`
        : `Resultado: ${exam.score}/${exam.maxScore} pts (mín. ${exam.passThreshold})`,
    })
  }, [exam, notify, recordExamCompletion])

  const navTimerRef = useRef<number | null>(null)
  const cancelPendingNav = useCallback(() => {
    if (navTimerRef.current !== null) {
      window.clearTimeout(navTimerRef.current)
      navTimerRef.current = null
    }
  }, [])
  useEffect(() => cancelPendingNav, [cancelPendingNav])

  const navigate = useCallback(
    (section: NavSection) => {
      const hasSubmenu = SUBMENU_SECTIONS.includes(section)
      setSidebarMenu(hasSubmenu ? section : null)
      setNavSection(section)
      cancelPendingNav()
      if (section === activeSectionRef.current) return
      if (hasSubmenu) {
        navTimerRef.current = window.setTimeout(() => {
          navTimerRef.current = null
          startTransition(() => setActiveSection(section))
        }, 180)
      } else {
        startTransition(() => setActiveSection(section))
      }
    },
    [cancelPendingNav]
  )

  const navigateFromDrawer = useCallback(
    (section: NavSection) => {
      navigate(section)
      if (!SUBMENU_SECTIONS.includes(section)) closeDrawer()
    },
    [closeDrawer, navigate]
  )

  const selectBankTopic = useCallback(
    (topic: TopicSlug | 'all') => {
      cancelPendingNav()
      setNavSection('bank')
      setActiveSection('bank')
      setBankTopic(topic)
      closeDrawer()
    },
    [cancelPendingNav, closeDrawer]
  )

  const selectManualChapter = useCallback(
    (chapter: number, page?: number | null) => {
      cancelPendingNav()
      setNavSection('manual')
      setActiveSection('manual')
      setManualChapter(chapter)
      setManualTargetPage(page ?? null)
      closeDrawer()
    },
    [cancelPendingNav, closeDrawer]
  )

  const launchExam = useCallback(
    (config: ExamConfig) => {
      const picked = buildPracticeQuestions(QUESTIONS, config, progress)
      if (picked.length === 0) {
        notify({ title: 'No hay preguntas disponibles para ese filtro' })
        return
      }
      dispatchExam({ type: 'START', config, questions: picked })
      cancelPendingNav()
      setSidebarMenu(null)
      setNavSection('exam')
      setActiveSection('exam')
      closeDrawer()
    },
    [cancelPendingNav, closeDrawer, notify, progress]
  )

  const startOfficialExam = useCallback(() => {
    launchExam({
      mode: 'official',
      topic: 'all',
      filter: 'all',
      count: OFFICIAL_EXAM_QUESTIONS,
      title: 'Simulacro Oficial CONASET Clase B',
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

  const resumeExam = useCallback(() => {
    cancelPendingNav()
    setSidebarMenu(null)
    setNavSection('exam')
    setActiveSection('exam')
  }, [cancelPendingNav])

  const missedCount = useMemo(
    () => Object.values(progress.questions).filter((s) => !s.lastCorrect || s.correct < s.attempts).length,
    [progress.questions]
  )

  const closeSidebarMenu = useCallback(() => setSidebarMenu(null), [])
  const openSettings = useCallback(() => sendOverlay({ type: 'open', overlay: 'settings' }), [sendOverlay])
  const openCommand = useCallback(() => sendOverlay({ type: 'open', overlay: 'command' }), [sendOverlay])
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
        id: 'nav-dashboard',
        group: 'Navegación',
        label: 'Ir a Command Deck',
        icon: 'dashboard',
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

  return (
    <TooltipProvider>
      <AppShell.Root>
        <AppShell.Rail>
          <AppSidebar
            activeSection={navSection}
            onSelectSection={navigate}
            openMenu={sidebarMenu}
            onCloseMenu={closeSidebarMenu}
            bankTopic={bankTopic}
            onSelectBankTopic={selectBankTopic}
            manualChapter={manualChapter}
            onSelectManualChapter={selectManualChapter}
            hasActiveExam={exam.phase === 'active'}
            missedCount={missedCount}
            onStartOfficialExam={startOfficialExam}
            onStartMissedDrill={startMissedDrill}
            onStartDoublePointsDrill={startDoublePointsDrill}
            onOpenSettings={openSettings}
          />
        </AppShell.Rail>

        <AppShell.Drawer>
          <AppSidebarDrawer
            activeSection={navSection}
            onSelectSection={navigateFromDrawer}
            openMenu={sidebarMenu}
            onCloseMenu={closeSidebarMenu}
            bankTopic={bankTopic}
            onSelectBankTopic={selectBankTopic}
            manualChapter={manualChapter}
            onSelectManualChapter={selectManualChapter}
            hasActiveExam={exam.phase === 'active'}
            missedCount={missedCount}
            onStartOfficialExam={startOfficialExam}
            onStartMissedDrill={startMissedDrill}
            onStartDoublePointsDrill={startDoublePointsDrill}
            onOpenSettings={openSettings}
          />
        </AppShell.Drawer>

        <AppShell.TopBar>
          <AppShell.DrawerTrigger />
          <span className="flex min-w-0 flex-1 items-center gap-2">
            <BrandMark className="h-5 w-5 shrink-0 text-primary-ink" />
            <span className="type-display truncate text-[14px] uppercase text-on-surface">
              Protocol<span className="text-on-surface-muted">/</span>CLASE-B
            </span>
          </span>
          <button
            type="button"
            aria-label={`${PROFILE.name}, abrir ajustes`}
            onClick={openSettings}
            className="inline-flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-full hover:bg-surface-container-high"
          >
            <ProfileAvatar size={32} />
          </button>
        </AppShell.TopBar>

        <AppShell.Main>
          <Page.Root key={activeSection} animateIn={isFirstVisit}>
            <Suspense fallback={null}>
              {activeSection === 'dashboard' && (
                <DashboardView
                  progress={progress}
                  hasActiveExam={exam.phase === 'active'}
                  onLaunchExam={launchExam}
                  onResumeExam={resumeExam}
                  onOpenBank={(t) => selectBankTopic(t ?? 'all')}
                  onOpenManual={(ch) => selectManualChapter(ch ?? 1)}
                  onOpenCommand={openCommand}
                />
              )}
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
                  chapter={manualChapter}
                  targetPage={manualTargetPage}
                  onChapterChange={(ch) => {
                    setManualChapter(ch)
                    setManualTargetPage(null)
                  }}
                  onLaunchExam={launchExam}
                />
              )}
            </Suspense>
          </Page.Root>
        </AppShell.Main>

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
            <ToastViewport toasts={toasts} onDismiss={dismissToast} />
          </Suspense>
        )}
      </AppShell.Root>
    </TooltipProvider>
  )
}
