import * as stylex from '@stylexjs/stylex'
import type { ReactNode } from 'react'
import { color, radius } from '../theme/tokens.stylex'

const styles = stylex.create({
  panel: {
    backgroundColor: color.surface,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: color.rule,
    borderRadius: radius.lg,
  },
  pad: {
    padding: '16px 20px',
  },
  title: {
    margin: 0,
    fontSize: 13,
    fontWeight: 500,
    color: color.ink2,
    display: 'flex',
    alignItems: 'baseline',
    gap: 8,
  },
  titleNote: {
    fontWeight: 400,
    color: color.ink3,
    fontSize: 12,
  },
})

export function Panel({
  children,
  padded = true,
  style,
}: {
  children: ReactNode
  padded?: boolean
  style?: stylex.StyleXStyles
}) {
  return <section {...stylex.props(styles.panel, padded && styles.pad, style)}>{children}</section>
}

export function PanelTitle({ children, note }: { children: ReactNode; note?: string }) {
  return (
    <h3 {...stylex.props(styles.title)}>
      {children}
      {note ? <span {...stylex.props(styles.titleNote)}>{note}</span> : null}
    </h3>
  )
}
