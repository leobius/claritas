import type { WeekContext } from '../../missal/types'

export function WeekContextCard({ context }: { readonly context: WeekContext }) {
  const hasText = context.texto.length > 0
  return (
    <section className="panel week-context" aria-labelledby="week-title">
      <p className="eyebrow">{context.rotulo}</p>
      <h2 id="week-title" className="panel-heading">{context.titulo}</h2>
      {hasText ? (
        context.texto.map((paragraph) => <p key={paragraph.slice(0, 40)} className="reading">{paragraph}</p>)
      ) : (
        <p className="reading soft">O texto que explica esta semana está sendo preparado.</p>
      )}
      {context.comoViver && (
        <div className="callout">
          <p className="callout-label">Como viver esta semana</p>
          <p>{context.comoViver}</p>
        </div>
      )}
    </section>
  )
}
