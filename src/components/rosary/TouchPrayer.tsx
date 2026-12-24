import { useState } from 'react'
import { useAmbience } from '../../ambience/context'
import { rosaryPlan } from '../../ambience/plans'
import { useApp } from '../../app/context'
import { feelTouch } from '../../app/presence'
import type { RosaryStep } from '../../content/learn/rosaryWalk'
import { liturgicalDay } from '../../liturgy/calendar'
import { fromIsoKey } from '../../liturgy/dates'
import { EyesClosed } from './EyesClosed'
import type { RosaryView } from './rosaryView'

interface Props {
  readonly walk: readonly RosaryStep[]
  readonly viewOf: (walk: readonly RosaryStep[], index: number) => RosaryView
  readonly start?: number
  readonly onStep?: (index: number) => void
  readonly onAmen: () => void
}

export function TouchPrayer({ walk, viewOf, start = 0, onStep, onAmen }: Props) {
  const { back, todayKey } = useApp()
  useAmbience(rosaryPlan(liturgicalDay(fromIsoKey(todayKey))))
  const [index, setIndex] = useState(start)
  const { titulo, detalhe } = walk[index]
  const advance = () => {
    if (index === walk.length - 1) return onAmen()
    setIndex(index + 1)
    onStep?.(index + 1)
    feelTouch(viewOf(walk, index + 1).beads ? 'conta' : 'dezena')
  }
  return <EyesClosed title={titulo} detail={detalhe} beads={viewOf(walk, index).beads} onNext={advance} onLeave={back} />
}
