import { Suspense, useState } from 'react'
import { ANIMATIONS, LazyAnimationPlayer } from '../../animations/registry'
import { SceneTop } from './SceneTop'
import { ChipRow } from '../ui/ChipRow'

const STEPS = [
  'Ao entrar na Igreja, procure o sacrário: a caixa dourada, quase sempre com uma lamparina vermelha acesa ao lado. A luz acesa indica que Jesus está presente na Eucaristia.',
  'De pé, voltado para o sacrário, leve o joelho direito até o chão, ao lado do calcanhar esquerdo. O corpo fica ereto.',
  'Fique um instante assim, em silêncio. Depois levante-se, sem pressa, e siga para o banco.',
  'Faça a genuflexão ao chegar e ao sair do banco, e sempre que passar diante do sacrário. Quem não consegue dobrar o joelho por idade ou saúde faz uma inclinação profunda com o corpo.',
]

const ONE_EACH = ANIMATIONS.map(() => 1)

export function Gestures() {
  const [index, setIndex] = useState(0)
  const entry = ANIMATIONS[index]
  return (
    <article className="panel scene-panel gestures">
      <Suspense fallback={<div className="scene" />}>
        <LazyAnimationPlayer
          key={entry.id}
          entry={entry}
          onStep={(direction) => setIndex((index + direction + ANIMATIONS.length) % ANIMATIONS.length)}
          stepLabels={['Gesto anterior', 'Próximo gesto']}
          top={<SceneTop label="Gestos e posturas" index={index} sizes={ONE_EACH} />}
          heading={<h2 className="scene-title">{entry.title}</h2>}
        />
      </Suspense>
      <ChipRow label="Gestos e posturas" selected={index}>
        {ANIMATIONS.map((a, i) => (
          <button
            key={a.id}
            type="button"
            aria-pressed={i === index}
            className="gesture-chip"
            onClick={() => setIndex(i)}
          >
            {a.title}
          </button>
        ))}
      </ChipRow>
      <p className="reading">{entry.description}</p>
      {entry.notes.length > 0 && (
        <ul className="gesture-notes">
          {entry.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      )}
      {entry.id === 'genuflexao' && (
        <ol className="steps">
          {STEPS.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      )}
    </article>
  )
}
