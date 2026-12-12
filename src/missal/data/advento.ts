import { build, type DayContext, type Entry } from '../context'
import type { SundayCycle, WeekContext } from '../types'

interface AdventWeek {
  readonly titulo: string
  readonly sentido: string
  readonly evangelho: Readonly<Record<SundayCycle, string>>
  readonly costume: string
  readonly comoViver: string
}

const WEEKS: Readonly<Record<number, AdventWeek>> = {
  1: {
    titulo: 'Vigiai, porque não sabeis o dia',
    sentido:
      'Com o primeiro domingo do Advento começa um novo ano litúrgico. A palavra vem do latim adventus, vinda, e a Igreja espera duas vindas ao mesmo tempo: a que já aconteceu em Belém e a que acontecerá no fim dos tempos, quando Cristo voltar em glória (Catecismo, 524). Por isso as primeiras semanas falam menos do presépio e mais da vigilância.',
    evangelho: {
      A: 'No Ano A, o Evangelho do domingo é Mt 24,37-44: como nos dias de Noé, o Filho do Homem virá quando menos se espera.',
      B: 'No Ano B, o Evangelho do domingo é Mc 13,33-37: o dono da casa partiu e deixou cada servo com sua tarefa; vigiai, porque não sabeis quando ele volta.',
      C: 'No Ano C, o Evangelho do domingo é Lc 21,25-28.34-36: quando virdes os sinais, levantai a cabeça, porque a vossa libertação está próxima.',
    },
    costume:
      'O roxo marca a espera, e o Glória se cala nos domingos para voltar inteiro na noite de Natal. Dom Guéranger via no Advento a imagem dos longos séculos em que os patriarcas e profetas esperaram o Messias. Na antiga liturgia de Roma, a Missa deste domingo era celebrada em Santa Maria Maior, a basílica do presépio. A coroa do Advento, costume de origem alemã hoje comum nas casas católicas, acende a primeira das quatro velas.',
    comoViver:
      'Arme uma coroa simples na mesa da casa e acenda a primeira vela antes do jantar, rezando juntos um Pai-Nosso e pedindo um coração acordado para esperar o Senhor.',
  },
  2: {
    titulo: 'Preparai o caminho do Senhor',
    sentido:
      'A segunda semana entrega a palavra a João Batista, a voz que clama no deserto. Nos dias de semana, o profeta Isaías domina as leituras: a terra árida que floresce, o lobo e o cordeiro juntos, o consolo prometido a Jerusalém. A espera ganha agora um nome concreto, a conversão.',
    evangelho: {
      A: 'No Ano A, o domingo lê Mt 3,1-12: João no deserto, vestido de pelos de camelo, chamando à penitência.',
      B: 'No Ano B, o domingo lê Mc 1,1-8, o próprio começo do Evangelho de Marcos: João anuncia alguém mais forte que ele.',
      C: 'No Ano C, o domingo lê Lc 3,1-6: Lucas data com cuidado o momento em que a palavra de Deus veio sobre João, e todo homem verá a salvação de Deus.',
    },
    costume:
      'É tradicional, nesta altura do Advento, buscar a confissão antes do Natal, para chegar à manjedoura de alma limpa. Em muitos lugares se conservam as Missas Rorate, celebradas ao amanhecer à luz de velas em honra de Nossa Senhora, cujo nome vem da antífona de entrada: Rorate, caeli, desuper, et nubes pluant iustum, "Céus, derramai lá do alto o orvalho, e as nuvens chovam o Justo" (Is 45,8).',
    comoViver:
      'Marque nesta semana o dia da sua confissão de Natal e acenda a segunda vela da coroa lendo em voz alta um trecho de Isaías 40.',
  },
  3: {
    titulo: 'Gaudete: alegrai-vos sempre no Senhor',
    sentido:
      'O terceiro domingo do Advento se chama Gaudete, pela primeira palavra da antífona de entrada: Gaudete in Domino semper, "Alegrai-vos sempre no Senhor; de novo eu vos digo, alegrai-vos: o Senhor está perto" (Fl 4,4-5). No meio da penitência, a Igreja deixa escapar a alegria de quem já vê a luz chegando.',
    evangelho: {
      A: 'No Ano A, o domingo lê Mt 11,2-11: da prisão, João manda perguntar a Jesus se é ele quem há de vir.',
      B: 'No Ano B, o domingo lê Jo 1,6-8.19-28: João não era a luz, mas veio para dar testemunho da luz.',
      C: 'No Ano C, o domingo lê Lc 3,10-18: as multidões perguntam a João "que devemos fazer?", e ele responde com coisas simples e concretas.',
    },
    costume:
      'Neste domingo o sacerdote pode usar paramentos cor-de-rosa, e na coroa se acende a vela rosa. A Missa estacional antiga era em São Pedro, no Vaticano. Na semana do Gaudete o calendário antigo guardava as Têmporas de dezembro, quarta, sexta e sábado de jejum e oração pelas ordenações e pelas estações do ano; a Missa da quarta-feira, a Missa Aurea, lia o anúncio do anjo a Maria.',
    comoViver:
      'Acenda a vela rosa e faça uma alegria pequena e silenciosa por alguém: uma visita, uma ligação, um bilhete. A alegria cristã do Advento é sóbria, mas é real.',
  },
  4: {
    titulo: 'Eis que a Virgem conceberá',
    sentido:
      'A última semana do Advento é a mais curta e a mais próxima. A Igreja olha agora para Maria e José, que esperaram o Menino como ninguém esperou. Os textos deixam de falar do fim dos tempos e se voltam inteiramente para Belém.',
    evangelho: {
      A: 'No Ano A, o domingo lê Mt 1,18-24: o anjo fala a José em sonho, e ele recebe Maria em sua casa.',
      B: 'No Ano B, o domingo lê Lc 1,26-38: a Anunciação, e o sim de Maria.',
      C: 'No Ano C, o domingo lê Lc 1,39-45: a Visitação, quando João estremece no ventre de Isabel.',
    },
    costume:
      'A Missa estacional antiga deste domingo era na Basílica dos Santos Apóstolos. A quarta vela da coroa completa o círculo, e em muitas casas o presépio é montado nestes dias, com a manjedoura ainda vazia até a noite de Natal.',
    comoViver:
      'Monte o presépio com calma, deixando a manjedoura vazia, e reze o Angelus ao meio-dia lembrando que Maria, nestes dias, estava a caminho de Belém.',
  },
}

