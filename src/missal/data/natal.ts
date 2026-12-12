import { daysBetween } from '../../liturgy/dates'
import { build, type DayContext, type Entry } from '../context'
import type { WeekContext } from '../types'

const OCTAVE_INTRO =
  'O Natal não cabe num dia só. A Igreja o celebra por oito dias, a Oitava, como se fosse um único grande dia de festa: em todos eles se canta o Glória, e as orações repetem que hoje Cristo nasceu.'

const OCTAVE_DAYS: Readonly<Record<number, Entry>> = {
  25: {
    titulo: 'O Verbo se fez carne',
    texto: [
      'Hoje a Igreja celebra o nascimento de Jesus Cristo segundo a carne. O Missal guarda um costume muito antigo, o de três Missas com textos próprios: a da noite, a da aurora e a do dia. A primeira canta o nascimento em Belém, a segunda a visita dos pastores, a terceira o prólogo de São João: "E o Verbo se fez carne e habitou entre nós" (Jo 1,14).',
      'No Credo de hoje, às palavras "e se encarnou", todos se ajoelham em vez de apenas se inclinarem, gesto que se repete só na Anunciação. Dom Guéranger lembra que os antigos chamavam este dia de Natalis Domini, o aniversário do Senhor, e que toda a criação parecia renovada nele.',
      OCTAVE_INTRO,
    ],
    comoViver:
      'Ajoelhe-se diante do presépio da casa, em família ou sozinho, e reze devagar o prólogo de São João (Jo 1,1-14), fazendo uma pausa no versículo 14.',
  },
  26: {
    titulo: 'Santo Estêvão, o primeiro mártir',
    texto: [
      'Logo no dia seguinte ao nascimento do Senhor, a Igreja celebra quem primeiro deu a vida por Ele. A tradição chama Estêvão, João e os Santos Inocentes de comites Christi, os companheiros de Cristo junto ao presépio: Estêvão foi mártir por vontade e por sangue; João, por vontade sem sangue; os Inocentes, por sangue sem vontade.',
      `Estêvão morreu perdoando os que o apedrejavam (At 7,60). A cor de hoje é o vermelho, mas a Oitava continua. ${OCTAVE_INTRO}`,
    ],
    comoViver: 'Reze hoje por alguém que lhe fez mal, nomeando-o diante de Deus, como Estêvão rezou pelos seus algozes.',
  },
  27: {
    titulo: 'São João, o discípulo amado',
    texto: [
      'Hoje se celebra São João Apóstolo e Evangelista, que repousou a cabeça no peito do Senhor na Última Ceia e recebeu Maria aos pés da cruz. Foi ele quem escreveu: "o Verbo se fez carne".',
      `Há um costume tradicional de abençoar o vinho neste dia, em memória da lenda segundo a qual João bebeu sem dano um cálice envenenado; o vinho abençoado era bebido em família como sinal de amor fraterno. ${OCTAVE_INTRO}`,
    ],
    comoViver: 'Leia a Primeira Carta de São João, capítulo 1, e brinde em família ao amor de São João, como se fazia antigamente.',
  },
  28: {
    titulo: 'Os Santos Inocentes',
    texto: [
      'A Igreja recorda os meninos de Belém mortos por ordem de Herodes (Mt 2,13-18). Não sabiam falar, e no entanto confessaram Cristo com o próprio sangue. Por isso a liturgia os honra como mártires desde os primeiros séculos.',
      `É um dia de luto dentro da alegria do Natal. Hoje se reza especialmente pelas crianças que sofrem e pelas que não chegaram a nascer. ${OCTAVE_INTRO}`,
    ],
    comoViver: 'Reze hoje pelas crianças em perigo e pelas mães em dificuldade, e, se puder, ajude concretamente uma delas.',
  },
}

const OCTAVE_WEEKDAY: Entry = {
  titulo: 'Os dias da Oitava do Natal',
  texto: [
    OCTAVE_INTRO,
    'Nestes dias aparecem santos que a Igreja põe ao redor do presépio, como São Tomás Becket, no dia 29, e São Silvestre, papa, no dia 31. Na última noite do ano, é tradição antiga cantar o Te Deum em ação de graças por tudo o que se recebeu; a Igreja concede indulgência plenária a quem dele participa publicamente nesse dia.',
  ],
  comoViver:
    'Faça, antes de dormir, um balanço do ano diante de Deus: agradeça três graças concretas, peça perdão por uma falta e reze o Te Deum, se o conhecer.',
}

const HOLY_FAMILY: Entry = {
  titulo: 'A Sagrada Família de Nazaré',
  texto: [
    'No domingo dentro da Oitava do Natal, ou no dia 30 quando não há domingo, a Igreja celebra a Sagrada Família de Jesus, Maria e José. O Filho de Deus quis crescer numa casa, obedecer a pais humanos, aprender um ofício.',
    `A festa é relativamente recente: foi estendida a toda a Igreja em 1921, por Bento XV, mas a devoção à casa de Nazaré é muito mais antiga. ${OCTAVE_INTRO}`,
  ],
  comoViver: 'Reze hoje em família, mesmo que breve, e peça a São José que guarde a sua casa.',
}

