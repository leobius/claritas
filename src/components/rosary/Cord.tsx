import type { CSSProperties, ReactNode } from 'react'
import { beadIndex, CORD_RADIUS, hangAt, type CordBead } from '../../rosary/cord'

const SEEN = 6

interface Props {
  readonly cord: readonly CordBead[]
  readonly step: number
  readonly mark?: (isReached: boolean) => ReactNode
}

export function Cord({ cord, step, mark }: Props) {
  const current = beadIndex(cord, step)
  const from = Math.max(0, current - SEEN)
  return (
    <div className="cord" aria-hidden="true">
      <span className="cord-thread" style={{ '--raio': `${CORD_RADIUS}px` } as CSSProperties} />
      {cord.slice(from, current + SEEN + 1).map(({ kind, passo }, position) => {
        const offset = from + position - current
        const { x, y } = hangAt(offset)
        const state = offset === 0 ? ' is-now' : offset < 0 ? ' is-past' : ''
        return (
          <span key={passo} className={`cord-bead is-${kind}${state}`} style={{ transform: `translate(${x}px, ${y}px)` }}>
            {kind === 'simbolo' && mark?.(offset <= 0)}
          </span>
        )
      })}
    </div>
  )
}
