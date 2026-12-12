import type { Costume } from '../types'
import { type MonthTraditions, cascudo, diretorio } from './fontes'
import {
  guerangerDepoisPentecostes1,
  guerangerDepoisPentecostes3,
  guerangerTempoPascal2,
  guerangerTempoPascal3,
} from './fontes-mai-jul'

const MES_DE_MARIA: Costume = {
  texto:
    'Maio é o mês de Maria. Pouco a pouco os fiéis passaram a dedicar a Nossa Senhora o mês inteiro, que quase sempre cai no Tempo Pascal, para unir a própria alegria da Páscoa à alegria da Mãe que, naqueles quarenta dias, tornava a ver o Filho ressuscitado.',
  fonte: `${guerangerTempoPascal2('591')}; ${guerangerTempoPascal3('165')}`,
}

const MES_DE_MARIA_PASCAL: Costume = {
  texto:
    'Como o mês de maio coincide em grande parte com os cinquenta dias da Páscoa, a Igreja pede que as devoções marianas deste mês contemplem Maria junto à cruz e no Cenáculo, à espera do Espírito Santo, e lembrem o seu lugar no Batismo, na Crisma e na Eucaristia.',
  fonte: diretorio('190-191'),
}

const ROGACOES: Costume = {
  texto:
    'Na segunda, terça e quarta-feira antes da Ascensão caem as Rogações, ou Ladainhas Menores. Começaram no século V em Vienne, na Gália, quando o bispo São Mamerto mandou três dias de penitência e procissões por causa das calamidades. O povo sai cantando a Ladainha de Todos os Santos e pede a Deus a bênção sobre os frutos da terra e o trabalho humano.',
  fonte: `${guerangerTempoPascal3('130-135')}; ${cascudo('Ladainhas', '426')}; ${diretorio('245')}`,
}

const NOVENA_DE_PENTECOSTES: Costume = {
  texto:
    'Entre a Ascensão e Pentecostes, os Apóstolos perseveraram em oração com Maria, a Mãe de Jesus, à espera do Espírito Santo. Daí nasceu a novena de Pentecostes, muito querida dos fiéis, que acompanha os textos da liturgia desses dias até a vigília.',
  fonte: diretorio('155'),
}

