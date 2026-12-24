import type { ReactNode } from 'react'

interface Props {
  readonly here: ReadonlySet<string>
  readonly childArrived: boolean
  readonly magi: boolean
  readonly isWaiting?: boolean
}

const STARS = [
  [28, 34, 1.6], [58, 62, 1.1], [84, 24, 1.3], [112, 54, 1], [146, 28, 1.5], [206, 22, 1.1], [300, 30, 1.6], [326, 66, 1.2], [342, 22, 1], [276, 74, 1], [36, 96, 1.1], [324, 104, 1.3], [98, 88, 0.9], [-38, 48, 1.3], [-86, 26, 1.1], [-124, 84, 1], [402, 44, 1.2], [446, 82, 1], [478, 30, 1.4],
  [44, -18, 1.2], [128, -34, 1.4], [232, -22, 1], [318, -44, 1.3], [80, -78, 1], [186, -92, 1.3], [276, -110, 1.1], [24, -128, 1.4], [148, -152, 1], [334, -166, 1.2],
] as const

function Arrival({ on, children }: { readonly on: boolean; readonly children: ReactNode }) {
  return <g className={on ? 'crib-arrival is-here' : 'crib-arrival'}>{children}</g>
}

function Star() {
  return (
    <g transform="translate(180 54)">
      <path className="crib-beam" d="M-3 10 L3 10 L34 118 L-34 118 Z" fill="url(#crib-beam)" />
      <circle className="crib-pulse" r="30" fill="url(#crib-glow)" />
      <path d="M0 -21 L3.6 -5 L15 -11 L6.6 -1.4 L21 2 L6.6 5.2 L13 15 L3.4 8.8 L0 27 L-3.4 8.8 L-13 15 L-6.6 5.2 L-21 2 L-6.6 -1.4 L-15 -11 L-3.6 -5 Z" fill="#fff3cf" />
    </g>
  )
}

function Stable() {
  return (
    <g>
      <path d="M106 240 V158 L180 116 L254 158 V240 Z" fill="#6b4a34" />
      <path d="M116 240 V164 L180 128 L244 164 V240 Z" fill="url(#crib-inside)" />
      <path d="M94 164 L180 110 L266 164 L260 173 L180 123 L100 173 Z" fill="#8a6242" />
      <path d="M94 164 L180 110 L266 164" fill="none" stroke="#c99a63" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="107" y="160" width="9" height="82" rx="2" fill="#8a6242" />
      <rect x="244" y="160" width="9" height="82" rx="2" fill="#8a6242" />
    </g>
  )
}

function Lantern() {
  return (
    <g transform="translate(180 146)">
      <circle className="crib-pulse" r="34" fill="url(#crib-glow)" />
      <path d="M0 -20 V-9" stroke="#c99a63" strokeWidth="1.6" />
      <rect x="-6" y="-9" width="12" height="17" rx="3" fill="#ffe3a1" stroke="#8a6242" strokeWidth="1.8" />
      <path className="crib-flame" d="M0 -5 C3.4 -1 3 4.4 0 4.6 C-3 4.4 -3.4 -1 0 -5 Z" fill="#f29a3a" />
    </g>
  )
}

function Manger() {
  return (
    <g>
      <path d="M163 226 L172 246 M197 226 L188 246" stroke="#7a5337" strokeWidth="4.4" strokeLinecap="round" />
      <path d="M156 217 H204 L196 233 H164 Z" fill="#9a6d47" />
      <path d="M154 218 C162 208 170 213 177 209 C185 213 194 207 206 218 Z" fill="#e8c878" />
      <path d="M160 214 L154 209 M170 211 L168 205 M192 211 L196 205 M200 214 L207 210" stroke="#e8c878" strokeWidth="1.8" strokeLinecap="round" />
    </g>
  )
}

function Child() {
  return (
    <g>
      <circle className="crib-pulse" cx="180" cy="209" r="40" fill="url(#crib-glow)" />
      <circle cx="169" cy="207" r="9.4" fill="none" stroke="#f6d58a" strokeWidth="1.8" />
      <path d="M170 213 C171 203 186 201 198 208 C201 210 201 214 197 215 H174 C171 215 170 215 170 213 Z" fill="#fffaf0" />
      <path d="M179 204 L183 215 M188 204 L191 215" stroke="#e5d6b8" strokeWidth="1.3" />
      <circle cx="169" cy="208" r="5.6" fill="#f0c49d" />
      <path d="M163.8 206 A5.6 5.6 0 0 1 174 205.4 C171 204.6 167 204.4 163.8 206 Z" fill="#7a5337" />
    </g>
  )
}

