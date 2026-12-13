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
  seasonSuggestion,
} from './fallback'
import { IMAGES } from './images'
import { suggestPrayers } from './prayerSuggestions'
import { seasonDayContent, type SeasonDayContent } from './seasonDays'
import { CELEBRATION_COSTUMES, seasonDayCostumes } from './traditions'
import type { CardContent, Costume, DayCard } from './types'

function saintCard(celebration: Celebration, day: LiturgicalDay): CardContent {
  return {
    texto: `Hoje a Igreja ${celebration.rank === 'solenidade' || celebration.rank === 'festa' ? 'celebra' : 'faz memória de'} ${celebration.name}. ${SEASON_TEXTS[day.season].texto}`,
  }
}

function featuredOf(day: LiturgicalDay): Celebration | undefined {
  return day.celebration ?? day.commemorations[0]
}

function withCommemoration(content: CardContent, commemorated: Celebration | undefined): CardContent {
  if (!commemorated) return content
  return { ...content, texto: `${content.texto} Hoje também se pode fazer memória de ${shortCelebrationName(commemorated.name)}.` }
}

function contentFor(day: LiturgicalDay, featured: Celebration | undefined, seasonal: SeasonDayContent | undefined): CardContent {
  const byDate = CARDS_BY_DATE[day.key]
  if (byDate) return byDate
  if (seasonal?.privileged) return withCommemoration(seasonal.content, day.commemorations[0])
  if (!featured) return seasonal?.content ?? seasonCard(day.season, day.date.getUTCDate())
  return CARDS_BY_CELEBRATION[featured.id] ?? saintCard(featured, day)
}

function nonEmpty(costumes: readonly Costume[] | undefined): readonly Costume[] | undefined {
  return costumes && costumes.length > 0 ? costumes : undefined
}

function celebrationCostumes(celebration: Celebration): readonly Costume[] | undefined {
  return nonEmpty(CELEBRATION_COSTUMES[celebration.id]) ?? nonEmpty(CARDS_BY_CELEBRATION[celebration.id]?.costumes)
}

export function costumesFor(day: LiturgicalDay, featured: Celebration | undefined): readonly Costume[] {
  const ofDate = nonEmpty(CARDS_BY_DATE[day.key]?.costumes)
  const candidates = featured ? [featured, ...day.commemorations.filter((c) => c !== featured)] : []
  const ofCelebration = candidates.map(celebrationCostumes).find((costumes) => costumes !== undefined)
  return ofDate ?? ofCelebration ?? nonEmpty(seasonDayCostumes(day)) ?? []
}

function paraViverHojeFor(day: LiturgicalDay, featured: Celebration | undefined, content: CardContent): string {
  const ofCelebration = featured ? CARDS_BY_CELEBRATION[featured.id]?.paraViverHoje : undefined
  return content.paraViverHoje ?? ofCelebration ?? seasonSuggestion(day.season, day.date.getUTCDate())
}

const cache = new WeakMap<LiturgicalDay, DayCard>()

export function dayCard(day: LiturgicalDay): DayCard {
  const cached = cache.get(day)
  if (cached) return cached
  const built = buildCard(day)
  cache.set(day, built)
  return built
}

function buildCard(day: LiturgicalDay): DayCard {
  const seasonal = seasonDayContent(day)
  const featured = seasonal?.privileged ? undefined : featuredOf(day)
  const content = contentFor(day, featured, seasonal)
  const costumes = costumesFor(day, featured)
  const paraViverHoje = paraViverHojeFor(day, featured, content)
  const tradicao = costumes[0]?.texto ?? paraViverHoje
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
    costumes,
    paraViverHoje,
    oracoes: content.oracoes ?? suggestPrayers(day),
  }
}
