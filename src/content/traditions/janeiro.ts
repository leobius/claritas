import type { Costume } from '../types'
import { type MonthTraditions, cascudo, diretorio, guerangerNatal2, ritual } from './fontes'

const FOLIA_DE_REIS: Costume = {
  texto:
    'A folia de Reis, representando os Reis Magos, anda à noite de casa em casa da véspera de Natal até a Candelária, 2 de fevereiro. Com violas, cavaquinho e pandeiro, canta à porta, desperta os moradores e recolhe ofertas para a festa dos Santos Reis; o chefe do grupo é o alferes.',
  fonte: cascudo('Folia', '335-336'),
}

const CICLO_DO_NATAL: Costume = {
  texto:
    'No Brasil, o Natal forma um ciclo inteiro: até o Dia de Reis, 6 de janeiro, há pastoris, reisados, cheganças e outros autos tradicionais, sobretudo no interior.',
  fonte: cascudo('Natal', '521'),
}

const PASTORIL: Costume = {
  texto:
    'O pastoril eram cantos, louvações e loas diante do presépio, representando a visita dos pastores a Belém, com ofertas e pedidos de bênção. Com o tempo virou pequenos autos divididos em jornadas, que ainda se cantam no Nordeste.',
  fonte: cascudo('Pastoril', '588'),
}

const PEDIR_OS_REIS: Costume = {
  texto:
    'Na tarde ou na noite de 5 de janeiro, véspera de Reis, grupos visitam os amigos cantando versos sobre os Magos e pedindo os Reis: doces, frutas ou dinheiro. No começo do século XVIII já se pediam os Reis assim na Bahia, de porta em porta, e lá os ranchos e ternos cantavam "Lá das bandas do Oriente são chegados os três Reis!".',
  fonte: cascudo('Reis', '668'),
}

const AGUA_DA_EPIFANIA: Costume = {
  texto:
    'O Ritual Romano traz uma bênção solene da água na vigília da Epifania, aprovada em 1890, feita pelo bispo ou por um sacerdote delegado por ele, junto ao altar-mor, com sal e água.',
  fonte: ritual('Benedictio aquae in Vigilia Epiphaniae Domini', '507'),
}

const QUEIMA_DAS_LAPINHAS: Costume = {
  texto:
    'No Dia de Reis, os pastoris cantam as últimas jornadas em louvor dos Magos e do Menino-Deus. Depois vem a queima das palhinhas: desfaz-se a lapinha, as pastoras levam os feixes de palha em cortejo e fazem com eles uma fogueira, cantando "até para o ano, se nós vivos formos".',
  fonte: `${cascudo('Queima', '650')}; ${cascudo('Reis', '668')}`,
}

const PRESEPIOS_VISITADOS: Costume = {
  texto:
    'Os presépios continuam armados nas Igrejas e nas casas e são visitados por curiosos e devotos, que rezam diante deles e deixam uma oferta.',
  fonte: cascudo('Presépio', '632-633'),
}

