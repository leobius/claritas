import { celebrationsOf, leadCelebration } from '../liturgy/featured'
import { shortCelebrationName } from '../liturgy/format'
import type { Celebration, LiturgicalDay } from '../liturgy/types'
import { saintForCelebration } from '../saints'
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
import { paintingForDay } from './gospelArt'
import { IMAGES } from './images'
import { suggestPrayers } from './prayerSuggestions'
import { seasonDayContent, type SeasonDayContent } from './seasonDays'
import { CELEBRATION_COSTUMES, seasonDayCostumes } from './traditions'
import type { CardContent, Costume, DayCard } from './types'

function celebrationCard(celebration: Celebration, day: LiturgicalDay): CardContent {
  const own = CARDS_BY_CELEBRATION[celebration.id]
  if (own) return own
  const saint = saintForCelebration(celebration.id)
  if (saint) return { texto: saint.resumo }
  const verb = celebration.rank === 'solenidade' || celebration.rank === 'festa' ? 'celebra' : 'lembra'
  return { texto: `Hoje a Igreja ${verb} ${celebration.name}. ${SEASON_TEXTS[day.season].texto}` }
}

function featuredOf(day: LiturgicalDay, seasonal: SeasonDayContent | undefined): Celebration | undefined {
  if (seasonal?.privileged) return undefined
  const official = day.celebration ?? day.commemorations[0]
  if (official) return official
  return seasonal && day.season !== 'comum' ? undefined : leadCelebration(day)
}

const LIST = new Intl.ListFormat('pt-BR', { type: 'conjunction' })

function withOthers(content: CardContent, day: LiturgicalDay, featured: Celebration | undefined): CardContent {
  if (day.isSunday || day.celebration?.rank === 'solenidade') return content
  const others = celebrationsOf(day).filter((c) => c !== featured)
  if (others.length === 0) return content
  return { ...content, texto: `${content.texto} Hoje a Igreja lembra também ${LIST.format(others.map((c) => shortCelebrationName(c.name)))}.` }
}

function contentFor(day: LiturgicalDay, featured: Celebration | undefined, seasonal: SeasonDayContent | undefined): CardContent {
  const byDate = CARDS_BY_DATE[day.key]
  if (byDate) return byDate
  const content = featured ? celebrationCard(featured, day) : (seasonal?.content ?? seasonCard(day.season, day.date.getUTCDate()))
  return withOthers(content, day, featured)
}

function nonEmpty(costumes: readonly Costume[] | undefined): readonly Costume[] | undefined {
  return costumes && costumes.length > 0 ? costumes : undefined
}

function celebrationCostumes(celebration: Celebration): readonly Costume[] | undefined {
  return nonEmpty(CELEBRATION_COSTUMES[celebration.id]) ?? nonEmpty(CARDS_BY_CELEBRATION[celebration.id]?.costumes)
}

export function costumesFor(day: LiturgicalDay, featured: Celebration | undefined): readonly Costume[] {
  const ofDate = nonEmpty(CARDS_BY_DATE[day.key]?.costumes)
  const candidates = featured ? [featured, ...celebrationsOf(day).filter((c) => c !== featured)] : []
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
  const featured = featuredOf(day, seasonal)
  const content = contentFor(day, featured, seasonal)
  const costumes = costumesFor(day, featured)
  const paraViverHoje = paraViverHojeFor(day, featured, content)
  const tradicao = costumes[0]?.texto ?? paraViverHoje
  return {
    destaque: featured,
    titulo: content.titulo ?? (featured ? shortCelebrationName(featured.name) : SEASON_SHORT_TITLE[day.season]),
    faixa: MONTH_DEVOTIONS[day.date.getUTCMonth()],
    texto: content.texto,
    pratica: content.pratica === tradicao ? undefined : content.pratica,
    tradicao,
    oracao: content.oracao,
    ilustracao:
      content.ilustracao ?? (featured ? KIND_ILLUSTRATION[featured.kind] : SEASON_ILLUSTRATION[day.season]),
    arte: featured ? IMAGES[featured.id] : paintingForDay(day, content.titulo),
    costumes,
    paraViverHoje,
    oracoes: content.oracoes ?? suggestPrayers(day),
  }
}
