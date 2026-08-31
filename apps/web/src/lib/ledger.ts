import raw from '../data/transactions.json'

export type Nature = 'expense' | 'income' | 'transfer' | 'internal' | 'refund'
export type Granularity = 'month' | 'quarter' | 'half' | 'year'
export type Scope = '家庭' | '我' | '老婆'

export type Row = readonly [
  date: string,
  plat: number,
  nature: number,
  excl: number,
  cat: number,
  amt: number,
  cp: string,
  acct: number,
  goods: string,
  member: string,
  exclwhy: string,
  ttype: string,
]

interface Dataset {
  cats: string[]
  plats: string[]
  accts: string[]
  natures: Nature[]
  rows: Row[]
}

export const dataset = raw as unknown as Dataset

export const NATURE_LABEL: Record<Nature, string> = {
  expense: '消费',
  income: '收入',
  transfer: '资金搬运',
  internal: '内部转账',
  refund: '退款',
}

export const R = {
  date: 0,
  plat: 1,
  nature: 2,
  excl: 3,
  cat: 4,
  amt: 5,
  cp: 6,
  acct: 7,
  goods: 8,
  member: 9,
  exclwhy: 10,
  ttype: 11,
} as const

const natureIndex = (name: Nature) => dataset.natures.indexOf(name)
const EXPENSE = natureIndex('expense')
const INCOME = natureIndex('income')

export const isExpense = (r: Row) => r[R.nature] === EXPENSE && r[R.excl] === 0
export const isIncome = (r: Row) => r[R.nature] === INCOME && r[R.excl] === 0

export function inScope(r: Row, scope: Scope): boolean {
  if (scope === '家庭') return true
  const member = r[R.member]
  if (scope === '我') return member === '' || member === '我'
  return member === scope
}

export function bucketKey(date: string, gran: Granularity): string {
  const y = date.slice(0, 4)
  const m = Number(date.slice(5, 7))
  if (gran === 'month') return date.slice(0, 7)
  if (gran === 'quarter') return `${y} Q${Math.floor((m - 1) / 3) + 1}`
  if (gran === 'half') return `${y} ${m <= 6 ? '上半年' : '下半年'}`
  return y
}

export interface Bucket {
  key: string
  expense: number
  income: number
}

export function buildBuckets(rows: Row[], gran: Granularity): Bucket[] {
  const map = new Map<string, Bucket>()
  for (const r of rows) {
    if (r[R.excl] !== 0) continue
    const nature = r[R.nature]
    if (nature !== EXPENSE && nature !== INCOME) continue
    const key = bucketKey(r[R.date], gran)
    let b = map.get(key)
    if (!b) {
      b = { key, expense: 0, income: 0 }
      map.set(key, b)
    }
    if (nature === EXPENSE) b.expense += r[R.amt]
    else b.income += r[R.amt]
  }
  return [...map.values()].toSorted((a, b) => a.key.localeCompare(b.key))
}

export interface Kpis {
  expense: number
  income: number
  balance: number
  expenseDelta: number | null
  incomeDelta: number | null
  balanceTotal: number
  expenseSpark: number[]
  incomeSpark: number[]
  balanceSpark: number[]
}

export function computeKpis(buckets: Bucket[]): Kpis {
  const last = buckets.at(-1)
  const prev = buckets.at(-2)
  const delta = (cur: number, before: number | undefined) =>
    before == null || before === 0 ? null : (cur - before) / before
  const tail = buckets.slice(-12)
  let totalExpense = 0
  let totalIncome = 0
  for (const b of buckets) {
    totalExpense += b.expense
    totalIncome += b.income
  }
  return {
    expense: last?.expense ?? 0,
    income: last?.income ?? 0,
    balance: (last?.income ?? 0) - (last?.expense ?? 0),
    expenseDelta: last ? delta(last.expense, prev?.expense) : null,
    incomeDelta: last ? delta(last.income, prev?.income) : null,
    balanceTotal: totalIncome - totalExpense,
    expenseSpark: tail.map((b) => b.expense),
    incomeSpark: tail.map((b) => b.income),
    balanceSpark: tail.map((b) => b.income - b.expense),
  }
}

export interface RankItem {
  name: string
  amount: number
  count: number
}

export function rankMerchants(rows: Row[]): RankItem[] {
  const map = new Map<string, RankItem>()
  for (const r of rows) {
    if (!isExpense(r)) continue
    const name = r[R.cp] || '（无对方）'
    let item = map.get(name)
    if (!item) {
      item = { name, amount: 0, count: 0 }
      map.set(name, item)
    }
    item.amount += r[R.amt]
    item.count += 1
  }
  return [...map.values()].toSorted((a, b) => b.amount - a.amount)
}

