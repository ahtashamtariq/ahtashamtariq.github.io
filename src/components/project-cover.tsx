import type { ReactNode } from 'react'

export type Cover = 'trading' | 'tennis' | 'market' | 'health' | 'ai' | 'travel'

const art: Record<Cover, ReactNode> = {
  trading: (
    <>
      <rect width="400" height="130" fill="#0b1f3a" />
      <path d="M0 32H400M0 65H400M0 98H400" stroke="#ffffff14" />
      {[88, 76, 84, 62, 70, 52, 60, 40, 48, 28].map((y, i) => (
        <g key={i} fill={i % 2 ? '#f87171' : '#2dd4bf'} stroke={i % 2 ? '#f87171' : '#2dd4bf'}>
          <path d={`M${29 + i * 38} ${y - 12}v52`} />
          <rect x={22 + i * 38} y={y} width="14" height="28" rx="2" />
        </g>
      ))}
    </>
  ),
  tennis: (
    <>
      <rect width="400" height="130" fill="#1f5c45" />
      <g stroke="#ffffffb3" strokeWidth="2" fill="none">
        <path d="M60 15H340L380 115H20ZM90 15 65 115M310 15l25 100M78 62h244M200 15v100" />
      </g>
      <circle cx="285" cy="38" r="17" fill="#d7f43c" />
      <path d="M272 27q16 11 8 27M298 49q-16-10-7-27" stroke="#ffffff" strokeWidth="2" fill="none" />
    </>
  ),
  // Area chart with news lines.
  market: (
    <>
      <rect width="400" height="130" fill="#14213d" />
      <path d="M20 100 60 82 95 90 135 58 170 70 215 40 250 50V115H20Z" fill="#38bdf833" />
      <path d="M20 100 60 82 95 90 135 58 170 70 215 40 250 50" fill="none" stroke="#38bdf8" strokeWidth="3" />
      <circle cx="215" cy="40" r="5" fill="#ffffff" />
      <rect x="275" y="24" width="105" height="82" rx="8" fill="#ffffff14" />
      <path d="M287 40h62M287 56h80M287 70h70M287 84h76" stroke="#ffffffb3" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  // Heartbeat line and medical cross.
  health: (
    <>
      <rect width="400" height="130" fill="#0f5e68" />
      <path d="M0 70h90l18-32 24 62 20-44 14 14h90" fill="none" stroke="#a7f3d0" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="320" cy="65" r="38" fill="#ffffff" />
      <path d="M312 43h16v14h14v16h-14v14h-16V73h-14V57h14Z" fill="#0f766e" />
    </>
  ),
  // Connected nodes around a central chip.
  ai: (
    <>
      <rect width="400" height="130" fill="#241a45" />
      <path d="M200 65 80 30M200 65 110 102M200 65 320 28M200 65 300 105M80 30l30 72M320 28l-20 77" stroke="#a78bfa80" strokeWidth="2" />
      {[[80, 30], [110, 102], [320, 28], [300, 105]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="10" fill="#a78bfa" />
      ))}
      <rect x="172" y="37" width="56" height="56" rx="12" fill="#ffffff" />
      <path d="M200 48q3 14 17 17-14 3-17 17-3-14-17-17 14-3 17-17Z" fill="#6d28d9" />
    </>
  ),
  // Mountains, a dotted route and a flag.
  travel: (
    <>
      <rect width="400" height="130" fill="#7dc4e8" />
      <circle cx="70" cy="35" r="17" fill="#fde68a" />
      <path d="M0 130 110 55l60 45 90-75 140 105Z" fill="#1e6f7a" />
      <path d="M30 118q80-30 130-5t100-55" fill="none" stroke="#ffffff" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
      <path d="M260 58V14" stroke="#1f2937" strokeWidth="3" />
      <path d="M262 15h34l-9 11 9 11h-34Z" fill="#f97316" />
    </>
  ),
}

/** Decorative artwork, not a screenshot of the product. */
export function ProjectCover({ kind }: { kind: Cover }) {
  return (
    <svg aria-hidden viewBox="0 0 400 130" preserveAspectRatio="xMidYMid slice" className="aspect-video w-full shrink-0">
      {art[kind]}
    </svg>
  )
}
