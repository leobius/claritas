import { useMemo } from 'react'
import { rosePieces } from '../../design/roseWindow'
import type { LiturgicalDay } from '../../liturgy/types'

export function RoseWindow({ day }: { readonly day: LiturgicalDay }) {
  const pieces = useMemo(() => rosePieces(day.key, day.color), [day.key, day.color])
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
