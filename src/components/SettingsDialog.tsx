import { useState } from 'react'
import {
  AppInstall,
  ARCHIVED_ACCENTS,
  Button,
  ConfirmDialog,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  Icon,
  SegmentedControl,
  Settings,
  THEME_OPTIONS,
  ToggleGroup,
  type Density,
  type ThemeAccent,
  type ThemeMode,
} from '@teaspoonlabs/protocol-apds'
import { THEME_LABELS } from '@/data/appearance'
import { swUpdater, useSwUpdate, type SwUpdateStatus } from '@/lib/sw-update'

const UPDATE_STATUS_TEXT: Record<SwUpdateStatus, string> = {
  idle: 'Comprueba si hay una versión más reciente.',
  checking: 'Buscando actualización…',
  'up-to-date': 'Ya tienes la versión más reciente.',
  'update-available': 'Hay una nueva versión lista para instalar.',
  restarting: 'Reiniciando para actualizar…',
  offline: 'Sin conexión. No se pudo comprobar si hay actualizaciones.',
  unsupported: 'Las actualizaciones sin conexión no están disponibles en este navegador.',
  error: 'No se pudo comprobar si hay actualizaciones.',
}

interface SettingsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  theme: ThemeMode
  accent: ThemeAccent
  onSelectTheme: (mode: ThemeMode, accent: ThemeAccent) => void
  density: Density
  onDensityChange: (density: Density) => void
  hasActiveQuiz?: boolean
  onResetProgress: () => void
}