interface Antiphon {
  readonly nome: string
  readonly latim: string
  readonly portugues: string
  readonly sentido: string
}

const O_ANTIPHONS: Readonly<Record<number, Antiphon>> = {
  17: {
    nome: 'O Sapientia',
    latim:
      'O Sapientia, quae ex ore Altissimi prodiisti, attingens a fine usque ad finem, fortiter suaviterque disponens omnia: veni ad docendum nos viam prudentiae.',
    portugues:
      'Ó Sabedoria, que saístes da boca do Altíssimo, atingindo de um extremo ao outro e dispondo tudo com força e suavidade: vinde ensinar-nos o caminho da prudência.',
    sentido: 'Cristo é chamado com o nome da Sabedoria eterna dos livros sapienciais, o Verbo por quem tudo foi feito.',
  },
  18: {
    nome: 'O Adonai',
    latim:
      'O Adonai, et Dux domus Israel, qui Moysi in igne flammae rubi apparuisti, et ei in Sina legem dedisti: veni ad redimendum nos in brachio extento.',
    portugues:
      'Ó Senhor, guia da casa de Israel, que aparecestes a Moisés na chama da sarça ardente e lhe destes a lei no Sinai: vinde resgatar-nos com o braço estendido.',
    sentido: 'Adonai é o título com que Israel pronunciava o nome santo de Deus; a antífona lembra a sarça e o Sinai.',
  },
  19: {
    nome: 'O Radix Iesse',
    latim:
      'O Radix Iesse, qui stas in signum populorum, super quem continebunt reges os suum, quem gentes deprecabuntur: veni ad liberandum nos, iam noli tardare.',
    portugues:
      'Ó Raiz de Jessé, erguida como sinal para os povos, diante de quem os reis se calarão e a quem as nações invocarão: vinde libertar-nos, não tardeis mais.',
    sentido: 'Jessé era o pai do rei Davi; de sua raiz, diz Isaías (11,1.10), brotaria o Messias.',
  },
  20: {
    nome: 'O Clavis David',
    latim:
      'O Clavis David, et sceptrum domus Israel, qui aperis, et nemo claudit; claudis, et nemo aperit: veni, et educ vinctum de domo carceris, sedentem in tenebris et umbra mortis.',
    portugues:
      'Ó Chave de Davi e cetro da casa de Israel, que abris e ninguém fecha, fechais e ninguém abre: vinde e tirai da prisão o cativo que jaz nas trevas e na sombra da morte.',
    sentido: 'A chave é o poder de abrir o que estava fechado: Cristo abre as portas do céu (Is 22,22; Ap 3,7).',
  },
  21: {
    nome: 'O Oriens',
    latim: 'O Oriens, splendor lucis aeternae, et sol iustitiae: veni, et illumina sedentes in tenebris et umbra mortis.',
    portugues:
      'Ó Sol nascente, esplendor da luz eterna e sol de justiça: vinde iluminar os que jazem nas trevas e na sombra da morte.',
    sentido:
      'É cantada no dia 21 de dezembro, o dia mais curto do ano no hemisfério norte, onde nasceu este costume: quando a noite é mais longa, a Igreja chama pelo Sol que vem do alto.',
  },
  22: {
    nome: 'O Rex Gentium',
    latim:
      'O Rex Gentium, et desideratus earum, lapisque angularis, qui facis utraque unum: veni, et salva hominem, quem de limo formasti.',
    portugues:
      'Ó Rei das nações e seu desejado, pedra angular que de dois povos fazeis um só: vinde salvar o homem que formastes do barro.',
    sentido: 'Cristo não é esperado só por Israel, mas por todos os povos; Ele é a pedra que une o edifício (Ef 2,14-20).',
  },
  23: {
    nome: 'O Emmanuel',
    latim:
      'O Emmanuel, Rex et legifer noster, exspectatio Gentium, et Salvator earum: veni ad salvandum nos, Domine, Deus noster.',
    portugues:
      'Ó Emanuel, nosso Rei e legislador, esperança e Salvador das nações: vinde salvar-nos, Senhor nosso Deus.',
    sentido: 'Emanuel quer dizer Deus conosco (Is 7,14; Mt 1,23). É a última antífona e o nome mais íntimo.',
  },
}

