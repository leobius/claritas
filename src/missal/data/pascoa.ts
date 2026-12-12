import { build, type DayContext, type Entry } from '../context'
import type { SundayCycle, WeekContext } from '../types'

const EASTER_SUNDAY: Entry = {
  titulo: 'Cristo ressuscitou, aleluia',
  texto: [
    'Este é o dia que o Senhor fez: Haec dies quam fecit Dominus, exsultemus et laetemur in ea (Sl 118,24). A Páscoa é a festa das festas, o centro de todo o ano litúrgico; cada domingo do ano é um eco dela. Hoje o Evangelho leva ao sepulcro vazio, com Maria Madalena, Pedro e o discípulo amado (Jo 20,1-9).',
    'Depois da segunda leitura canta-se a sequência Victimae paschali laudes, do século XI: "À vítima pascal ofereçam os cristãos sacrifícios de louvor". Na despedida, o diácono acrescenta dois aleluias, e o povo responde também com dois. A Missa estacional antiga era em Santa Maria Maior. Os cristãos do Oriente se saúdam até hoje dizendo "Cristo ressuscitou!", e respondem "Verdadeiramente ressuscitou!".',
  ],
  comoViver: 'Faça da refeição de hoje uma festa, com a mesa mais bonita do ano, e saúde a família com a antiga saudação pascal.',
}

const OCTAVE: Entry = {
  titulo: 'A Oitava da Páscoa: um único grande dia',
  texto: [
    'Os oito dias que vão da Páscoa ao domingo seguinte são celebrados como se fossem um só dia. Todos têm categoria de solenidade e cantam o Glória, a sequência pascal pode ser repetida, e em todos a despedida tem o duplo aleluia. Os Evangelhos contam, um por dia, as aparições do Ressuscitado.',
    'Na Igreja antiga os recém-batizados da Vigília vinham à Missa a cada dia desta semana vestidos com a túnica branca que receberam no batismo, e só a depunham no sábado, chamado por isso sábado in albis. Os Atos dos Apóstolos começam a ser lidos e acompanharão toda a Páscoa.',
  ],
  comoViver: 'Reze nesta semana a Regina Caeli ao meio-dia no lugar do Angelus, como a Igreja faz em todo o Tempo Pascal, e leia um capítulo por dia dos Atos dos Apóstolos.',
}

const DIVINE_MERCY: Entry = {
  titulo: 'Domingo in albis, da Divina Misericórdia',
  texto: [
    'O oitavo dia da Páscoa fecha a Oitava. Em todos os anos se lê Jo 20,19-31: Jesus aparece aos discípulos, sopra sobre eles o Espírito para perdoar os pecados e, oito dias depois, mostra as chagas a Tomé, que confessa: "Meu Senhor e meu Deus!".',
    'A antífona de entrada tradicional começa com Quasimodo geniti infantes, "Como crianças recém-nascidas, desejai o leite espiritual" (1Pd 2,2), e por isso o domingo foi chamado também de Quasimodo. São João Paulo II o declarou, no ano 2000, Domingo da Divina Misericórdia, acolhendo a devoção difundida por Santa Faustina Kowalska.',
  ],
  comoViver: 'Reze hoje o Terço da Misericórdia às três da tarde e, se puder, confesse-se perto desta data, repetindo diante do Santíssimo: "Jesus, eu confio em vós".',
}

const THOMAS =
  'O domingo que abriu esta semana leu, como em todos os anos, o encontro de Tomé com o Ressuscitado (Jo 20,19-31): "Felizes os que creram sem ter visto".'

interface EasterWeek {
  readonly titulo: string
  readonly evangelho: Readonly<Record<SundayCycle, string>>
  readonly sentido: string
  readonly comoViver: string
}

