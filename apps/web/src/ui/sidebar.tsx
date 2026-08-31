import * as stylex from '@stylexjs/stylex'
import { Link } from '@tanstack/react-router'
import type { ComponentType, SVGProps } from 'react'
import { color, font, radius } from '../theme/tokens.stylex'
import { useDashboard } from '../store/dashboard'
import type { Scope } from '../lib/ledger'
import {
  IconAnalytics,
  IconAsk,
  IconCollapse,
  IconImport,
  IconOverview,
  IconReview,
  IconSettings,
  IconTransactions,
} from './icons'
import { Button } from './button'
import { Segmented } from './segmented'
import { ThemeToggle } from './theme-toggle'

const styles = stylex.create({
  aside: {
    width: 220,
    flexShrink: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
    padding: '14px 10px 12px',
    borderRightWidth: 1,
    borderRightStyle: 'solid',
    borderRightColor: color.rule,
    backgroundColor: color.paper,
    position: 'sticky',
    top: 0,
    height: '100dvh',
    overflowY: 'auto',
  },
  asideCollapsed: {
    width: 56,
    alignItems: 'center',
    paddingInline: 8,
  },
  brand: {
    display: 'flex',
    alignItems: 'baseline',
    gap: 7,
    padding: '2px 10px 10px',
    fontSize: 17,
    fontWeight: 700,
    letterSpacing: '-0.01em',
    color: color.ink,
  },
  brandCollapsed: {
    padding: '2px 0 10px',
  },
  brandSub: {
    fontSize: 11,
    fontWeight: 400,
    color: color.ink3,
    fontFamily: font.mono,
  },
  scopeWrap: {
    padding: '0 6px 10px',
  },
  nav: {
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
  },
  item: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '6px 10px',
    borderRadius: radius.md,
    fontSize: 13.5,
    color: color.ink2,
    textDecoration: 'none',
    backgroundColor: {
      default: 'transparent',
      ':hover': color.hover,
    },
  },
  itemCollapsed: {
    justifyContent: 'center',
    width: 36,
    paddingInline: 0,
  },
  itemActive: {
    backgroundColor: {
      default: color.wash,
      ':hover': color.wash,
    },
    color: color.ink,
    fontWeight: 500,
  },
  spacer: {
    flex: 1,
  },
  footer: {
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
    borderTopWidth: 1,
    borderTopStyle: 'solid',
    borderTopColor: color.ruleSoft,
    paddingTop: 8,
  },
  footerRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingInline: 4,
  },
  footerRowCollapsed: {
    flexDirection: 'column',
    gap: 6,
  },
  ghostBtnCollapsed: {
    justifyContent: 'center',
    width: 36,
    paddingInline: 0,
  },
})

interface NavItem {
  to: string
  label: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
}

const NAV: NavItem[] = [
  { to: '/', label: '总览', icon: IconOverview },
  { to: '/transactions', label: '流水', icon: IconTransactions },
  { to: '/analytics', label: '分析', icon: IconAnalytics },
  { to: '/import', label: '导入', icon: IconImport },
  { to: '/review', label: '审核', icon: IconReview },
  { to: '/settings', label: '设置', icon: IconSettings },
]

const SCOPES: readonly { value: Scope; label: string }[] = [
  { value: '家庭', label: '家庭' },
  { value: '我', label: '我' },
  { value: '老婆', label: '老婆' },
]

export function Sidebar() {
  const collapsed = useDashboard((s) => s.collapsed)
  const setCollapsed = useDashboard((s) => s.setCollapsed)
  const scope = useDashboard((s) => s.scope)
  const setScope = useDashboard((s) => s.setScope)

  return (
    <aside {...stylex.props(styles.aside, collapsed && styles.asideCollapsed)}>
      <div {...stylex.props(styles.brand, collapsed && styles.brandCollapsed)}>
        {collapsed ? '账' : '账房'}
        {collapsed ? null : <span {...stylex.props(styles.brandSub)}>zhangfang</span>}
      </div>
      {collapsed ? null : (
        <div {...stylex.props(styles.scopeWrap)}>
          <Segmented items={SCOPES} value={scope} onChange={setScope} ariaLabel="视角" />
        </div>
      )}
      <nav {...stylex.props(styles.nav)}>
        {NAV.map((item) => {
          const Icon = item.icon
          return (
            <Link
              key={item.to}
              to={item.to}
              title={collapsed ? item.label : undefined}
              {...stylex.props(styles.item, collapsed && styles.itemCollapsed)}
              activeProps={{
                ...stylex.props(
                  styles.item,
                  collapsed && styles.itemCollapsed,
                  styles.itemActive,
                ),
              }}
              activeOptions={{ exact: item.to === '/' }}
            >
              <Icon />
              {collapsed ? null : item.label}
            </Link>
          )
        })}
      </nav>
      <div {...stylex.props(styles.spacer)} />
      <div {...stylex.props(styles.footer)}>
        <Button
          variant="ghost"
          block={!collapsed}
          title="问账单（后续版本）"
          style={collapsed ? styles.ghostBtnCollapsed : undefined}
        >
          <IconAsk />
          {collapsed ? null : '问账单'}
        </Button>
        <div {...stylex.props(styles.footerRow, collapsed && styles.footerRowCollapsed)}>
          <ThemeToggle />
          <Button
            variant="icon"
            aria-label={collapsed ? '展开侧边栏' : '折叠侧边栏'}
            title={collapsed ? '展开侧边栏' : '折叠侧边栏'}
            onClick={() => setCollapsed(!collapsed)}
          >
            <IconCollapse />
          </Button>
        </div>
      </div>
    </aside>
  )
}
