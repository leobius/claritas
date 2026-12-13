import { useApp } from '../../app/context'
import { dayCard } from '../../content/dayCard'
import { teaser } from '../../home/daily'
import { shortCelebrationName } from '../../liturgy/format'
import { RANK_LABEL, weekLine } from '../../liturgy/labels'
import type { LiturgicalDay } from '../../liturgy/types'
import { saintForCelebration } from '../../saints'

export function TodayHero({ day }: { readonly day: LiturgicalDay }) {
  const { open, openDay } = useApp()
  const card = dayCard(day)
  const featured = day.celebration ?? day.commemorations[0]
  const saint = saintForCelebration(featured?.id)
  const title = featured ? shortCelebrationName(featured.name) : card.titulo
  const art = card.arte
  return (
    <section className="holy-card" aria-labelledby="hero-title">
      {art && (
        <figure className="niche">
          <div className="niche-arch">
            <img src={art.arquivo} alt={art.titulo} style={{ objectPosition: art.posicao }} />
          </div>
          <figcaption>
            {art.titulo.split('(')[0].trim()} · {art.autor}
          </figcaption>
        </figure>
      )}
      <div className="holy-card-body">
        <p className="eyebrow">{featured ? `Hoje a Igreja celebra · ${RANK_LABEL[featured.rank]}` : 'O dia na Igreja'}</p>
        <h2 id="hero-title" className="hero-title">{title}</h2>
        <p className="hero-week">{weekLine(day.season, day.week)}</p>
        <div className="ornament" aria-hidden="true">
          <span className="lozenge" />
        </div>
        <p className="hero-teaser">{teaser(saint?.resumo ?? card.texto, 240)}</p>
        <div className="button-row">
          {saint && (
            <button type="button" className="button primary" onClick={() => open({ kind: 'santo', id: saint.id })}>
              Ler a história
            </button>
          )}
          <button type="button" className={saint ? 'button secondary' : 'button primary'} onClick={() => openDay(day)}>
            Mensagem do dia
          </button>
        </div>
      </div>
    </section>
  )
}
