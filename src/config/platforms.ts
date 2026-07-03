import { Instagram, Youtube, Linkedin, Mail, type LucideProps } from 'lucide-react'
import type { ComponentType } from 'react'
import { XIcon } from '../components/icons'

type IconType = ComponentType<LucideProps>

export type PlatformId =
  | 'instagram'
  | 'youtube_short'
  | 'x'
  | 'linkedin'
  | 'newsletter'

export interface PlatformMeta {
  id: PlatformId
  label: string
  short: string
  hue: string
  icon: IconType
  /** Soft character ceiling used for the live counter. */
  charLimit: number
  /** Label for the `meta` field when the platform uses one. */
  metaLabel?: string
}

export const PLATFORMS: PlatformMeta[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    short: 'IG',
    hue: '#E1306C',
    icon: Instagram,
    charLimit: 2200,
  },
  {
    id: 'youtube_short',
    label: 'YouTube Short',
    short: 'Shorts',
    hue: '#FF3B30',
    icon: Youtube,
    charLimit: 900,
    metaLabel: 'Title',
  },
  {
    id: 'x',
    label: 'X',
    short: 'X',
    hue: '#0E0F13',
    icon: XIcon,
    charLimit: 280,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    short: 'IN',
    hue: '#0A66C2',
    icon: Linkedin,
    charLimit: 3000,
  },
  {
    id: 'newsletter',
    label: 'Newsletter',
    short: 'Mail',
    hue: '#F59E0B',
    icon: Mail,
    charLimit: 600,
    metaLabel: 'Subject',
  },
]

export const PLATFORM_MAP: Record<PlatformId, PlatformMeta> = Object.fromEntries(
  PLATFORMS.map((p) => [p.id, p]),
) as Record<PlatformId, PlatformMeta>

export type Goal = 'grow' | 'educate' | 'drive_clicks'

export const GOALS: { id: Goal; label: string }[] = [
  { id: 'grow', label: 'Grow' },
  { id: 'educate', label: 'Educate' },
  { id: 'drive_clicks', label: 'Drive clicks' },
]
