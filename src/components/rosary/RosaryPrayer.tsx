import { useCallback, useMemo, useState } from 'react'
import { useApp } from '../../app/context'
import { rosaryWalk } from '../../content/learn/rosaryWalk'
import { fromIsoKey } from '../../liturgy/dates'
import { mysteriesForWeekday, ROSARY_MYSTERIES } from '../../prayers'
import type { RosaryMysterySet } from '../../prayers/types'
import { reachPrayer } from '../../storage/rosaryStop'
import { rosaryView } from './rosaryView'
import { RosaryReading } from './RosaryReading'
import { TouchPrayer } from './TouchPrayer'
import { useRosaryStop } from './useRosaryStop'

interface Props {
  readonly eyesClosed?: boolean
  readonly chosen?: RosaryMysterySet['id']
}

export function RosaryPrayer({ eyesClosed = false, chosen }: Props) {
  const { back, todayKey, updateRosaryStop } = useApp()
  const stop = useRosaryStop()
  const [{ set, start }] = useState(() => {
    const picked = ROSARY_MYSTERIES.find(({ id }) => id === chosen)
    if (picked) return { set: picked, start: 0 }
    return { set: stop?.set ?? mysteriesForWeekday(fromIsoKey(todayKey).getUTCDay()) ?? ROSARY_MYSTERIES[0], start: stop?.passo ?? 0 }
  })
  const walk = useMemo(() => rosaryWalk(set), [set])
  const keepPlace = useCallback((index: number) => updateRosaryStop(() => reachPrayer(set.id, index, walk.length, Date.now())), [updateRosaryStop, set, walk])
  const finish = () => {
    updateRosaryStop(() => null)
    back()
  }
  if (eyesClosed) return <TouchPrayer walk={walk} viewOf={rosaryView} start={start} onStep={keepPlace} onAmen={finish} />
  return <RosaryReading label={`Rezar o terço, ${set.nome}`} set={set} walk={walk} viewOf={rosaryView} start={start} onStep={keepPlace} onAmen={finish} />
}
