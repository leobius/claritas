import type { LiturgicalYearMap, YearPartId } from '../../content/learn/liturgicalYear'

const SIZE = 240
const CENTER = SIZE / 2
const RADIUS = 92
const GAP = 0.012

function point(angle: number, radius = RADIUS): readonly [number, number] {
  return [CENTER + radius * Math.sin(angle), CENTER - radius * Math.cos(angle)]
}

function arc(from: number, to: number): string {
  const [x0, y0] = point(from)
  const [x1, y1] = point(to)
  const large = to - from > Math.PI ? 1 : 0
  return `M ${x0.toFixed(2)} ${y0.toFixed(2)} A ${RADIUS} ${RADIUS} 0 ${large} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`
}

interface Props {
  readonly map: LiturgicalYearMap
  readonly selected: YearPartId
  readonly onSelect: (id: YearPartId) => void
  readonly centerTitle: string
  readonly centerLine: string
}

export function YearWheel({ map, selected, onSelect, centerTitle, centerLine }: Props) {
  const turn = (days: number) => (2 * Math.PI * days) / map.days
  const arcs = map.segments.map((segment, index) => {
    const before = map.segments.slice(0, index).reduce((sum, s) => sum + s.days, 0)
    const from = turn(before) + GAP
    const to = Math.max(from + 0.004, turn(before + segment.days) - GAP)
    return { segment, index, d: arc(from, to) }
  })
  const [tx, ty] = point(turn(map.today + 0.5))
  return (
    <svg className="year-wheel" viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden="true">
      <circle className="wheel-track" cx={CENTER} cy={CENTER} r={RADIUS} />
      {arcs.map(({ segment, index, d }) => (
        <path
          key={segment.part.id}
          d={d}
          pathLength={1}
          className={`wheel-arc color-${segment.part.cor}${segment.part.id === selected ? ' is-selected' : ''}`}
          style={{ animationDelay: `${index * 90}ms` }}
          onClick={() => onSelect(segment.part.id)}
        />
      ))}
      <circle className="wheel-today-halo" cx={tx} cy={ty} r={13} />
      <circle className="wheel-today" cx={tx} cy={ty} r={6} />
      <text className="wheel-title" x={CENTER} y={CENTER - 4} textAnchor="middle">
        {centerTitle}
      </text>
      <text className="wheel-line" x={CENTER} y={CENTER + 16} textAnchor="middle">
        {centerLine}
      </text>
    </svg>
  )
}
