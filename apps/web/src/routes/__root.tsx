import * as stylex from '@stylexjs/stylex'
import { createRootRoute, Outlet } from '@tanstack/react-router'
import { darkTheme, lightTheme } from '../theme/themes.stylex'
import { color, font } from '../theme/tokens.stylex'
import { useDashboard, useEffectiveScheme } from '../store/dashboard'
import { Sidebar } from '../ui/sidebar'

const styles = stylex.create({
  app: {
    minHeight: '100dvh',
    display: 'flex',
    backgroundColor: color.paper,
    color: color.ink,
    fontFamily: font.sans,
    fontSize: 14,
    lineHeight: 1.5,
  },
  main: {
    flex: 1,
    minWidth: 0,
    paddingInline: 28,
    paddingBottom: 32,
    maxWidth: 1280,
    marginInline: 'auto',
  },
})

function Root() {
  const theme = useDashboard((s) => s.theme)
  const scheme = useEffectiveScheme()
  return (
    <div
      {...stylex.props(theme === 'light' && lightTheme, theme === 'dark' && darkTheme, styles.app)}
      style={{ colorScheme: scheme }}
    >
      <Sidebar />
      <main {...stylex.props(styles.main)}>
        <Outlet />
      </main>
    </div>
  )
}

export const Route = createRootRoute({
  component: Root,
})
