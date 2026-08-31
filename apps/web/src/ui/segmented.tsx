import * as stylex from '@stylexjs/stylex'
import { Toggle } from '@base-ui/react/toggle'
import { ToggleGroup } from '@base-ui/react/toggle-group'
import { color, font, radius } from '../theme/tokens.stylex'

const styles = stylex.create({
  group: {
    display: 'inline-flex',
    gap: 2,
    padding: 2,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: color.rule,
    borderRadius: radius.md,
    backgroundColor: color.surface,
  },
  item: {
    paddingBlock: 3,
    paddingInline: 12,
    fontSize: 13,
    fontFamily: font.sans,
    color: color.ink2,
    backgroundColor: {
      default: 'transparent',
      ':hover': color.hover,
    },
    borderWidth: 0,
    borderRadius: radius.sm,
    cursor: 'pointer',
    whiteSpace: 'nowrap',
  },
  itemOn: {
    color: color.onInk,
    backgroundColor: {
      default: color.ink,
      ':hover': color.ink,
    },
    fontWeight: 500,
  },
})

interface SegmentedProps<T extends string> {
  items: readonly { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
  ariaLabel: string
}

export function Segmented<T extends string>({ items, value, onChange, ariaLabel }: SegmentedProps<T>) {
  return (
    <ToggleGroup
      aria-label={ariaLabel}
      value={[value]}
      onValueChange={(next: unknown[]) => {
        const picked = next[0]
        if (typeof picked === 'string' && picked !== value) onChange(picked as T)
      }}
      {...stylex.props(styles.group)}
    >
      {items.map((item) => (
        <Toggle
          key={item.value}
          value={item.value}
          {...stylex.props(styles.item, item.value === value && styles.itemOn)}
        >
          {item.label}
        </Toggle>
      ))}
    </ToggleGroup>
  )
}
