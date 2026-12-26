import { TRIDENTINE_ART } from './art'
import type { Topic } from './types'

export const TOPICS: readonly Topic[] = [
  {
    id: 'primeira-vez',
    titulo: 'A sua primeira vez',
    chamada: 'O que levar, o que fazer, o que não precisa saber',
    arte: TRIDENTINE_ART.silencio,
    blocos: [
      {
        titulo: 'Chegue um pouco antes',
        texto: [
          'Quase todas as comunidades oferecem um folheto ou um missal com o latim e o português lado a lado. Ninguém precisa entender cada palavra: acompanhe pelo folheto, olhe o altar e reze. Os sinos avisam os momentos principais: o Sanctus, a consagração e a comunhão.',
        ],
      },
      { titulo: 'O silêncio faz parte', texto: ['O silêncio é parte da liturgia, sobretudo no Cânon. Não é um vazio; é o momento de se unir ao sacrifício que o sacerdote oferece em nome de todos.'] },
      {
        titulo: 'De pé, sentado, de joelhos',
        texto: ['As posturas indicadas são as mais comuns na Missa rezada. Na cantada e na solene se fica de pé por mais tempo, e os costumes variam de um lugar para outro: na dúvida, faça como a comunidade.'],
      },
      {
        titulo: 'A comunhão',
        texto: [
          'É recebida de joelhos e na língua, na mesa de comunhão. Quem não vai comungar fica no banco, rezando. Vale a lei atual da Igreja para o jejum: uma hora antes da comunhão. Alguns fiéis guardam por devoção o jejum de três horas que vigorava em 1962.',
        ],
      },
      {
        titulo: 'A roupa e o véu',
        texto: ['Vista-se com sobriedade. Muitas mulheres usam o véu, a mantilha: é um costume antigo, conservado nessas comunidades, e não uma obrigação, porque o Código de 1983 não o exige. Ninguém deve ser julgado por usar ou não usar.'],
      },
    ],
  },
  {
    id: 'historia',
    titulo: 'De onde ela vem',
    chamada: 'Dos primeiros séculos ao Missal de 1962',
    arte: TRIDENTINE_ART.brasil,
    marcos: [
      { quando: 'Por volta de 390', texto: 'Santo Ambrósio, em Milão, cita as orações que são o coração do Cânon Romano, a grande oração do altar.' },
      { quando: 'Por volta de 600', texto: 'O Papa São Gregório Magno manda definir e conservar a forma da Missa como se celebrava em Roma.' },
      { quando: '1500', texto: 'Frei Henrique celebra a Primeira Missa no Brasil, no domingo de Pascoela, num ilhéu da Bahia. Dias depois, outra, ao pé de uma grande cruz.' },
      { quando: '1570', texto: 'Depois do Concílio de Trento, São Pio V publica o Missal Romano. Ritos com mais de 200 anos podem continuar.' },
      { quando: '1962 e 1970', texto: 'São João XXIII publica a edição de 1962 desse Missal. Depois do Concílio Vaticano II, São Paulo VI dá à Igreja o Missal renovado, o da Missa de hoje.' },
      { quando: 'De 2007 até hoje', texto: 'Bento XVI abre mais espaço ao Missal de 1962. Em 2021, Francisco confia a autorização aos bispos, e em 2026 Leão XIV mantém essa norma.' },
    ],
    blocos: [
      {
        titulo: 'Por que "tridentina"',
        texto: [
          'O nome vem de Tridentum, Trento, a cidade do concílio que pediu um Missal igual para todos. Ele não criou um rito novo: fixou o que Roma já rezava havia séculos. O primeiro Missal impresso, de 1474, é quase igual.',
        ],
      },
    ],
  },
  {
    id: 'formas',
    titulo: 'Rezada, cantada, solene',
    chamada: 'Três modos de celebrar a mesma Missa',
    arte: TRIDENTINE_ART.catecumenos,
    blocos: [
      { titulo: 'Rezada', texto: ['O sacerdote, com um ou dois coroinhas, reza tudo sem canto, e o povo acompanha em silêncio. É a forma mais comum nos dias de semana.'] },
      {
        titulo: 'Cantada',
        texto: ['O sacerdote canta as suas partes, e o coro ou o povo canta o Kyrie, o Glória, o Credo, o Sanctus e o Agnus Dei, além das partes próprias do dia. Antes da Missa principal do domingo pode haver o Asperges, a aspersão do povo com água benta.'],
      },
      { titulo: 'Solene', texto: ['Além do sacerdote, há um diácono e um subdiácono, cada um com funções próprias, e o incenso. É a forma mais completa do rito.'] },
    ],
  },
  {
    id: 'onde',
    titulo: 'Onde encontrar',
    chamada: 'Quem celebra, e o que a Igreja pede hoje',
    arte: TRIDENTINE_ART.finais,
    blocos: [
      {
        titulo: 'O que vale hoje',
        texto: [
          'Vale a norma Traditionis custodes, do Papa Francisco (2021): quem autoriza a Missa com o Missal de 1962 é o bispo da diocese, seguindo as orientações da Santa Sé. Desde 2023, celebrá-la numa Igreja paroquial, ou por padres ordenados depois dessa norma, depende de licença da Santa Sé.',
          'Em novembro de 2026, o Papa Leão XIV disse que continuará a seguir essa norma e lembrou que há um caminho para pedir dispensa.',
        ],
      },
      {
        titulo: 'Quem celebra',
        texto: [
          'Há institutos aprovados pela Santa Sé que celebram nessa forma, como a Fraternidade Sacerdotal São Pedro e o Instituto Cristo Rei Sumo Sacerdote. No Brasil existe ainda a Administração Apostólica Pessoal São João Maria Vianney, em Campos dos Goytacazes (RJ), criada por São João Paulo II em 2002.',
        ],
      },
      { titulo: 'Como descobrir', texto: ['Pergunte na sua paróquia ou na cúria da diocese onde há Missa tridentina autorizada. As normas podem mudar com o tempo; a diocese informa o que vale hoje.'] },
    ],
  },
  {
    id: 'calendario',
    titulo: 'O calendário de 1962',
    chamada: 'A Septuagésima, as Têmporas e o dia de hoje',
    arte: TRIDENTINE_ART.pe,
    blocos: [
      { titulo: 'Como se contam os dias', texto: ['Este calendário é anterior à reforma de 1969. Os domingos são contados depois da Epifania e depois de Pentecostes, e não como domingos do Tempo Comum. Os dias vão da primeira à quarta classe, e as festas, da primeira à terceira, no lugar de solenidade, festa e memória.'] },
      {
        titulo: 'Três domingos antes da Quaresma',
        texto: ['Septuagésima, Sexagésima e Quinquagésima. O roxo já aparece, o Aleluia se cala, e o Glória fica só para as festas. As duas últimas semanas da Quaresma são o Tempo da Paixão.'],
      },
      { titulo: 'Oito dias de festa', texto: ['O Natal, a Páscoa e Pentecostes têm oitava. A Epifania é sempre em 6 de janeiro, Cristo Rei é no último domingo de outubro e a Sagrada Família no domingo depois da Epifania.'] },
      {
        titulo: 'Têmporas e Rogações',
        texto: ['Quatro vezes por ano há quarta, sexta e sábado de jejum e oração: depois do terceiro domingo do Advento, do primeiro domingo da Quaresma, de Pentecostes e do terceiro domingo de setembro. Antes da Ascensão vêm as Rogações.'],
      },
      { titulo: 'Os santos', texto: ['As festas dos santos também mudam bastante de data. O app mostra por enquanto o tempo e o domingo de 1962, sem os santos desse calendário.'] },
    ],
  },
]

export function topicById(id: string): Topic | undefined {
  return TOPICS.find((topic) => topic.id === id)
}

export const TRIDENTINE_SOURCES: readonly string[] = [
  'Missale Romanum, edição típica de 1962, com o Ritus servandus e o Código de Rubricas de 1960.',
  'São Pio V, bula Quo primum (1570).',
  'São Paulo VI, constituição apostólica Missale Romanum (1969).',
  'Concílio Vaticano II, Sacrosanctum Concilium, 30, 36, 54 e 116 (vatican.va).',
  'Instrução Geral do Missal Romano, proêmio, 6 a 9.',
  'Bento XVI, Summorum Pontificum e a carta aos bispos (7 de julho de 2007).',
  'Francisco, Traditionis custodes (2021), e o rescrito de 20 de fevereiro de 2023.',
  'Leão XIV, entrevista na volta do Peru (16 de novembro de 2026).',
  'Pero Vaz de Caminha, carta a el-rei D. Manuel (1500).',
  'Adrian Fortescue, The Ceremonies of the Roman Rite Described.',
  'Código de Direito Canônico, cân. 919.',
]
