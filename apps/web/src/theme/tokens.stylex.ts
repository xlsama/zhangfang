import * as stylex from '@stylexjs/stylex'

const DARK = '@media (prefers-color-scheme: dark)'

export const color = stylex.defineVars({
  paper: { default: '#F9F9F7', [DARK]: '#0D0D0D' },
  surface: { default: '#FCFCFB', [DARK]: '#1A1A19' },
  wash: { default: '#F0EFEC', [DARK]: '#232322' },
  hover: { default: '#F2F1EE', [DARK]: '#212120' },
  ink: { default: '#0B0B0B', [DARK]: '#FFFFFF' },
  ink2: { default: '#52514E', [DARK]: '#C3C2B7' },
  ink3: { default: '#898781', [DARK]: '#898781' },
  rule: { default: '#E1E0D9', [DARK]: '#2C2C2A' },
  ruleSoft: { default: '#EDECE7', [DARK]: '#232321' },
  baseline: { default: '#C3C2B7', [DARK]: '#383835' },
  onInk: { default: '#FCFCFB', [DARK]: '#0B0B0B' },
  expense: { default: '#D03B3B', [DARK]: '#E66767' },
  income: { default: '#006300', [DARK]: '#0CA30C' },
  s1: { default: '#2A78D6', [DARK]: '#3987E5' },
  s2: { default: '#EB6834', [DARK]: '#D95926' },
  s3: { default: '#1BAF7A', [DARK]: '#199E70' },
  s4: { default: '#EDA100', [DARK]: '#C98500' },
  s5: { default: '#E87BA4', [DARK]: '#D55181' },
  s6: { default: '#008300', [DARK]: '#008300' },
  sOther: { default: '#898781', [DARK]: '#898781' },
})

export const font = stylex.defineVars({
  sans: '"Schibsted Grotesk", "PingFang SC", "Hiragino Sans GB", system-ui, sans-serif',
  mono: '"Geist Mono", "PingFang SC", ui-monospace, "SF Mono", monospace',
})

export const radius = stylex.defineVars({
  sm: '4px',
  md: '6px',
  lg: '8px',
})
