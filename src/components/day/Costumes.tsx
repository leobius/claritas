import type { Costume } from '../../content/types'
import { SourceText } from '../ui/SourceText'

export function Costumes({ costumes, headingLevel = 'h3' }: { readonly costumes: readonly Costume[]; readonly headingLevel?: 'h2' | 'h3' }) {
  if (costumes.length === 0) return null
  const Heading = headingLevel
  return (
    <section className="costumes" aria-label="Costume tradicional">
      <Heading className="day-section-label">{costumes.length > 1 ? 'Costumes tradicionais' : 'Costume tradicional'}</Heading>
      {costumes.map((costume) => (
        <div key={costume.texto.slice(0, 40)} className="costume">
          {costume.lenda && <span className="legend-tag">Lenda piedosa</span>}
          <p className="costume-text">{costume.texto}</p>
          <p className="costume-source">
            <span className="source-label">Fonte:</span>{' '}
            <cite>
              <SourceText source={costume.fonte} />
            </cite>
          </p>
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
