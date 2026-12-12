import { build, type DayContext, type Entry } from '../context'
import type { SundayCycle, WeekContext } from '../types'

const ASH_WEDNESDAY: Entry = {
  titulo: 'Lembra-te de que és pó',
  texto: [
    'A Quaresma começa com as cinzas. O sacerdote as impõe na cabeça dizendo uma de duas fórmulas: "Convertei-vos e crede no Evangelho" (Mc 1,15) ou a mais antiga, Memento, homo, quia pulvis es, et in pulverem reverteris, "Lembra-te, homem, de que és pó e ao pó hás de voltar" (Gn 3,19). As cinzas vêm dos ramos do Domingo de Ramos do ano anterior.',
    'O gesto nasceu da penitência pública da Igreja antiga: os pecadores graves recebiam cinza e cilício no começo da Quaresma e eram reconciliados na Quinta-feira Santa. Com o tempo, todos os fiéis passaram a pedir as cinzas, reconhecendo-se penitentes. A Missa estacional de Roma era em Santa Sabina, no monte Aventino, e ali o Papa ainda hoje costuma celebrar este dia.',
    'Hoje é dia de jejum e abstinência de carne. O jejum obriga dos 18 aos 59 anos completos: uma refeição normal e duas pequenas, sem comer entre elas. A abstinência obriga a partir dos 14 anos. A partir de hoje se calam o Glória e o Aleluia, que só voltarão na Vigília Pascal.',
  ],
  comoViver:
    'Receba as cinzas, guarde o jejum com simplicidade e escolha hoje, por escrito, um propósito concreto para os quarenta dias: uma oração, uma renúncia e uma esmola.',
}

const AFTER_ASHES: Entry = {
  titulo: 'Os primeiros passos do deserto',
  texto: [
    'Os dias entre a Quarta-feira de Cinzas e o primeiro domingo são como um pórtico. O Evangelho fala do caminho da cruz, do jejum verdadeiro e do chamado de Levi; Isaías lembra que o jejum que agrada a Deus é repartir o pão com o faminto (Is 58).',
    'A Quaresma tem quarenta dias como os quarenta dias de Jesus no deserto, os quarenta anos de Israel no êxodo e os quarenta dias de Moisés e Elias diante de Deus. Os domingos não contam como dias de jejum, porque todo domingo é uma pequena Páscoa. Toda sexta-feira é dia de penitência, e na Quaresma a tradição a guarda com a abstinência de carne.',
  ],
  comoViver: 'Hoje, cumpra o primeiro dia do seu propósito sem anunciá-lo a ninguém: "teu Pai, que vê no segredo, te recompensará" (Mt 6,6).',
}

interface LentWeek {
  readonly titulo: string
  readonly sentido: string
  readonly evangelho: Readonly<Record<SundayCycle, string>>
  readonly costume: string
  readonly comoViver: string
}

