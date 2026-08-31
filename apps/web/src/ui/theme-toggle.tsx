import { useDashboard, type ThemeMode } from '../store/dashboard'
import { Button } from './button'

const NEXT: Record<ThemeMode, ThemeMode> = { system: 'light', light: 'dark', dark: 'system' }
const LABEL: Record<ThemeMode, string> = { system: '跟随系统', light: '亮色', dark: '暗色' }

function Icon({ mode }: { mode: ThemeMode }) {
  if (mode === 'light')
    return (
      <svg viewBox="0 0 16 16" width={14} height={14} fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round">
        <circle cx={8} cy={8} r={3.2} />
        <path d="M8 1.5v1.8M8 12.7v1.8M1.5 8h1.8M12.7 8h1.8M3.4 3.4l1.3 1.3M11.3 11.3l1.3 1.3M12.6 3.4l-1.3 1.3M4.7 11.3l-1.3 1.3" />
      </svg>
    )
  if (mode === 'dark')
    return (
      <svg viewBox="0 0 16 16" width={14} height={14} fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinejoin="round">
        <path d="M13.5 9.7A5.8 5.8 0 0 1 6.3 2.5a5.8 5.8 0 1 0 7.2 7.2Z" />
      </svg>
    )
  return (
    <svg viewBox="0 0 16 16" width={14} height={14} fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinejoin="round">
      <rect x={1.8} y={2.8} width={12.4} height={8.4} rx={1.5} />
      <path d="M5.5 13.8h5" />
    </svg>
  )
}

export function ThemeToggle() {
  const theme = useDashboard((s) => s.theme)
  const setTheme = useDashboard((s) => s.setTheme)
  return (
    <Button
      variant="icon"
      title={`主题：${LABEL[theme]}`}
      aria-label={`切换主题，当前${LABEL[theme]}`}
      onClick={() => setTheme(NEXT[theme])}
    >
      <Icon mode={theme} />
    </Button>
  )
}
