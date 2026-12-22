import { useState } from 'react'
import type { WeekContext } from '../../missal/types'

export function WeekContextCard({ context }: { readonly context: WeekContext }) {
  const [isOpen, setIsOpen] = useState(false)
  const paragraphs = isOpen ? context.texto : context.texto.slice(0, 1)
  return (
    <section className="panel week-context" aria-labelledby="week-title">
      <p className="eyebrow">{context.rotulo}</p>
      <h2 id="week-title" className="panel-heading">{context.titulo}</h2>
      {context.texto.length === 0 && <p className="reading soft">O texto que explica esta semana está sendo preparado.</p>}
      <div className={isOpen ? undefined : 'week-context-preview'}>
        {paragraphs.map((paragraph) => <p key={paragraph.slice(0, 40)} className="reading">{paragraph}</p>)}
      </div>
      {isOpen && context.comoViver && (
        <div className="callout">
          <p className="callout-label">Como viver esta semana</p>
          <p>{context.comoViver}</p>
        </div>
      )}
      {context.texto.length > 0 && (
        <button type="button" className="button secondary small" aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? 'Mostrar menos' : 'Continuar lendo'}
        </button>
      )}
    </section>
  )
}
