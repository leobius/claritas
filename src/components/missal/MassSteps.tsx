import type { ReactNode } from 'react'
import type { MassPart } from '../../missal/types'
import { ExplainedText } from '../glossary/ExplainedText'

function groupByRite(parts: readonly MassPart[]): readonly (readonly [string, readonly MassPart[]])[] {
  const rites = parts.map((part) => part.rito).filter((rito, index, all) => all.indexOf(rito) === index)
  return rites.map((rito) => [rito, parts.filter((part) => part.rito === rito)] as const)
}

function Part({ part, index }: { readonly part: MassPart; readonly index: number }) {
  return (
    <li className="mass-part">
      <span className="mass-index" aria-hidden="true">{index}</span>
      <div>
        <div className="mass-part-head">
          <h4>{part.nome}</h4>
          <span className={`posture posture-${part.postura.replace(/\s/g, '-')}`}>{part.postura}</span>
        </div>
        <div className="mass-part-text">
          <ExplainedText text={part.oQueAcontece} />
        </div>
        {part.resposta && <p className="mass-response">{part.resposta}</p>}
      </div>
    </li>
  )
}

interface Props {
  readonly parts: readonly MassPart[]
  readonly title?: string
  readonly intro?: string
  readonly children?: ReactNode
}

export function MassSteps({ parts, title = 'A Missa, parte por parte', intro = 'Toque num rito para ver o que acontece, a postura e a resposta.', children }: Props) {
  const groups = groupByRite(parts)
  return (
    <section className="panel" aria-labelledby="mass-title">
      <h2 id="mass-title" className="panel-title">{title}</h2>
      <p className="panel-intro">{intro}</p>
      {groups.length === 0 ? (
        <p className="reading soft">O passo a passo da Missa, com a postura e a resposta de cada momento, está sendo preparado.</p>
      ) : (
        <div className="accordion">
          {groups.map(([rito, list]) => (
            <details key={rito} className="accordion-item">
              <summary>
                <span>{rito}</span>
                <small>{list.length} {list.length === 1 ? 'parte' : 'partes'}</small>
              </summary>
              <ol className="mass-parts">
                {list.map((part) => (
                  <Part key={part.id} part={part} index={parts.indexOf(part) + 1} />
                ))}
              </ol>
            </details>
          ))}
          {children}
        </div>
      )}
    </section>
  )
}
