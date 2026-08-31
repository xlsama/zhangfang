import * as stylex from '@stylexjs/stylex'
import { color, font, radius } from '../../theme/tokens.stylex'

const styles = stylex.create({
  bar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBlock: 12,
    marginTop: 16,
    borderTopWidth: 1,
    borderTopStyle: 'solid',
    borderTopColor: color.rule,
    fontSize: 12.5,
    color: color.ink3,
    fontFamily: font.mono,
    fontVariantNumeric: 'tabular-nums',
  },
  ask: {
    fontFamily: font.sans,
    fontSize: 13,
    color: color.ink2,
    backgroundColor: {
      default: color.surface,
      ':hover': color.hover,
    },
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: color.rule,
    borderRadius: radius.md,
    padding: '5px 13px',
    cursor: 'pointer',
  },
})

export function StatusBar({ total, deduped, excluded }: { total: number; deduped: number; excluded: number }) {
  return (
    <footer {...stylex.props(styles.bar)}>
      <span>
        {total.toLocaleString('zh-CN')} 笔 · {deduped.toLocaleString('zh-CN')} 笔已去重 · {(excluded - deduped).toLocaleString('zh-CN')} 笔退款/关闭已排除
      </span>
    </footer>
  )
}
