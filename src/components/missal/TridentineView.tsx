import { useApp } from '../../app/context'
import { focusOf, lightOf } from '../../content/artLight'
import { fromIsoKey } from '../../liturgy/dates'
import { resumeReading } from '../../storage/readingStops'
import { TRIDENTINE_ART } from '../../tridentine/art'
import { day1962 } from '../../tridentine/calendar1962'
import { TRIDENTINE_PARTS } from '../../tridentine/missa'
import { REASONS } from '../../tridentine/razoes'
import { TOPICS } from '../../tridentine/temas'
import { useNow } from '../rosary/useNow'
import { ArtCredit } from '../ui/ArtCredit'
import '../../styles/customs.css'
import '../../styles/tridentine.css'

function Cover() {
  const { open, readingStops } = useApp()
  const now = useNow()
  const index = resumeReading(readingStops, 'missa', { id: 'tridentina', total: TRIDENTINE_PARTS.length }, Math.max(now, readingStops.missa?.em ?? 0))
  const isResumed = index > 0
  const art = TRIDENTINE_ART.capa
  return (
    <section className="tridentine-cover" style={lightOf(art)}>
      <img src={art.arquivo} alt={art.titulo} style={{ objectPosition: focusOf(art) }} decoding="async" />
      <div>
        <h2>A Missa tridentina</h2>
        <p>Em latim, com muito silêncio, o padre e o povo voltados para o mesmo lado. É a forma antiga da mesma Missa.</p>
        <button type="button" className="button primary big is-double" onClick={() => open({ kind: 'acompanhar-missa' })}>
          {isResumed ? 'Continuar a acompanhar' : 'Acompanhar a Santa Missa'}
          <small>{isResumed ? TRIDENTINE_PARTS[index].nome : 'parte por parte, em latim e português'}</small>
        </button>
      </div>
    </section>
  )
}

function Reasons() {
  return (
    <section className="tridentine-why" aria-labelledby="tridentine-why">
      <h2 id="tridentine-why">Por que ela é importante</h2>
      <ul className="path-shelf reason-shelf">
        {REASONS.map(({ titulo, texto, arte }) => (
          <li key={titulo}>
            <article className="path-card">
              <img src={arte.arquivo} alt="" loading="lazy" decoding="async" style={{ objectPosition: focusOf(arte) }} />
              <h3>{titulo}</h3>
              <p>{texto}</p>
            </article>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Topics() {
  const { open, todayKey } = useApp()
  const today = day1962(fromIsoKey(todayKey))
  return (
    <section className="tridentine-more" aria-labelledby="tridentine-more">
      <h2 id="tridentine-more">Para conhecer melhor</h2>
      <ul className="custom-rows">
        {TOPICS.map(({ id, titulo, chamada, arte }) => (
          <li key={id}>
            <button type="button" className="custom-row" onClick={() => open({ kind: 'tridentina', id })}>
              <span className="custom-thumb">
                <img src={arte.arquivo} alt="" loading="lazy" decoding="async" style={{ objectPosition: focusOf(arte) }} />
              </span>
              <span>
                <strong>{titulo}</strong>
                <small>{id === 'calendario' ? `Hoje: ${today.titulo ?? today.tempo}` : chamada}</small>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function TridentineView() {
  return (
    <>
      <Cover />
      <Reasons />
      <Topics />
      <details className="path-sources">
        <summary>Sobre as pinturas</summary>
        {Object.values(TRIDENTINE_ART).map((art) => (
          <ArtCredit key={art.arquivo} art={art} />
        ))}
      </details>
    </>
  )
}