export const JANEIRO: MonthTraditions = {
  celebracoes: {
    'santa-maria-mae-de-deus': [
      {
        texto:
          'No primeiro dia do ano, há o costume de cantar o Veni Creator Spiritus, pedindo que o Espírito Santo guie os pensamentos e as ações de cada um e da comunidade durante o ano que começa.',
        fonte: diretorio('116'),
      },
      {
        texto:
          'Desde 1967 o 1.º de janeiro é o Dia Mundial da Paz, e a piedade popular reserva o dia para a oração pela paz, à luz do Príncipe da Paz que acaba de nascer.',
        fonte: diretorio('117'),
      },
      {
        texto:
          'No Ano Bom, os pastoris do Nordeste mudam as jornadas e apresentam ao Menino-Deus presentes simbólicos: a vela para alumiar, a camisa para vestir, os paninhos, as brasas para aquecer, o incenso, as flores.',
        fonte: cascudo('Queima', '650'),
      },
    ],
    epifania: [
      {
        texto:
          'Na Epifania se benze o giz. O Ritual Romano pede que, com ele, se escrevam nas portas das casas os nomes dos santos Gaspar, Melquior e Baltasar. O costume é traçar na porta a cruz, o ano e as iniciais C+M+B, que também se leem como Christus mansionem benedicat, Cristo abençoe esta casa.',
        fonte: `${ritual('Benedictio cretae in Festo Epiphaniae', '434')}; ${diretorio('118')}`,
      },
      {
        texto:
          'O Ritual traz também a bênção das casas na Epifania: o sacerdote entra dizendo "A paz esteja nesta casa e em todos os que nela habitam", canta a antífona "Do Oriente vieram os Magos a Belém" e o Magnificat, enquanto asperge a casa com água benta e a incensa.',
        fonte: ritual('Benedictio domorum in Festo Epiphaniae', '434-436'),
      },
      {
        texto:
          'Depois do Evangelho da Epifania, nas catedrais e Igrejas principais, anuncia-se solenemente a data da Páscoa e das festas móveis do ano. A Igreja recomenda recuperar esse anúncio, que liga a Epifania à Páscoa.',
        fonte: `${guerangerNatal2('141')}; ${diretorio('118')}`,
      },
      {
        texto:
          'Em muitas famílias se escolhia um rei do dia: servia-se um bolo, e quem achava o pedaço marcado era proclamado rei. Duas partes do bolo ficavam reservadas para os pobres, em honra do Menino Jesus e de sua Mãe.',
        fonte: guerangerNatal2('129-130'),
      },
      {
        texto:
          'Na Idade Média, os fiéis levavam ouro, incenso e mirra para serem abençoados na Epifania e os guardavam em casa como penhor da bênção de Deus. O Ritual Romano conserva essa bênção.',
        fonte: `${guerangerNatal2('128-129')}; ${ritual('Benedictio auri, thuris et myrrhae in Festo Epiphaniae', '432-433')}`,
      },
      FOLIA_DE_REIS,
    ],
    'batismo-do-senhor': [
      {
        texto:
          'A festa do Batismo do Senhor foi restaurada há pouco tempo e ainda não tem costumes populares próprios. A Igreja sugere a aspersão com água benta em todas as Missas do dia, para lembrar aos fiéis que pelo batismo renasceram como filhos de Deus.',
        fonte: diretorio('119'),
      },
    ],
    'santo-antao': [
      {
        texto:
          'O Ritual Romano traz uma bênção dos cavalos e de outros animais que pede a proteção de Deus pela intercessão de Santo Antão, o abade provado por muitas tentações.',
        fonte: ritual('Benedictio equorum aliorumve animalium', '502-503'),
      },
    ],
    'sao-sebastiao': [
      {
        texto:
          'São Sebastião é muito popular no Brasil: é padroeiro da cidade e da arquidiocese do Rio de Janeiro, orago de mais de cem paróquias, e é invocado contra as epidemias, a guerra e a fome.',
        fonte: cascudo('Sebastião', '702'),
      },
      {
        texto:
          'A batalha final contra os franceses na Guanabara caiu no dia de São Sebastião, 20 de janeiro de 1567, e a tradição contada pelos cronistas diz que o próprio santo foi visto lutando ao lado dos portugueses e dos índios.',
        fonte: cascudo('Sebastião', '702'),
        lenda: true,
      },
      {
        texto:
          'As atas antigas contam que Sebastião, oficial da guarda imperial, foi amarrado a uma árvore e flechado, deixado como morto e tratado por uma viúva; curado, foi repreender o imperador, que o mandou matar a pauladas. Por isso é pintado preso a uma árvore, cravado de flechas.',
        fonte: cascudo('Sebastião', '702'),
        lenda: true,
      },
    ],
    'santa-ines': [
      {
        texto:
          'Em Roma, na festa de Santa Inês, dois cordeiros são abençoados sobre o altar da basílica da Via Nomentana e depois criados por religiosas. Com a lã deles se tecem os pálios que o Papa envia aos arcebispos metropolitanos.',
        fonte: guerangerNatal2('369-370'),
      },
    ],
  },
  dias: {
    '01-02': [FOLIA_DE_REIS],
    '01-03': [CICLO_DO_NATAL],
    '01-04': [PASTORIL],
    '01-05': [PEDIR_OS_REIS, AGUA_DA_EPIFANIA],
    '01-06': [QUEIMA_DAS_LAPINHAS],
    '01-07': [PRESEPIOS_VISITADOS],
    '01-08': [FOLIA_DE_REIS],
    '01-09': [PRESEPIOS_VISITADOS],
    '01-10': [FOLIA_DE_REIS],
    '01-11': [PRESEPIOS_VISITADOS],
    '01-12': [FOLIA_DE_REIS],
    '01-13': [PRESEPIOS_VISITADOS],
  },
}
