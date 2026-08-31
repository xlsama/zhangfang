import * as stylex from '@stylexjs/stylex'
import type { ReactNode } from 'react'
import { color } from '../theme/tokens.stylex'

const styles = stylex.create({
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: 16,
    paddingBlock: 14,
    borderBottomWidth: 1,
    borderBottomStyle: 'solid',
    borderBottomColor: color.rule,
    marginBottom: 16,
  },
  title: {
    margin: 0,
    fontSize: 16,
    fontWeight: 600,
    letterSpacing: '-0.01em',
    color: color.ink,
  },
  sub: {
    fontSize: 12.5,
    color: color.ink3,
  },
  spacer: {
    flex: 1,
  },
})

export function PageHeader({
  title,
  sub,
  actions,
}: {
  title: string
  sub?: string
  actions?: ReactNode
}) {
  return (
    <header {...stylex.props(styles.header)}>
      <h1 {...stylex.props(styles.title)}>{title}</h1>
      {sub ? <span {...stylex.props(styles.sub)}>{sub}</span> : null}
      <div {...stylex.props(styles.spacer)} />
      {actions}
    </header>
  )
}