const MOTHER_OF_GOD: Entry = {
  titulo: 'Santa Maria, Mãe de Deus',
  texto: [
    'O oitavo dia do Natal é dedicado a Maria sob o seu título mais alto: Theotokos, Mãe de Deus, proclamado pelo Concílio de Éfeso em 431. Não se trata de dizer que Maria é anterior a Deus, mas que Aquele que nasceu dela é verdadeiramente Deus (Catecismo, 495).',
    'No calendário antigo, este dia era a festa da Circuncisão do Senhor, quando o Menino recebeu o nome de Jesus (Lc 2,21). Desde 1968 é também o Dia Mundial da Paz. É costume tradicional começar o ano cantando o Veni Creator Spiritus, pedindo a luz do Espírito Santo para os meses que vêm.',
  ],
  comoViver: 'Comece o ano consagrando-o a Nossa Senhora com uma Ave-Maria rezada devagar, e escreva um propósito espiritual simples para os próximos meses.',
}

const BEFORE_EPIPHANY: Entry = {
  titulo: 'Entre o presépio e a estrela',
  texto: [
    'Passada a Oitava, o Tempo do Natal continua. Os dias até a Epifania são como uma estrada entre Belém e o encontro com os Magos: as leituras da Missa vêm da Primeira Carta de São João e do primeiro capítulo do seu Evangelho, com o testemunho de João Batista.',
    'No dia 2 a Igreja celebra São Basílio e São Gregório Nazianzeno, dois amigos que defenderam a divindade de Cristo; no dia 3, pode-se celebrar o Santíssimo Nome de Jesus.',
  ],
  comoViver: 'Mantenha o presépio montado e, a cada dia, aproxime um pouco os Reis Magos da gruta, como se faz em muitas casas.',
}

function epiphany(year: number): Entry {
  const yy = String(year % 100).padStart(2, '0')
  return {
    titulo: 'Epifania: o Senhor se manifesta às nações',
    texto: [
      'Epifania quer dizer manifestação. Os Magos que vêm do Oriente representam todos os povos que não eram Israel e que agora também são chamados. Seus presentes foram lidos pelos Padres da Igreja como uma confissão: ouro ao Rei, incenso a Deus, mirra ao homem que haveria de morrer. No Brasil a solenidade é celebrada no domingo entre 2 e 8 de janeiro.',
      'A antiga liturgia vê neste dia três manifestações num só mistério, como canta a antífona das Laudes: Hodie caelesti Sponso iuncta est Ecclesia, "Hoje a Igreja se une ao Esposo celeste": a estrela dos Magos, o Batismo no Jordão e a água feita vinho em Caná. Na Missa pode-se proclamar o anúncio das festas móveis, que dá a data da Páscoa do ano.',
    ],
    comoViver:
      `Abençoe a porta da casa como se faz tradicionalmente: com giz, escreva acima dela 20+C+M+B+${yy}. As letras são as iniciais dos Magos em latim, Caspar, Melchior e Balthasar, e lembram também Christus mansionem benedicat, "Cristo abençoe esta casa".`,
  }
}

const AFTER_EPIPHANY: Entry = {
  titulo: 'A luz que se espalha',
  texto: [
    'Os dias depois da Epifania continuam o Tempo do Natal. As leituras mostram Jesus começando a se manifestar: os primeiros sinais, as primeiras curas, a pregação na Galileia. A luz que os Magos seguiram agora ilumina todo o povo.',
    'No calendário antigo, o ciclo do Natal só se fechava de fato em 2 de fevereiro, festa da Apresentação do Senhor, chamada Candelária por causa da bênção das velas. Muitas famílias, por isso, mantêm o presépio montado até essa data.',
  ],
  comoViver: 'Leia nesta semana um capítulo por dia do Evangelho de Marcos, do 1 ao 3, e veja como Jesus se dá a conhecer aos poucos.',
}

const BAPTISM: Entry = {
  titulo: 'O Batismo do Senhor',
  texto: [
    'Jesus, que não tinha pecado, desce às águas do Jordão para santificá-las e abrir o caminho do nosso batismo. O céu se abre, o Espírito desce como pomba e o Pai declara: "Este é o meu Filho amado" (Mt 3,17). É a manifestação da Santíssima Trindade.',
    'Com esta festa se encerra o Tempo do Natal; no dia seguinte começa o Tempo Comum. No Brasil, quando a Epifania cai em 7 ou 8 de janeiro, o Batismo é celebrado na segunda-feira seguinte.',
  ],
  comoViver: 'Descubra a data do seu batismo e marque-a no calendário como um aniversário; hoje, renove as promessas do batismo diante da água benta, fazendo o sinal da cruz.',
}

function octaveEntry(ctx: DayContext): Entry {
  if (ctx.day.celebration?.id === 'sagrada-familia') return HOLY_FAMILY
  return OCTAVE_DAYS[ctx.dayOfMonth] ?? OCTAVE_WEEKDAY
}

function januaryEntry(ctx: DayContext): Entry {
  if (ctx.dayOfMonth === 1) return MOTHER_OF_GOD
  const toEpiphany = daysBetween(ctx.day.date, ctx.anchors.epiphany)
  if (toEpiphany > 0) return BEFORE_EPIPHANY
  if (toEpiphany === 0) return epiphany(ctx.anchors.year)
  if (daysBetween(ctx.day.date, ctx.anchors.baptism) === 0) return BAPTISM
  return AFTER_EPIPHANY
}

export function christmasContext(ctx: DayContext): WeekContext {
  const isOctave = ctx.month === 12 || ctx.dayOfMonth === 1
  const semana = isOctave ? 'Oitava do Natal' : 'Tempo do Natal'
  return build(ctx, semana, ctx.month === 12 ? octaveEntry(ctx) : januaryEntry(ctx))
}
