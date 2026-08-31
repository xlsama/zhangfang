import { createFileRoute } from '@tanstack/react-router'
import { useMemo } from 'react'
import { TxTable } from '../components/dashboard/tx-table'
import { filterRows, filterRowsInRange, visibleCount } from '../lib/ledger'
import { useDashboard } from '../store/dashboard'
import { DateRangePopover } from '../ui/date-range-popover'
import { PageHeader } from '../ui/page-header'

function Transactions() {
  const scope = useDashboard((s) => s.scope)
  const range = useDashboard((s) => s.range)
  const rows = useMemo(() => filterRowsInRange(filterRows(scope), range), [scope, range])
  const counts = useMemo(() => visibleCount(rows), [rows])

  return (
    <>
      <PageHeader
        title="流水"
        sub={`${counts.total.toLocaleString('zh-CN')} 笔 · ${counts.deduped.toLocaleString('zh-CN')} 笔已去重 · ${(counts.excluded - counts.deduped).toLocaleString('zh-CN')} 笔退款/关闭已排除`}
        actions={<DateRangePopover />}
      />
      <TxTable rows={rows} />
    </>
  )
}

export const Route = createFileRoute('/transactions')({
  component: Transactions,
})
