import { Suspense, useState } from 'react'
import { ANIMATIONS, LazyAnimationPlayer } from '../animations/registry'
import '../styles/animations.css'
import '../styles/scene.css'
import { LiturgicalYear } from './learn/LiturgicalYear'
import { MassGuide } from './learn/MassGuide'
import { ChantsGuide } from './learn/ChantsGuide'
import { ConfessionGuide } from './learn/ConfessionGuide'
import { NovenaGuide } from './learn/NovenaGuide'
import { RosaryGuide } from './learn/RosaryGuide'
import { SceneTop } from './learn/SceneTop'
import { SacramentsGuide } from './learn/SacramentsGuide'
import { PageHeader } from './ui/PageHeader'
import { TileGrid, type Tile } from './ui/TileGrid'

type Topic = 'missa' | 'ano' | 'terco' | 'confissao' | 'sacramentos' | 'novena' | 'canto' | 'gestos'

const TOPICS: readonly Tile<Topic>[] = [
  { id: 'missa', label: 'A Missa', icon: 'missario' },
  { id: 'ano', label: 'Ano e cores', icon: 'calendario' },
  { id: 'terco', label: 'Terço', icon: 'terco' },
  { id: 'confissao', label: 'Confissão', icon: 'chave' },
  { id: 'sacramentos', label: 'Sacramentos', icon: 'gota' },
  { id: 'novena', label: 'Novena', icon: 'oracoes' },
  { id: 'canto', label: 'Canto', icon: 'nota' },
  { id: 'gestos', label: 'Gestos', icon: 'santos' },
]

const STEPS = [
  'Ao entrar na Igreja, procure o sacrário: a caixa dourada, quase sempre com uma lamparina vermelha acesa ao lado. A luz acesa indica que Jesus está presente na Eucaristia.',
  'De pé, voltado para o sacrário, leve o joelho direito até o chão, ao lado do calcanhar esquerdo. O corpo fica ereto.',
  'Fique um instante assim, em silêncio. Depois levante-se, sem pressa, e siga para o banco.',
  'Faça a genuflexão ao chegar e ao sair do banco, e sempre que passar diante do sacrário. Quem não consegue dobrar o joelho por idade ou saúde faz uma inclinação profunda com o corpo.',
]

const ONE_EACH = ANIMATIONS.map(() => 1)

function Gestures() {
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
      <div className="gesture-picker" role="tablist" aria-label="Gestos e posturas">
        {ANIMATIONS.map((a, i) => (
          <button
            key={a.id}
            type="button"
            role="tab"
            aria-selected={i === index}
            className="gesture-chip"
            onClick={() => setIndex(i)}
          >
            {a.title}
          </button>
        ))}
      </div>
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

function topicFor(parte: string | undefined): Topic {
  return TOPICS.find((tile) => tile.id === parte)?.id ?? 'missa'
}

export function LearnScreen({ parte }: { readonly parte?: string }) {
  const [topic, setTopic] = useState<Topic>(() => topicFor(parte))
  return (
    <section className="page learn">
      <PageHeader title="Aprender" />
      <TileGrid label="Temas" tiles={TOPICS} value={topic} onChange={setTopic} className="topic-picker" />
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