const WEEKS: Readonly<Record<number, LentWeek>> = {
  1: {
    titulo: 'Quarenta dias no deserto',
    sentido:
      'Todo primeiro domingo da Quaresma conta a tentação de Jesus no deserto. Ele vence o demônio com a palavra de Deus, e a Igreja entra com Ele nos quarenta dias. Neste domingo os catecúmenos que serão batizados na Páscoa costumam ser apresentados ao bispo, no rito da eleição.',
    evangelho: {
      A: 'No Ano A, lê-se Mt 4,1-11, com as três tentações e as três respostas tiradas da Escritura.',
      B: 'No Ano B, lê-se Mc 1,12-15, curto e intenso: Jesus estava entre as feras, e os anjos o serviam.',
      C: 'No Ano C, lê-se Lc 4,1-13, e o demônio se afasta "até o tempo oportuno".',
    },
    costume:
      'A Missa estacional antiga deste domingo era em São João de Latrão, a catedral do Papa. Na semana seguinte, o calendário antigo guardava as Têmporas da Quaresma, com jejum na quarta, na sexta e no sábado.',
    comoViver: 'Escolha um texto da Escritura para responder à sua tentação mais frequente e repita-o quando ela vier, como Jesus fez no deserto.',
  },
  2: {
    titulo: 'A Transfiguração no monte',
    sentido:
      'Todo segundo domingo da Quaresma conta a Transfiguração. Antes da cruz, Jesus deixa que Pedro, Tiago e João vejam a sua glória, para que não desanimem quando o virem humilhado. A Quaresma não é tristeza sem fim: ela caminha para a luz.',
    evangelho: {
      A: 'No Ano A, lê-se Mt 17,1-9: o rosto de Jesus brilha como o sol.',
      B: 'No Ano B, lê-se Mc 9,2-10: as vestes ficam brancas como nenhum lavadeiro da terra as poderia branquear.',
      C: 'No Ano C, lê-se Lc 9,28b-36: Moisés e Elias falam com Jesus sobre o êxodo que Ele ia cumprir em Jerusalém.',
    },
    costume:
      'A Missa estacional antiga era em Santa Maria in Domnica, no monte Célio. Dom Guéranger observa que a Igreja coloca a glória no meio do caminho penitencial para sustentar os que já começam a cansar.',
    comoViver: 'Reserve nesta semana dez minutos de silêncio diante do Santíssimo ou de um crucifixo, sem pedir nada, só para estar com Ele no monte.',
  },
  3: {
    titulo: 'A água viva',
    sentido:
      'Do terceiro ao quinto domingo, a liturgia acompanha de perto os catecúmenos. Nas paróquias onde há adultos preparando-se para o batismo, fazem-se os escrutínios, orações de libertação e iluminação, e usam-se sempre as leituras do Ano A, as grandes catequeses de São João.',
    evangelho: {
      A: 'No Ano A, lê-se Jo 4,5-42: a samaritana no poço, e a promessa de uma água que mata a sede para sempre.',
      B: 'No Ano B, lê-se Jo 2,13-25: Jesus expulsa os vendilhões e fala do templo do seu corpo.',
      C: 'No Ano C, lê-se Lc 13,1-9: a figueira estéril que recebe mais um ano de cuidado, se der fruto.',
    },
    costume:
      'A Missa estacional antiga deste domingo era em São Lourenço Fora dos Muros. É um bom momento para a confissão de Quaresma, sem esperar a Semana Santa, quando as filas ficam longas.',
    comoViver: 'Faça um exame de consciência cuidadoso e procure a confissão nesta semana.',
  },
  4: {
    titulo: 'Laetare: alegra-te, Jerusalém',
    sentido:
      'O quarto domingo se chama Laetare, pela antífona de entrada: Laetare, Ierusalem, "Alegra-te, Jerusalém, e exultai todos os que a amais" (Is 66,10). Passada a metade da Quaresma, a Igreja respira. O sacerdote pode usar paramentos cor-de-rosa, como no Gaudete do Advento.',
    evangelho: {
      A: 'No Ano A, lê-se Jo 9,1-41: o cego de nascença, que passa da escuridão à fé.',
      B: 'No Ano B, lê-se Jo 3,14-21: "Deus amou tanto o mundo que deu o seu Filho único".',
      C: 'No Ano C, lê-se Lc 15,1-3.11-32: a parábola do filho pródigo e do pai que corre ao seu encontro.',
    },
    costume:
      'A Missa estacional antiga era em Santa Cruz em Jerusalém, a basílica que guarda relíquias da Paixão. Era neste domingo que o Papa tradicionalmente benzia a Rosa de Ouro, enviada depois a um soberano ou santuário como sinal de honra.',
    comoViver: 'Dê a si mesmo um descanso honesto neste domingo, sem abandonar o propósito, e leia em voz alta a parábola do filho pródigo pensando na sua própria volta.',
  },
  5: {
    titulo: 'Chegou a hora',
    sentido:
      'No calendário antigo, este era o Domingo da Paixão, e começava o Tempo da Paixão: duas semanas em que a Igreja olha diretamente para a cruz. O Missal atual permite conservar o costume de velar as cruzes e as imagens com pano roxo a partir deste domingo; as cruzes ficam cobertas até a Sexta-feira Santa, e as imagens até a Vigília Pascal.',
    evangelho: {
      A: 'No Ano A, lê-se Jo 11,1-45: a ressurreição de Lázaro, "Eu sou a ressurreição e a vida".',
      B: 'No Ano B, lê-se Jo 12,20-33: "Se o grão de trigo não morrer, fica só".',
      C: 'No Ano C, lê-se Jo 8,1-11: a mulher surpreendida em adultério e o "vai e não peques mais".',
    },
    costume:
      'A Missa estacional antiga deste domingo era em São Pedro. O véu sobre as imagens é um jejum dos olhos: tira-se o que consola para que o coração se fixe no essencial.',
    comoViver: 'Cubra com um pano roxo o crucifixo ou as imagens da casa até a Sexta-feira Santa, e reze uma Via-Sacra nesta sexta-feira.',
  },
}

const PALM_SUNDAY_GOSPEL: Readonly<Record<SundayCycle, string>> = {
  A: 'No Ano A, a Paixão é lida segundo São Mateus',
  B: 'No Ano B, a Paixão é lida segundo São Marcos',
  C: 'No Ano C, a Paixão é lida segundo São Lucas',
}