/** 3-state theme switch: Dark · Hybrid (dark chrome + stone canvas) · Light. */
export function ThemeSwitch({
  mode,
  accent,
  onSelect,
}: {
  mode: ThemeMode
  accent: ThemeAccent
  onSelect: (mode: ThemeMode, accent: ThemeAccent) => void
}) {
  return (
    <Settings.Row>
      <span className="type-label text-on-surface-muted">Tema</span>
      <ToggleGroup.Root
        type="single"
        size="sm"
        aria-label="Tema"
        value={`${mode}:${accent}`}
        onValueChange={(next) => {
          if (!next) return
          const [nextMode, nextAccent] = next.split(':') as [ThemeMode, ThemeAccent]
          if (!ARCHIVED_ACCENTS.includes(nextAccent)) onSelect(nextMode, nextAccent)
        }}
      >
        {THEME_OPTIONS.map((opt) => {
          const archived = ARCHIVED_ACCENTS.includes(opt.accent)
          return (
            <ToggleGroup.Item
              key={`${opt.mode}-${opt.accent}`}
              value={`${opt.mode}:${opt.accent}`}
              disabled={archived}
            >
              <span
                aria-hidden="true"
                className="relative h-3.5 w-3.5 shrink-0 overflow-hidden rounded-[4px] ring-1 ring-outline/80"
                style={{ background: opt.preview.surface }}
              >
                {opt.preview.chrome && (
                  <span className="absolute inset-y-0 left-0 w-[42%]" style={{ background: opt.preview.chrome }} />
                )}
                <span
                  className="absolute bottom-0 right-0 h-2 w-2"
                  style={{ background: opt.preview.accent, clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
                />
              </span>
              <span>{THEME_LABELS[opt.mode]}</span>
            </ToggleGroup.Item>
          )
        })}
      </ToggleGroup.Root>
    </Settings.Row>
  )
}

/** Comfortable ⇄ compact: resizes controls and table rows app-wide. */
export function DensitySwitch({ density, onChange }: { density: Density; onChange: (d: Density) => void }) {
  return (
    <Settings.Row>
      <span className="type-label text-on-surface-muted">Densidad</span>
      <SegmentedControl
        width="responsive"
        aria-label="Densidad"
        value={density}
        onChange={onChange}
        options={[
          { value: 'comfortable', label: 'Cómoda', icon: 'density_medium' },
          { value: 'compact', label: 'Compacta', icon: 'density_small' },
        ]}
      />
    </Settings.Row>
  )
}

export function SettingsDialog({
  open,
  onOpenChange,
  theme,
  accent,
  onSelectTheme,
  density,
  onDensityChange,
  hasActiveQuiz = false,
  onResetProgress,
}: SettingsDialogProps) {
  const sw = useSwUpdate()
  const [confirmQuizRestart, setConfirmQuizRestart] = useState(false)

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) setConfirmQuizRestart(false)
    onOpenChange(nextOpen)
  }

  function handleRestartClick() {
    if (hasActiveQuiz) {
      setConfirmQuizRestart(true)
      return
    }
    swUpdater.applyUpdate()
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="w-[min(92vw,460px)] gap-5">
        <DialogHeader>
          <DialogTitle>Ajustes</DialogTitle>
          <DialogDescription>Tus preferencias y tu progreso se guardan en este navegador.</DialogDescription>
        </DialogHeader>

        <AppInstall.Trigger variant="tonal" size="lg">
          Instalar aplicación
        </AppInstall.Trigger>

        <Settings.Section aria-labelledby="settings-appearance">
          <Settings.Heading id="settings-appearance">Apariencia</Settings.Heading>
          <Settings.Body>
            <ThemeSwitch mode={theme} accent={accent} onSelect={onSelectTheme} />
            <DensitySwitch density={density} onChange={onDensityChange} />
          </Settings.Body>
        </Settings.Section>

        <Settings.Section aria-labelledby="settings-updates">
          <Settings.Heading id="settings-updates">Actualizaciones</Settings.Heading>
          <Settings.Body className="gap-2 px-3 py-2.5">
            <p role="status" aria-live="polite" className="text-xs leading-relaxed text-on-surface-variant">
              {UPDATE_STATUS_TEXT[sw.status]}
            </p>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="surface"
                size="sm"
                disabled={sw.status === 'checking' || sw.status === 'restarting'}
                onClick={() => void swUpdater.checkForUpdate(true)}
              >
                <Icon name="replay" size={16} />
                Buscar actualización
              </Button>
              {sw.updateAvailable && (
                <Button
                  variant="filled"
                  size="sm"
                  disabled={sw.status === 'restarting'}
                  onClick={handleRestartClick}
                >
                  Reiniciar para actualizar
                </Button>
              )}
            </div>
            <ConfirmDialog
              open={confirmQuizRestart && hasActiveQuiz}
              onOpenChange={setConfirmQuizRestart}
              title="Tienes un intento en curso"
              description="Si reinicias ahora para actualizar, perderás las respuestas actuales sin guardar."
              cancelLabel="Seguir con el intento"
              confirmLabel="Confirmar reinicio"
              tone="danger"
              onConfirm={() => {
                setConfirmQuizRestart(false)
                swUpdater.applyUpdate()
              }}
            />
          </Settings.Body>
        </Settings.Section>

        <Settings.Section aria-labelledby="settings-local-data">
          <Settings.Heading id="settings-local-data">Datos locales</Settings.Heading>
          <Settings.Body className="p-2">
            <ConfirmDialog
              trigger={
                <Button variant="danger">
                  <Icon name="delete_outline" size={16} />
                  Reiniciar progreso
                </Button>
              }
              title="¿Reiniciar progreso?"
              description="Se borrarán tus lecciones leídas, capítulos aprobados, marcadores y estadísticas guardadas en este navegador."
              cancelLabel="Cancelar"
              confirmLabel="Reiniciar progreso"
              tone="danger"
              onConfirm={() => {
                onResetProgress()
                onOpenChange(false)
              }}
            />
          </Settings.Body>
        </Settings.Section>

        <Settings.Section aria-labelledby="settings-developer">
          <Settings.Heading id="settings-developer">Desarrollador</Settings.Heading>
          <Settings.Body>
            <a
              href="https://github.com/ayanoteaspoon"
              target="_blank"
              rel="noreferrer"
              className="flex min-h-11 items-center justify-between gap-2 rounded-xl px-2 text-sm hover:bg-surface-container-high"
            >
              <span className="font-semibold text-on-surface">@ayanoteaspoon</span>
              <span className="flex items-center gap-1 text-xs text-on-surface-variant">
                GitHub <Icon name="open_in_new" size={14} />
              </span>
            </a>
            <Button variant="surface" asChild>
              <a href="https://github.com/ayanoteaspoon/protocol-clase-b" target="_blank" rel="noreferrer">
                <Icon name="code" size={16} />
                Código fuente
              </a>
            </Button>
          </Settings.Body>
        </Settings.Section>
      </DialogContent>
    </Dialog>
  )
}
