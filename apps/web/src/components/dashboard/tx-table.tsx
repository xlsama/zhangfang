import * as stylex from '@stylexjs/stylex'
import {
  createColumnHelper,
  createSortedRowModel,
  flexRender,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_basic,
  tableFeatures,
  useTable,
} from '@tanstack/react-table'
import { Fragment, useMemo, useState } from 'react'
import { color, font } from '../../theme/tokens.stylex'
import { dataset, EXCL_LABEL, fmtCny, NATURE_LABEL, R, type Nature, type Row } from '../../lib/ledger'
import { Link } from '@tanstack/react-router'
import { Button } from '../../ui/button'
import { Panel, PanelTitle } from '../../ui/panel'

interface TxRow {
  id: number
  date: string
  cp: string
  cat: string
  plat: string
  nature: Nature
  amount: number
  excluded: boolean
  goods: string
  acct: string
  member: string
  exclwhy: string
  ttype: string
}

const styles = stylex.create({
  wrap: {
    overflowX: 'auto',
    marginTop: 8,
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: 13,
  },
  th: {
    textAlign: 'left',
    fontWeight: 500,
    fontSize: 12,
    color: color.ink3,
    padding: '7px 10px',
    borderBottomWidth: 1,
    borderBottomStyle: 'solid',
    borderBottomColor: color.rule,
    whiteSpace: 'nowrap',
    cursor: 'pointer',
    userSelect: 'none',
  },
  thRight: {
    textAlign: 'right',
  },
  td: {
    padding: '7px 10px',
    borderBottomWidth: 1,
    borderBottomStyle: 'solid',
    borderBottomColor: color.ruleSoft,
    color: color.ink,
    maxWidth: 320,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  tdRight: {
    textAlign: 'right',
    fontFamily: font.mono,
    fontVariantNumeric: 'tabular-nums',
  },
  row: {
    cursor: 'pointer',
    backgroundColor: {
      default: 'transparent',
      ':hover': color.hover,
    },
  },
  rowDim: {
    opacity: 0.55,
  },
  tag: {
    display: 'inline-block',
    fontSize: 11,
    paddingBlock: 1,
    paddingInline: 7,
    borderRadius: 4,
    backgroundColor: color.wash,
    color: color.ink2,
    whiteSpace: 'nowrap',
  },
  amountIncome: {
    color: color.income,
  },
  expandCell: {
    padding: '10px 14px 12px',
    backgroundColor: color.wash,
    borderBottomWidth: 1,
    borderBottomStyle: 'solid',
    borderBottomColor: color.rule,
  },
  detailGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    gap: '8px 24px',
    fontSize: 12.5,
  },
  detailLabel: {
    color: color.ink3,
    marginRight: 8,
  },
  more: {
    marginTop: 8,
    fontSize: 12.5,
  },
  viewAll: {
    display: 'inline-block',
    marginTop: 10,
    fontSize: 12.5,
    color: color.ink2,
    textDecoration: 'none',
  },
  sortMark: {
    marginLeft: 4,
    color: color.ink2,
  },
})

const features = tableFeatures({
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns: { alphanumeric: sortFn_alphanumeric, basic: sortFn_basic },
})

const helper = createColumnHelper<typeof features, TxRow>()

const columns = helper.columns([
  helper.accessor('date', {
    header: '时间',
    sortFn: 'alphanumeric',
  }),
  helper.accessor('cp', {
    header: '交易对方',
    sortFn: 'alphanumeric',
  }),
  helper.accessor('cat', {
    header: '分类',
    sortFn: 'alphanumeric',
    cell: (info) => info.getValue() || <span {...stylex.props(styles.tag)}>未分类</span>,
  }),
  helper.accessor('plat', {
    header: '平台',
    sortFn: 'alphanumeric',
  }),
  helper.accessor('nature', {
    header: '性质',
    sortFn: 'alphanumeric',
    cell: (info) => <span {...stylex.props(styles.tag)}>{NATURE_LABEL[info.getValue()]}</span>,
  }),
  helper.accessor('amount', {
    header: '金额',
    sortFn: 'basic',
    cell: (info) => {
      const v = info.getValue()
      return (
        <span {...stylex.props(v > 0 && styles.amountIncome)}>
          {v > 0 ? `+${fmtCny(v)}` : fmtCny(v)}
        </span>
      )
    },
  }),
])

const STEP = 40

interface TxTableProps {
  rows: Row[]
  title?: string
  initialLimit?: number
  viewAllTo?: string
}

