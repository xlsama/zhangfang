import * as stylex from '@stylexjs/stylex'
import { Input } from '@base-ui/react/input'
import { Popover } from '@base-ui/react/popover'
import { useState, type CSSProperties } from 'react'
import { zhCN } from 'react-day-picker/locale'
import { DayPicker, type DateRange } from 'react-day-picker'
import 'react-day-picker/style.css'
import { color, font, radius } from '../theme/tokens.stylex'
import {
  datasetMaxDate,
  RANGE_PRESET_LABEL,
  rangeLabel,
  resolveRange,
  type RangePreset,
  type TimeRange,
} from '../lib/ledger'
import { useDashboard, useEffectiveScheme } from '../store/dashboard'
import { Button } from './button'

const styles = stylex.create({
  trigger: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    padding: '5px 12px',
    fontSize: 13,
    fontFamily: font.sans,
    color: color.ink,
    backgroundColor: {
      default: color.surface,
      ':hover': color.hover,
    },
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: color.rule,
    borderRadius: radius.md,
    cursor: 'pointer',
  },
  popup: {
    backgroundColor: color.surface,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: color.rule,
    borderRadius: radius.lg,
    boxShadow: '0 8px 28px rgba(0,0,0,0.12)',
    width: 560,
    overflow: 'hidden',
  },
  quick: {
    padding: '10px 14px',
    borderBottomWidth: 1,
    borderBottomStyle: 'solid',
    borderBottomColor: color.ruleSoft,
  },
  quickInput: {
    width: '100%',
    borderWidth: 0,
    outline: 'none',
    backgroundColor: 'transparent',
    fontSize: 13,
    fontFamily: font.sans,
    color: color.ink,
    '::placeholder': {
      color: color.ink3,
    },
  },
  body: {
    display: 'grid',
    gridTemplateColumns: '1fr 168px',
  },
  calendar: {
    padding: '12px 14px',
    display: 'flex',
    justifyContent: 'center',
  },
  presets: {
    borderLeftWidth: 1,
    borderLeftStyle: 'solid',
    borderLeftColor: color.ruleSoft,
    padding: 8,
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
  },
  preset: {
    padding: '7px 12px',
    fontSize: 13,
    textAlign: 'left',
    color: color.ink2,
    borderWidth: 0,
    borderRadius: radius.md,
    backgroundColor: {
      default: 'transparent',
      ':hover': color.hover,
    },
    cursor: 'pointer',
  },
  presetOn: {
    backgroundColor: {
      default: color.wash,
      ':hover': color.wash,
    },
    color: color.ink,
    fontWeight: 500,
  },
  footer: {
    display: 'flex',
    alignItems: 'flex-end',
    gap: 12,
    padding: '12px 14px',
    borderTopWidth: 1,
    borderTopStyle: 'solid',
    borderTopColor: color.ruleSoft,
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
    flex: 1,
  },
  fieldLabel: {
    fontSize: 11.5,
    color: color.ink3,
  },
  dateInput: {
    width: '100%',
    padding: '5px 10px',
    fontSize: 13,
    fontFamily: font.mono,
    fontVariantNumeric: 'tabular-nums',
    color: color.ink,
    backgroundColor: color.paper,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: color.rule,
    borderRadius: radius.md,
    outline: 'none',
  },
  icon: {
    color: color.ink3,
    display: 'inline-flex',
  },
})

const PRESETS: readonly Exclude<RangePreset, 'custom'>[] = [
  'current-month',
  'current-year',
  'past-year',
  'all',
]

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/

function parseQuick(text: string): TimeRange | null {
  const t = text.trim().toLowerCase()
  if (!t) return null
  const max = datasetMaxDate()
  if (t === '本月') return { preset: 'current-month' }
  if (t === '今年') return { preset: 'current-year' }
  if (t === '近一年' || t === '1y') return { preset: 'past-year' }
  if (t === '全部' || t === 'all') return { preset: 'all' }
  if (t === '去年') {
    const y = Number(max.slice(0, 4)) - 1
    return { preset: 'custom', from: `${y}-01-01`, to: `${y}-12-31` }
  }
  const m = /^(\d+)\s*(d|天|m|月|w|周)$/.exec(t)
  if (m) {
    const n = Number(m[1])
    const unit = m[2]
    const d = new Date(max)
    if (unit === 'd' || unit === '天') d.setDate(d.getDate() - n)
    else if (unit === 'w' || unit === '周') d.setDate(d.getDate() - n * 7)
    else d.setMonth(d.getMonth() - n)
    return { preset: 'custom', from: d.toISOString().slice(0, 10), to: max }
  }
  return null
}