function Mary() {
  return (
    <g transform="translate(-10 2)">
      <circle cx="140" cy="188" r="12.4" fill="none" stroke="#f6d58a" strokeWidth="1.6" />
      <path d="M121 244 C120 218 127 201 139 198 C152 201 158 220 160 244 Z" fill="#3f6ea8" />
      <path d="M135 244 C134 224 138 212 146 206 C152 214 154 230 154 244 Z" fill="#f3e3da" />
      <path d="M129 200 C126 184 133 177 141 177 C150 178 153 187 150 199 C146 205 134 206 129 200 Z" fill="#4f80bc" />
      <ellipse cx="142.6" cy="189.6" rx="6" ry="7.2" fill="#f0c49d" />
      <path d="M150 217 C155 214 158 214 161 215" stroke="#f0c49d" strokeWidth="3.6" strokeLinecap="round" fill="none" />
    </g>
  )
}

function Joseph() {
  return (
    <g transform="translate(10 2)">
      <path d="M239 168 V246" stroke="#7a5337" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="219" cy="177" r="12.4" fill="none" stroke="#f6d58a" strokeWidth="1.6" />
      <path d="M200 245 C200 212 206 192 219 189 C232 192 237 212 237 245 Z" fill="#a9743f" />
      <path d="M207 245 C206 222 209 207 216 199 C222 207 224 224 223 245 Z" fill="#e6cfa3" />
      <ellipse cx="218" cy="178" rx="6.6" ry="7.6" fill="#e5b48b" />
      <path d="M210.6 178 C210 168 226 167 225.8 178 C223 173 215 172 210.6 178 Z" fill="#5a3d28" />
      <path d="M211.4 180 C212 191 224 191 224.8 180 C221 184 215 184 211.4 180 Z" fill="#5a3d28" />
      <path d="M229 208 C235 206 238 205 239 202" stroke="#e5b48b" strokeWidth="3.6" strokeLinecap="round" fill="none" />
    </g>
  )
}

function Animals() {
  return (
    <g>
      <g transform="translate(34 -13)">
        <path d="M116 206 C116 192 124 188 131 191 L134 200 C134 208 127 212 122 211 Z" fill="#9b6b48" />
        <path d="M121 191 C115 189 113 184 115 180 M129 189 C131 184 135 183 138 185" stroke="#ead9b8" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <ellipse cx="131" cy="203" rx="5.4" ry="4.2" fill="#d9ab86" />
      <circle cx="125.6" cy="197" r="1.3" fill="#2b2118" />
      </g>
      <g transform="translate(-34 -12)">
        <path d="M244 208 C245 194 238 188 231 191 L225 202 C225 210 233 214 238 213 Z" fill="#8d8580" />
        <path d="M234 191 C231 181 232 175 235 172 C238 177 239 184 238 190 M240 193 C241 184 244 179 247 178 C248 184 246 190 243 195" fill="#8d8580" />
      <ellipse cx="228.6" cy="205" rx="5" ry="4.2" fill="#cdc4bc" />
      <circle cx="234" cy="198" r="1.3" fill="#2b2118" />
      </g>
    </g>
  )
}

function Shepherd({ x, robe, cloak, tall = 1 }: { readonly x: number; readonly robe: string; readonly cloak: string; readonly tall?: number }) {
  return (
    <g transform={`translate(${x} 256) scale(${tall})`}>
      <path d="M17 0 V-62 C17 -72 6 -72 6 -64" stroke="#7a5337" strokeWidth="2.8" fill="none" strokeLinecap="round" />
      <path d="M-15 0 C-15 -30 -9 -46 0 -48 C10 -46 14 -30 14 0 Z" fill={robe} />
      <path d="M-15 0 C-16 -30 -11 -46 0 -49 C-3 -34 -4 -18 -4 0 Z" fill={cloak} />
      <ellipse cx="1" cy="-56" rx="6.4" ry="7.2" fill="#e0a97e" />
      <path d="M-7 -52 C-9 -67 10 -68 9 -56 C5 -62 -3 -62 -7 -52 Z" fill={cloak} />
      <path d="M8 -33 C13 -32 16 -34 17 -38" stroke="#e0a97e" strokeWidth="3.4" strokeLinecap="round" fill="none" />
    </g>
  )
}

function Sheep({ x, y, size = 1 }: { readonly x: number; readonly y: number; readonly size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path d="M-8 6 V14 M-3 7 V15 M6 7 V15 M10 6 V14" stroke="#5a4a3e" strokeWidth="2.4" strokeLinecap="round" />
      <g fill="#fff8ea">
        <circle cx="-9" r="6.6" />
        <circle cx="-3" cy="-4" r="7" />
        <circle cx="5" cy="-4" r="7" />
        <circle cx="11" cy="1" r="6" />
        <ellipse cx="1" cy="3" rx="12" ry="6.6" />
      </g>
      <ellipse cx="17" cy="-3" rx="5" ry="4.2" fill="#5a4a3e" />
      <path d="M13.6 -6 L10 -4" stroke="#5a4a3e" strokeWidth="2.6" strokeLinecap="round" />
    </g>
  )
}

