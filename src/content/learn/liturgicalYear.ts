import { anchorsFor } from '../../liturgy/anchors'
import { addDays, daysBetween, utc } from '../../liturgy/dates'
import type { LiturgicalColor } from '../../liturgy/types'

export type YearPartId = 'advento' | 'natal' | 'comum-1' | 'quaresma' | 'triduo' | 'pascoa' | 'comum-2'

export interface YearPart {
  readonly id: YearPartId
  readonly nome: string
  readonly cor: LiturgicalColor
  readonly cores: string
  readonly quando: string
  readonly texto: readonly string[]
  readonly naIgreja: readonly string[]
  readonly paraViver: string
  readonly fonte: string
}

const NUALC = 'Normas Universais sobre o Ano Litúrgico e o Calendário (1969)'
const IGMR = 'Instrução Geral do Missal Romano'

export const YEAR_PARTS: readonly YearPart[] = [
  {
    id: 'advento',
    nome: 'Advento',
    cor: 'roxo',
    cores: 'Roxo. No 3º domingo, o Gaudete, pode-se usar o rosa.',
    quando: 'Quatro domingos antes do Natal. Começa no domingo que cai entre 27 de novembro e 3 de dezembro.',
    texto: [
      'O ano da Igreja começa aqui. O Advento tem duas faces: prepara a festa do Natal, quando lembramos a primeira vinda do Filho de Deus, e volta o coração para a sua segunda vinda, no fim dos tempos.',
      'É um tempo de espera alegre e vigilante, não de tristeza. De 17 a 24 de dezembro, a liturgia se volta diretamente para o nascimento do Senhor.',
    ],
    naIgreja: [
      'Paramentos roxos e, no Gaudete, rosa.',
      'Nos domingos não se canta o Glória, que fica guardado para a noite de Natal.',
      'Flores e instrumentos com moderação, para não antecipar a alegria plena do Natal.',
      'A coroa do Advento, com uma vela acesa a mais a cada domingo.',
    ],
    paraViver: 'Escolha uma pequena renúncia e um tempo de oração diária até o Natal; acenda a coroa em casa no domingo.',
    fonte: `${NUALC}, nn. 39 a 42; ${IGMR}, nn. 53, 305, 313 e 346.`,
  },
  {
    id: 'natal',
    nome: 'Tempo do Natal',
    cor: 'branco',
    cores: 'Branco.',
    quando: 'Das primeiras Vésperas do Natal, na noite de 24 de dezembro, até o domingo do Batismo do Senhor.',
    texto: [
      'Depois da Páscoa, nada a Igreja celebra com mais veneração do que o Natal do Senhor e as suas primeiras manifestações.',
      'O Natal tem uma oitava: oito dias vividos como um só dia de festa, que terminam em 1º de janeiro, solenidade de Santa Maria, Mãe de Deus. Depois vêm a Epifania, quando Cristo se manifesta aos povos, e o Batismo do Senhor.',
    ],
    naIgreja: [
      'Paramentos brancos ou dourados.',
      'O presépio, que fica montado até o fim do tempo do Natal.',
      'O Glória volta a ser cantado com toda a solenidade.',
    ],
    paraViver: 'Mantenha o presépio montado e reze diante dele em família; no dia da Epifania, abençoe a casa.',
    fonte: `${NUALC}, nn. 32 a 38.`,
  },
  {
    id: 'comum-1',
    nome: 'Tempo Comum',
    cor: 'verde',
    cores: 'Verde.',
    quando: 'Da segunda-feira depois do Batismo do Senhor até a terça-feira antes da Quarta-feira de Cinzas.',
    texto: [
      'O Tempo Comum não celebra um aspecto particular do mistério de Cristo: celebra o mistério de Cristo inteiro, sobretudo nos domingos. Ao todo são 33 ou 34 semanas, divididas em duas partes.',
      'Em latim ele se chama "per annum", ao longo do ano, e as suas semanas são numeradas. "Comum" não quer dizer um tempo sem importância: é o tempo de crescer na fé no dia a dia.',
    ],
    naIgreja: ['Paramentos verdes.', 'Os Evangelhos dos domingos acompanham a vida pública de Jesus, um evangelista por ano.'],
    paraViver: 'Guarde o domingo como o dia do Senhor e leia antes da Missa o Evangelho que vai ser proclamado.',
    fonte: `${NUALC}, nn. 43 e 44.`,
  },
  {
    id: 'quaresma',
    nome: 'Quaresma',
    cor: 'roxo',
    cores: 'Roxo. No 4º domingo, o Laetare, pode-se usar o rosa.',
    quando: 'Da Quarta-feira de Cinzas até a Quinta-feira Santa, antes da Missa da Ceia do Senhor.',
    texto: [
      'Quarenta dias de preparação para a Páscoa, como os quarenta dias de Jesus no deserto. Os catecúmenos se preparam para o Batismo, e os já batizados se lembram do próprio Batismo e fazem penitência.',
      'A Igreja propõe três caminhos: a oração, o jejum e a esmola.',
    ],
    naIgreja: [
      'Paramentos roxos e, no Laetare, rosa.',
      'Não se canta o Aleluia nem, fora das solenidades e festas, o Glória.',
      'O altar fica sem flores, exceto no Laetare e nas solenidades.',
      'Jejum e abstinência de carne na Quarta-feira de Cinzas e na Sexta-feira Santa; nas outras sextas-feiras, abstinência de carne, que no Brasil pode ser trocada por outra penitência ou obra de caridade.',
    ],
    paraViver: 'Escolha um jejum concreto, uma oração diária e uma esmola; reze a Via-Sacra nas sextas-feiras.',
    fonte: `${NUALC}, nn. 27 a 31; ${IGMR}, nn. 53, 62, 305 e 346; Código de Direito Canônico, cân. 1250 a 1253.`,
  },
  {
    id: 'triduo',
    nome: 'Tríduo Pascal',
    cor: 'vermelho',
    cores: 'Branco na Quinta-feira Santa, vermelho na Sexta-feira da Paixão, branco na Vigília Pascal.',
    quando: 'Da Missa da Ceia do Senhor, na noite de Quinta-feira Santa, até as Vésperas do Domingo da Ressurreição.',
    texto: [
      'É o ponto mais alto de todo o ano litúrgico: os três dias em que Cristo cumpriu a nossa redenção pela sua Paixão, morte e Ressurreição.',
      'Na Quinta-feira a Igreja celebra a instituição da Eucaristia e do sacerdócio. Na Sexta-feira não há Missa: celebra-se a Paixão, com a adoração da Cruz. Na noite de Sábado, a Vigília Pascal, a mãe de todas as vigílias, anuncia a Ressurreição.',
    ],
    naIgreja: [
      'Depois da Missa da Ceia, o Santíssimo é levado para um altar à parte e o sacrário fica vazio e aberto.',
      'Na Sexta-feira, o altar fica desnudo e o povo adora a Cruz.',
      'Na Vigília, o fogo novo, o círio pascal e o Aleluia que volta.',
    ],
    paraViver: 'Participe das três celebrações como de uma só; na Sexta-feira, guarde silêncio e jejum.',
    fonte: `${NUALC}, nn. 18 a 21; ${IGMR}, n. 346.`,
  },
  {
    id: 'pascoa',
    nome: 'Tempo Pascal',
    cor: 'branco',
    cores: 'Branco. Em Pentecostes, vermelho.',
    quando: 'Do Domingo da Ressurreição até Pentecostes: cinquenta dias.',
    texto: [
      'Os cinquenta dias entre a Ressurreição e Pentecostes são celebrados na alegria como um só dia de festa, ou melhor, como um "grande domingo".',
      'Os oito primeiros dias formam a oitava da Páscoa. No Brasil, a Ascensão do Senhor é celebrada no domingo antes de Pentecostes, que encerra o tempo com o dom do Espírito Santo.',
    ],
    naIgreja: [
      'Paramentos brancos e o Aleluia repetido.',
      'O círio pascal aceso em todas as celebrações, até Pentecostes.',
      'O Regina Caeli é rezado no lugar do Ângelus.',
    ],
    paraViver: 'Troque o Ângelus pelo Regina Caeli e, na novena antes de Pentecostes, peça os dons do Espírito Santo.',
    fonte: `${NUALC}, nn. 22 a 26; ${IGMR}, n. 346.`,
  },
  {
    id: 'comum-2',
    nome: 'Tempo Comum',
    cor: 'verde',
    cores: 'Verde.',
    quando: 'Da segunda-feira depois de Pentecostes até o sábado antes do 1º Domingo do Advento.',
    texto: [
      'A segunda parte do Tempo Comum é a mais longa do ano. Termina com a solenidade de Nosso Senhor Jesus Cristo, Rei do Universo, e nas últimas semanas as leituras falam do fim dos tempos, preparando o Advento.',
    ],
    naIgreja: ['Paramentos verdes.', 'Ao longo dele vêm várias solenidades: a Santíssima Trindade, Corpus Christi, o Sagrado Coração, Todos os Santos.'],
    paraViver: 'Escolha um livro dos Evangelhos e leia um trecho por dia, com calma.',
    fonte: `${NUALC}, nn. 43 e 44.`,
  },
]

