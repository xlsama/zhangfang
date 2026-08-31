import * as stylex from '@stylexjs/stylex'
import { useState } from 'react'
import { color, font } from '../../theme/tokens.stylex'
import { fmtWan, type RankItem } from '../../lib/ledger'
import { chartPalettes } from '../../theme/chart'
import { useEffectiveScheme } from '../../store/dashboard'
import { Button } from '../../ui/button'
import { Panel, PanelTitle } from '../../ui/panel'

const styles = stylex.create({
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: 1,
    marginTop: 12,
  },
  row: {
    display: 'grid',
    gridTemplateColumns: '1fr 130px 88px',
    alignItems: 'center',
    gap: 12,
    padding: '5px 8px',
    borderRadius: 6,
    fontSize: 13,
    color: color.ink,
    backgroundColor: {
      default: 'transparent',
      ':hover': color.hover,
    },
  },
  name: {
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  track: {
    display: 'block',
    height: 5,
    backgroundColor: color.wash,
    borderRadius: 3,
    overflow: 'hidden',
  },
  fill: {
    display: 'block',
    height: '100%',
    borderRadius: 3,
  },
  amount: {
    textAlign: 'right',
    fontFamily: font.mono,
    fontVariantNumeric: 'tabular-nums',
    fontSize: 12.5,
    color: color.ink,
  },
  more: {
    marginTop: 6,
    fontSize: 12.5,
  },
})

const STEP = 10

export function MerchantRank({ items }: { items: RankItem[] }) {
  const [limit, setLimit] = useState(STEP)
  const scheme = useEffectiveScheme()
  const barColor = chartPalettes[scheme].series[0] ?? chartPalettes[scheme].foreground
  const max = items[0]?.amount ?? 1
  const shown = items.slice(0, limit)
  return (
    <Panel>
      <PanelTitle note={`共 ${items.length.toLocaleString('zh-CN')} 个`}>商户排名</PanelTitle>
      <div {...stylex.props(styles.list)}>
        {shown.map((item) => (
          <div key={item.name} {...stylex.props(styles.row)}>
            <span {...stylex.props(styles.name)} title={item.name}>
              {item.name}
            </span>
            <span {...stylex.props(styles.track)}>
              <span
                {...stylex.props(styles.fill)}
                style={{ width: `${((item.amount / max) * 100).toFixed(1)}%`, backgroundColor: barColor }}
              />
            </span>
            <span {...stylex.props(styles.amount)}>{fmtWan(item.amount)}</span>
          </div>
        ))}
      </div>
      {limit < items.length ? (
        <Button variant="ghost" style={styles.more} onClick={() => setLimit((n) => n + 20)}>
          展开更多（还有 {(items.length - limit).toLocaleString('zh-CN')} 个）↓
        </Button>
      ) : null}
    </Panel>
  )
}
