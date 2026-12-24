import { useMemo } from 'react'
import { useApp } from '../../app/context'
import { decadeWalk, type RosaryPlace } from '../../livingRosary/places'
import { ReadingPrayer } from './ReadingPrayer'
import { decadeView } from './rosaryView'

export function MysteryPrayer({ place }: { readonly place: RosaryPlace }) {
  const { back } = useApp()
  const walk = useMemo(() => decadeWalk(place), [place])
  return <ReadingPrayer label={`Rezar um mistério, ${place.misterio.titulo}`} set={place.terco} walk={walk} viewOf={decadeView} onAmen={back} />
}