export interface ColorInfo {
  readonly cor: LiturgicalColor
  readonly nome: string
  readonly quando: string
  readonly lembra: string
}

export const COLORS: readonly ColorInfo[] = [
  {
    cor: 'verde',
    nome: 'Verde',
    quando: 'No Tempo Comum.',
    lembra: 'A esperança e a vida que cresce, como a planta que amadurece devagar.',
  },
  {
    cor: 'roxo',
    nome: 'Roxo',
    quando: 'No Advento e na Quaresma. Também pode ser usado nas Missas pelos falecidos.',
    lembra: 'A conversão, a penitência e a espera.',
  },
  {
    cor: 'branco',
    nome: 'Branco',
    quando:
      'No Tempo do Natal e no Tempo Pascal, nas festas do Senhor que não são da Paixão, nas de Nossa Senhora, dos anjos e dos santos que não foram mártires.',
    lembra: 'A alegria, a luz e a glória da Ressurreição.',
  },
  {
    cor: 'vermelho',
    nome: 'Vermelho',
    quando: 'No Domingo de Ramos, na Sexta-feira Santa, em Pentecostes, nas festas da Cruz, dos Apóstolos, dos Evangelistas e dos mártires.',
    lembra: 'O fogo do Espírito Santo e o sangue derramado por amor.',
  },
  {
    cor: 'rosa',
    nome: 'Rosa',
    quando: 'Pode ser usado no 3º domingo do Advento (Gaudete) e no 4º domingo da Quaresma (Laetare).',
    lembra: 'A alegria que já desponta no meio da espera e da penitência.',
  },
  {
    cor: 'preto',
    nome: 'Preto',
    quando: 'Pode ser usado nas Missas pelos falecidos, onde for costume.',
    lembra: 'O luto cristão, que reza pelos mortos na esperança da Ressurreição.',
  },
]

