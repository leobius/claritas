import { useMemo, useState } from 'react'
import { useApp } from '../../app/context'
import { rosaryWalk } from '../../content/learn/rosaryWalk'
import { fromIsoKey } from '../../liturgy/dates'
import { mysteriesForWeekday, ROSARY_MYSTERIES } from '../../prayers'
import { PARTS, rosaryView } from './rosaryView'
import { WalkPrayer } from './WalkPrayer'

export function RosaryPrayer() {
  const { back, todayKey } = useApp()
  const [set] = useState(() => mysteriesForWeekday(fromIsoKey(todayKey).getUTCDay()) ?? ROSARY_MYSTERIES[0])
  const walk = useMemo(() => rosaryWalk(set), [set])
  return <WalkPrayer label={`Rezar o terço, ${set.nome}`} set={set} walk={walk} parts={PARTS} viewOf={rosaryView} onAmen={back} />
}
