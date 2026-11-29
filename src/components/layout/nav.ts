import type { LinkProps } from '@tanstack/react-router'
import {
  BookOpenIcon,
  KeyRoundIcon,
  LayoutDashboardIcon,
  PersonStandingIcon,
  ShirtIcon,
  SparklesIcon,
  UserRoundIcon,
  type LucideIcon,
} from 'lucide-react'

export interface NavItem {
  title: string
  to: NonNullable<LinkProps['to']>
  icon: LucideIcon
  badge?: string
}

export interface NavGroup {
  label: string
  items: NavItem[]
}

export const navGroups: NavGroup[] = [
  {
    label: 'Workspace',
    items: [
      { title: 'Gallery Overview', to: '/', icon: LayoutDashboardIcon },
      { title: 'AI Character Studio', to: '/studio', icon: SparklesIcon, badge: 'PRO' },
    ],
  },
  {
    label: 'Reference Galleries',
    items: [
      { title: 'Pose Library', to: '/poses', icon: PersonStandingIcon, badge: '1,439' },
      { title: 'Costume Library', to: '/costumes', icon: ShirtIcon, badge: '3,224' },
      { title: 'Portrait Library', to: '/portraits', icon: UserRoundIcon, badge: '1,499' },
    ],
  },
  {
    label: 'Settings & Help',
    items: [
      { title: 'API Settings', to: '/settings', icon: KeyRoundIcon },
      { title: 'Guide & Disclaimer', to: '/guide', icon: BookOpenIcon },
    ],
  },
]

const allItems = navGroups.flatMap((g) => g.items)

export function activeNavTo(pathname: string): string | undefined {
  let best: string | undefined
  for (const { to } of allItems) {
    const hit = to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(`${to}/`)
    if (hit && (!best || to.length > best.length)) best = to
  }
  return best
}
