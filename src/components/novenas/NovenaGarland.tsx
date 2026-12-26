import type { SymbolName } from '../../novenas/types'
import { SymbolShape } from './NovenaSymbol'

const WIDTH = 328
const MARGIN = 20
const SAG = 15
const TOP = 22
const FULL = 9

interface Props {
  readonly symbol: SymbolName
  readonly length: number
  readonly opened: number
  readonly today: number | null
}

function placeOf(index: number, length: number) {
  const along = index / (length - 1)
  return { x: MARGIN + along * (WIDTH - MARGIN * 2), y: TOP + SAG * (1 - (along * 2 - 1) ** 2) }
}

export function NovenaGarland({ symbol, length, opened, today }: Props) {
  const scale = length > FULL ? 0.68 : 0.94
  const label = opened === 0 ? `${length} dias, um de cada vez` : `${opened} de ${length} dias`
  return (
    <svg className="novena-garland" viewBox={`0 0 ${WIDTH} 62`} role="img" aria-label={label}>
      <path className="novena-thread" d={`M0 ${TOP - 6}Q${WIDTH / 2} ${TOP + SAG * 2 + 4} ${WIDTH} ${TOP - 6}`} />
      {Array.from({ length }, (_, index) => {
        const { x, y } = placeOf(index, length)
        const isToday = today === index + 1
        return (
          <g key={index} transform={`translate(${x} ${y})`}>
            {isToday && <circle className="novena-halo" r={scale * 19} />}
            <g transform={`scale(${isToday ? scale * 1.1 : scale})`}>
              <g className="novena-bloom" style={{ animationDelay: `${index * 70}ms` }}>
                <SymbolShape name={symbol} isOpen={index < opened} />
              </g>
            </g>
          </g>
        )
      })}
    </svg>
  )
}
