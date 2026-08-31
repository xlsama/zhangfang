import { useSyncExternalStore } from 'react'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Granularity, Scope, TimeRange } from '../lib/ledger'

export type ThemeMode = 'system' | 'light' | 'dark'

interface DashboardState {
  scope: Scope
  gran: Granularity
  theme: ThemeMode
  collapsed: boolean
  range: TimeRange
  setScope: (scope: Scope) => void
  setGran: (gran: Granularity) => void
  setTheme: (theme: ThemeMode) => void
  setCollapsed: (collapsed: boolean) => void
  setRange: (range: TimeRange) => void
}

export const useDashboard = create<DashboardState>()(
  persist(
    (set) => ({
      scope: '家庭',
      gran: 'month',
      theme: 'system',
      collapsed: false,
      range: { preset: 'all' },
      setScope: (scope) => set({ scope }),
      setGran: (gran) => set({ gran }),
      setTheme: (theme) => set({ theme }),
      setCollapsed: (collapsed) => set({ collapsed }),
      setRange: (range) => set({ range }),
    }),
    { name: 'zhangfang-dashboard' },
  ),
)

const darkQuery = () => window.matchMedia('(prefers-color-scheme: dark)')

function useSystemDark(): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mq = darkQuery()
      mq.addEventListener('change', onChange)
      return () => mq.removeEventListener('change', onChange)
    },
    () => darkQuery().matches,
  )
}

export function useEffectiveScheme(): 'light' | 'dark' {
  const theme = useDashboard((s) => s.theme)
  const systemDark = useSystemDark()
  if (theme !== 'system') return theme
  return systemDark ? 'dark' : 'light'
}