const ERO_CRAS =
  'As sete antífonas são cantadas antes do Magnificat nas Vésperas, de 17 a 23 de dezembro, e aparecem também no versículo antes do Evangelho da Missa. Uma tradição antiga observa que as iniciais dos títulos em latim, lidas de trás para frente (Emmanuel, Rex, Oriens, Clavis, Radix, Adonai, Sapientia), formam ERO CRAS: "estarei aqui amanhã".'

function oAntiphonDay(ctx: DayContext): Entry {
  const a = O_ANTIPHONS[ctx.dayOfMonth]
  const domingo = ctx.isSunday ? ` ${WEEKS[4].evangelho[ctx.cycle]}` : ''
  return {
    titulo: `${a.nome}: as Antífonas do Ó`,
    texto: [
      `A partir de 17 de dezembro o Advento muda de passo: as leituras se voltam diretamente para o nascimento do Senhor, e cada dia tem sua própria Missa. Hoje a Igreja canta: ${a.latim} Em português: "${a.portugues}"`,
      `${a.sentido}${domingo}`,
      ERO_CRAS,
    ],
    comoViver: `Reze hoje, ao cair da tarde, a antífona ${a.nome} antes do Magnificat (Lc 1,46-55), em latim ou em português, diante do presépio ainda sem o Menino.`,
  }
}

function christmasEve(ctx: DayContext): Entry {
  const domingo = ctx.isSunday
    ? ` Neste ano a véspera cai num domingo, o 4º do Advento: ${WEEKS[4].evangelho[ctx.cycle]}`
    : ''
  return {
    titulo: 'Véspera de Natal: hoje sabereis que o Senhor vem',
    texto: [
      `A manhã de 24 de dezembro ainda é Advento; o Natal começa com as Vésperas e com a Missa da vigília, ao entardecer. A antiga antífona de entrada da vigília diz: Hodie scietis, quia veniet Dominus, et salvabit nos: et mane videbitis gloriam eius, "Hoje sabereis que o Senhor vem para nos salvar, e amanhã vereis a sua glória" (cf. Ex 16,6-7).${domingo}`,
      'No Brasil, a Missa da noite é a Missa do Galo. Antes dela, em muitas igrejas se canta a Kalenda, o anúncio solene do Martirológio Romano, que situa o nascimento de Cristo na história do mundo, desde a criação, passando por Abraão, Moisés e Davi, até o recenseamento de César Augusto. Antigamente a vigília de Natal era também dia de jejum e abstinência, para que a festa encontrasse a casa preparada.',
    ],
    comoViver:
      'Antes da ceia, reúna a casa diante do presépio, leia Lc 2,1-14 e coloque o Menino Jesus na manjedoura; depois, se puder, vá à Missa do Galo.',
  }
}

function weekEntry(ctx: DayContext): Entry {
  const w = WEEKS[Math.min(Math.max(ctx.week, 1), 4)]
  return {
    titulo: w.titulo,
    texto: [w.sentido, `${w.evangelho[ctx.cycle]} ${w.costume}`],
    comoViver: w.comoViver,
  }
}

export function adventContext(ctx: DayContext): WeekContext {
  const semana = `${ctx.week}ª semana do Advento`
  if (ctx.month === 12 && ctx.dayOfMonth === 24) return build(ctx, semana, christmasEve(ctx))
  if (ctx.month === 12 && ctx.dayOfMonth >= 17) return build(ctx, semana, oAntiphonDay(ctx))
  return build(ctx, semana, weekEntry(ctx))
}
