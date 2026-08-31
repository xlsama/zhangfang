import * as stylex from '@stylexjs/stylex'
import { areaY, defineChart, lineY } from '@tanstack/charts'
import { Chart } from '@tanstack/charts/react'
import { scaleLinear } from '@tanstack/charts/scales/linear'
import { scaleOrdinal } from '@tanstack/charts/scales/ordinal'
import { scalePoint } from '@tanstack/charts/scales/point'
import { tooltip } from '@tanstack/charts/tooltip'
import { useMemo } from 'react'
import { color, font } from '../../theme/tokens.stylex'
import { fmtCny, fmtWan, type Bucket } from '../../lib/ledger'
import { chartPalettes } from '../../theme/chart'
import { useEffectiveScheme } from '../../store/dashboard'
import { Panel, PanelTitle } from '../../ui/panel'

const styles = stylex.create({
  legend: {
    display: 'flex',
    gap: 22,
    fontSize: 13,
    color: color.ink2,
    margin: '4px 0 12px',
  },
  legendItem: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 7,
  },
  dot: {
    width: 9,
    height: 9,
    borderRadius: '50%',
    display: 'inline-block',
  },
  legendValue: {
    color: color.ink,
    fontWeight: 600,
    fontFamily: font.mono,
    fontVariantNumeric: 'tabular-nums',
  },
})

interface TrendDatum {
  id: string
  bucket: string
  series: '支出' | '收入'
  value: number
}

export function TrendChart({ buckets }: { buckets: Bucket[] }) {
  const scheme = useEffectiveScheme()
  const palette = chartPalettes[scheme]
  const expenseColor = palette.series[0] ?? palette.foreground
  const incomeColor = palette.series[1] ?? palette.foreground

  const data: TrendDatum[] = useMemo(
    () =>
      buckets.flatMap((b) => [
        { id: `${b.key}-e`, bucket: b.key, series: '支出' as const, value: b.expense },
        { id: `${b.key}-i`, bucket: b.key, series: '收入' as const, value: b.income },
      ]),
    [buckets],
  )

  const totals = useMemo(() => {
    let expense = 0
    let income = 0
    for (const b of buckets) {
      expense += b.expense
      income += b.income
    }
    return { expense, income }
  }, [buckets])

  const definition = useMemo(
    () =>
      defineChart({
        marks: [
          areaY(
            data.filter((d) => d.series === '支出'),
            { x: 'bucket', y: 'value', fill: expenseColor, fillOpacity: 0.1, strokeWidth: 0 },
          ),
          areaY(
            data.filter((d) => d.series === '收入'),
            { x: 'bucket', y: 'value', fill: incomeColor, fillOpacity: 0.1, strokeWidth: 0 },
          ),
          lineY(data, { x: 'bucket', y: 'value', z: 'series', strokeWidth: 2 }),
        ],
        scales: {
          x: { scale: () => scalePoint().padding(0.3) },
          y: {
            scale: scaleLinear,
            nice: true,
            grid: true,
            axis: { ticks: { format: (v: number) => fmtWan(v) } },
          },
        },
        color: {
          scale: () =>
            scaleOrdinal<string, string>().domain(['支出', '收入']).range([expenseColor, incomeColor]),
        },
        theme: {
          foreground: palette.foreground,
          muted: palette.muted,
          grid: palette.grid,
          background: palette.background,
          palette: [expenseColor, incomeColor],
        },
        svgAnimation: true,
        tooltip,
      }),
    [data, palette, expenseColor, incomeColor],
  )

  return (
    <Panel>
      <PanelTitle>收支趋势</PanelTitle>
      <div {...stylex.props(styles.legend)}>
        <span {...stylex.props(styles.legendItem)}>
          <i {...stylex.props(styles.dot)} style={{ backgroundColor: expenseColor }} />
          支出 <b {...stylex.props(styles.legendValue)}>{fmtCny(totals.expense)}</b>
        </span>
        <span {...stylex.props(styles.legendItem)}>
          <i {...stylex.props(styles.dot)} style={{ backgroundColor: incomeColor }} />
          收入 <b {...stylex.props(styles.legendValue)}>{fmtCny(totals.income)}</b>
        </span>
      </div>
      <Chart definition={definition} height={280} ariaLabel="收支趋势折线图" />
    </Panel>
  )
}
