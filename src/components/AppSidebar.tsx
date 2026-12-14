import { memo } from 'react'
import { Sidebar } from '@/components/patterns/sidebar'
import { BrandMark, NotifyDot } from '@/components/patterns/brand'
import { HudRailDecor } from '@/components/HudRailDecor'
import { ProfileAvatar } from '@/components/ProfileAvatar'
import { PROFILE } from '@/data/profile'
import { QUESTION_COUNTS_BY_TOPIC, QUESTIONS } from '@/data/question-bank'
import { TOPICS } from '@/data/topics'
import type { NavSection, TopicSlug } from '@/types/exam'

export interface AppSidebarNav {
  activeSection: NavSection
  onSelectSection: (section: NavSection) => void
  openMenu: NavSection | null
  onCloseMenu: () => void
  bankTopic: TopicSlug | 'all'
  onSelectBankTopic: (topic: TopicSlug | 'all') => void
  manualChapter: number
  onSelectManualChapter: (chapter: number) => void
  hasActiveExam: boolean
  missedCount: number
  onStartOfficialExam: () => void
  onStartMissedDrill: () => void
  onStartDoublePointsDrill: () => void
}

function AppSidebarBrand({ onSelect }: { onSelect: () => void }) {
  return (
    <Sidebar.Brand
      label="Protocol Clase B — Command Deck"
      mark={<BrandMark className="h-5 w-5 shrink-0 text-primary-ink" />}
      onSelect={onSelect}
    >
      Protocol<Sidebar.BrandMuted>/</Sidebar.BrandMuted>CLASE-B
    </Sidebar.Brand>
  )
}

export function AppSidebarMenus({
  activeSection,
  onSelectSection,
  openMenu,
  onCloseMenu,
  bankTopic,
  onSelectBankTopic,
  manualChapter,
  onSelectManualChapter,
  hasActiveExam,
  missedCount,
  onStartMissedDrill,
  onStartDoublePointsDrill,
}: AppSidebarNav) {
  const is = (section: NavSection) => activeSection === section
  return (
    <Sidebar.Menus openMenu={openMenu}>
      <Sidebar.Menu label="Main">
        <Sidebar.Item
          icon="dashboard"
          label="Command Deck"
          active={is('dashboard')}
          onSelect={() => onSelectSection('dashboard')}
        />
        <Sidebar.Item
          icon="quiz"
          label="Simulador"
          active={is('exam')}
          onSelect={() => onSelectSection('exam')}
        >
          {hasActiveExam && <Sidebar.Badge>Live</Sidebar.Badge>}
        </Sidebar.Item>
        <Sidebar.Item
          icon="library_books"
          label="Banco de Preguntas"
          active={is('bank')}
          onSelect={() => onSelectSection('bank')}
        >
          <Sidebar.Badge>{QUESTIONS.length}</Sidebar.Badge>
          <Sidebar.Chevron />
        </Sidebar.Item>
        <Sidebar.Item
          icon="menu_book"
          label="Manual CONASET"
          active={is('manual')}
          onSelect={() => onSelectSection('manual')}
        >
          <Sidebar.Badge>9</Sidebar.Badge>
          <Sidebar.Chevron />
        </Sidebar.Item>

        <Sidebar.Separator />
        <Sidebar.Label>Drills Rápidos</Sidebar.Label>

        <Sidebar.Item
          icon="bolt"
          size="sm"
          label="Doble Puntaje (×2)"
          onSelect={onStartDoublePointsDrill}
        />
        <Sidebar.Item
          icon="replay"
          size="sm"
          label="Repasar Falladas"
          onSelect={onStartMissedDrill}
        >
          {missedCount > 0 && (
            <>
              <NotifyDot />
              <Sidebar.Count>{missedCount}</Sidebar.Count>
            </>
          )}
        </Sidebar.Item>
      </Sidebar.Menu>

      <Sidebar.SubMenu id="bank" label="Banco de Preguntas">
        <Sidebar.Back onSelect={onCloseMenu}>Banco de Preguntas</Sidebar.Back>
        <Sidebar.Label>Capítulos CONASET</Sidebar.Label>
        <Sidebar.SubItem
          icon="apps"
          label="Todas las preguntas"
          active={bankTopic === 'all'}
          onSelect={() => onSelectBankTopic('all')}
        >
          <Sidebar.Count>{QUESTION_COUNTS_BY_TOPIC.all}</Sidebar.Count>
        </Sidebar.SubItem>
        {TOPICS.map((t) => (
          <Sidebar.SubItem
            key={t.slug}
            icon={t.icon}
            label={`${t.chapter}. ${t.shortTitle}`}
            active={bankTopic === t.slug}
            onSelect={() => onSelectBankTopic(t.slug)}
          >
            <Sidebar.Count>{QUESTION_COUNTS_BY_TOPIC[t.slug]}</Sidebar.Count>
          </Sidebar.SubItem>
        ))}
      </Sidebar.SubMenu>

      <Sidebar.SubMenu id="manual" label="Manual CONASET 2024">
        <Sidebar.Back onSelect={onCloseMenu}>Manual CONASET 2024</Sidebar.Back>
        <Sidebar.Label>Capítulos (170 págs.)</Sidebar.Label>
        {TOPICS.map((t) => (
          <Sidebar.SubItem
            key={t.chapter}
            icon={t.icon}
            label={`Cap. ${t.chapter} · ${t.shortTitle}`}
            active={manualChapter === t.chapter}
            onSelect={() => onSelectManualChapter(t.chapter)}
          />
        ))}
      </Sidebar.SubMenu>
    </Sidebar.Menus>
  )
}