export const MAIO: MonthTraditions = {
  celebracoes: {
    'sao-jose-operario': [
      {
        texto:
          'Pio XII instituiu em 1955 a festa de São José Operário no 1.º de maio. A piedade popular confia ao carpinteiro de Nazaré os trabalhadores e os artesãos, que têm nele um modelo singular.',
        fonte: diretorio('220 e nota 299'),
      },
      {
        texto:
          'Depois de Santo Antônio, São José é o santo que mais dá nome a paróquias no Brasil. Diz o povo que quem crê em São José tem o trabalho garantido e nunca lhe falta o pão.',
        fonte: cascudo('José', '415'),
      },
    ],
    'filipe-e-tiago': [
      {
        texto:
          'Os corpos de São Filipe e São Tiago repousam em Roma, na basílica dos Santos Apóstolos, e são contados entre os maiores tesouros da cidade. O antigo dia da festa, 1.º de maio, era provavelmente o aniversário da trasladação dessas relíquias.',
        fonte: guerangerTempoPascal2('431'),
      },
    ],
    'nossa-senhora-de-fatima': [
      {
        texto:
          'Em alguns países, os fiéis se reúnem para rezar no dia 13 de cada mês, em memória das aparições de Nossa Senhora em Fátima.',
        fonte: diretorio('189'),
      },
      {
        texto:
          'Depois das aparições de Fátima, em 1917, a devoção ao Imaculado Coração de Maria se espalhou por toda parte. Em 1942, no 25.º aniversário das aparições, Pio XII consagrou a Igreja e o gênero humano ao Imaculado Coração de Maria.',
        fonte: diretorio('174'),
      },
    ],
    'nossa-senhora-auxiliadora': [
      {
        texto:
          'Depois da vitória de Lepanto, alcançada pela intercessão de Nossa Senhora contra a frota turca, São Pio V acrescentou à Ladainha de Nossa Senhora a invocação Auxilium Christianorum, Auxílio dos Cristãos.',
        fonte: guerangerTempoPascal2('591-592'),
      },
    ],
    visitacao: [
      {
        texto:
          'A festa da Visitação foi instituída por Urbano VI em 1389 para pedir a Nossa Senhora o fim do cisma que dividia a Igreja. O Papa aconselhou o jejum na véspera e deu à festa uma oitava.',
        fonte: guerangerDepoisPentecostes3('497-498'),
      },
    ],
    ascensao: [
      {
        texto:
          'No rito antigo, depois do Evangelho da Missa da Ascensão, um acólito apagava o círio pascal, aceso desde a noite da Ressurreição. Era o sinal de que terminavam os quarenta dias em que o Senhor ressuscitado esteve visível entre os seus.',
        fonte: guerangerTempoPascal3('175, 180'),
      },
      {
        texto:
          'Na Idade Média, antes da Missa da Ascensão, fazia-se uma procissão solene recordando a caminhada de Jesus com os discípulos até o Monte das Oliveiras. Abençoavam-se também o pão e os frutos novos, em memória da última refeição do Senhor com os Apóstolos.',
        fonte: guerangerTempoPascal3('170, 174'),
      },
      {
        texto:
          'Uma tradição antiga diz que o Senhor subiu ao céu ao meio-dia. Por isso as carmelitas da reforma de Santa Teresa se reúnem no coro ao meio-dia da Ascensão para contemplar o mistério.',
        fonte: guerangerTempoPascal3('184'),
        lenda: true,
      },
      {
        texto:
          'No Brasil, a quinta-feira da Ascensão é chamada Dia da Hora. Diz o povo que nesse dia as orações e as promessas têm mais força, que nenhum feitiço faz mal e que os ovos postos entre o meio-dia e a uma hora não se estragam.',
        fonte: `${cascudo('Horas', '375')}; ${cascudo('Ovo e a Galinha', '558')}`,
        lenda: true,
      },
      ROGACOES,
      NOVENA_DE_PENTECOSTES,
    ],
    pentecostes: [
      {
        texto:
          'A festa do Divino Espírito Santo veio de Portugal, onde a Rainha Santa Isabel a estabeleceu no século XIV, e chegou ao Brasil no século XVI. Escolhe-se um Imperador do Divino, criança ou adulto, que preside a festa num trono armado, o Império, com sua corte. Há Missa cantada, procissão e leilão de prendas. Em 1822, o título de Imperador do Brasil foi escolhido porque o povo estava mais acostumado com o Imperador do Divino do que com o nome de rei.',
        fonte: cascudo('Divino', '294'),
      },
      {
        texto:
          'Para preparar a festa, a Folia do Divino, grupo de músicos e cantores, percorre a região com a Bandeira do Divino, pintada com a Pomba, pedindo e recebendo ofertas de toda espécie. Por onde passa, a bandeira é recebida com devoção, e há folias que andam semanas ou meses inteiros.',
        fonte: `${cascudo('Divino', '294')}; ${cascudo('Folia', '335-336')}`,
      },
      {
        texto:
          'Na Idade Média, Pentecostes era chamado Páscoa das rosas: a cor e o perfume da rosa lembravam as línguas de fogo. No século XIII, durante a Missa, soltava-se uma pomba dentro da Igreja e lançavam-se do teto flores e estopa acesa.',
        fonte: guerangerTempoPascal3('294'),
      },
      {
        texto:
          'Desde o século XI canta-se o Veni Creator Spiritus na Hora Terça de Pentecostes, e daí veio o costume de cantá-lo antes da Missa do dia. Com ele e com o Veni Sancte Spiritus os fiéis costumam invocar o Espírito Santo ao começar qualquer obra.',
        fonte: `${guerangerTempoPascal3('295')}; ${diretorio('156')}`,
      },
    ],
    'santissima-trindade': [
      {
        texto:
          'A devoção à Santíssima Trindade foi muito viva na Idade Média, sobretudo na época carolíngia, e João XXII estendeu a festa a toda a Igreja latina em 1334.',
        fonte: diretorio('157'),
      },
      {
        texto:
          'Muitas devoções começam com o sinal da cruz "em nome do Pai e do Filho e do Espírito Santo" e terminam com o Glória ao Pai. Há também o Triságio, "Santo Deus, Santo Forte, Santo Imortal, tende piedade de nós", rezado em louvor da Trindade em vários países e ordens religiosas.',
        fonte: diretorio('157, 159'),
      },
    ],
    'corpus-christi': [
      {
        texto:
          'A procissão de Corpus Christi é a mais solene das procissões que Portugal trouxe ao Brasil. Já em 1549, na Bahia, o Padre Manuel da Nóbrega contava uma procissão de Corpus Christi "mui solene", com as ruas muito enramadas, danças e toda a artilharia disparando.',
        fonte: cascudo('Corpus Christi', '256'),
      },
      {
        texto:
          'Para a passagem do Santíssimo, enfeitam-se as ruas e as janelas e cobrem-se de flores os caminhos. Ao longo do percurso armam-se altares de repouso, onde a procissão para. A Igreja pede que esses enfeites levem todos a manifestar a fé em Cristo, sem espírito de competição.',
        fonte: `${guerangerDepoisPentecostes1('267, 270')}; ${diretorio('162')}`,
      },
      {
        texto:
          'Desde que Dom João I fez de São Jorge o padroeiro de Portugal, a imagem do santo, montada num cavalo branco e cercada de aparato militar, saía na procissão de Corpus Christi. No Rio de Janeiro, em São Paulo e na Bahia, era a figura que mais atraía o povo.',
        fonte: `${cascudo('Jorge', '414-415')}; ${cascudo('Corpus Christi', '256')}`,
      },
      {
        texto:
          'A festa foi estendida a toda a Igreja por Urbano IV em 1264. A procissão nasceu depois, da devoção dos próprios fiéis, e já aparece nos concílios de Sens e de Paris em 1320 e 1323. Logo surgiram as custódias, para que todos pudessem ver a Hóstia santa.',
        fonte: `${diretorio('160')}; ${guerangerDepoisPentecostes1('287-289')}`,
      },
      {
        texto:
          'Corre uma superstição antiga: se Corpus Christi, que é festa móvel, cair no dia de São João, o mundo acabará pelo fogo.',
        fonte: cascudo('Corpus Christi', '256'),
        lenda: true,
      },
    ],
    'sagrado-coracao': [
      {
        texto:
          'Em junho de 1675, durante a oitava de Corpus Christi, Santa Margarida Maria, visitandina de Paray-le-Monial, ouviu do Senhor o pedido de que a sexta-feira depois da oitava fosse dedicada a uma festa do seu Coração, com comunhão e um ato de reparação. Em 1856, Pio IX estendeu a festa a toda a Igreja.',
        fonte: guerangerDepoisPentecostes1('451-455'),
      },
      {
        texto:
          'Entre as devoções ao Sagrado Coração que a Igreja recomenda estão a consagração pessoal e a da família, a Ladainha do Sagrado Coração, o ato de reparação e a prática das primeiras sextas-feiras do mês.',
        fonte: diretorio('171'),
      },
      {
        texto:
          'Em 1720, durante a peste de Marselha, o bispo Belsunce consagrou a diocese ao Sagrado Coração de Jesus, e conta-se que a epidemia logo cedeu. O fato correu o mundo e levou várias dioceses da França a celebrar a festa.',
        fonte: guerangerDepoisPentecostes1('454'),
        lenda: true,
      },
    ],
    'imaculado-coracao': [
      {
        texto:
          'A memória do Imaculado Coração de Maria vem logo depois da solenidade do Sagrado Coração, sinal da união entre os dois. As devoções a ele se parecem com as do Coração de Jesus: consagração das pessoas, das famílias e das nações, reparação pela oração e pela penitência e a comunhão nos cinco primeiros sábados.',
        fonte: diretorio('174'),
      },
    ],
  },
  dias: {
    '05-04': [MES_DE_MARIA],
    '05-05': [MES_DE_MARIA_PASCAL],
    '05-06': [MES_DE_MARIA],
    '05-07': [MES_DE_MARIA_PASCAL],
    '05-08': [MES_DE_MARIA],
    '05-09': [MES_DE_MARIA_PASCAL],
    '05-11': [MES_DE_MARIA],
    '05-15': [MES_DE_MARIA_PASCAL],
    '05-16': [MES_DE_MARIA],
    '05-17': [MES_DE_MARIA_PASCAL],
    '05-19': [MES_DE_MARIA],
    '05-23': [MES_DE_MARIA_PASCAL],
    '05-28': [MES_DE_MARIA],
  },
}
