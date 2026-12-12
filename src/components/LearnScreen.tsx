import { Suspense, useState } from 'react'
import { ANIMATIONS, LazyAnimationPlayer } from '../animations/registry'
import '../styles/animations.css'
import { LiturgicalYear } from './learn/LiturgicalYear'
import { MassGuide } from './learn/MassGuide'
import { ChantsGuide } from './learn/ChantsGuide'
import { ConfessionGuide } from './learn/ConfessionGuide'
import { NovenaGuide } from './learn/NovenaGuide'
import { RosaryGuide } from './learn/RosaryGuide'
import { SacramentsGuide } from './learn/SacramentsGuide'
import { PageHeader } from './ui/PageHeader'

type Topic = 'missa' | 'ano' | 'terco' | 'confissao' | 'sacramentos' | 'novena' | 'canto' | 'gestos'

const TOPICS: readonly { readonly id: Topic; readonly label: string }[] = [
  { id: 'missa', label: 'A Missa' },
  { id: 'ano', label: 'Ano e cores' },
  { id: 'terco', label: 'Terço' },
  { id: 'confissao', label: 'Confissão' },
  { id: 'sacramentos', label: 'Sacramentos' },
  { id: 'novena', label: 'Novena' },
  { id: 'canto', label: 'Canto gregoriano' },
  { id: 'gestos', label: 'Gestos' },
]

const STEPS = [
  'Ao entrar na Igreja, procure o sacrário: a caixa dourada, quase sempre com uma lamparina vermelha acesa ao lado. A luz acesa indica que Jesus está presente na Eucaristia.',
  'De pé, voltado para o sacrário, leve o joelho direito até o chão, ao lado do calcanhar esquerdo. O corpo fica ereto.',
  'Fique um instante assim, em silêncio. Depois levante-se, sem pressa, e siga para o banco.',
  'Faça a genuflexão ao chegar e ao sair do banco, e sempre que passar diante do sacrário. Quem não consegue dobrar o joelho por idade ou saúde faz uma inclinação profunda com o corpo.',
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
      <div className="gesture-picker topic-picker" role="tablist" aria-label="Temas">
        {TOPICS.map((t) => (
          <button key={t.id} type="button" role="tab" aria-selected={t.id === topic} className="gesture-chip" onClick={() => setTopic(t.id)}>
            {t.label}
          </button>
        ))}
      </div>
      {topic === 'missa' && <MassGuide />}
      {topic === 'ano' && <LiturgicalYear />}
      {topic === 'terco' && <RosaryGuide />}
      {topic === 'confissao' && <ConfessionGuide />}
      {topic === 'sacramentos' && <SacramentsGuide />}
      {topic === 'novena' && <NovenaGuide />}
      {topic === 'canto' && <ChantsGuide />}
      {topic === 'gestos' && <Gestures />}
    </section>
  )
}
