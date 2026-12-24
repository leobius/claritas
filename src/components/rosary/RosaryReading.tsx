import { useMemo, useState } from 'react'
import { rosaryPlan } from '../../ambience/plans'
import { useApp } from '../../app/context'
import { largeMysteryArt } from '../../content/learn/mysteryArt'
import type { RosaryStep } from '../../content/learn/rosaryWalk'
import { liturgicalDay } from '../../liturgy/calendar'
import { fromIsoKey } from '../../liturgy/dates'
import type { RosaryMysterySet } from '../../prayers/types'
import { cordOf } from '../../rosary/cord'
import type { ReadingGuide } from '../../rosary/guide'
import { LANGUAGE_LABEL } from '../../rosary/language'
import { WORDINGS } from '../../rosary/latin'
import { rosaryScript } from '../../rosary/script'
import { setRosaryLanguage } from '../../storage/preferences'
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

export function RosaryReading({ label, set, walk, viewOf, intention, start = 0, onStep, onAmen }: Props) {
  const { todayKey, prefs, updatePrefs } = useApp()
  const language = prefs.rosaryLanguage
  const [entry, setEntry] = useState({ start, waits: false, hasFocus: false })
  const guide = useMemo<ReadingGuide>(
    () => ({
      linhas: rosaryScript(walk, set, intention, WORDINGS[language]).linhas,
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
    [walk, set, intention, viewOf, todayKey, language],
  )
  const changeLanguage = (step: number, isPlaying: boolean) => {
    setEntry({ start: step, waits: !isPlaying, hasFocus: true })
    updatePrefs((current) => setRosaryLanguage(current, language === 'latim' ? 'portugues' : 'latim'))
  }
  return (
    <ReadingPrayer
      key={language}
      label={label}
      guide={guide}
      start={entry.start}
      waits={entry.waits}
      language={{ label: LANGUAGE_LABEL[language], hasFocus: entry.hasFocus, onChange: changeLanguage }}
      onStep={onStep}
      onAmen={onAmen}
    />
  )
}
