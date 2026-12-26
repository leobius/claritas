import { useApp } from '../../app/context'
import { rosaryWalk } from '../../content/learn/rosaryWalk'
import { decadeWalk, placeOf } from '../../livingRosary/places'
import type { RosaryMysterySet } from '../../prayers/types'
import { DecadeButton } from './DecadeButton'
import { useRosaryMinutes } from './useRosaryMinutes'
import type { useRosaryStop } from './useRosaryStop'

interface Props {
  readonly set: RosaryMysterySet
  readonly mystery: number
  readonly stop: ReturnType<typeof useRosaryStop>
}

export function RosaryActions({ set, mystery, stop }: Props) {
  const { open, updateRosaryStop } = useApp()
  const minutesOf = useRosaryMinutes()
  if (stop) {
    const startOver = () => {
      updateRosaryStop(() => null)
      open({ kind: 'rezar-terco' })
    }
    return (
      <div className="painted-actions">
        <p className="painted-now">{stop.title}</p>
        <button type="button" className="button primary big" onClick={() => open({ kind: 'rezar-terco' })}>
          Continuar de onde parou
        </button>
        <button type="button" className="button secondary" onClick={startOver}>
          Começar de novo
        </button>
      </div>
    )
  }
  const place = placeOf(set.id, mystery)
  return (
    <div className="painted-actions">
      <button type="button" className="button primary big is-double" onClick={() => open({ kind: 'rezar-terco' })}>
        Rezar o terço
        <small>cerca de {minutesOf(set, rosaryWalk(set))} minutos</small>
      </button>
      {place && <DecadeButton place={place} minutes={minutesOf(set, decadeWalk(place))} />}
    </div>
  )
}
