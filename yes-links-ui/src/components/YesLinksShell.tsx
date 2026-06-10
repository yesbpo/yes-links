'use client'

import React from 'react'
import { BarChart3, Link2 } from 'lucide-react'
import { Sidebar } from '@yesbpo/ui'
import type { NavItem, SidebarUser } from '@yesbpo/ui'

// Ítems de navegación del shell
const NAV_ITEMS: NavItem[] = [
  {
    key: 'links',
    label: 'Enlaces Activos',
    icon: Link2,
  },
  {
    key: 'stats',
    label: 'Estadísticas Globales',
    icon: BarChart3,
  },
]

// Usuario ficticio requerido por Sidebar (no expuesto al usuario final en esta shell)
const SHELL_USER: SidebarUser = {
  name: 'YES Links',
  role: 'Precision SDK',
}

export interface YesLinksShellProps {
  activeTab: 'links' | 'stats' | 'dashboard'
  onNavigate?: (key: string) => void
  children: React.ReactNode
}

export const YesLinksShell: React.FC<YesLinksShellProps> = ({
  activeTab,
  onNavigate = () => {},
  children,
}) => {
  // Mapear activeTab al activeKey del Sidebar
  const activeKey =
    activeTab === 'stats' ? 'stats' : 'links'

  return (
    <div
      className="yes-link-root"
      style={{
        display: 'flex',
        minHeight: '100vh',
        background: 'var(--yl-bg, var(--yes-color-bg))',
      }}
    >
      <Sidebar
        product="YES Links"
        navItems={NAV_ITEMS}
        activeKey={activeKey}
        onNavigate={onNavigate}
        user={SHELL_USER}
        onLogout={() => undefined}
        data-testid="yes-links-sidebar"
      />

      <main
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: 'var(--yes-space-6, 24px)',
        }}
      >
        {children}
      </main>
    </div>
  )
}
