export interface ChartPalette {
  foreground: string
  muted: string
  grid: string
  background: string
  series: string[]
  other: string
  expense: string
  income: string
}

export const chartPalettes: Record<'light' | 'dark', ChartPalette> = {
  light: {
    foreground: '#0B0B0B',
    muted: '#898781',
    grid: '#E1E0D9',
    background: '#FCFCFB',
    series: ['#2A78D6', '#EB6834', '#1BAF7A', '#EDA100', '#E87BA4', '#008300'],
    other: '#898781',
    expense: '#D03B3B',
    income: '#006300',
  },
  dark: {
    foreground: '#FFFFFF',
    muted: '#898781',
    grid: '#2C2C2A',
    background: '#1A1A19',
    series: ['#3987E5', '#D95926', '#199E70', '#C98500', '#D55181', '#008300'],
    other: '#898781',
    expense: '#E66767',
    income: '#0CA30C',
  },
}
