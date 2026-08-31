import * as stylex from '@stylexjs/stylex'
import { color, font } from '../../theme/tokens.stylex'
import { fmtPct, fmtWan, type Breakdown } from '../../lib/ledger'
import { chartPalettes } from '../../theme/chart'
import { useEffectiveScheme } from '../../store/dashboard'
import { Panel, PanelTitle } from '../../ui/panel'

const SIZE = 200
const RADIUS = 78
const STROKE = 24
const CIRCUMFERENCE = 2 * Math.PI * RADIUS
const GAP = 2.5

const styles = stylex.create({
  body: {
    display: 'flex',
    gap: 20,
    alignItems: 'center',
    marginTop: 12,
  },
  chart: {
    flexShrink: 0,
  },
  legend: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
    minWidth: 0,
    flex: 1,
  },
  item: {
    display: 'grid',
    gridTemplateColumns: '11px 1fr auto auto',
    alignItems: 'center',
    gap: 8,
    fontSize: 12.5,
  },
  dot: {
    width: 9,
    height: 9,
    borderRadius: '50%',
  },
  itemName: {
    color: color.ink,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  itemAmount: {
    fontFamily: font.mono,
    fontVariantNumeric: 'tabular-nums',
    color: color.ink,
  },
  itemPct: {
    fontFamily: font.mono,
    fontVariantNumeric: 'tabular-nums',
    color: color.ink3,
    width: 44,
    textAlign: 'right',
  },
  center: {
    fontSize: 12,
    fill: color.ink3,
  },
  centerValue: {
    fontSize: 17,
    fontWeight: 600,
    fill: color.ink,
  },
  note: {
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopStyle: 'solid',
    borderTopColor: color.ruleSoft,
    fontSize: 12.5,
    color: color.ink2,
  },
})

export function CategoryDonut({ breakdown }: { breakdown: Breakdown }) {
  const scheme = useEffectiveScheme()
  const palette = chartPalettes[scheme]
  const categorized = breakdown.total - breakdown.uncategorized
  const sliceColor = (name: string, i: number) =>
    name === '其他' ? palette.other : (palette.series[i] ?? palette.other)

  const fracs = breakdown.slices.map((s) => (categorized > 0 ? s.amount / categorized : 0))
  const arcs = breakdown.slices.map((slice, i) => ({
    key: slice.name,
    color: sliceColor(slice.name, i),
    len: Math.max((fracs[i] ?? 0) * CIRCUMFERENCE - GAP, 0),
    offset: fracs.slice(0, i).reduce((sum, f) => sum + f, 0) * CIRCUMFERENCE,
  }))

  return (
    <Panel>
      <PanelTitle>消费方向</PanelTitle>
      <div {...stylex.props(styles.body)}>
        <svg
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          width={172}
          height={172}
          role="img"
          aria-label="消费方向占比环形图"
          {...stylex.props(styles.chart)}
        >
          <g transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`} fill="none" strokeWidth={STROKE}>
            {arcs.map((arc) => (
              <circle
                key={arc.key}
                cx={SIZE / 2}
                cy={SIZE / 2}
                r={RADIUS}
                stroke={arc.color}
                strokeDasharray={`${arc.len.toFixed(1)} ${(CIRCUMFERENCE - arc.len).toFixed(1)}`}
                strokeDashoffset={(-arc.offset).toFixed(1)}
              />
            ))}
          </g>
          <text x={SIZE / 2} y={SIZE / 2 - 8} textAnchor="middle" {...stylex.props(styles.center)}>
            已分类支出
          </text>
          <text
            x={SIZE / 2}
            y={SIZE / 2 + 14}
            textAnchor="middle"
            {...stylex.props(styles.centerValue)}
          >
            {fmtWan(categorized)}
          </text>
        </svg>
        <div {...stylex.props(styles.legend)}>
          {breakdown.slices.map((slice, i) => (
            <div key={slice.name} {...stylex.props(styles.item)}>
              <span
                {...stylex.props(styles.dot)}
                style={{ backgroundColor: sliceColor(slice.name, i) }}
              />
              <span {...stylex.props(styles.itemName)}>{slice.name}</span>
              <span {...stylex.props(styles.itemAmount)}>{fmtWan(slice.amount)}</span>
              <span {...stylex.props(styles.itemPct)}>
                {categorized > 0 ? fmtPct(slice.amount / categorized) : '—'}
              </span>
            </div>
          ))}
        </div>
      </div>
      {breakdown.uncategorized > 0 ? (
        <div {...stylex.props(styles.note)}>
          另有 {fmtWan(breakdown.uncategorized)} 未分类（{fmtPct(breakdown.uncategorizedPct)}），不计入环形图
        </div>
      ) : null}
    </Panel>
  )
}
