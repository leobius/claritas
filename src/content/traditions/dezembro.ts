import type { Costume } from '../types'
import {
  LEGENDA_AUREA_NICOLAU,
  MARTIROLOGIO_NATAL,
  MCKNIGHT_NICOLAU,
  type MonthTraditions,
  cascudo,
  diretorio,
  guerangerAdvento,
  guerangerNatal1,
  ritual,
} from './fontes'

const COROA_DO_ADVENTO: Costume = {
  texto:
    'A coroa do Advento, com quatro velas sobre ramos verdes, nasceu nos países germânicos e se espalhou pelas casas cristãs. Acende-se uma vela a mais a cada domingo até o Natal: as etapas da espera pelo Messias e a luz dos profetas que vai clareando a noite até nascer o Sol da justiça.',
  fonte: diretorio('98'),
}

const PRESEPIO_EM_CASA: Costume = {
  texto:
    'Os presépios existem nas Igrejas desde a antiguidade, e o costume de armá-los em casa se espalhou a partir do século XIII, sob a influência do presépio de São Francisco em Greccio. Prepará-lo com as crianças é ocasião de a família rezar junto e ler os relatos do nascimento do Senhor.',
  fonte: diretorio('104'),
}

const PROCISSOES_DO_ADVENTO: Costume = {
  texto:
    'Em muitas regiões, o Advento tem procissões que anunciam o nascimento próximo do Salvador ou refazem o caminho de José e Maria em Belém à procura de pousada, como as posadas da América hispânica.',
  fonte: diretorio('99'),
}

const CANTICOS_NO_ADVENTO: Costume = {
  texto:
    'Guéranger lembra das famílias do interior da França que passavam as noites do Advento ensaiando os antigos cânticos de Natal, que contavam a visita do anjo a Maria, a busca de pousada em Belém e a visita dos pastores, para cantá-los na noite santa.',
  fonte: guerangerNatal1('138'),
}

const QUARESMA_DE_SAO_MARTINHO: Costume = {
  texto:
    'No século V, o bispo São Perpétuo de Tours mandou jejuar três vezes por semana desde a festa de São Martinho, 11 de novembro, até o Natal. Esse tempo ficou conhecido como Quaresma de São Martinho; mais tarde foi reduzido às quatro semanas do Advento, e o jejum caiu aos poucos em desuso no Ocidente.',
  fonte: guerangerAdvento('24-27'),
}

const NOVENA_DA_IMACULADA: Costume = {
  texto:
    'Nos nove dias que antecedem o 8 de dezembro, muitos fiéis fazem a novena da Imaculada Conceição. A Igreja pede que ela percorra as profecias, desde a promessa de Gênesis 3,15 até a saudação do anjo à cheia de graça.',
  fonte: diretorio('102'),
}

const PRESEPIOS_NO_BRASIL: Costume = {
  texto:
    'No Brasil, fiéis ao hábito português, os presépios eram armados em dezembro e atraíam visitas. Ainda são expostos em Igrejas e casas por todo o país, e quem os visita reza diante deles e deixa uma oferta.',
  fonte: cascudo('Presépio', '632-633'),
}

const PASTORIS_EM_DEZEMBRO: Costume = {
  texto:
    'No Nordeste, os pastoris começam no início de dezembro: grupos de pastoras, nos cordões Azul e Encarnado, cantam jornadas diante do presépio, com grande festa na véspera de Natal, à espera da Missa do Galo.',
  fonte: cascudo('Queima', '649-650'),
}

const LAPINHA_DE_CARDIM: Costume = {
  texto:
    'O jesuíta Fernão Cardim registra um presépio no Brasil no Natal de 1583: "Tivemos pelo Natal um devoto presépio na povoação, aonde algumas vezes nos ajuntávamos com boa e devota música". Lapa ou lapinha é nome tradicional do presépio.',
  fonte: cascudo('Lapinha', '429-430'),
}

const LAPINHA_DO_RIO: Costume = {
  texto:
    'No Natal de 1584, os jesuítas armaram um presépio no colégio do Rio de Janeiro, "muito devoto, que fazia esquecer os de Portugal". O irmão Barnabé Telo fez a lapa e alegrava as noites com o seu berimbau.',
  fonte: cascudo('Lapinha', '430'),
}

const NOVENA_DE_NATAL: Costume = {
  texto:
    'Começa a novena de Natal. Ela nasceu para levar aos fiéis a riqueza da liturgia destes dias; a Igreja sugere que se una às Vésperas de 17 a 23 de dezembro, com as grandes antífonas do Ó.',
  fonte: diretorio('103'),
}

