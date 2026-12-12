import { addDays, daysBetween, utc, weekday } from '../../liturgy/dates'
import { build, type DayContext, type Entry } from '../context'
import type { SundayCycle, WeekContext } from '../types'
import { evangelistaOf, sundayGospelOf } from './evangelhos-comum'
import { MONTHS, ORDINARY_TIME, THEMES, type Theme } from './temas-comum'

function weekdayGospel(week: number): string {
  if (week <= 9) return 'São Marcos'
  if (week <= 21) return 'São Mateus'
  return 'São Lucas'
}

function weekdayNote(ctx: DayContext): string {
  const ano = ctx.weekdayCycle === 'I' ? 'ímpar (ano I)' : 'par (ano II)'
  const psalter = ((ctx.week - 1) % 4) + 1
  return `Nos dias de semana, a primeira leitura segue o ciclo do ano ${ano} e o Evangelho lê ${weekdayGospel(ctx.week)} de forma contínua. Na Liturgia das Horas, reza-se a ${psalter}ª semana do saltério.`
}

const OCTAVE_OF_PENTECOST: Entry = {
  titulo: 'O Espírito na vida de todos os dias',
  texto: [
    'Passado Pentecostes, o verde volta ao altar e o Tempo Comum recomeça do ponto em que tinha parado antes da Quaresma. A Igreja, cheia do Espírito, retoma o caminho ordinário: o fogo de Pentecostes deve arder agora nas semanas comuns.',
    'Na segunda-feira depois de Pentecostes se celebra a Bem-aventurada Virgem Maria, Mãe da Igreja, memória instituída pelo papa Francisco em 2018: a mesma Maria que rezava com os apóstolos no Cenáculo acompanha a Igreja que acaba de nascer. No calendário antigo, esta semana era ainda a oitava de Pentecostes, com as Têmporas de verão na quarta, na sexta e no sábado.',
  ],
  comoViver: 'Continue rezando o Veni Creator nesta semana, pedindo ao Espírito Santo que ilumine o trabalho e as decisões de cada dia.',
}

const TRINITY_GOSPEL: Readonly<Record<SundayCycle, string>> = {
  A: 'No Ano A, o Evangelho é Jo 3,16-18: Deus amou tanto o mundo que deu o seu Filho único.',
  B: 'No Ano B, o Evangelho é Mt 28,16-20: batizai em nome do Pai e do Filho e do Espírito Santo.',
  C: 'No Ano C, o Evangelho é Jo 16,12-15: o Espírito da verdade vos conduzirá à verdade plena.',
}

function trinityWeek(ctx: DayContext): Entry {
  return {
    titulo: ctx.fromPentecost === 7 ? 'A Santíssima Trindade' : 'O Corpo e o Sangue do Senhor',
    texto: [
      `No domingo depois de Pentecostes a Igreja celebra a Santíssima Trindade, o mistério central da fé: um só Deus em três Pessoas (Catecismo, 234). ${TRINITY_GOSPEL[ctx.cycle]} Toda oração da liturgia termina dirigida ao Pai, pelo Filho, no Espírito Santo.`,
      'Na quinta-feira seguinte vem a solenidade do Santíssimo Corpo e Sangue de Cristo, Corpus Christi. Ela nasceu das visões de Santa Juliana de Cornillon, em Liège, e foi estendida a toda a Igreja pelo papa Urbano IV em 1264. Santo Tomás de Aquino compôs o seu ofício, com o Pange lingua e a sequência Lauda Sion. Depois da Missa, o Santíssimo sai em procissão pelas ruas, e em muitas cidades brasileiras o caminho é coberto de tapetes coloridos feitos pelo povo na madrugada.',
    ],
    comoViver: 'Participe da procissão de Corpus Christi e, se puder, ajude a montar um tapete; ao passar o Santíssimo, ajoelhe-se.',
  }
}