export function AppSidebarFooter({ onOpenSettings }: { onOpenSettings: () => void }) {
  return (
    <Sidebar.Footer>
      <Sidebar.FooterDecor>
        <HudRailDecor className="mx-2 mb-1.5 mt-1 h-[52px] w-[184px] text-on-surface-muted/50" />
      </Sidebar.FooterDecor>
      <Sidebar.ThemeSwitch />
      <Sidebar.FooterLink
        href="https://github.com/ayanoteaspoon/protocol-apds"
        icon="code"
        flipId="github-icon"
        tooltip="Built with Protocol APDS"
      >
        Protocol APDS
      </Sidebar.FooterLink>
      <Sidebar.Profile
        name={PROFILE.name}
        role={PROFILE.role}
        avatar={(size) => <ProfileAvatar size={size} />}
        onOpenSettings={onOpenSettings}
      />
    </Sidebar.Footer>
  )
}

export interface AppSidebarProps extends AppSidebarNav {
  onOpenSettings: () => void
}

export const AppSidebar = memo(function AppSidebar({ onOpenSettings, ...nav }: AppSidebarProps) {
  return (
    <Sidebar.Root>
      <Sidebar.Body>
        <Sidebar.Header>
          <AppSidebarBrand onSelect={() => nav.onSelectSection('dashboard')} />
        </Sidebar.Header>
        <Sidebar.Action icon="play_arrow" tooltip="Iniciar Simulacro Oficial 35P" onSelect={nav.onStartOfficialExam}>
          Simulacro 35P
        </Sidebar.Action>
        <AppSidebarMenus {...nav} />
      </Sidebar.Body>
      <AppSidebarFooter onOpenSettings={onOpenSettings} />
    </Sidebar.Root>
  )
})

export const AppSidebarDrawer = memo(function AppSidebarDrawer({ onOpenSettings, ...nav }: AppSidebarProps) {
  return (
    <Sidebar.Root variant="drawer">
      <Sidebar.Body>
        <Sidebar.Header>
          <AppSidebarBrand onSelect={() => nav.onSelectSection('dashboard')} />
          <Sidebar.Close />
        </Sidebar.Header>
        <Sidebar.Action icon="play_arrow" tooltip="Iniciar Simulacro Oficial 35P" onSelect={nav.onStartOfficialExam}>
          Simulacro 35P
        </Sidebar.Action>
        <AppSidebarMenus {...nav} />
      </Sidebar.Body>
      <AppSidebarFooter onOpenSettings={onOpenSettings} />
    </Sidebar.Root>
  )
})
