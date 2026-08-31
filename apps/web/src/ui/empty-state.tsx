import * as stylex from '@stylexjs/stylex'
import { color } from '../theme/tokens.stylex'
import { Panel } from './panel'

const styles = stylex.create({
  wrap: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
    paddingBlock: 72,
    textAlign: 'center',
  },
  title: {
    fontSize: 14,
    fontWeight: 600,
    color: color.ink,
  },
  desc: {
    fontSize: 12.5,
    color: color.ink3,
    maxWidth: 360,
  },
})

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <Panel>
      <div {...stylex.props(styles.wrap)}>
        <div {...stylex.props(styles.title)}>{title}</div>
        <div {...stylex.props(styles.desc)}>{description}</div>
      </div>
    </Panel>
  )
}
