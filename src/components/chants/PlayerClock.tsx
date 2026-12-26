import type { CSSProperties } from 'react'
import { clockTime, spokenTime } from '../../chants/clock'
import { usePlayerClock } from '../../chants/context'

export function PlayerTime() {
  const { place, length } = usePlayerClock()
  return (
    <small className="mini-player-time" aria-hidden="true">
      {clockTime(place)} de {clockTime(length)}
    </small>
  )
}

export function PlayerLine() {
  const { place, length } = usePlayerClock()
  const share = length > 0 ? place / length : 0
  return (
    <div
      className="mini-player-line"
      role="progressbar"
      aria-label="Tempo da gravação"
      aria-valuemin={0}
      aria-valuemax={Math.floor(length)}
      aria-valuenow={Math.floor(place)}
      aria-valuetext={`${spokenTime(place)} de ${spokenTime(length)}`}
      style={{ '--share': share } as CSSProperties}
    />
  )
}