function palmSunday(ctx: DayContext): Entry {
  return {
    titulo: 'Domingo de Ramos e da Paixão',
    texto: [
      'A Semana Santa começa com dois movimentos opostos. Primeiro, a bênção dos ramos e a procissão, lembrando a entrada de Jesus em Jerusalém entre aclamações: Hosanna filio David, "Hosana ao Filho de Davi". Depois, na Missa, a leitura longa da Paixão, em que a mesma multidão grita "crucifica-o".',
      `${PALM_SUNDAY_GOSPEL[ctx.cycle]}, proclamada muitas vezes a várias vozes; todos se ajoelham em silêncio no momento em que o Senhor entrega o espírito. A cor é o vermelho, e a Missa estacional antiga era em São João de Latrão.`,
    ],
    comoViver: 'Leve para casa o ramo bento e coloque-o atrás do crucifixo; ele ficará ali até virar cinza na próxima Quaresma.',
  }
}

const HOLY_WEEKDAYS: Readonly<Record<number, Entry>> = {
  1: {
    titulo: 'Segunda-feira Santa: o perfume de Betânia',
    texto: [
      'O Evangelho de hoje (Jo 12,1-11) leva a Betânia, seis dias antes da Páscoa. Maria, irmã de Lázaro, unge os pés de Jesus com um perfume caríssimo, e a casa se enche do aroma. Judas reclama do desperdício; Jesus diz que ela guardou o perfume para o dia da sua sepultura.',
      'Começa a semana maior do ano. Nos três primeiros dias da Semana Santa a liturgia ainda é a da Quaresma, mas tudo já se volta para o Tríduo. A Missa estacional antiga desta segunda era em Santa Praxedes.',
    ],
    comoViver: 'Ofereça hoje a Jesus algo que lhe custe, como Maria de Betânia: um tempo maior de oração, uma reconciliação adiada, um gesto de generosidade.',
  },
  2: {
    titulo: 'Terça-feira Santa: um de vós me trairá',
    texto: [
      'O Evangelho de hoje (Jo 13,21-33.36-38) já está na mesa da Última Ceia. Jesus anuncia a traição de Judas e a negação de Pedro. "Era noite", anota São João quando Judas sai.',
      'Em muitas dioceses a Missa do Crisma, em que o bispo abençoa os santos óleos e os padres renovam suas promessas, é celebrada num destes dias, para que o clero possa estar com o povo na Quinta-feira Santa. A Missa estacional antiga desta terça era em Santa Prisca.',
    ],
    comoViver: 'Reze hoje pelos sacerdotes da sua paróquia e pela sua própria fidelidade, pedindo a graça de não negar o Senhor nas pequenas coisas.',
  },
  3: {
    titulo: 'Quarta-feira Santa: as trinta moedas',
    texto: [
      'Hoje o Evangelho (Mt 26,14-25) conta o acordo de Judas com os sumos sacerdotes por trinta moedas de prata. Por isso o dia é chamado, em alguns lugares, de Quarta-feira de Trevas ou Quarta-feira da Traição.',
      'Na tradição, ao entardecer de hoje se cantava o Ofício de Trevas, as Matinas e Laudes da Quinta-feira Santa antecipadas: num candelabro triangular de quinze velas, apagava-se uma a cada salmo, até restar uma só, escondida atrás do altar. No fim, um estrondo lembrava o terremoto da morte de Cristo. A Missa estacional antiga era em Santa Maria Maior.',
    ],
    comoViver: 'Prepare a casa para o Tríduo: deixe compras e tarefas resolvidas hoje, para que os três dias santos fiquem livres para a oração e para as celebrações.',
  },
}

function holyWeek(ctx: DayContext): Entry {
  if (ctx.isSunday) return palmSunday(ctx)
  return (
    HOLY_WEEKDAYS[ctx.dow] ?? {
      titulo: 'Semana Santa',
      texto: [HOLY_WEEKDAYS[1].texto[1]],
      comoViver: HOLY_WEEKDAYS[3].comoViver,
    }
  )
}

function lentWeek(ctx: DayContext): Entry {
  const w = WEEKS[Math.min(Math.max(ctx.week, 1), 5)]
  return {
    titulo: w.titulo,
    texto: [w.sentido, `${w.evangelho[ctx.cycle]} ${w.costume}`],
    comoViver: w.comoViver,
  }
}

function semanaLabel(week: number): string {
  if (week === 0) return 'Início da Quaresma'
  if (week >= 6) return 'Semana Santa'
  return `${week}ª semana da Quaresma`
}

export function lentContext(ctx: DayContext): WeekContext {
  const semana = semanaLabel(ctx.week)
  if (ctx.week === 0) return build(ctx, semana, ctx.dow === 3 ? ASH_WEDNESDAY : AFTER_ASHES)
  if (ctx.week >= 6) return build(ctx, semana, holyWeek(ctx))
  return build(ctx, semana, lentWeek(ctx))
}