const WEEKS: Readonly<Record<number, EasterWeek>> = {
  2: {
    titulo: 'A paz esteja convosco',
    evangelho: { A: THOMAS, B: THOMAS, C: THOMAS },
    sentido:
      'Nos dias de semana, o Evangelho entra no diálogo de Jesus com Nicodemos sobre o novo nascimento da água e do Espírito, e os Atos mostram a primeira comunidade, que tinha um só coração e uma só alma. A Páscoa dura cinquenta dias, e a Igreja os vive como um longo domingo.',
    comoViver: 'Faça memória do seu batismo nesta semana: benza-se com água benta ao sair de casa, pensando que é para essa vida nova que você foi chamado.',
  },
  3: {
    titulo: 'Reconheceram-no ao partir o pão',
    evangelho: {
      A: 'No Ano A, o domingo lê os discípulos de Emaús (Lc 24,13-35), que reconhecem o Senhor ao partir o pão.',
      B: 'No Ano B, o domingo lê Lc 24,35-48: Jesus come diante dos discípulos e lhes abre o entendimento das Escrituras.',
      C: 'No Ano C, o domingo lê Jo 21,1-19: a pesca no lago de Tiberíades e a pergunta três vezes repetida a Pedro, "tu me amas?".',
    },
    sentido:
      'Nos dias de semana começa o discurso do Pão da Vida (Jo 6), lido quase inteiro nestas semanas. Pio Parsch gostava de mostrar como o Tempo Pascal é uma longa mistagogia: a Igreja explica aos recém-batizados os mistérios que eles acabaram de receber.',
    comoViver: 'Chegue à Missa do domingo alguns minutos antes e peça, como os discípulos de Emaús, "fica conosco, Senhor".',
  },
  4: {
    titulo: 'O Bom Pastor',
    evangelho: {
      A: 'No Ano A, o domingo lê Jo 10,1-10: Jesus é a porta das ovelhas e veio para que tenham vida em abundância.',
      B: 'No Ano B, o domingo lê Jo 10,11-18: o Bom Pastor dá a vida pelas ovelhas.',
      C: 'No Ano C, o domingo lê Jo 10,27-30: as minhas ovelhas escutam a minha voz, e ninguém as arrancará da minha mão.',
    },
    sentido:
      'O quarto domingo da Páscoa é o Domingo do Bom Pastor, e nele a Igreja celebra o Dia Mundial de Oração pelas Vocações. No calendário antigo, o Bom Pastor era lido no segundo domingo depois da Páscoa.',
    comoViver: 'Reze nesta semana pelo seu pároco pelo nome e por uma vocação sacerdotal ou religiosa que você conheça.',
  },
  5: {
    titulo: 'Eu sou o caminho, a verdade e a vida',
    evangelho: {
      A: 'No Ano A, o domingo lê Jo 14,1-12: "Na casa de meu Pai há muitas moradas".',
      B: 'No Ano B, o domingo lê Jo 15,1-8: "Eu sou a videira, vós sois os ramos".',
      C: 'No Ano C, o domingo lê Jo 13,31-35: o mandamento novo, "amai-vos uns aos outros como eu vos amei".',
    },
    sentido:
      'As últimas semanas da Páscoa leem os discursos de Jesus na Última Ceia. Eles foram ditos antes da Paixão, mas a Igreja os relê depois da Ressurreição, quando se entende o que querem dizer: Jesus vai ao Pai e não nos deixa órfãos.',
    comoViver: 'Leia, um pouco por dia, os capítulos 14 a 17 de São João, que são o coração dos discursos da Ceia.',
  },
  6: {
    titulo: 'Pedi e recebereis',
    evangelho: {
      A: 'No Ano A, o domingo lê Jo 14,15-21: Jesus promete outro Paráclito, o Espírito da verdade.',
      B: 'No Ano B, o domingo lê Jo 15,9-17: "Já não vos chamo servos, mas amigos".',
      C: 'No Ano C, o domingo lê Jo 14,23-29: "Deixo-vos a paz, a minha paz vos dou".',
    },
    sentido:
      'Tradicionalmente, a segunda, a terça e a quarta-feira desta semana eram os dias de Rogações: procissões pelos campos cantando a Ladainha de Todos os Santos, pedindo a bênção de Deus sobre as colheitas e a proteção contra as calamidades. A quinta-feira, quarenta dias depois da Páscoa, é a data tradicional da Ascensão; no Brasil a solenidade é transferida para o domingo seguinte.',
    comoViver: 'Reze nesta semana a Ladainha de Todos os Santos pelos frutos do seu trabalho e pelos que trabalham a terra.',
  },
  7: {
    titulo: 'Subiu aos céus',
    evangelho: {
      A: 'No Ano A, o Evangelho da Ascensão é Mt 28,16-20: "Eu estarei convosco todos os dias, até o fim do mundo".',
      B: 'No Ano B, o Evangelho da Ascensão é Mc 16,15-20: "Ide pelo mundo inteiro e anunciai o Evangelho".',
      C: 'No Ano C, o Evangelho da Ascensão é Lc 24,46-53: Jesus os abençoa e é levado ao céu.',
    },
    sentido:
      'No Brasil, a Ascensão do Senhor é celebrada neste domingo. Cristo não se afasta: entra com a nossa humanidade na glória do Pai e nos precede lá (Catecismo, 665-667). Entre a Ascensão e Pentecostes, os apóstolos perseveravam em oração com Maria (At 1,14): é a primeira novena da história da Igreja, e a tradição a repete todos os anos pedindo o Espírito Santo. No rito antigo, o círio pascal era apagado depois do Evangelho da Ascensão; hoje ele permanece aceso até Pentecostes.',
    comoViver: 'Faça a novena do Espírito Santo, rezando a cada dia o Veni Creator Spiritus ou o Veni Sancte Spiritus e pedindo um dos sete dons.',
  },
}

