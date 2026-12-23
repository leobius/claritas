import { useMemo, useState } from 'react'
import { useAmbience } from '../../ambience/context'
import { rosaryPlan } from '../../ambience/plans'
import { useApp } from '../../app/context'
import { canFeelTouch, feelTouch } from '../../app/presence'
import { focusOf, lightOf } from '../../content/artLight'
import { mysteryArt } from '../../content/learn/mysteryArt'
import { rosaryWalk, type RosaryStep } from '../../content/learn/rosaryWalk'
import { liturgicalDay } from '../../liturgy/calendar'
import { fromIsoKey } from '../../liturgy/dates'
import { mysteriesForWeekday, prayerById, ROSARY_MYSTERIES } from '../../prayers'
import type { Prayer, RosaryMysterySet } from '../../prayers/types'
import { ImmersiveFrame } from '../immersive/ImmersiveFrame'
import { EyesClosed } from './EyesClosed'
import { PARTS, rosaryView, touchFor, type DecadeBeads } from './rosaryView'

function Beads({ current, total }: DecadeBeads) {
  return (
    <>
      <p className="only-heard">{`Conta ${current} de ${total}`}</p>
      <div className="decade" aria-hidden="true">
        {Array.from({ length: total }, (_, bead) => (
          <span key={bead} className={bead < current ? 'is-past' : undefined} />
        ))}
      </div>
    </>
  )
}

const SHORT_FORM = new Set(['sinal-da-cruz'])

function linesOf(prayer: Prayer | undefined): readonly string[] {
  if (!prayer) return []
  return SHORT_FORM.has(prayer.id) ? prayer.texto.slice(0, 1) : prayer.texto
}

function StepText({ step, set, beads }: { readonly step: RosaryStep; readonly set: RosaryMysterySet; readonly beads?: DecadeBeads }) {
  const prayer = step.prayerId ? prayerById(step.prayerId) : undefined
  const mystery = step.misterio === undefined ? undefined : set.misterios[step.misterio]
  if (!prayer && mystery) {
    return (
      <>
        <p className="immersive-label">{step.titulo}</p>
        <h2 className="immersive-title is-question">{mystery.titulo}</h2>
        <p className="immersive-reading is-guide">{mystery.meditacao}</p>
        <p className="immersive-source">{mystery.referencia}</p>
      </>
    )
  }
  return (
    <>
      <p className="immersive-label">{mystery?.titulo ?? step.detalhe}</p>
      {beads ? <Beads {...beads} /> : <h2 className="immersive-title is-question">{step.titulo}</h2>}
      <div className="immersive-reading is-prayer">
        {linesOf(prayer).map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </>
  )
}

export function RosaryPrayer() {
  const { back, todayKey } = useApp()
  useAmbience(rosaryPlan(liturgicalDay(fromIsoKey(todayKey))))
  const [set] = useState(() => mysteriesForWeekday(fromIsoKey(todayKey).getUTCDay()) ?? ROSARY_MYSTERIES[0])
  const walk = useMemo(() => rosaryWalk(set), [set])
  const [index, setIndex] = useState(0)
  const [eyesClosed, setEyesClosed] = useState(false)
  const { part, mystery, beads } = rosaryView(walk, index)
  const step = walk[index]
  const art = mysteryArt(set.id, mystery)
  const isLast = index === walk.length - 1
  const goTo = (next: number) => {
    setIndex(next)
    feelTouch(touchFor(walk, next))
  }
  const advance = () => (isLast ? void back() : goTo(index + 1))
  if (eyesClosed) return <EyesClosed title={step.titulo} detail={step.detalhe} beads={beads} onNext={advance} onLeave={() => setEyesClosed(false)} />
  return (
    <ImmersiveFrame
      label={`Rezar o terço, ${set.nome}`}
      index={part}
      total={PARTS}
      light={lightOf(art)}
      compactArt
      hasSound
      art={<div className="immersive-zoom">{art && <img key={art.arquivo} className="scene-still" src={art.arquivo} alt="" style={{ objectPosition: focusOf(art) }} />}</div>}
      onClose={back}
      onBack={index > 0 ? () => goTo(index - 1) : undefined}
      next={{ label: isLast ? 'Amém' : beads ? 'Próxima conta' : 'Continuar', onClick: advance }}
      extra={
        index === 0 &&
        canFeelTouch() && (
          <button type="button" className="button secondary big" onClick={() => setEyesClosed(true)}>
            Rezar de olhos fechados
          </button>
        )
      }
    >
      <StepText step={step} set={set} beads={beads} />
    </ImmersiveFrame>
  )
}
