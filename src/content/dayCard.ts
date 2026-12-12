import { shortCelebrationName } from '../liturgy/format'
import type { Celebration, LiturgicalDay } from '../liturgy/types'
import { CARDS_BY_CELEBRATION } from './byCelebration'
import { CARDS_BY_DATE } from './byDate'
import {
  KIND_ILLUSTRATION,
  MONTH_DEVOTIONS,
  SEASON_ILLUSTRATION,
  SEASON_SHORT_TITLE,
  SEASON_TEXTS,
  seasonCard,
} from './fallback'
import { IMAGES } from './images'
import type { CardContent, DayCard } from './types'

function saintCard(celebration: Celebration, day: LiturgicalDay): CardContent {
  const season = seasonCard(day.season, day.date.getUTCDate())
  return {
    texto: `Hoje a Igreja faz memória de ${celebration.name}. ${SEASON_TEXTS[day.season].texto}`,
    pratica: season.pratica,
  }
}

function featuredOf(day: LiturgicalDay): Celebration | undefined {
  return day.celebration ?? day.commemorations[0]
}

function contentFor(day: LiturgicalDay, featured: Celebration | undefined): CardContent {
  const byDate = CARDS_BY_DATE[day.key]
  if (byDate) return byDate
  if (!featured) return seasonCard(day.season, day.date.getUTCDate())
  return CARDS_BY_CELEBRATION[featured.id] ?? saintCard(featured, day)
}

function traditionFor(day: LiturgicalDay, featured: Celebration | undefined, content: CardContent): string {
  const ofCelebration = featured ? CARDS_BY_CELEBRATION[featured.id]?.pratica : undefined
  return ofCelebration ?? content.pratica ?? seasonCard(day.season, day.date.getUTCDate()).pratica ?? SEASON_TEXTS[day.season].texto
}

export function dayCard(day: LiturgicalDay): DayCard {
  const featured = featuredOf(day)
  const content = contentFor(day, featured)
  const tradicao = traditionFor(day, featured, content)
  return {
    titulo: content.titulo ?? (featured ? shortCelebrationName(featured.name) : SEASON_SHORT_TITLE[day.season]),
    faixa: MONTH_DEVOTIONS[day.date.getUTCMonth()],
    texto: content.texto,
    pratica: content.pratica === tradicao ? undefined : content.pratica,
    tradicao,
    oracao: content.oracao,
    ilustracao:
      content.ilustracao ?? (featured ? KIND_ILLUSTRATION[featured.kind] : SEASON_ILLUSTRATION[day.season]),
    arte: featured ? IMAGES[featured.id] : IMAGES[day.season],
    costumes: content.costumes ?? [],
    paraViverHoje: content.paraViverHoje,
    oracoes: content.oracoes ?? [],
  }
}