const PENTECOST: Entry = {
  titulo: 'Pentecostes: vem, Espírito Santo',
  texto: [
    'Cinquenta dias depois da Páscoa, o Espírito Santo desce sobre os apóstolos reunidos com Maria, em línguas de fogo (At 2,1-11). Nasce a Igreja missionária, que fala a todos os povos. A cor é o vermelho, e antes do Evangelho canta-se a sequência Veni, Sancte Spiritus, "Vinde, Espírito Santo", atribuída a Estêvão Langton, do século XIII, chamada sequência de ouro.',
    'Com Pentecostes termina o Tempo Pascal: o círio é levado ao batistério, onde será aceso nos batismos e nas exéquias, e a despedida tem pela última vez o duplo aleluia. No calendário antigo, Pentecostes tinha uma oitava própria, com as Têmporas de verão, até a reforma de 1969.',
  ],
  comoViver: 'Reze hoje o Veni Creator Spiritus pedindo os sete dons, e escolha o dom de que você mais precisa para pedi-lo durante o ano.',
}

function weekEntry(ctx: DayContext): Entry {
  const w = WEEKS[Math.min(Math.max(ctx.week, 2), 7)]
  return {
    titulo: w.titulo,
    texto: [w.evangelho[ctx.cycle], w.sentido],
    comoViver: w.comoViver,
  }
}

function semanaLabel(week: number): string {
  if (week <= 1) return 'Oitava da Páscoa'
  if (week >= 8) return 'Pentecostes'
  return `${week}ª semana da Páscoa`
}

function entryFor(ctx: DayContext): Entry {
  if (ctx.fromEaster === 0) return EASTER_SUNDAY
  if (ctx.fromEaster < 7) return OCTAVE
  if (ctx.fromEaster === 7) return DIVINE_MERCY
  if (ctx.fromEaster >= 49) return PENTECOST
  return weekEntry(ctx)
}

export function easterContext(ctx: DayContext): WeekContext {
  return build(ctx, semanaLabel(ctx.week), entryFor(ctx))
}
