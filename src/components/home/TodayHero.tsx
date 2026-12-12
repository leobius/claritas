import { useApp } from '../../app/context'
import { dayCard } from '../../content/dayCard'
import { teaser } from '../../home/daily'
import type { LiturgicalDay } from '../../liturgy/types'
import { saintForCelebration } from '../../saints'

export function TodayHero({ day }: { readonly day: LiturgicalDay }) {
  const { open, openDay } = useApp()
  const card = dayCard(day)
  const featured = day.celebration ?? day.commemorations[0]
  const saint = saintForCelebration(featured?.id)
  const title = featured ? featured.name.split(',')[0] : card.titulo
  const art = card.arte
  return (
    <section className="card hero" aria-labelledby="hero-title">
      {art && (
        <figure className="hero-media">
          <div className="dotted-panel hero-panel">
            <img src={art.arquivo} alt={art.titulo} style={{ objectPosition: art.posicao }} />
          </div>
          <figcaption>
            <strong>{art.titulo.split('(')[0].trim()}</strong> · {art.autor}
          </figcaption>
        </figure>
      )}
      <div className="hero-body">
        <p className="hero-kicker">
          <span className="star" aria-hidden="true" />
          Aprenda algo novo hoje
        </p>
        <h2 id="hero-title" className="hero-title">{title}</h2>
        <p className="hero-teaser">{teaser(saint?.resumo ?? card.texto, 240)}</p>
        <div className="button-row">
          {saint && (
            <button type="button" className="button primary" onClick={() => open({ kind: 'santo', id: saint.id })}>
              Conhecer a história
            </button>
          )}
          <button type="button" className={saint ? 'button secondary' : 'button primary'} onClick={() => openDay(day)}>
            Abrir o cartão do dia
          </button>
        </div>
      </div>
    </section>
  )
}