export function TxTable({ rows, title = '流水', initialLimit = STEP, viewAllTo }: TxTableProps) {
  const [limit, setLimit] = useState(initialLimit)
  const [expanded, setExpanded] = useState<Set<number>>(new Set())

  const data: TxRow[] = useMemo(
    () =>
      rows.map((r, i) => {
        const nature = dataset.natures[r[R.nature]] ?? 'expense'
        return {
          id: i,
          date: r[R.date],
          cp: r[R.cp],
          cat: r[R.cat] >= 0 ? (dataset.cats[r[R.cat]] ?? '') : '',
          plat: dataset.plats[r[R.plat]] ?? '',
          nature,
          amount: nature === 'income' ? r[R.amt] : -r[R.amt],
          excluded: r[R.excl] !== 0,
          goods: r[R.goods],
          acct: dataset.accts[r[R.acct]] ?? '',
          member: r[R.member],
          exclwhy: r[R.exclwhy],
          ttype: r[R.ttype],
        }
      }),
    [rows],
  )

  const table = useTable({
    features,
    columns,
    data,
    initialState: { sorting: [{ id: 'date', desc: true }] },
  })

  const allRows = table.getRowModel().rows
  const shown = allRows.slice(0, limit)

  const toggle = (id: number) =>
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  return (
    <Panel>
      <PanelTitle note={`${rows.length.toLocaleString('zh-CN')} 笔`}>{title}</PanelTitle>
      <div {...stylex.props(styles.wrap)}>
        <table {...stylex.props(styles.table)}>
          <thead>
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id}>
                {hg.headers.map((header) => {
                  const sorted = header.column.getIsSorted()
                  const right = header.column.id === 'amount'
                  return (
                    <th
                      key={header.id}
                      onClick={header.column.getToggleSortingHandler()}
                      {...stylex.props(styles.th, right && styles.thRight)}
                    >
                      {flexRender(header.column.columnDef.header, header.getContext())}
                      {sorted ? (
                        <span {...stylex.props(styles.sortMark)}>{sorted === 'desc' ? '↓' : '↑'}</span>
                      ) : null}
                    </th>
                  )
                })}
              </tr>
            ))}
          </thead>
          <tbody>
            {shown.map((row) => (
              <Fragment key={row.original.id}>
                <tr
                  onClick={() => toggle(row.original.id)}
                  {...stylex.props(styles.row, row.original.excluded && styles.rowDim)}
                >
                  {row.getAllCells().map((cell) => {
                    const right = cell.column.id === 'amount'
                    return (
                      <td key={cell.id} {...stylex.props(styles.td, right && styles.tdRight)}>
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    )
                  })}
                </tr>
                {expanded.has(row.original.id) ? (
                  <tr>
                    <td colSpan={columns.length} {...stylex.props(styles.expandCell)}>
                      <div {...stylex.props(styles.detailGrid)}>
                        <span>
                          <span {...stylex.props(styles.detailLabel)}>商品摘要</span>
                          {row.original.goods || '—'}
                        </span>
                        <span>
                          <span {...stylex.props(styles.detailLabel)}>支付账户</span>
                          {row.original.acct || '—'}
                        </span>
                        <span>
                          <span {...stylex.props(styles.detailLabel)}>成员</span>
                          {row.original.member || '—'}
                        </span>
                        <span>
                          <span {...stylex.props(styles.detailLabel)}>平台原始类型</span>
                          {row.original.ttype || '—'}
                        </span>
                        <span>
                          <span {...stylex.props(styles.detailLabel)}>记账性质</span>
                          {NATURE_LABEL[row.original.nature]}
                        </span>
                        <span>
                          <span {...stylex.props(styles.detailLabel)}>排除原因</span>
                          {row.original.excluded ? (EXCL_LABEL[row.original.exclwhy] ?? row.original.exclwhy) : '—'}
                        </span>
                      </div>
                    </td>
                  </tr>
                ) : null}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
      {viewAllTo ? (
        <Link to={viewAllTo} {...stylex.props(styles.viewAll)}>
          查看全部 {allRows.length.toLocaleString('zh-CN')} 笔 →
        </Link>
      ) : limit < allRows.length ? (
        <Button variant="ghost" style={styles.more} onClick={() => setLimit((n) => n + STEP)}>
          加载更多（已显示 {shown.length.toLocaleString('zh-CN')} / {allRows.length.toLocaleString('zh-CN')}）
        </Button>
      ) : null}
    </Panel>
  )
}
