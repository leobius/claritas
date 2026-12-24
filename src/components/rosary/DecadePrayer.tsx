import { useEffect, useMemo } from 'react'
import { useApp } from '../../app/context'
import { decadeWalk, placeAt, type RosaryPlace } from '../../livingRosary/places'
import { markPrayed } from '../../storage/livingRosary'
import { decadeView } from './rosaryView'
import { RosaryReading } from './RosaryReading'
import { TouchPrayer } from './TouchPrayer'

interface DecadeProps {
  readonly place: RosaryPlace
  readonly eyesClosed: boolean
}

function Decade({ place, eyesClosed }: DecadeProps) {
  const { back, todayKey, updateLivingRosary } = useApp()
  const walk = useMemo(() => decadeWalk(place), [place])
  const finish = () => {
    updateLivingRosary((group) => group && markPrayed(group, todayKey))
    back()
  }
  if (eyesClosed) return <TouchPrayer walk={walk} viewOf={decadeView} onAmen={finish} />
  return (
    <RosaryReading
      label={`A minha dezena, ${place.nome}`}
      set={place.terco}
      walk={walk}
      viewOf={decadeView}
      intention={`Reze também ${place.por}, com os missionários que estão lá.`}
      onAmen={finish}
    />
  )
}

export function DecadePrayer({ eyesClosed = false }: { readonly eyesClosed?: boolean }) {
  const { livingRosary, replace } = useApp()
  const place = livingRosary ? placeAt(livingRosary.lugar) : undefined
  const isMissing = place === undefined
  useEffect(() => {
    if (isMissing) replace({ kind: 'rosario-vivo' })
  }, [isMissing, replace])
  return place ? <Decade key={`${livingRosary?.grupo}:${place.lugar}`} place={place} eyesClosed={eyesClosed} /> : null
}
