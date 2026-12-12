import { Suspense, useState } from 'react'
import { ANIMATIONS, LazyAnimationPlayer } from '../animations/registry'
import '../styles/animations.css'
import { LiturgicalYear } from './learn/LiturgicalYear'
import { MassGuide } from './learn/MassGuide'
import { RosaryGuide } from './learn/RosaryGuide'
import { PageHeader } from './ui/PageHeader'
import { Segmented } from './ui/Segmented'

type Topic = 'missa' | 'ano' | 'terco' | 'gestos'

const TOPICS: readonly { readonly id: Topic; readonly label: string }[] = [
  { id: 'missa', label: 'Missa' },
  { id: 'ano', label: 'Ano' },
  { id: 'terco', label: 'Terço' },
  { id: 'gestos', label: 'Gestos' },
]

const STEPS = [
  'Ao entrar na Igreja, procure o sacrário: a caixa dourada, quase sempre com uma lamparina vermelha acesa ao lado. A luz acesa indica que Jesus está presente na Eucaristia.',
  'De pé, voltado para o sacrário, leve o joelho direito até o chão, ao lado do calcanhar esquerdo. O corpo fica ereto.',
  'Fique um instante assim, em silêncio. Depois levante-se, sem pressa, e siga para o banco.',
  'Faça a genuflexão ao chegar e ao sair do banco, e sempre que passar diante do sacrário. Quem não consegue dobrar o joelho por idade ou saúde faz uma inclinação profunda com o corpo.',
]

const UPCOMING = [
  'O que é uma novena e como fazer',
  'Os sacramentos, a confissão e a comunhão',
]

function Gestures() {
  const [selectedId, setSelectedId] = useState(ANIMATIONS[0].id)
  const entry = ANIMATIONS.find((a) => a.id === selectedId) ?? ANIMATIONS[0]
  return (
    <article className="panel gestures">
      <p className="eyebrow">Gestos e posturas</p>
      <h2 className="panel-heading">{entry.title}</h2>
      <div className="gesture-picker" role="tablist" aria-label="Gestos e posturas">
        {ANIMATIONS.map((a) => (
          <button
            key={a.id}
            type="button"
            role="tab"
            aria-selected={a.id === entry.id}
            className="gesture-chip"
            onClick={() => setSelectedId(a.id)}
          >
            {a.title}
          </button>
        ))}
      </div>
      <p className="reading">{entry.description}</p>
      <Suspense fallback={<p className="animation-fallback">Carregando a animação…</p>}>
        <LazyAnimationPlayer key={entry.id} entry={entry} />
      </Suspense>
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

export function LearnScreen() {
  const [topic, setTopic] = useState<Topic>('missa')
  return (
    <section className="page learn">
      <PageHeader eyebrow="Catequese do zero" title="Aprender" intro="Para quem está chegando e quer aprender a tradição: o que se faz, como e por quê." />
      <Segmented label="Temas" options={TOPICS} value={topic} onChange={setTopic} />
      {topic === 'missa' && <MassGuide />}
      {topic === 'ano' && <LiturgicalYear />}
      {topic === 'terco' && <RosaryGuide />}
      {topic === 'gestos' && <Gestures />}
      <section className="panel">
        <h2 className="panel-title">Em preparação</h2>
        <ul className="coming-list">
          {UPCOMING.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </section>
  )
}
