import { anchorsFor } from '../liturgy/anchors'
import { daysBetween, weekday } from '../liturgy/dates'
import { leadCelebration } from '../liturgy/featured'
import type { Celebration, CelebrationKind, LiturgicalDay, Season } from '../liturgy/types'
import { monthDayKey } from './traditions'
import type { PrayerSuggestion } from './types'

const MAX_SUGGESTIONS = 3
const FRIDAY = 5
const SATURDAY = 6
const NOVENA_DAYS = 9

const DIRETORIO = 'Diretório sobre a piedade popular e a liturgia'

const NOVENA_DE_NATAL: PrayerSuggestion = {
  prayerId: 'novena-de-natal',
  motivo: `Costume tradicional: a novena de Natal, de 16 a 24 de dezembro; de 17 a 23, a Igreja canta nas Vésperas as antífonas do Ó (${DIRETORIO}, n. 103).`,
}

const ANGELUS_NATAL: PrayerSuggestion = {
  prayerId: 'angelus',
  motivo: 'Sugestão: o Angelus repete "e o Verbo se fez carne e habitou entre nós", o mistério destes dias.',
}

const ANGELUS_ADVENTO: PrayerSuggestion = {
  prayerId: 'angelus',
  motivo: 'Sugestão: o Angelus recorda a Anunciação, o começo da espera que o Advento revive.',
}

const BY_MONTH_DAY: Readonly<Record<string, readonly PrayerSuggestion[]>> = {
  '12-31': [
    {
      prayerId: 'te-deum',
      motivo: `Costume tradicional do último dia do ano: o Te Deum em ação de graças pelo ano que termina, com indulgência plenária para quem o reza publicamente (${DIRETORIO}, n. 114; Enchiridion Indulgentiarum).`,
    },
  ],
  '01-01': [
    {
      prayerId: 'veni-creator',
      motivo: `Costume tradicional do primeiro dia do ano: pedir ao Espírito Santo que guie o ano que começa, com indulgência plenária para quem o reza publicamente (${DIRETORIO}, n. 116; Enchiridion Indulgentiarum).`,
    },
  ],
}

const BY_CELEBRATION: Readonly<Record<string, readonly PrayerSuggestion[]>> = {
  'imaculada-conceicao': [
    { prayerId: 'tota-pulchra', motivo: 'São as antífonas que a Igreja canta nas Vésperas desta festa.' },
    { prayerId: 'angelus', motivo: 'Sugestão: o Evangelho da festa é a Anunciação (Lc 1,26-38), que o Angelus recorda.' },
  ],
  'nossa-senhora-de-guadalupe': [
    { prayerId: 'lembrai-vos', motivo: 'Sugestão: confiar a Nossa Senhora as necessidades da família e dos povos da América.' },
  ],
  'santa-luzia': [
    { prayerId: 'salmo-26', motivo: 'Sugestão: Luzia quer dizer luz, e este salmo começa "O Senhor é a minha luz".' },
  ],
  natal: [
    { prayerId: 'te-deum', motivo: 'No Ofício da noite de Natal, a Igreja canta o Te Deum depois da última leitura (Guéranger, O Ano Litúrgico).' },
    ANGELUS_NATAL,
  ],
  'santo-estevao': [
    { prayerId: 'pai-nosso', motivo: 'Sugestão: Estêvão morreu perdoando os que o apedrejavam (At 7,60). Rezar devagar o "assim como nós perdoamos".' },
  ],
  'sagrada-familia': [
    { prayerId: 'refeicoes', motivo: 'Sugestão: abençoar juntos a mesa da família no dia da Sagrada Família.' },
  ],
  'santa-maria-mae-de-deus': [
    { prayerId: 'ave-maria', motivo: `Na solenidade da Mãe de Deus, a Igreja lembra que a Ave-Maria a invoca como "Santa Maria, Mãe de Deus" (${DIRETORIO}, n. 115).` },
  ],
  epifania: [
    { prayerId: 'salmo-116', motivo: 'Sugestão: "Louvai ao Senhor, todas as gentes". Na Epifania, Cristo se manifesta a todos os povos.' },
  ],
  'batismo-do-senhor': [
    { prayerId: 'credo-apostolos', motivo: 'Sugestão: renovar a fé professada no próprio batismo.' },
  ],
  'santo-antao': [
    { prayerId: 'salmo-90', motivo: 'Sugestão: Antão viveu no deserto provado por muitas tentações, e este é o salmo da confiança na proteção de Deus.' },
  ],
  'sao-sebastiao': [
    { prayerId: 'salmo-90', motivo: 'Sugestão: Sebastião foi flechado e é invocado contra as epidemias; o salmo promete proteção "da seta que voa de dia".' },
  ],
  'conversao-de-sao-paulo': [
    { prayerId: 'ato-de-contricao', motivo: 'Sugestão: na festa da conversão de Paulo, pedir a graça da própria conversão.' },
  ],
  'quarta-feira-de-cinzas': [
    { prayerId: 'salmo-50', motivo: 'O Miserere é o salmo da Missa de Cinzas e o mais rezado dos salmos penitenciais.' },
  ],
  'quinta-feira-santa': [
    { prayerId: 'alma-de-cristo', motivo: 'Sugestão: oração antiga de ação de graças pela Eucaristia, instituída nesta noite.' },
  ],
  'sexta-feira-santa': [
    { prayerId: 'salmo-50', motivo: 'O Miserere é rezado nos ofícios da Semana Santa e nas Laudes de toda sexta-feira.' },
  ],
  pentecostes: [
    { prayerId: 'veni-creator', motivo: 'É o hino das Vésperas de Pentecostes.' },
    { prayerId: 'vinde-espirito-santo', motivo: 'Antífona do tempo de Pentecostes.' },
  ],
  'corpus-christi': [
    { prayerId: 'alma-de-cristo', motivo: 'Sugestão: oração antiga para depois da comunhão.' },
  ],
  'sagrado-coracao': [
    { prayerId: 'alma-de-cristo', motivo: 'Sugestão: "dentro de vossas chagas, escondei-me", oração ao Cristo de lado aberto.' },
  ],
  arcanjos: [{ prayerId: 'sao-miguel', motivo: 'Oração a São Miguel, um dos três arcanjos celebrados hoje.' }],
  'anjos-da-guarda': [{ prayerId: 'santo-anjo', motivo: 'Oração ao anjo da guarda, no dia dos Santos Anjos da Guarda.' }],
  'todos-os-santos': [{ prayerId: 'credo-apostolos', motivo: 'Sugestão: professar "a comunhão dos santos".' }],
  finados: [
    { prayerId: 'salmo-129', motivo: 'O De profundis é rezado no Ofício dos Defuntos e há séculos pelos mortos.' },
  ],
}

