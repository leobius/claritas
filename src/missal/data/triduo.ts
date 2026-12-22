import { build, type DayContext, type Entry } from '../context'
import type { WeekContext } from '../types'

const HOLY_THURSDAY: Entry = {
  titulo: 'Quinta-feira Santa: a Ceia do Senhor',
  texto: [
    'A manhã de hoje ainda pertence à Quaresma; o Tríduo Pascal começa à tarde, com a Missa da Ceia do Senhor. Ela celebra três dons nascidos na mesma noite: a Eucaristia, o sacerdócio e o mandamento novo do amor. No Glória os sinos tocam pela última vez e depois se calam até a Vigília; em seu lugar, usa-se a matraca de madeira.',
    'Depois da homilia, o sacerdote pode lavar os pés de alguns fiéis, o rito do Mandatum (Jo 13,1-15). No fim, o Santíssimo é levado em procissão ao altar da reposição, ao canto do Pange lingua de Santo Tomás de Aquino, e o altar-mor é despido. A Igreja fica vazia, como o Cenáculo depois que Jesus saiu para o Getsêmani.',
    'É tradição velar diante do Santíssimo até tarde da noite, respondendo ao pedido do Senhor: "Ficai aqui e vigiai comigo" (Mt 26,38). Em Roma, São Filipe Néri difundiu o costume de visitar sete Igrejas nesta noite.',
  ],
  comoViver: 'Vá à Missa da Ceia do Senhor e fique ao menos uma hora em adoração no altar da reposição, lendo devagar os capítulos 14 a 17 de São João.',
}

const GOOD_FRIDAY: Entry = {
  titulo: 'Sexta-feira da Paixão',
  texto: [
    'Neste dia, por tradição muito antiga, a Igreja não celebra a Missa, que só volta na Vigília Pascal. Por volta das três da tarde, hora da morte do Senhor, faz-se a Celebração da Paixão: o sacerdote se prostra em silêncio diante do altar nu, lê-se a Paixão segundo São João, e a Igreja faz as orações universais solenes por todos os homens.',
    'Depois vem a adoração da cruz. O sacerdote a descobre cantando Ecce lignum Crucis, in quo salus mundi pependit, "Eis o lenho da cruz, do qual pendeu a salvação do mundo", e o povo responde Venite, adoremus, "Vinde, adoremos". Durante a adoração podem ser cantados os Impropérios: Popule meus, quid feci tibi?, "Meu povo, que te fiz eu?". A comunhão é distribuída com as hóstias consagradas na véspera.',
    'Hoje é dia de jejum e abstinência de carne. No Brasil, em muitas cidades se faz à noite a procissão do Senhor Morto, costume antigo que acompanha a imagem do Cristo morto ao som de cantos fúnebres.',
  ],
  comoViver: 'Guarde o jejum e o silêncio, sobretudo entre o meio-dia e as três da tarde; reze a Via-Sacra e, na celebração, beije a cruz sem pressa.',
}

const HOLY_SATURDAY: Entry = {
  titulo: 'Sábado Santo: o grande silêncio',
  texto: [
    'Durante o dia não há Missa nem sacramentos, exceto a confissão e a unção dos enfermos. A Igreja permanece junto ao sepulcro, meditando a descida de Cristo à mansão dos mortos, onde Ele foi anunciar a salvação aos justos que o esperavam (Catecismo, 631-635). Uma antiga homilia lida neste dia diz que hoje há um grande silêncio sobre a terra, porque o Rei dorme.',
    'Depois do anoitecer começa a Vigília Pascal, que Santo Agostinho chamou de mãe de todas as santas vigílias. Benze-se o fogo novo, acende-se o círio pascal e o diácono canta o Exsultet: Exsultet iam angelica turba caelorum, "Exulte de alegria a multidão dos anjos do céu". Seguem-se as leituras da história da salvação, o Glória com os sinos que voltam, o primeiro Aleluia desde as Cinzas e os batismos. A Vigília já é a Páscoa.',
  ],
  comoViver: 'Passe o dia em recolhimento, com Maria, a Mãe que esperou. Prepare a casa com flores para a Páscoa e vá à Vigília à noite, levando uma vela.',
}

const TRIDUUM_DAYS: Readonly<Record<number, Entry>> = {
  [-3]: HOLY_THURSDAY,
  [-2]: GOOD_FRIDAY,
  [-1]: HOLY_SATURDAY,
}

export function triduumContext(ctx: DayContext): WeekContext {
  return build(ctx, 'Tríduo Pascal', TRIDUUM_DAYS[ctx.fromEaster] ?? HOLY_SATURDAY)
}
