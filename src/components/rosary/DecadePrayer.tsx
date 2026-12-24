import { useEffect, useMemo } from 'react'
import { useApp } from '../../app/context'
import { decadeWalk, placeAt, type RosaryPlace } from '../../livingRosary/places'
import { markPrayed } from '../../storage/livingRosary'
import { DECADE_PARTS, decadeView } from './rosaryView'
import { WalkPrayer } from './WalkPrayer'

function Decade({ place }: { readonly place: RosaryPlace }) {
  const { back, todayKey, updateLivingRosary } = useApp()
  const walk = useMemo(() => decadeWalk(place), [place])
  const finish = () => {
    updateLivingRosary((group) => group && markPrayed(group, todayKey))
    back()
  }
  return (
    <WalkPrayer
      label={`A minha dezena, ${place.nome}`}
      set={place.terco}
      walk={walk}
      parts={DECADE_PARTS}
      viewOf={decadeView}
      intention={<p className="immersive-reading is-guide">Reze também {place.por}, com os missionários que estão lá.</p>}
      onAmen={finish}
    />
  )
}

export function DecadePrayer() {
  const { livingRosary, replace } = useApp()
  const place = livingRosary ? placeAt(livingRosary.lugar) : undefined
  const isMissing = place === undefined
  useEffect(() => {
    if (isMissing) replace({ kind: 'rosario-vivo' })
  }, [isMissing, replace])
  return place ? <Decade key={`${livingRosary?.grupo}:${place.lugar}`} place={place} /> : null
}