const SACRED_HEART =
  'Na sexta-feira desta semana a Igreja celebra o Sagrado Coração de Jesus, e no sábado o Imaculado Coração de Maria. A devoção ganhou forma com as aparições a Santa Margarida Maria Alacoque, em Paray-le-Monial, a partir de 1673, e a festa foi estendida a toda a Igreja por Pio IX em 1856. Da mesma fonte vem o costume das nove primeiras sextas-feiras do mês, com confissão e comunhão.'

function septuagesima(ctx: DayContext): Theme {
  const names = ['Septuagésima', 'Sexagésima', 'Quinquagésima']
  const index = Math.min(Math.max(Math.floor((ctx.fromEaster + 63) / 7), 0), 2)
  return {
    texto: `No calendário antigo, que se conserva na Missa tridentina, esta seria a semana da ${names[index]}. Os três domingos antes da Quaresma (Septuagésima, Sexagésima e Quinquagésima, contando de modo aproximado os dias até a Páscoa) formavam uma pré-Quaresma: o roxo voltava, o Glória e o Aleluia se calavam. Na Idade Média havia o costume de "sepultar" o Aleluia no sábado antes da Septuagésima, com um canto de despedida. No calendário atual estas semanas são Tempo Comum, mas a lembrança ajuda a preparar a Quaresma que se aproxima.`,
    comoViver:
      'Pense desde já no seu propósito de Quaresma e, se o Carnaval estiver perto, reserve parte desses dias para um retiro, uma peregrinação ou simplesmente mais silêncio.',
  }
}

const EMBER_SEPTEMBER: Theme = {
  texto:
    'Historicamente, nesta semana seguinte à Exaltação da Santa Cruz (14 de setembro), a Igreja guardava as Têmporas de setembro: quarta, sexta e sábado de jejum, oração e ação de graças pelas colheitas, e dias tradicionais de ordenações. As Têmporas marcavam as quatro estações do ano. Hoje não são obrigatórias no calendário geral, mas o costume de jejuar nestes três dias continua vivo entre muitos fiéis.',
  comoViver: 'Guarde nesta quarta, sexta e sábado um jejum leve, agradecendo pelos frutos do ano e rezando pelos sacerdotes.',
}

const CANDLEMAS: Theme = {
  texto:
    'Nesta semana, no dia 2 de fevereiro, a Igreja celebra a Apresentação do Senhor no Templo, quarenta dias depois do Natal. O velho Simeão toma o Menino nos braços e o chama de "luz para iluminar as nações" (Lc 2,32). Por isso se benzem as velas antes da Missa, e a festa ganhou o nome popular de Candelária ou Nossa Senhora das Candeias. É também o Dia da Vida Consagrada.',
  comoViver: 'Leve uma vela para ser benzida na festa da Apresentação e acenda-a em casa nos momentos de oração, de tempestade ou de doença.',
}

const LAST_THINGS: Theme = {
  texto:
    'As últimas semanas do ano litúrgico falam dos novíssimos, as realidades últimas: a morte, o juízo, o inferno e o paraíso. As leituras anunciam o fim dos tempos e a volta de Cristo, e assim o fim do ano se encontra com o começo do Advento, que fala da mesma vinda. Não é uma mensagem de medo, mas de esperança: a história tem um sentido e um Senhor.',
  comoViver: 'Medite nesta semana sobre a própria morte com serenidade, como recomendam os santos, e pergunte o que você gostaria de ter feito quando chegar a hora.',
}

const CHRIST_THE_KING: Theme = {
  texto:
    'O último domingo do ano litúrgico é a solenidade de Nosso Senhor Jesus Cristo, Rei do Universo. Pio XI a instituiu em 1925, com a encíclica Quas primas, diante de um mundo que tentava organizar a vida sem Deus; até 1969 ela se celebrava no último domingo de outubro. O ano termina como começou, olhando para o Cristo que vem, e nos dias de semana as leituras de Daniel e do Apocalipse descrevem o fim da história. No sábado à noite, com as primeiras Vésperas, já começa o Advento.',
  comoViver: 'Faça nesta semana um ato de consagração a Cristo Rei, em família, entronizando uma imagem do Sagrado Coração ou do Cristo crucificado num lugar de honra da casa.',
}

