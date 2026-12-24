import type { Costume } from '../../content/types'

export function Costumes({ costumes }: { readonly costumes: readonly Costume[] }) {
  if (costumes.length === 0) return null
  return (
    <section className="costumes" aria-label="Costume tradicional">
      <h3 className="day-section-label">{costumes.length > 1 ? 'Costumes tradicionais' : 'Costume tradicional'}</h3>
      {costumes.map((costume) => (
        <div key={costume.texto.slice(0, 40)} className="costume">
          {costume.lenda && <span className="legend-tag">Lenda piedosa</span>}
          <p className="costume-text">{costume.texto}</p>
        </div>
      ))}
    </section>
  )
}

export function LiveToday({ text }: { readonly text?: string }) {
  if (!text) return null
  return (
    <section className="live-today" aria-label="Para viver hoje">
      <p className="day-section-label">Para viver hoje</p>
      <p>{text}</p>
      <p className="live-note">Sugestão da Claritas</p>
    </section>
  )
}
