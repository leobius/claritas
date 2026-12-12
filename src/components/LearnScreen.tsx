import { lazy, Suspense } from 'react'
import { PageHeader } from './ui/PageHeader'

const GenuflectionPlayer = lazy(() =>
  import('./GenuflectionPlayer').then((module) => ({ default: module.GenuflectionPlayer })),
)

const STEPS = [
  'Ao entrar na igreja, procure o sacrário: a caixa dourada, quase sempre com uma lamparina vermelha acesa ao lado. A luz acesa indica que Jesus está presente na Eucaristia.',
  'De pé, voltado para o sacrário, leve o joelho direito até o chão, ao lado do calcanhar esquerdo. O corpo fica ereto.',
  'Fique um instante assim, em silêncio. Depois levante-se, sem pressa, e siga para o banco.',
  'Faça a genuflexão ao chegar e ao sair do banco, e sempre que passar diante do sacrário. Quem não consegue dobrar o joelho por idade ou saúde faz uma inclinação profunda com o corpo.',
]

const UPCOMING = [
  'A Missa parte por parte: o que acontece, o que se responde, quando ficar de pé, sentar e ajoelhar',
  'O ano litúrgico e as cores',
  'Como rezar o terço e o rosário',
  'O que é uma novena e como fazer',
  'Os sacramentos, a confissão e a comunhão',
]

export function LearnScreen() {
  return (
    <section className="page learn">
      <PageHeader eyebrow="Catequese do zero" title="Aprender" intro="Para quem está chegando e quer aprender a tradição: o que se faz, como e por quê." />
      <article className="panel">
        <p className="eyebrow">Gestos</p>
        <h2 className="panel-heading">A genuflexão</h2>
        <p className="reading">
          Genuflexão é dobrar o joelho direito até o chão diante de Jesus no Santíssimo Sacramento. É o gesto mais
          antigo de adoração que se faz com o corpo: diz sem palavras que ali está o Senhor.
        </p>
        <Suspense fallback={<p className="animation-fallback">Carregando a animação…</p>}>
          <GenuflectionPlayer />
        </Suspense>
        <ol className="steps">
          {STEPS.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </article>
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
