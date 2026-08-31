import * as stylex from '@stylexjs/stylex'
import { Button as BaseButton } from '@base-ui/react/button'
import type { ComponentProps, ReactNode } from 'react'
import { color, font, radius } from '../theme/tokens.stylex'

const styles = stylex.create({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    fontFamily: font.sans,
    fontSize: 13,
    borderWidth: 0,
    borderRadius: radius.md,
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    userSelect: 'none',
  },
  solid: {
    padding: '5px 13px',
    backgroundColor: color.ink,
    color: color.onInk,
    fontWeight: 500,
  },
  outline: {
    padding: '5px 13px',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: color.rule,
    backgroundColor: {
      default: color.surface,
      ':hover': color.hover,
    },
    color: color.ink2,
  },
  ghost: {
    padding: '6px 10px',
    backgroundColor: {
      default: 'transparent',
      ':hover': color.hover,
    },
    color: color.ink2,
  },
  icon: {
    width: 30,
    height: 30,
    padding: 0,
    backgroundColor: {
      default: 'transparent',
      ':hover': color.hover,
    },
    color: color.ink3,
  },
  iconOutline: {
    width: 30,
    height: 30,
    padding: 0,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: color.rule,
    backgroundColor: {
      default: color.surface,
      ':hover': color.hover,
    },
    color: color.ink2,
  },
  block: {
    width: '100%',
    justifyContent: 'flex-start',
    textAlign: 'left',
  },
  disabled: {
    opacity: 0.5,
    cursor: 'default',
  },
})

export type ButtonVariant = 'solid' | 'outline' | 'ghost' | 'icon' | 'icon-outline'

interface ButtonProps extends Omit<ComponentProps<typeof BaseButton>, 'className' | 'style'> {
  variant?: ButtonVariant
  block?: boolean
  style?: stylex.StyleXStyles
  children?: ReactNode
}

const VARIANT = {
  solid: styles.solid,
  outline: styles.outline,
  ghost: styles.ghost,
  icon: styles.icon,
  'icon-outline': styles.iconOutline,
} as const

export function Button({ variant = 'outline', block = false, style, disabled, ...rest }: ButtonProps) {
  return (
    <BaseButton
      disabled={disabled}
      {...stylex.props(
        styles.base,
        VARIANT[variant],
        block && styles.block,
        disabled === true && styles.disabled,
        style,
      )}
      {...rest}
    />
  )
}
