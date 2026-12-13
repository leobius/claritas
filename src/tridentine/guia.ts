import type { GuideSection } from '../prayers/types'

export const TRIDENTINE_GUIDE: readonly GuideSection[] = [
  {
    id: 'o-que-e',
    titulo: 'O que é',
    paragrafos: [
      'Chama-se Missa tridentina a Missa celebrada segundo o Missal Romano que São Pio V promulgou em 1570, depois do Concílio de Trento (daí o nome, de Tridentum, Trento). O Missal não criou um rito novo: fixou o rito romano como se celebrava em Roma havia séculos. A última edição é a de 1962, publicada no pontificado de São João XXIII, e é ela que se usa hoje.',
      'A Missa é toda em latim, com exceção do Kyrie, em grego. O sacerdote celebra voltado para o oriente, junto com o povo, e o Cânon é rezado em silêncio. O canto próprio é o gregoriano. Também é chamada Missa tradicional ou, em latim, usus antiquior (o uso mais antigo).',
      'É a mesma Missa, o mesmo sacrifício de Cristo, celebrada numa forma diferente da que se encontra na maioria das paróquias. Conhecê-la ajuda a entender de onde vêm muitos gestos e orações da Missa de hoje.',
    ],
  },
  {
    id: 'hoje',
    titulo: 'Onde e como',
    paragrafos: [
      'Bento XVI, no motu proprio Summorum Pontificum (2007), chamou-a de forma extraordinária do rito romano e facilitou a sua celebração. Francisco, no motu proprio Traditionis custodes (2021), estabeleceu que cabe ao bispo diocesano autorizar o uso do Missal de 1962 na sua diocese.',
      'Há institutos aprovados pela Santa Sé que celebram nessa forma, como a Fraternidade Sacerdotal São Pedro e o Instituto Cristo Rei Sumo Sacerdote. No Brasil existe ainda a Administração Apostólica Pessoal São João Maria Vianney, em Campos dos Goytacazes (RJ), criada por São João Paulo II em 2002.',
      'Para saber onde há Missa tridentina autorizada perto de você, pergunte na sua paróquia ou na cúria da diocese. As normas podem mudar com o tempo; a diocese informa o que vale hoje.',
    ],
  },
  {
    id: 'formas',
    titulo: 'Rezada, cantada, solene',
    paragrafos: [
      'Missa rezada: o sacerdote, com um ou dois coroinhas, reza tudo sem canto, e o povo acompanha em silêncio. É a forma mais comum nos dias de semana.',
      'Missa cantada: o sacerdote canta as suas partes, e o coro ou o povo canta o Kyrie, o Glória, o Credo, o Sanctus e o Agnus Dei, além das partes próprias do dia. Antes da Missa principal do domingo pode haver o Asperges, a aspersão do povo com água benta.',
      'Missa solene: além do sacerdote, há um diácono e um subdiácono, cada um com funções próprias, e o incenso. É a forma mais completa do rito.',
    ],
  },
  {
    id: 'primeira-vez',
    titulo: 'Primeira vez',
    paragrafos: [
      'Chegue alguns minutos antes. Quase todas as comunidades oferecem um folheto ou um missal com o latim e o português lado a lado. Ninguém precisa entender cada palavra: acompanhe pelo folheto, olhe o altar e reze. Os sinos avisam os momentos principais: o Sanctus, a consagração e a comunhão.',
      'O silêncio é parte da liturgia, sobretudo no Cânon. Não é um vazio; é o momento de se unir ao sacrifício que o sacerdote oferece em nome de todos.',
      'A comunhão é recebida de joelhos e na língua, na mesa de comunhão. Quem não vai comungar fica no banco, rezando. Vale a lei atual da Igreja para o jejum eucarístico: uma hora antes da comunhão (Código de Direito Canônico, cân. 919). Alguns fiéis guardam por devoção o jejum de três horas que vigorava em 1962.',
      'Vista-se com sobriedade. Muitas mulheres usam o véu, a mantilha: é um costume antigo, conservado nessas comunidades, e não uma obrigação, porque o Código de 1983 não o exige. Ninguém deve ser julgado por usar ou não usar.',
    ],
  },
  {
    id: 'calendario',
    titulo: 'O calendário de 1962',
    paragrafos: [
      'O calendário do Missal de 1962 é anterior à reforma de 1969. Não existe Tempo Comum: os domingos são contados depois da Epifania e depois de Pentecostes.',
      'Três domingos antes da Quaresma formam o Tempo da Septuagésima: Septuagésima, Sexagésima e Quinquagésima. O roxo já aparece, e o Aleluia e o Glória desaparecem. As duas últimas semanas da Quaresma são o Tempo da Paixão.',
      'O Natal, a Páscoa e Pentecostes têm oitava, oito dias de festa. A Epifania é sempre em 6 de janeiro, Cristo Rei é no último domingo de outubro e a Sagrada Família no domingo depois da Epifania.',
      'Quatro vezes por ano há as Têmporas: quarta, sexta e sábado de jejum e oração, depois do terceiro domingo do Advento, do primeiro domingo da Quaresma, de Pentecostes e do terceiro domingo de setembro. Antes da Ascensão vêm as Rogações. Os dias se classificam em festas de primeira a quarta classe, no lugar de solenidade, festa e memória.',
      'As festas dos santos também mudam bastante de data. O app mostra por enquanto o tempo e o domingo do calendário de 1962; os santos desse calendário virão numa próxima versão.',
    ],
  },
]

export const TRIDENTINE_SOURCES =
  'Missale Romanum, edição típica de 1962, com o Ritus servandus e o Código de Rubricas de 1960; São Pio V, bula Quo primum (1570); Adrian Fortescue, The Ceremonies of the Roman Rite Described; Bento XVI, Summorum Pontificum (2007); Francisco, Traditionis custodes (2021); Código de Direito Canônico, cân. 919.'
