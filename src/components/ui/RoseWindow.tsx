import { useMemo } from 'react'
import { rosePieces } from '../../design/roseWindow'
import type { LiturgicalColor } from '../../liturgy/types'

interface Props {
  readonly seed: string
  readonly color: LiturgicalColor
}

export function RoseWindow({ seed, color }: Props) {
  const pieces = useMemo(() => rosePieces(seed, color), [seed, color])
  return (
    <div className="rose-window" aria-hidden="true">
      <svg viewBox="-104 -104 208 208">
        <circle r="102" className="rose-stone" />
        <circle r="94" className="rose-ground" />
        {pieces.map((piece) => (
          <path key={piece.path} d={piece.path} fill={piece.fill} className="rose-glass" />
        ))}
        <path d="M 0 -8 V 9 M -5.5 -2.5 H 5.5" className="rose-cross" />
      </svg>
      <span className="rose-light" />
    </div>
  )
}
