import { useMemo, useState } from 'react'
import { useApp } from '../../app/context'
import { rosaryWalk } from '../../content/learn/rosaryWalk'
import { fromIsoKey } from '../../liturgy/dates'
import { mysteriesForWeekday, ROSARY_MYSTERIES } from '../../prayers'
import { reachPrayer } from '../../storage/rosaryStop'
import { PARTS, rosaryView } from './rosaryView'
import { useRosaryStop } from './useRosaryStop'
import { WalkPrayer } from './WalkPrayer'

export function RosaryPrayer() {
  const { back, todayKey, updateRosaryStop } = useApp()
  const stop = useRosaryStop()
  const [{ set, start }] = useState(() => ({
    set: stop?.set ?? mysteriesForWeekday(fromIsoKey(todayKey).getUTCDay()) ?? ROSARY_MYSTERIES[0],
    start: stop?.passo ?? 0,
  }))
  const walk = useMemo(() => rosaryWalk(set), [set])
  const keepPlace = (index: number) => updateRosaryStop(() => reachPrayer(set.id, index, walk.length, Date.now()))
  const finish = () => {
    updateRosaryStop(() => null)
    back()
  }
  return <WalkPrayer label={`Rezar o terço, ${set.nome}`} set={set} walk={walk} parts={PARTS} viewOf={rosaryView} start={start} onStep={keepPlace} onAmen={finish} />
}
