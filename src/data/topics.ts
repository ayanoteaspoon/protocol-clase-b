import type { TopicSlug } from '@/types/exam'

export interface TopicMeta {
  chapter: number
  slug: TopicSlug
  shortTitle: string
  title: string
  pages: string
  icon: string
}

export const TOPICS: TopicMeta[] = [
  {
    chapter: 1,
    slug: 'siniestros-transito',
    shortTitle: 'Siniestros',
    title: 'Los siniestros de tránsito',
    pages: '5–9',
    icon: 'warning',
  },
  {
    chapter: 2,
    slug: 'principios-conduccion',
    shortTitle: 'Principios y Mecánica',
    title: 'Los principios de la conducción',
    pages: '10–31',
    icon: 'build',
  },
  {
    chapter: 3,
    slug: 'convivencia-vial',
    shortTitle: 'Convivencia Vial',
    title: 'Convivencia Vial',
    pages: '32–35',
    icon: 'groups',
  },
  {
    chapter: 4,
    slug: 'persona-transito',
    shortTitle: 'Alcohol y Fatiga',
    title: 'La persona en el tránsito',
    pages: '36–66',
    icon: 'psychology',
  },
  {
    chapter: 5,
    slug: 'usuarios-vulnerables',
    shortTitle: 'Usuarios Vulnerables',
    title: 'Las y los usuarios vulnerables',
    pages: '67–75',
    icon: 'directions_walk',
  },
  {
    chapter: 6,
    slug: 'normas-circulacion',
    shortTitle: 'Normas y Señales',
    title: 'Normas de circulación',
    pages: '76–107',
    icon: 'traffic',
  },
  {
    chapter: 7,
    slug: 'circunstancias-especiales',
    shortTitle: 'Clima y Noche',
    title: 'Conducción en circunstancias especiales',
    pages: '108–125',
    icon: 'thunderstorm',
  },
  {
    chapter: 8,
    slug: 'conduccion-eficiente',
    shortTitle: 'Conducción Eficiente',
    title: 'Conducción eficiente',
    pages: '126–134',
    icon: 'eco',
  },
  {
    chapter: 9,
    slug: 'informaciones-importantes',
    shortTitle: 'Leyes y Emergencias',
    title: 'Informaciones importantes',
    pages: '135–170',
    icon: 'gavel',
  },
]

export const TOPIC_MAP: Record<TopicSlug, TopicMeta> = Object.fromEntries(
  TOPICS.map((t) => [t.slug, t])
) as Record<TopicSlug, TopicMeta>