function containsDate(ctx: DayContext, target: Date): boolean {
  const sunday = addDays(ctx.day.date, -ctx.dow)
  const offset = daysBetween(sunday, target)
  return offset >= 0 && offset <= 6
}

function emberWednesday(year: number): Date {
  const cross = utc(year, 9, 14)
  return addDays(cross, ((3 - weekday(cross) + 7) % 7) || 7)
}

function isSeptuagesima(ctx: DayContext): boolean {
  return ctx.fromEaster >= -63 && ctx.day.date.getTime() < ctx.anchors.ashWednesday.getTime()
}

function themeFor(ctx: DayContext): Theme {
  if (ctx.week >= 34) return CHRIST_THE_KING
  if (ctx.week >= 32) return LAST_THINGS
  if (ctx.week === 1) return ORDINARY_TIME
  if (containsDate(ctx, utc(ctx.anchors.year, 2, 2))) return CANDLEMAS
  if (isSeptuagesima(ctx)) return septuagesima(ctx)
  if (containsDate(ctx, emberWednesday(ctx.anchors.year))) return EMBER_SEPTEMBER
  const month = MONTHS[ctx.month]
  if (month && ctx.week % 2 === 0) return month
  return THEMES[ctx.week % THEMES.length]
}

function sundayParagraph(ctx: DayContext): string {
  if (ctx.week === 1) {
    return 'A primeira semana do Tempo Comum começa logo depois da festa do Batismo do Senhor, que ocupou o seu domingo: Jesus sai do Jordão e começa a vida pública, e as leituras dos dias de semana contam os seus primeiros passos na Galileia.'
  }
  const g = sundayGospelOf(ctx.cycle, ctx.week)
  const base = `No Ano ${ctx.cycle}, o Evangelho do domingo desta semana é ${g.ref}: ${g.frase}.`
  const johnSix =
    ctx.cycle === 'B' && ctx.week >= 17 && ctx.week <= 21
      ? ' Entre o 17º e o 21º domingo, o Ano B interrompe Marcos para ler, em cinco domingos seguidos, o capítulo 6 de São João, o discurso do Pão da Vida.'
      : ` ${evangelistaOf(ctx.cycle, ctx.week)}`
  const feast = ctx.day.celebration
  const replaced =
    ctx.isSunday && feast && feast.id !== 'cristo-rei' && (feast.rank === 'solenidade' || (feast.rank === 'festa' && feast.kind === 'senhor'))
      ? ` Hoje, porém, o domingo cede lugar à celebração de ${feast.name}, com leituras próprias.`
      : ''
  return `${base}${johnSix}${replaced}`
}

function ordinaryWeek(ctx: DayContext): Entry {
  const theme = themeFor(ctx)
  const g = sundayGospelOf(ctx.cycle, ctx.week)
  const sacredHeart = ctx.fromPentecost >= 14 && ctx.fromPentecost <= 20
  return {
    titulo: g.titulo,
    texto: [sundayParagraph(ctx), sacredHeart ? SACRED_HEART : theme.texto, weekdayNote(ctx)],
    comoViver: sacredHeart
      ? 'Na sexta-feira do Sagrado Coração, faça um ato de reparação e comece, se ainda não fez, a devoção das nove primeiras sextas-feiras.'
      : theme.comoViver,
  }
}

function entryFor(ctx: DayContext): Entry {
  if (ctx.fromPentecost >= 1 && ctx.fromPentecost <= 6) return OCTAVE_OF_PENTECOST
  if (ctx.fromPentecost >= 7 && ctx.fromPentecost <= 13) return trinityWeek(ctx)
  return ordinaryWeek(ctx)
}

export function ordinaryContext(ctx: DayContext): WeekContext {
  return build(ctx, `${ctx.week}ª semana do Tempo Comum`, entryFor(ctx))
}
