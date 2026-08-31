import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

function base(props: IconProps): IconProps {
  return {
    viewBox: '0 0 16 16',
    width: 15,
    height: 15,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.4,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
    ...props,
  }
}

export const IconOverview = (props: IconProps) => (
  <svg {...base(props)}>
    <rect x={2} y={2} width={5} height={5} rx={1} />
    <rect x={9} y={2} width={5} height={5} rx={1} />
    <rect x={2} y={9} width={5} height={5} rx={1} />
    <rect x={9} y={9} width={5} height={5} rx={1} />
  </svg>
)

export const IconTransactions = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M2.5 4h11M2.5 8h11M2.5 12h7" />
  </svg>
)

export const IconAnalytics = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M2.5 13.5V10M6.2 13.5V6.5M9.9 13.5V8.5M13.5 13.5V3.5" />
  </svg>
)

export const IconImport = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M8 2.5v7M5 6.5l3 3 3-3M2.5 11v1.8a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1V11" />
  </svg>
)

export const IconReview = (props: IconProps) => (
  <svg {...base(props)}>
    <circle cx={8} cy={8} r={6} />
    <path d="M5.5 8.2l1.8 1.8 3.2-3.6" />
  </svg>
)

export const IconSettings = (props: IconProps) => (
  <svg {...base(props)}>
    <circle cx={8} cy={8} r={2.2} />
    <path d="M8 1.8v1.9M8 12.3v1.9M1.8 8h1.9M12.3 8h1.9M3.6 3.6l1.35 1.35M11.05 11.05l1.35 1.35M12.4 3.6l-1.35 1.35M4.95 11.05L3.6 12.4" />
  </svg>
)

export const IconAsk = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M8 2l1.2 3.4L12.5 6.5l-3.3 1.1L8 11l-1.2-3.4L3.5 6.5l3.3-1.1L8 2Z" />
    <path d="M12.5 10.5l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6.6-1.6Z" strokeWidth={1.1} />
  </svg>
)

export const IconCollapse = (props: IconProps) => (
  <svg {...base(props)}>
    <rect x={2} y={2.5} width={12} height={11} rx={1.5} />
    <path d="M6 2.5v11" />
  </svg>
)
