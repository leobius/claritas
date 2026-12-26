import { useApp } from '../../app/context'
import { useFocusOnOpen } from '../../app/useFocusOnOpen'
import { focusOf, lightOf } from '../../content/artLight'
import { topicById, TOPICS, TRIDENTINE_SOURCES } from '../../tridentine/temas'
import { ArtCredit } from '../ui/ArtCredit'
import { Icon } from '../ui/Icon'
import { SourceText } from '../ui/SourceText'
import { Timeline } from '../ui/Timeline'
import { Today1962 } from './Today1962'
import '../../styles/tridentine.css'

export function TridentineTopic({ id }: { readonly id: string }) {
  const { back } = useApp()
  const heading = useFocusOnOpen<HTMLHeadingElement>()
  const { titulo, chamada, arte, marcos = [], blocos } = topicById(id) ?? TOPICS[0]
  return (
    <article className="page saint-page tridentine-topic" style={lightOf(arte)}>
      <header className="saint-cover is-short">
        <div className="saint-cover-art">
          <img src={arte.arquivo} alt={arte.titulo} style={{ objectPosition: focusOf(arte) }} decoding="async" />
        </div>
        <div className="saint-cover-bar">
          <button type="button" className="glass-button" onClick={back} aria-label="Voltar">
            <Icon name="voltar" />
          </button>
        </div>
        <div className="saint-cover-text">
          <h1 ref={heading} tabIndex={-1}>
            {titulo}
          </h1>
          <p className="tridentine-call">{chamada}</p>
        </div>
      </header>
      {id === 'calendario' && <Today1962 />}
      {marcos.length > 0 && <Timeline milestones={marcos} />}
      {blocos.map((block) => (
        <section key={block.texto[0].slice(0, 40)} className="custom-part">
          {block.titulo && <h2>{block.titulo}</h2>}
          {block.texto.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </section>
      ))}
      <details className="path-sources">
        <summary>Fontes</summary>
        <ul>
          {TRIDENTINE_SOURCES.map((source) => (
            <li key={source}>
              <SourceText source={source} />
            </li>
          ))}
        </ul>
        <ArtCredit art={arte} />
      </details>
    </article>
  )
}