const ANTIFONAS_DO_O: Costume = {
  texto:
    'De hoje até o dia 23, a Igreja canta nas Vésperas, antes e depois do Magnificat, uma das sete grandes antífonas, chamadas antífonas do Ó porque todas começam por essa exclamação. Cada uma chama o Messias por um título tirado das Escrituras. Hoje: Ó Sabedoria, que saístes da boca do Altíssimo.',
  fonte: guerangerAdvento('508-509'),
}

const antifona = (texto: string, paginas: string): Costume => ({
  texto: `Antífona do Ó de hoje, cantada nas Vésperas antes e depois do Magnificat: ${texto}`,
  fonte: guerangerAdvento(paginas),
})

const EXPECTACAO: Costume = {
  texto:
    'Hoje era a festa da Expectação do Parto da Virgem, instituída na Espanha pelo X Concílio de Toledo, em 656, para contemplar Maria nos dias que precedem o nascimento do Filho. Por causa das antífonas destes dias, o povo a chamava Nossa Senhora do Ó.',
  fonte: guerangerAdvento('513-514'),
}

const SAO_TOME_ANTIGO: Costume = {
  texto:
    'No calendário antigo, hoje era a festa do apóstolo São Tomé. Em muitas Igrejas da Idade Média se acrescentava às antífonas do Ó uma dedicada a ele, que começava O Thoma Didyme.',
  fonte: guerangerAdvento('508, 520'),
}

const ANUNCIO_DO_NATAL: Costume = {
  texto:
    'Na véspera, no Ofício de Prima, o leitor cantava solenemente o anúncio do Natal do Martirológio Romano: "No ano cinco mil cento e noventa e nove da criação do mundo... Jesus Cristo, Deus eterno e Filho do eterno Pai... nasce em Belém de Judá, feito homem da Virgem Maria". Todos ficavam de pé e, ao ouvir "Belém", ajoelhavam-se. Hoje o anúncio pode ser cantado no começo da Missa da noite.',
  fonte: `${guerangerAdvento('536-537')}; ${MARTIROLOGIO_NATAL}; ${diretorio('111')}`,
}

const VIGILIA_EM_FAMILIA: Costume = {
  texto:
    'Guéranger guardava da infância a lembrança das famílias reunidas junto ao fogo, depois da ceia frugal da véspera, esperando a hora da Missa da meia-noite entre conversas sobre o mistério e cânticos de Natal; a ceia mais farta ficava para a volta da Missa.',
  fonte: guerangerNatal1('137-138'),
}

const ARVORE_E_CEIA: Costume = {
  texto:
    'Entre as Vésperas do Natal e a Missa da noite, a piedade popular conserva a inauguração da árvore de Natal, que lembra a árvore da vida no Éden e a árvore da Cruz, e a ceia de Natal, abençoada com uma oração em família. Entre os presentes deixados junto à árvore, deve haver algo para os pobres.',
  fonte: diretorio('109'),
}

const FOLIA_DE_REIS_COMECA: Costume = {
  texto:
    'Da véspera de Natal até a Candelária, 2 de fevereiro, a folia de Reis, representando os próprios Reis Magos, sai pelas casas à noite, com violas, cavaquinho e pandeiro, cantando à porta e recolhendo ofertas para a festa dos Santos Reis.',
  fonte: cascudo('Folia', '335-336'),
}

const BOAS_FESTAS: Costume = {
  texto:
    'Durante séculos, em muitos países do Ocidente, o ano começava no Natal. Daí vêm o costume de desejar boas festas, de dar presentes e de escrever cartas de bons votos nestes dias.',
  fonte: guerangerNatal1('127'),
}

const CICLO_DO_NATAL: Costume = {
  texto:
    'No Brasil, o Natal é a maior festa popular e forma um ciclo inteiro: de meados de dezembro até o Dia de Reis, 6 de janeiro, há pastoris, reisados, cheganças e outros autos tradicionais, sobretudo no interior.',
  fonte: cascudo('Natal', '521'),
}

const FIM_DO_ANO: Costume = {
  texto:
    'No último dia do ano, a piedade popular une dois sentimentos: pedir perdão pelos pecados e pelas graças perdidas, e agradecer os benefícios recebidos. Daí nasceram a exposição prolongada do Santíssimo e o canto do Te Deum em ação de graças. Em mosteiros e associações de fiéis, faz-se uma vigília de oração que termina com a Missa.',
  fonte: diretorio('114'),
}

