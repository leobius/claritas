import { useState } from 'react'
import { useApp } from '../../app/context'
import { focusOf, lightOf } from '../../content/artLight'
import { paintingByName } from '../../content/paintingByName'
import { gospelEncounterById } from '../../gospel'
import type { GospelEncounter } from '../../gospel/types'
import { ImmersiveFrame } from '../immersive/ImmersiveFrame'
import { gospelSteps, type GospelStep } from './gospelSteps'

const ZOOM_STEP = 0.045

function Step({ step }: { readonly step: GospelStep }) {
  if (step.tipo === 'gancho') {
    return (
      <>
        <p className="immersive-label">{step.rotulo}</p>
        <h2 className="immersive-title">{step.texto}</h2>
      </>
    )
  }
  return (
    <>
      <p className="immersive-label">{step.rotulo}</p>
      {step.tipo === 'palavra' ? <blockquote className="immersive-quote">{step.texto}</blockquote> : <p className={step.tipo === 'oracao' ? 'immersive-reading is-prayer' : 'immersive-reading'}>{step.texto}</p>}
      {step.fonte && <p className="immersive-source">{step.fonte}</p>}
    </>
  )
}

function Encounter({ encounter }: { readonly encounter: GospelEncounter }) {
  const { back } = useApp()
  const [index, setIndex] = useState(0)
  const steps = gospelSteps(encounter)
  const art = paintingByName(encounter.imagem)
  const isLast = index === steps.length - 1
  return (
    <ImmersiveFrame
      label={`Jesus e ${encounter.quem}`}
      index={index}
      total={steps.length}
      light={lightOf(art)}
      art={<div className="immersive-zoom" style={{ transform: `scale(${1 + index * ZOOM_STEP})` }}>{art && <img src={art.arquivo} alt="" style={{ objectPosition: focusOf(art) }} />}</div>}
      onClose={back}
      onBack={index > 0 ? () => setIndex(index - 1) : undefined}
      next={isLast ? { label: 'Fechar', onClick: () => void back() } : { label: index === 0 ? 'Ver o que aconteceu' : 'Continuar', onClick: () => setIndex(index + 1) }}
    >
      <Step step={steps[index]} />
    </ImmersiveFrame>
  )
}

export function JesusScreen({ id }: { readonly id: string }) {
  const encounter = gospelEncounterById(id)
  if (!encounter) throw new Error(`Encontro sem texto: ${id}`)
  return <Encounter encounter={encounter} />
}
