import NumberFlow from '@number-flow/react'
import * as stylex from '@stylexjs/stylex'
import { color, font } from '../../theme/tokens.stylex'
import { fmtPct, fmtWan, type Kpis } from '../../lib/ledger'
import { chartPalettes } from '../../theme/chart'
import { useEffectiveScheme } from '../../store/dashboard'
import { Panel } from '../../ui/panel'
import { Sparkline } from '../../ui/sparkline'

const styles = stylex.create({
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
  },
  cell: {
    padding: '16px 20px',
    display: 'flex',
    flexDirection: 'column',
    gap: 5,
  },
  cellDivided: {
    borderLeftWidth: 1,
    borderLeftStyle: 'solid',
    borderLeftColor: color.ruleSoft,
  },
  label: {
    fontSize: 13,
    fontWeight: 500,
    color: color.ink2,
  },
  value: {
    fontSize: 26,
    fontWeight: 600,
    letterSpacing: '-0.02em',
    fontFamily: font.mono,
    fontVariantNumeric: 'tabular-nums',
    color: color.ink,
  },
  valueNegative: {
    color: color.expense,
  },
  meta: {
    fontSize: 12.5,
    color: color.ink2,
    display: 'flex',
    gap: 5,
  },
  good: {
    color: color.income,
    fontWeight: 600,
  },
  bad: {
    color: color.expense,
    fontWeight: 600,
  },
  muted: {
    color: color.ink3,
  },
  spark: {
    marginTop: 4,
  },
})

function Delta({ value, downIsGood }: { value: number | null; downIsGood: boolean }) {
  if (value == null) return <span {...stylex.props(styles.muted)}>—</span>
  const down = value < 0
  const good = downIsGood ? down : !down
  return (
    <span {...stylex.props(good ? styles.good : styles.bad)}>
      {down ? '↘' : '↗'} {fmtPct(Math.abs(value))}
    </span>
  )
}

export function KpiRow({ kpis }: { kpis: Kpis }) {
  const scheme = useEffectiveScheme()
  const palette = chartPalettes[scheme]
  const cells = [
    {
      label: '净支出',
      value: kpis.expense,
      delta: <Delta value={kpis.expenseDelta} downIsGood />,
      spark: kpis.expenseSpark,
      sparkColor: palette.series[0] ?? palette.foreground,
      negative: false,
    },
    {
      label: '净收入',
      value: kpis.income,
      delta: <Delta value={kpis.incomeDelta} downIsGood={false} />,
      spark: kpis.incomeSpark,
      sparkColor: palette.series[1] ?? palette.foreground,
      negative: false,
    },
    {
      label: '结余',
      value: kpis.balance,
      delta: <span {...stylex.props(styles.muted)}>区间累计 {fmtWan(kpis.balanceTotal)}</span>,
      spark: kpis.balanceSpark,
      sparkColor: palette.muted,
      negative: kpis.balance < 0,
    },
  ]
  return (
    <Panel padded={false}>
      <div {...stylex.props(styles.grid)}>
        {cells.map((cell, i) => (
          <div key={cell.label} {...stylex.props(styles.cell, i > 0 && styles.cellDivided)}>
            <div {...stylex.props(styles.label)}>{cell.label}</div>
            <div {...stylex.props(styles.value, cell.negative && styles.valueNegative)}>
              <NumberFlow
                value={Math.round(Math.abs(cell.value))}
                prefix={cell.value < 0 ? '−¥' : '¥'}
                format={{ maximumFractionDigits: 0 }}
                locales="zh-CN"
              />
            </div>
            <div {...stylex.props(styles.meta)}>
              {cell.delta}
              {cell.label !== '结余' ? <span {...stylex.props(styles.muted)}>vs 上期</span> : null}
            </div>
            <div {...stylex.props(styles.spark)}>
              <Sparkline values={cell.spark} stroke={cell.sparkColor} />
            </div>
          </div>
        ))}
      </div>
    </Panel>
  )
}