export const DEZEMBRO: MonthTraditions = {
  celebracoes: {
    'santa-barbara': [
      {
        texto:
          'No Brasil, Santa Bárbara é invocada contra as tempestades, as grandes chuvas e sobretudo os trovões, tradição recebida de Portugal. Nas trovoadas se reza: "Santa Bárbara bendita, que no céu está escrito, com papel e água benta, aplacai esta tormenta!"',
        fonte: cascudo('Bárbara', '108'),
      },
      {
        texto:
          'A Legenda Áurea conta que, exposta nua por ordem do juiz, Bárbara pediu ao Senhor, que cobre o céu de nuvens, que cobrisse também o seu corpo, e um anjo desceu com uma túnica branca. Cascudo vê nessa prece a origem do patrocínio contra as tempestades.',
        fonte: `${cascudo('Bárbara', '108')}, citando a Légende dorée de Jacopo de Varazze, II, 321`,
        lenda: true,
      },
    ],
    'sao-nicolau': [
      {
        texto:
          'Na véspera da festa, em vários países da Europa, as crianças deixam sapatos, cestinhas ou meias na lareira, junto à porta ou num canto da casa, às vezes com feno, água ou uma cenoura para a montaria do santo. De manhã, as crianças que se comportaram bem encontram doces e brinquedos. São Nicolau é o padroeiro das crianças.',
        fonte: MCKNIGHT_NICOLAU,
      },
      {
        texto:
          'A lição do Breviário e a Legenda Áurea contam que um vizinho de Nicolau, caído na pobreza, estava para entregar as três filhas à prostituição por não ter dote para casá-las. Nicolau foi de noite à casa dele e lançou pela janela, às escondidas, ouro bastante para o dote de uma; fez o mesmo uma segunda e uma terceira vez, e as três se casaram honradamente.',
        fonte: `${guerangerAdvento('356-358')}; ${LEGENDA_AUREA_NICOLAU}`,
        lenda: true,
      },
    ],
    'imaculada-conceicao': [
      {
        texto:
          'Nas Vésperas da festa, a Igreja canta a antífona Tota pulchra es, Maria, et macula originalis non est in te: sois toda formosa, ó Maria, e a mancha original não está em vós.',
        fonte: guerangerAdvento('406-408'),
      },
      NOVENA_DA_IMACULADA,
    ],
    'nossa-senhora-de-loreto': [
      {
        texto:
          'Segundo a tradição de Loreto, a casa de Nazaré em que o Verbo se fez carne foi levada pelos anjos em 1291 para a Dalmácia e, em 1294, para um bosque perto de Recanati, na Itália, onde está até hoje. A festa da Trasladação nunca entrou no calendário universal, mas era celebrada em Roma, na Espanha e em muitas dioceses e ordens religiosas.',
        fonte: guerangerAdvento('443-445'),
        lenda: true,
      },
    ],
    'nossa-senhora-de-guadalupe': [
      {
        texto:
          'Em todo o continente americano, a proximidade do Natal é vivida com muitas expressões de piedade popular em torno da festa de Nossa Senhora de Guadalupe, que dispõem os fiéis a receber o Salvador. Citando São João Paulo II, a Igreja a chama de estrela radiante que iluminou o anúncio de Cristo aos povos da América.',
        fonte: diretorio('102'),
      },
    ],
    'santa-luzia': [
      {
        texto:
          'No interior do Brasil e entre os pescadores do litoral, o 13 de dezembro é dia guardado: não se caça nem se pesca. Santa Luzia, invocada nas doenças dos olhos, é das santas de culto mais fervoroso, com trezenas de devoção.',
        fonte: cascudo('Luzia', '448'),
      },
      {
        texto:
          'No sertão do Nordeste se faz a experiência de Santa Luzia: na noite do dia 12 se põem ao relento seis pedrinhas de sal, uma para cada mês de janeiro a junho; a que amanhece derretida anuncia chuva naquele mês. É costume popular de previsão do inverno, registrado por Euclides da Cunha em Os Sertões.',
        fonte: cascudo('Chuva', '225-226'),
      },
      {
        texto:
          'As atas do martírio, lidas no Breviário, contam que Luzia foi com a mãe doente ao túmulo de Santa Águeda, em Catânia, alcançou a cura dela e, de volta a Siracusa, deu aos pobres o dote que lhe cabia. Denunciada pelo noivo, foi levada ao prefeito Pascásio. A imagem dela com os olhos num prato vem de outra tradição, que os estudiosos ligam a uma homônima de Alexandria.',
        fonte: `${guerangerAdvento('473-474')}; ${cascudo('Luzia', '448')}`,
        lenda: true,
      },
    ],
    natal: [
      {
        texto:
          'Na noite de Natal, a Igreja propõe inaugurar o presépio de casa com uma oração em família: ler o nascimento de Jesus no Evangelho de São Lucas, cantar os cânticos de Natal e fazer pedidos e louvores, sobretudo pela boca das crianças.',
        fonte: diretorio('109'),
      },
      {
        texto:
          'No fim da Missa da noite, os fiéis podem ser convidados a beijar a imagem do Menino Jesus, que depois é colocada no presépio da Igreja.',
        fonte: diretorio('111'),
      },
      {
        texto:
          'No Brasil, o povo chama o Natal de noite de festa. Para esperar a Missa do Galo, à meia-noite, havia pastoris, lapinhas, reisados e outros autos; até o fim do século XVIII, alguns eram representados dentro das Igrejas.',
        fonte: cascudo('Natal', '521'),
      },
    ],
    'santo-estevao': [
      {
        texto:
          'Para honrar o primeiro diácono, era costume em muitas Igrejas que, na festa de Santo Estêvão, os diáconos exercessem todos os ofícios que a sua ordem permite.',
        fonte: guerangerNatal1('435-436'),
      },
    ],
    'sao-joao-evangelista': [
      {
        texto:
          'O Ritual Romano traz uma bênção do vinho para a festa de São João. Depois da Missa, o sacerdote abençoa o vinho levado pelo povo, em memória do apóstolo que bebeu veneno sem sofrer dano, e pede que todos os que dele beberem sejam protegidos.',
        fonte: `${ritual('Benedictio vini in Festo S. Joannis Ap. et Ev.', '429-431')}; ${guerangerNatal1('449')}`,
      },
      {
        texto:
          'Em muitos países, sobretudo na Alemanha, guardava-se o costume de tomar no fim da refeição o copo de São João, pondo a mesa sob a proteção do santo.',
        fonte: guerangerNatal1('449'),
      },
      {
        texto:
          'A tradição conta que os discípulos do herege Cerinto puseram veneno no cálice de João; ele fez o sinal da cruz sobre o cálice e dele saiu uma serpente. Por isso São João é representado com um cálice de onde sai uma serpente.',
        fonte: guerangerNatal1('449'),
        lenda: true,
      },
    ],
    'santos-inocentes': [
      {
        texto:
          'Desde o século VI, a Igreja celebra neste dia os meninos mortos por ódio a Cristo. Em muitos lugares, a piedade popular une à festa obras de caridade: ajuda às mães grávidas, incentivo à adoção e à educação das crianças.',
        fonte: diretorio('113'),
      },
    ],
    'sagrada-familia': [
      {
        texto:
          'A festa da Sagrada Família é ocasião de a família ir junta à Missa, renovar a consagração à Sagrada Família de Nazaré, receber a bênção dos filhos prevista no Ritual e, onde convier, renovar as promessas do matrimônio.',
        fonte: diretorio('112'),
      },
    ],
  },
  dias: {
    '12-01': [QUARESMA_DE_SAO_MARTINHO],
    '12-02': [COROA_DO_ADVENTO],
    '12-03': [NOVENA_DA_IMACULADA],
    '12-04': [PRESEPIO_EM_CASA],
    '12-05': [CANTICOS_NO_ADVENTO],
    '12-06': [PRESEPIOS_NO_BRASIL],
    '12-07': [PROCISSOES_DO_ADVENTO, NOVENA_DA_IMACULADA],
    '12-08': [CANTICOS_NO_ADVENTO],
    '12-09': [PASTORIS_EM_DEZEMBRO],
    '12-10': [LAPINHA_DE_CARDIM],
    '12-11': [LAPINHA_DO_RIO],
    '12-12': [PRESEPIOS_NO_BRASIL],
    '12-13': [PASTORIS_EM_DEZEMBRO],
    '12-14': [COROA_DO_ADVENTO],
    '12-15': [PRESEPIO_EM_CASA],
    '12-16': [NOVENA_DE_NATAL],
    '12-17': [ANTIFONAS_DO_O, NOVENA_DE_NATAL],
    '12-18': [
      antifona('Ó Adonai, guia da casa de Israel, que aparecestes a Moisés na chama da sarça ardente.', '512'),
      EXPECTACAO,
    ],
    '12-19': [antifona('Ó Raiz de Jessé, erguida como estandarte dos povos.', '516')],
    '12-20': [antifona('Ó Chave de Davi e cetro da casa de Israel, que abris e ninguém fecha.', '518')],
    '12-21': [antifona('Ó Oriente, esplendor da luz eterna e sol de justiça.', '526'), SAO_TOME_ANTIGO],
    '12-22': [antifona('Ó Rei das nações e desejado delas, pedra angular.', '528')],
    '12-23': [antifona('Ó Emanuel, nosso Rei e legislador, esperança das nações.', '530')],
    '12-24': [ANUNCIO_DO_NATAL, VIGILIA_EM_FAMILIA, ARVORE_E_CEIA, FOLIA_DE_REIS_COMECA],
    '12-26': [BOAS_FESTAS],
    '12-27': [CICLO_DO_NATAL],
    '12-28': [FOLIA_DE_REIS_COMECA],
    '12-29': [BOAS_FESTAS],
    '12-30': [CICLO_DO_NATAL],
    '12-31': [FIM_DO_ANO],
  },
}
