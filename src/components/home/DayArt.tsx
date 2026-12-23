import { useEffect, useState } from 'react'
import { dayCard } from '../../content/dayCard'
import type { LiturgicalDay } from '../../liturgy/types'
import { RoseWindow } from '../ui/RoseWindow'

const CROSSFADE_MS = 480

function Layer({ day }: { readonly day: LiturgicalDay }) {
  const { arte } = dayCard(day)
  return arte ? <img src={arte.arquivo} alt="" style={{ objectPosition: arte.posicao }} /> : <RoseWindow seed={day.key} color={day.color} />
}

export function DayArt({ day }: { readonly day: LiturgicalDay }) {
  const [settled, setSettled] = useState(day)
  useEffect(() => {
    const timer = setTimeout(() => setSettled(day), CROSSFADE_MS)
    return () => clearTimeout(timer)
  }, [day])
  return (
    <div className="day-art" aria-hidden="true">
      {settled.key !== day.key && (
        <div key={settled.key} className="day-art-layer">
          <Layer day={settled} />
        </div>
      )}
      <div key={day.key} className={settled.key === day.key ? 'day-art-layer' : 'day-art-layer is-entering'}>
        <Layer day={day} />
      </div>
    </div>
  )
}