export interface BreakdownSlice {
  name: string
  amount: number
}

export interface Breakdown {
  slices: BreakdownSlice[]
  total: number
  uncategorized: number
  uncategorizedPct: number
}

export function categoryBreakdown(rows: Row[], topN = 5): Breakdown {
  const map = new Map<number, number>()
  const uncatIndex = dataset.cats.indexOf('未分类')
  let uncategorized = 0
  let total = 0
  for (const r of rows) {
    if (!isExpense(r)) continue
    total += r[R.amt]
    const cat = r[R.cat]
    if (cat < 0 || cat === uncatIndex) {
      uncategorized += r[R.amt]
      continue
    }
    map.set(cat, (map.get(cat) ?? 0) + r[R.amt])
  }
  const sorted = [...map.entries()]
    .map(([cat, amount]) => ({ name: dataset.cats[cat] ?? '未知', amount }))
    .toSorted((a, b) => b.amount - a.amount)
  const head = sorted.slice(0, topN)
  const rest = sorted.slice(topN).reduce((sum, s) => sum + s.amount, 0)
  const slices = rest > 0 ? [...head, { name: '其他', amount: rest }] : head
  return {
    slices,
    total,
    uncategorized,
    uncategorizedPct: total > 0 ? uncategorized / total : 0,
  }
}

export function filterRows(scope: Scope): Row[] {
  return dataset.rows.filter((r) => inScope(r, scope))
}

export function visibleCount(rows: Row[]): { total: number; deduped: number; excluded: number } {
  let deduped = 0
  let excluded = 0
  for (const r of rows) {
    if (r[R.excl] === 0) continue
    excluded += 1
    if (r[R.exclwhy] === 'dup') deduped += 1
  }
  return { total: rows.length, deduped, excluded }
}

export const EXCL_LABEL: Record<string, string> = {
  dup: '跨平台去重',
  refund_income: '退款入账抵销',
  closed: '交易关闭',
  refunded: '已全额退款',
}

export type RangePreset = 'all' | 'current-month' | 'current-year' | 'past-year' | 'custom'

export interface TimeRange {
  preset: RangePreset
  from?: string
  to?: string
}

let cachedMaxDate: string | null = null
export function datasetMaxDate(): string {
  if (!cachedMaxDate) {
    let max = ''
    for (const r of dataset.rows) if (r[R.date] > max) max = r[R.date]
    cachedMaxDate = max || new Date().toISOString().slice(0, 10)
  }
  return cachedMaxDate
}

export function resolveRange(range: TimeRange): { from?: string; to?: string } {
  const max = datasetMaxDate()
  const year = max.slice(0, 4)
  switch (range.preset) {
    case 'all':
      return {}
    case 'current-month':
      return { from: `${max.slice(0, 7)}-01`, to: max }
    case 'current-year':
      return { from: `${year}-01-01`, to: max }
    case 'past-year': {
      const d = new Date(max)
      d.setFullYear(d.getFullYear() - 1)
      return { from: d.toISOString().slice(0, 10), to: max }
    }
    case 'custom':
      return { from: range.from, to: range.to }
  }
}

export const RANGE_PRESET_LABEL: Record<Exclude<RangePreset, 'custom'>, string> = {
  all: '全部时间',
  'current-month': '本月',
  'current-year': '今年',
  'past-year': '近一年',
}

export function rangeLabel(range: TimeRange): string {
  if (range.preset !== 'custom') return RANGE_PRESET_LABEL[range.preset]
  if (range.from && range.to) return `${range.from} → ${range.to}`
  if (range.from) return `${range.from} 起`
  if (range.to) return `${range.to} 止`
  return '自定义'
}

export function filterRowsInRange(rows: Row[], range: TimeRange): Row[] {
  const { from, to } = resolveRange(range)
  if (!from && !to) return rows
  return rows.filter((r) => (!from || r[R.date] >= from) && (!to || r[R.date] <= to))
}

export const fmtCny = (n: number): string =>
  `${n < 0 ? '−' : ''}¥${Math.abs(Math.round(n)).toLocaleString('zh-CN')}`

export const fmtWan = (n: number): string => {
  const sign = n < 0 ? '−' : ''
  const v = Math.abs(n)
  if (v >= 10000) return `${sign}¥${(v / 10000).toFixed(1)}万`
  return `${sign}¥${Math.round(v).toLocaleString('zh-CN')}`
}

export const fmtPct = (n: number): string => `${(n * 100).toFixed(1)}%`