function Magus({ x, robe, gift }: { readonly x: number; readonly robe: string; readonly gift: string }) {
  return (
    <g transform={`translate(${x} 258)`}>
      <path d="M-13 0 C-14 -30 -8 -45 0 -47 C9 -45 13 -30 13 0 Z" fill={robe} />
      <path d="M-3 0 V-46 H2 V0 Z" fill="#f0d591" opacity="0.8" />
      <ellipse cx="-1" cy="-54" rx="6" ry="7" fill="#c98f63" />
      <path d="M-8 -58 L-8.6 -68 L-4.4 -63 L-1 -70 L2.4 -63 L6.6 -68 L6 -58 Z" fill="#f3cd6b" />
      <rect x="-20" y="-33" width="9" height="8" rx="1.6" fill={gift} />
      <path d="M-6 -32 C-9 -29 -11 -28 -13 -28" stroke="#c98f63" strokeWidth="3.4" strokeLinecap="round" fill="none" />
    </g>
  )
}

function Defs() {
  return (
    <defs>
      <linearGradient id="crib-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1d3560" />
        <stop offset="48%" stopColor="#4a70a5" />
        <stop offset="78%" stopColor="#d9b9a4" />
        <stop offset="100%" stopColor="#f6dfae" />
      </linearGradient>
      <linearGradient id="crib-inside" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#3c2b26" />
        <stop offset="100%" stopColor="#8b5f3d" />
      </linearGradient>
      <radialGradient id="crib-glow">
        <stop offset="0%" stopColor="#fff0c2" stopOpacity="0.95" />
        <stop offset="45%" stopColor="#ffdf98" stopOpacity="0.42" />
        <stop offset="100%" stopColor="#ffdf98" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="crib-beam" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fff0c2" stopOpacity="0.6" />
        <stop offset="100%" stopColor="#fff0c2" stopOpacity="0" />
      </linearGradient>
    </defs>
  )
}

const NAMES: Readonly<Record<string, string>> = {
  estrela: 'a estrela',
  pastores: 'os pastores',
  familia: 'Maria e José',
  ovelhas: 'as ovelhas',
  animais: 'o boi e o burro',
  lanterna: 'uma lanterna acesa',
}

function describe({ here, childArrived, magi }: Props): string {
  const present = [...Object.keys(NAMES).filter((id) => here.has(id)).map((id) => NAMES[id]), ...(magi ? ['os Reis Magos'] : []), ...(childArrived ? ['o Menino Jesus na manjedoura'] : [])]
  return present.length === 0 ? 'Presépio ainda vazio, com a manjedoura à espera do Menino' : `Presépio com ${present.join(', ')}`
}

export function CribScene(props: Props) {
  const { here, childArrived, magi, isWaiting = false } = props
  return (
    <svg className="crib-scene" viewBox="0 0 360 280" preserveAspectRatio="xMidYMax meet" role="img" aria-label={describe(props)}>
      <Defs />
      <rect x="-500" y="-600" width="1360" height="601" fill="#1d3560" />
      <rect x="-500" width="1360" height="280" fill="url(#crib-sky)" />
      {STARS.map(([x, y, r], index) => (
        <circle key={`${x}-${y}`} className="crib-twinkle" style={{ animationDelay: `${(index % 5) * 0.7}s` }} cx={x} cy={y} r={r} fill="#fffaf0" />
      ))}
      <path d="M-500 212 H0 C50 182 96 196 140 206 C200 180 280 178 360 208 H860 V280 H-500 Z" fill="#a98f6d" />
      <path d="M-500 236 H0 C70 216 130 230 190 236 C250 224 310 222 360 238 H860 V280 H-500 Z" fill="#8f7450" />
      <Stable />
      <Arrival on={here.has('estrela')}><Star /></Arrival>
      <Arrival on={here.has('lanterna')}><Lantern /></Arrival>
      <Arrival on={here.has('animais')}><Animals /></Arrival>
      <Arrival on={here.has('familia')}>
        <Mary />
        <Joseph />
      </Arrival>
      {isWaiting && <circle className="crib-pulse" cx="180" cy="218" r="34" fill="url(#crib-glow)" />}
      <Manger />
      <Arrival on={childArrived}><Child /></Arrival>
      <Arrival on={here.has('pastores')}>
        <Shepherd x={76} robe="#c98d5b" cloak="#7d5a45" />
        <Shepherd x={36} robe="#8aa06a" cloak="#5f6f4c" tall={0.9} />
      </Arrival>
      <Arrival on={here.has('ovelhas')}>
        <Sheep x={98} y={252} size={0.92} />
        <Sheep x={58} y={260} size={1.06} />
        <Sheep x={16} y={254} size={0.84} />
      </Arrival>
      <Arrival on={magi}>
        <Magus x={286} robe="#8c3f52" gift="#f3cd6b" />
        <Magus x={314} robe="#3f6a5c" gift="#e9e2d2" />
        <Magus x={341} robe="#5a4b8c" gift="#b98a5a" />
      </Arrival>
    </svg>
  )
}
