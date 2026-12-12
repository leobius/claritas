import type { CelebrationKind, Season } from '../liturgy/types'
import type { CardContent, Illustration } from './types'

export const MONTH_DEVOTIONS = [
  'Mês do Santíssimo Nome de Jesus',
  'Mês da Sagrada Família',
  'Mês de São José',
  'Mês do Santíssimo Sacramento',
  'Mês de Maria',
  'Mês do Sagrado Coração',
  'Mês do Preciosíssimo Sangue',
  'Mês do Imaculado Coração',
  'Mês de Nossa Senhora das Dores',
  'Mês do Rosário',
  'Mês das Almas',
  'Advento e Natal',
] as const

export const SEASON_SHORT_TITLE: Readonly<Record<Season, string>> = {
  advento: 'Tempo do Advento',
  natal: 'Tempo do Natal',
  comum: 'Tempo Comum',
  quaresma: 'Tempo da Quaresma',
  triduo: 'Tríduo Pascal',
  pascoa: 'Tempo Pascal',
}

export const SEASON_ILLUSTRATION: Readonly<Record<Season, Illustration>> = {
  advento: 'coroa-do-advento',
  natal: 'estrela',
  comum: 'ramo',
  quaresma: 'cruz',
  triduo: 'cruz',
  pascoa: 'cruz',
}

export const KIND_ILLUSTRATION: Readonly<Record<CelebrationKind, Illustration>> = {
  senhor: 'cruz',
  maria: 'lirio',
  martir: 'palma',
  santo: 'lirio',
  anjos: 'estrela',
  finados: 'vela',
  tempo: 'cruz',
}

interface SeasonText {
  readonly texto: string
  readonly sugestoes: readonly string[]
}

export const SEASON_TEXTS: Readonly<Record<Season, SeasonText>> = {
  advento: {
    texto:
      'Advento quer dizer chegada. São quatro semanas de espera: a Igreja se prepara para o Natal e lembra que Cristo há de voltar. O roxo é de vigília, não de tristeza.',
    sugestoes: [
      'Acender a vela da semana na coroa do Advento e rezar juntos antes do jantar.',
      'Montar o presépio aos poucos, deixando a manjedoura vazia até a noite de Natal.',
      'Fazer uma boa confissão antes do Natal.',
      'Separar roupas e brinquedos em bom estado para doar.',
      'Ler um trecho do profeta Isaías em voz alta, em família.',
      'Guardar um momento de silêncio no fim do dia, sem telas.',
    ],
  },
  natal: {
    texto:
      'O Tempo do Natal vai até o Batismo do Senhor. A alegria não acaba no dia 25: a Igreja celebra o mistério da Encarnação por vários dias, com o branco da festa.',
    sugestoes: [
      'Rezar diante do presépio antes de dormir.',
      'Visitar um parente idoso e levar algo da ceia.',
      'Cantar um hino de Natal em família.',
      'Ler devagar o capítulo 2 do Evangelho de São Lucas.',
    ],
  },
  comum: {
    texto:
      'O Tempo Comum é o mais longo do ano. Não tem nada de banal: é o tempo de seguir Jesus no dia a dia, acompanhando sua vida pública semana após semana. A cor é o verde da esperança.',
    sugestoes: [
      'Ler o Evangelho do dia antes de começar o trabalho.',
      'Rezar o Angelus ao meio-dia.',
      'Fazer um exame de consciência curto antes de dormir.',
      'Agradecer antes das refeições, mesmo fora de casa.',
      'Fazer uma visita ao Santíssimo numa Igreja no caminho.',
      'Rezar uma dezena do terço por alguém que está doente.',
      'Preparar-se para a Missa de domingo lendo as leituras com antecedência.',
    ],
  },
  quaresma: {
    texto:
      'Quarenta dias de caminho para a Páscoa, lembrando os quarenta dias de Jesus no deserto. A Igreja propõe três remédios: oração, jejum e esmola.',
    sugestoes: [
      'Rezar a Via-Sacra na sexta-feira.',
      'Abster-se de carne às sextas-feiras.',
      'Guardar o que se gastaria num pequeno luxo e doar.',
      'Fazer uma boa confissão antes da Páscoa.',
      'Trocar alguns minutos de tela por leitura espiritual.',
    ],
  },
  triduo: {
    texto:
      'O Tríduo Pascal é o coração do ano litúrgico: a Ceia, a Cruz e o sepulcro, até a Vigília da Ressurreição.',
    sugestoes: ['Participar das celebrações do Tríduo na paróquia.'],
  },
  pascoa: {
    texto:
      'Cinquenta dias de festa, como se fossem um só grande domingo. O círio pascal fica aceso perto do altar até Pentecostes.',
    sugestoes: [
      'Rezar o Regina Caeli no lugar do Angelus.',
      'Ler os Atos dos Apóstolos, um capítulo por dia.',
      'Começar o dia dizendo: Cristo ressuscitou, aleluia!',
      'Visitar alguém doente e levar a alegria da Páscoa.',
    ],
  },
}

export function seasonSuggestion(season: Season, dayOfMonth: number): string {
  const { sugestoes } = SEASON_TEXTS[season]
  return sugestoes[dayOfMonth % sugestoes.length]
}

export function seasonCard(season: Season, dayOfMonth: number): CardContent {
  return { texto: SEASON_TEXTS[season].texto, paraViverHoje: seasonSuggestion(season, dayOfMonth) }
}
