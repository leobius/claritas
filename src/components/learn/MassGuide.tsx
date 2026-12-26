import { Suspense, useRef } from 'react'
import { LazyAnimationPlayer, type AnimationEntry } from '../../animations/registry'
import { massPlan } from '../../ambience/plans'
import { useApp } from '../../app/context'
import { liturgicalDay } from '../../liturgy/calendar'
import { fromIsoKey } from '../../liturgy/dates'
import { COLOR_NAME } from '../../liturgy/labels'
import { MASS_PARTS } from '../../missal'
import type { MassPart } from '../../missal/types'
import { ExplainedText } from '../glossary/ExplainedText'
import { Icon } from '../ui/Icon'
import { SceneTop } from './SceneTop'
import { useChapters } from './useChapters'

interface Rite {
  readonly nome: string
  readonly from: number
  readonly parts: readonly MassPart[]
}

const RITES: readonly Rite[] = MASS_PARTS.reduce<readonly Rite[]>((rites, part, index) => {
  const last = rites.at(-1)
  if (last?.nome !== part.rito) return [...rites, { nome: part.rito, from: index, parts: [part] }]
  return [...rites.slice(0, -1), { ...last, parts: [...last.parts, part] }]
}, [])

const RITE_SIZES = RITES.map((rite) => rite.parts.length)

const ENTRY: AnimationEntry = {
  id: 'missa',
  title: 'A Santa Missa, parte por parte',
  description: '',
  label: 'Animação da Santa Missa: o sacerdote no altar, o leitor no ambão e a assembleia nos bancos, que fica de pé, senta e ajoelha a cada parte',
  notes: [],
  load: () => import('../../animations/massGuidePose').then((m) => m.massGuide),
}

export function MassGuide() {
  const { todayKey } = useApp()
  const day = liturgicalDay(fromIsoKey(todayKey))
  const stage = useRef<HTMLElement>(null)
  const { index, seek, go, onLoad, onProgress } = useChapters(MASS_PARTS.length)

  const pick = (target: number) => {
    go(target)
    stage.current?.scrollIntoView({ block: 'start' })
  }

  const part = MASS_PARTS[index]
  return (
    <article className="panel scene-panel mass-guide" ref={stage}>
      <Suspense fallback={<div className="scene" />}>
        <LazyAnimationPlayer
          entry={ENTRY}
          seekTo={seek.time}
          seekToken={seek.token}
          onProgress={onProgress}
          onLoad={onLoad}
          onStep={(direction) => go(index + direction)}
          stepLabels={['Parte anterior', 'Próxima parte']}
          top={<SceneTop label={part.rito} index={index} sizes={RITE_SIZES} />}
          heading={<h2 className="scene-title">{part.nome}</h2>}
          tag={part.postura}
          som={massPlan(part.id)}
        />
      </Suspense>
      <div className="reading">
        <ExplainedText key={part.id} text={part.oQueAcontece} />
      </div>
      {part.resposta && <p className="mass-response">{part.resposta}</p>}
      <details className="mass-parts">
        <summary>
          Todas as partes da Santa Missa
          <Icon name="baixo" />
        </summary>
        {RITES.map(({ nome, from, parts }) => (
          <section key={nome}>
            <h3>{nome}</h3>
            <ol start={from + 1}>
              {parts.map((item, i) => (
                <li key={item.id}>
                  <button type="button" aria-current={from + i === index ? 'step' : undefined} onClick={() => pick(from + i)}>
                    {item.nome}
                  </button>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </details>
      <p className="gesture-notes-inline">
        Na animação, a casula do sacerdote é {COLOR_NAME[day.color]}, a cor litúrgica de hoje. Com o som ligado, um órgão suave acompanha a leitura e se cala na Oração Eucarística.
      </p>
    </article>
  )
}
