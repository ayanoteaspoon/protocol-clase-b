import {
  AppInstall,
  ARCHIVED_ACCENTS,
  Button,
  cn,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  Icon,
  THEME_OPTIONS,
  Tooltip,
  type Density,
  type ThemeAccent,
  type ThemeMode,
} from '@teaspoonlabs/protocol-apds'
import { THEME_LABELS } from '@/data/appearance'

interface SettingsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  theme: ThemeMode
  accent: ThemeAccent
  onSelectTheme: (mode: ThemeMode, accent: ThemeAccent) => void
  density: Density
  onDensityChange: (density: Density) => void
  onResetProgress: () => void
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="flex min-w-0 flex-col gap-1.5">
      <h3 className="type-label px-1 text-on-surface-muted">{label}</h3>
      <div className="flex flex-col gap-1 rounded-2xl bg-surface-dialog-card p-2 ring-1 ring-outline-variant/60">
        {children}
      </div>
    </section>
  )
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
    <div className="mb-1 flex flex-wrap items-center justify-between gap-2 px-2 py-1">
      <span className="type-label text-on-surface-muted">Tema</span>
      <div
        role="radiogroup"
        aria-label="Tema"
        className="flex items-center rounded-full bg-surface-dialog p-0.5 ring-1 ring-outline-variant/60"
      >
        {THEME_OPTIONS.map((opt) => {
          const archived = ARCHIVED_ACCENTS.includes(opt.accent)
          const selected = opt.mode === mode && opt.accent === accent
          return (
            <button
              key={`${opt.mode}-${opt.accent}`}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-disabled={archived}
              onClick={() => !archived && onSelect(opt.mode, opt.accent)}
              className={cn(
                'inline-flex h-7 items-center gap-1.5 rounded-full px-2 text-[12px] font-medium transition-colors duration-100',
                archived ? 'cursor-not-allowed opacity-35' : 'cursor-pointer',
                selected
                  ? 'bg-surface-floating text-on-surface shadow-xs'
                  : 'text-on-surface-muted hover:text-on-surface'
              )}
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
            </button>
          )
        })}
      </div>
    </div>
  )
}

/** Comfortable ⇄ compact: resizes controls and table rows app-wide. */
export function DensitySwitch({ density, onChange }: { density: Density; onChange: (d: Density) => void }) {
  return (
    <div className="mb-1 flex flex-wrap items-center justify-between gap-2 px-2 py-1">
      <span className="type-label text-on-surface-muted">Densidad</span>
      <div
        role="radiogroup"
        aria-label="Densidad"
        className="flex rounded-full bg-surface-dialog p-0.5 ring-1 ring-outline-variant/60"
      >
        {(
          [
            ['comfortable', 'density_medium', 'Cómoda'],
            ['compact', 'density_small', 'Compacta'],
          ] as const
        ).map(([value, icon, label]) => (
          <Tooltip key={value} content={label}>
            <button
              type="button"
              role="radio"
              aria-checked={density === value}
              aria-label={label}
              onClick={() => onChange(value)}
              className={cn(
                'inline-flex h-6 w-8 cursor-pointer items-center justify-center rounded-full transition-colors duration-100',
                density === value
                  ? 'bg-surface-floating text-on-surface shadow-xs'
                  : 'text-on-surface-muted hover:text-on-surface'
              )}
            >
              <Icon name={icon} size={15} />
            </button>
          </Tooltip>
        ))}
      </div>
    </div>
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
  onResetProgress,
}: SettingsDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[min(92vw,460px)] gap-5">
        <DialogHeader>
          <DialogTitle>Ajustes</DialogTitle>
          <DialogDescription>Tus preferencias y tu progreso se guardan en este navegador.</DialogDescription>
        </DialogHeader>

        <AppInstall.Trigger variant="tonal" size="lg">
          Instalar aplicación
        </AppInstall.Trigger>
        <Section label="Apariencia">
          <ThemeSwitch mode={theme} accent={accent} onSelect={onSelectTheme} />
          <DensitySwitch density={density} onChange={onDensityChange} />
        </Section>

        <Section label="Datos locales">
          <div className="flex flex-wrap gap-2 p-1">
            <Button
              variant="danger"
              onClick={() => {
                onResetProgress()
                onOpenChange(false)
              }}
            >
              <Icon name="delete_outline" size={16} />
              Reiniciar progreso
            </Button>
          </div>
        </Section>

        <Section label="Desarrollador">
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
        </Section>
      </DialogContent>
    </Dialog>
  )
}
