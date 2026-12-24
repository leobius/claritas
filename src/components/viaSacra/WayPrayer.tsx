import { useCallback, useMemo, useState } from 'react'
import { WAY_PLAN } from '../../ambience/plans'
import { useApp } from '../../app/context'
import { largeMysteryArt } from '../../content/learn/mysteryArt'
import type { ReadingGuide } from '../../rosary/guide'
import { reachPrayer } from '../../storage/rosaryStop'
import { stationArt } from '../../viaSacra/art'
import { CLOSING_PLACE, wayCord, wayOfTheCross, wayPlace } from '../../viaSacra/way'
import { ReadingPrayer } from '../rosary/ReadingPrayer'
import { useWayStop } from './useWayStop'

const GLORY = 'Glória ao Pai'
const EASTER_ART = largeMysteryArt('gloriosos', 0)

function wayGuide(isShort: boolean): ReadingGuide {
  const { passos, linhas } = wayOfTheCross(isShort)
  return {
    linhas,
    total: passos.length,
    cord: wayCord(passos),
    ambience: WAY_PLAN,
    titleOf: (step) => passos[step].titulo,
    placeOf: (step) => wayPlace(passos[step]),
    partOf: (step) => passos[step].estacao,
    artOf: (step) => (passos[step].estacao === CLOSING_PLACE ? EASTER_ART : stationArt(passos[step].estacao)),
    isGlory: (step) => passos[step].titulo === GLORY,
    isTurn: (step) => passos[step].abre === true,
  }
}

export function WayPrayer({ isShort }: { readonly isShort: boolean }) {
  const { back, updateRosaryStop } = useApp()
  const stop = useWayStop()
  const [start] = useState(() => (stop?.isShort === isShort ? stop.passo : 0))
  const guide = useMemo(() => wayGuide(isShort), [isShort])
  const keepPlace = useCallback(
    (step: number) => updateRosaryStop(() => reachPrayer(isShort ? 'via-sacra-curta' : 'via-sacra', step, guide.total, Date.now())),
    [updateRosaryStop, isShort, guide],
  )
  const finish = () => {
    updateRosaryStop(() => null)
    back()
  }
  return <ReadingPrayer label="Via-Sacra" guide={guide} start={start} onStep={keepPlace} onAmen={finish} />
}