export const COLORS_SOURCE = `${IGMR}, n. 346. Nos dias mais solenes podem-se usar paramentos festivos mais nobres, como os dourados, ainda que não sejam da cor do dia. O sentido de cada cor é o que a tradição costuma ensinar.`

export interface YearSegment {
  readonly part: YearPart
  readonly start: Date
  readonly end: Date
  readonly days: number
}

export interface LiturgicalYearMap {
  readonly start: Date
  readonly end: Date
  readonly days: number
  readonly segments: readonly YearSegment[]
  readonly today: number
  readonly current: YearPartId
}

function adventOf(year: number): Date {
  return anchorsFor(year).firstSundayOfAdvent
}

export function liturgicalYearMap(today: Date): LiturgicalYearMap {
  const startYear = today.getTime() >= adventOf(today.getUTCFullYear()).getTime() ? today.getUTCFullYear() : today.getUTCFullYear() - 1
  const start = adventOf(startYear)
  const end = adventOf(startYear + 1)
  const a = anchorsFor(startYear + 1)
  const bounds: readonly Date[] = [
    start,
    utc(startYear, 12, 25),
    addDays(a.baptism, 1),
    a.ashWednesday,
    a.holyThursday,
    a.easter,
    addDays(a.pentecost, 1),
    end,
  ]
  const segments = YEAR_PARTS.map((part, i) => ({ part, start: bounds[i], end: bounds[i + 1], days: daysBetween(bounds[i], bounds[i + 1]) }))
  const current = segments.find((s) => today.getTime() < s.end.getTime()) ?? segments[segments.length - 1]
  return { start, end, days: daysBetween(start, end), segments, today: daysBetween(start, today), current: current.part.id }
}
