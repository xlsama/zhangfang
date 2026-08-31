const W = 110
const H = 28

export function Sparkline({ values, stroke }: { values: number[]; stroke: string }) {
  if (values.length < 2) return null
  const min = Math.min(...values, 0)
  const max = Math.max(...values, 1)
  const span = max - min || 1
  const x = (i: number) => (i / (values.length - 1)) * (W - 4) + 2
  const y = (v: number) => H - 3 - ((v - min) / span) * (H - 6)
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ')
  const last = values.at(-1) ?? 0
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} aria-hidden style={{ display: 'block' }}>
      <polyline
        points={points}
        fill="none"
        stroke={stroke}
        strokeWidth={1.6}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle cx={x(values.length - 1)} cy={y(last)} r={2.4} fill={stroke} />
    </svg>
  )
}
