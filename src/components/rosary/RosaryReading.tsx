import { useMemo } from 'react'
import { rosaryPlan } from '../../ambience/plans'
import { useApp } from '../../app/context'
import { largeMysteryArt } from '../../content/learn/mysteryArt'
import type { RosaryStep } from '../../content/learn/rosaryWalk'
import { liturgicalDay } from '../../liturgy/calendar'
import { fromIsoKey } from '../../liturgy/dates'
import type { RosaryMysterySet } from '../../prayers/types'
import { cordOf } from '../../rosary/cord'
import type { ReadingGuide } from '../../rosary/guide'
import { rosaryScript } from '../../rosary/script'
import { ReadingPrayer } from './ReadingPrayer'
import { placeName, type RosaryView } from './rosaryView'

interface Props {
  readonly label: string
  readonly set: RosaryMysterySet
  readonly walk: readonly RosaryStep[]
  readonly viewOf: (walk: readonly RosaryStep[], index: number) => RosaryView
  readonly intention?: string
  readonly start?: number
  readonly onStep?: (index: number) => void
  readonly onAmen: () => void
}

export function RosaryReading({ label, set, walk, viewOf, intention, start, onStep, onAmen }: Props) {
  const { todayKey } = useApp()
  const guide = useMemo<ReadingGuide>(
    () => ({
      linhas: rosaryScript(walk, set, intention).linhas,
      total: walk.length,
      cord: cordOf(walk),
      ambience: rosaryPlan(liturgicalDay(fromIsoKey(todayKey))),
      titleOf: (step) => walk[step].titulo,
      placeOf: (step) => placeName(walk[step]),
      partOf: (step) => viewOf(walk, step).part,
      artOf: (step) => largeMysteryArt(set.id, viewOf(walk, step).mystery),
      isGlory: (step) => walk[step].prayerId === 'gloria-ao-pai',
      isTurn: (step) => !viewOf(walk, step).beads,
    }),
    [walk, set, intention, viewOf, todayKey],
  )
  return <ReadingPrayer label={label} guide={guide} start={start} onStep={onStep} onAmen={onAmen} />
}