const BY_KIND: Readonly<Partial<Record<CelebrationKind, PrayerSuggestion>>> = {
  maria: { prayerId: 'lembrai-vos', motivo: 'Sugestão para as festas de Nossa Senhora.' },
  martir: { prayerId: 'credo-apostolos', motivo: 'Sugestão: os mártires morreram por esta fé; professá-la hoje com eles.' },
  anjos: { prayerId: 'santo-anjo', motivo: 'Sugestão para os dias dos anjos.' },
}

const BY_SEASON: Readonly<Record<Season, PrayerSuggestion>> = {
  advento: ANGELUS_ADVENTO,
  natal: ANGELUS_NATAL,
  comum: { prayerId: 'angelus', motivo: 'Sugestão: rezar o Angelus ao meio-dia, santificando o trabalho.' },
  quaresma: { prayerId: 'ato-de-contricao', motivo: 'Sugestão para a Quaresma, tempo de conversão e de confissão.' },
  triduo: { prayerId: 'salmo-50', motivo: 'O Miserere é rezado nos ofícios da Semana Santa.' },
  pascoa: { prayerId: 'regina-caeli', motivo: 'No Tempo Pascal, a Igreja reza o Regina Caeli no lugar do Angelus.' },
}

function christmasNovena(day: LiturgicalDay): readonly PrayerSuggestion[] {
  const isDecember = day.date.getUTCMonth() === 11
  const dayOfMonth = day.date.getUTCDate()
  return isDecember && dayOfMonth >= 16 && dayOfMonth <= 24 ? [NOVENA_DE_NATAL] : []
}

function pentecostNovena(day: LiturgicalDay): readonly PrayerSuggestion[] {
  const daysToPentecost = daysBetween(day.date, anchorsFor(day.date.getUTCFullYear()).pentecost)
  if (daysToPentecost < 1 || daysToPentecost > NOVENA_DAYS) return []
  return [
    {
      prayerId: 'novena-espirito-santo',
      motivo: 'Costume tradicional: os nove dias de oração antes de Pentecostes, pedidos por Leão XIII na encíclica Divinum illud munus (1897).',
    },
  ]
}

function weekdaySuggestions(day: LiturgicalDay): readonly PrayerSuggestion[] {
  const dow = weekday(day.date)
  const isFestiveSeason = day.season === 'pascoa' || day.season === 'natal'
  if (dow === FRIDAY && !isFestiveSeason) {
    return [{ prayerId: 'salmo-50', motivo: 'A Igreja reza o Miserere nas Laudes de toda sexta-feira, dia da Paixão.' }]
  }
  if (dow === SATURDAY && day.season !== 'pascoa') {
    return [
      {
        prayerId: 'salve-rainha',
        motivo: `O sábado é dedicado a Nossa Senhora desde o século IX, com a memória de Santa Maria no sábado (${DIRETORIO}, n. 188).`,
      },
    ]
  }
  return []
}

function celebrationSuggestions(featured: Celebration | undefined): readonly PrayerSuggestion[] {
  if (!featured) return []
  const own = BY_CELEBRATION[featured.id] ?? []
  const ofKind = BY_KIND[featured.kind]
  return ofKind ? [...own, ofKind] : own
}

function uniqueByPrayer(suggestions: readonly PrayerSuggestion[]): readonly PrayerSuggestion[] {
  return suggestions.filter((item, index) => suggestions.findIndex((other) => other.prayerId === item.prayerId) === index)
}

export function suggestPrayers(day: LiturgicalDay): readonly PrayerSuggestion[] {
  const featured = leadCelebration(day)
  const all = [
    ...(BY_MONTH_DAY[monthDayKey(day.date)] ?? []),
    ...christmasNovena(day),
    ...celebrationSuggestions(featured),
    ...pentecostNovena(day),
    ...weekdaySuggestions(day),
    BY_SEASON[day.season],
  ]
  return uniqueByPrayer(all).slice(0, MAX_SUGGESTIONS)
}