function toDate(s: string | undefined): Date | undefined {
  return s && DATE_RE.test(s) ? new Date(`${s}T00:00:00`) : undefined
}

function toIso(d: Date | undefined): string | undefined {
  if (!d) return undefined
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function DateRangePopover() {
  const range = useDashboard((s) => s.range)
  const setRange = useDashboard((s) => s.setRange)
  const scheme = useEffectiveScheme()
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState<TimeRange>(range)
  const [quick, setQuick] = useState('')

  const resolved = resolveRange(draft)
  const selected: DateRange | undefined =
    resolved.from || resolved.to
      ? { from: toDate(resolved.from), to: toDate(resolved.to) }
      : undefined

  const openChange = (next: boolean) => {
    if (next) {
      setDraft(range)
      setQuick('')
    }
    setOpen(next)
  }

  const apply = () => {
    setRange(draft)
    setOpen(false)
  }

  const rdpVars = {
    '--rdp-accent-color': scheme === 'dark' ? '#FFFFFF' : '#0B0B0B',
    '--rdp-accent-background-color': scheme === 'dark' ? '#232322' : '#F0EFEC',
    '--rdp-range_middle-background-color': scheme === 'dark' ? '#232322' : '#F0EFEC',
    '--rdp-range_middle-foreground-color': 'inherit',
    '--rdp-selected-border': 'none',
    '--rdp-day-height': '34px',
    '--rdp-day-width': '34px',
    '--rdp-day_button-border-radius': '6px',
    fontSize: 13,
  } as CSSProperties

  return (
    <Popover.Root open={open} onOpenChange={openChange}>
      <Popover.Trigger {...stylex.props(styles.trigger)}>
        <span {...stylex.props(styles.icon)}>
          <svg viewBox="0 0 16 16" width={13} height={13} fill="none" stroke="currentColor" strokeWidth={1.4}>
            <rect x={2} y={3} width={12} height={11} rx={2} />
            <path d="M2 6.5h12M5.5 1.5v3M10.5 1.5v3" />
          </svg>
        </span>
        {rangeLabel(range)}
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner sideOffset={6} align="end">
          <Popover.Popup {...stylex.props(styles.popup)}>
            <div {...stylex.props(styles.quick)}>
              <Input
                value={quick}
                placeholder="快捷输入：7d、3m、本月、去年、全部…"
                onValueChange={(value: string) => {
                  setQuick(value)
                  const parsed = parseQuick(value)
                  if (parsed) setDraft(parsed)
                }}
                {...stylex.props(styles.quickInput)}
              />
            </div>
            <div {...stylex.props(styles.body)}>
              <div {...stylex.props(styles.calendar)} style={rdpVars}>
                <DayPicker
                  mode="range"
                  locale={zhCN}
                  numberOfMonths={1}
                  defaultMonth={toDate(resolved.to) ?? toDate(datasetMaxDate())}
                  selected={selected}
                  disabled={{ after: toDate(datasetMaxDate())! }}
                  onSelect={(next: DateRange | undefined) => {
                    setDraft({
                      preset: 'custom',
                      from: toIso(next?.from),
                      to: toIso(next?.to),
                    })
                  }}
                />
              </div>
              <div {...stylex.props(styles.presets)}>
                {PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setDraft({ preset })}
                    {...stylex.props(styles.preset, draft.preset === preset && styles.presetOn)}
                  >
                    {RANGE_PRESET_LABEL[preset]}
                  </button>
                ))}
              </div>
            </div>
            <div {...stylex.props(styles.footer)}>
              <label {...stylex.props(styles.field)}>
                <span {...stylex.props(styles.fieldLabel)}>开始</span>
                <Input
                  value={resolved.from ?? ''}
                  placeholder="YYYY-MM-DD"
                  onValueChange={(value: string) => {
                    if (value === '' || DATE_RE.test(value))
                      setDraft({ preset: 'custom', from: value || undefined, to: resolved.to })
                  }}
                  {...stylex.props(styles.dateInput)}
                />
              </label>
              <label {...stylex.props(styles.field)}>
                <span {...stylex.props(styles.fieldLabel)}>结束</span>
                <Input
                  value={resolved.to ?? ''}
                  placeholder="YYYY-MM-DD"
                  onValueChange={(value: string) => {
                    if (value === '' || DATE_RE.test(value))
                      setDraft({ preset: 'custom', from: resolved.from, to: value || undefined })
                  }}
                  {...stylex.props(styles.dateInput)}
                />
              </label>
              <Button variant="outline" onClick={() => setOpen(false)}>
                取消
              </Button>
              <Button variant="solid" onClick={apply}>
                应用
              </Button>
            </div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}
