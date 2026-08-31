import * as stylex from '@stylexjs/stylex'
import { createFileRoute } from '@tanstack/react-router'
import { useMemo } from 'react'
import { CategoryDonut } from '../components/dashboard/category-donut'
import { KpiRow } from '../components/dashboard/kpi-row'
import { MerchantRank } from '../components/dashboard/merchant-rank'
import { StatusBar } from '../components/dashboard/status-bar'
import { TrendChart } from '../components/dashboard/trend-chart'
import { TxTable } from '../components/dashboard/tx-table'
import {
  buildBuckets,
  categoryBreakdown,
  computeKpis,
  filterRows,
  filterRowsInRange,
  rankMerchants,
  visibleCount,
  type Granularity,
} from '../lib/ledger'
import { useDashboard } from '../store/dashboard'
import { DateRangePopover } from '../ui/date-range-popover'
import { PageHeader } from '../ui/page-header'
import { Segmented } from '../ui/segmented'

const styles = stylex.create({
  stack: {
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
  },
  columns: {
    display: 'grid',
    gridTemplateColumns: '1.55fr 1fr',
    gap: 16,
    alignItems: 'start',
  },
})

const GRANS: readonly { value: Granularity; label: string }[] = [
  { value: 'month', label: '月' },
  { value: 'quarter', label: '季' },
  { value: 'half', label: '半年' },
  { value: 'year', label: '年' },
]

function Overview() {
  const scope = useDashboard((s) => s.scope)
  const gran = useDashboard((s) => s.gran)
  const setGran = useDashboard((s) => s.setGran)
  const range = useDashboard((s) => s.range)

  const rows = useMemo(() => filterRowsInRange(filterRows(scope), range), [scope, range])
  const buckets = useMemo(() => buildBuckets(rows, gran), [rows, gran])
  const kpis = useMemo(() => computeKpis(buckets), [buckets])
  const rank = useMemo(() => rankMerchants(rows), [rows])
  const breakdown = useMemo(() => categoryBreakdown(rows), [rows])
  const counts = useMemo(() => visibleCount(rows), [rows])

  return (
    <>
      <PageHeader
        title="总览"
        actions={
          <>
            <Segmented items={GRANS} value={gran} onChange={setGran} ariaLabel="时间粒度" />
            <DateRangePopover />
          </>
        }
      />
      <div {...stylex.props(styles.stack)}>
        <KpiRow kpis={kpis} />
        <TrendChart buckets={buckets} />
        <div {...stylex.props(styles.columns)}>
          <MerchantRank items={rank} />
          <CategoryDonut breakdown={breakdown} />
        </div>
        <TxTable rows={rows} title="最近流水" initialLimit={10} viewAllTo="/transactions" />
      </div>
      <StatusBar total={counts.total} deduped={counts.deduped} excluded={counts.excluded} />
    </>
  )
}

export const Route = createFileRoute('/')({
  component: Overview,
})
