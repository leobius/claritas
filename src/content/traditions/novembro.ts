import { type MonthTraditions, cascudo, diretorio } from './fontes'
import { enchiridion, guerangerPentecostes6, martirologio, quasPrimas } from './fontes-ago-nov'

export const NOVEMBRO: MonthTraditions = {
  celebracoes: {
    'todos-os-santos': [
      {
        texto:
          'Roma, que dedicara o Panteão a todos os seus deuses, consagrou-o depois aos mártires e a Maria, sua Rainha. Mais tarde a festa passou a abranger todos os santos e, em 835, a pedido do Papa Gregório IV, Luís, o Piedoso, tornou-a obrigatória em seu reino, no dia 1.º de novembro; a Igreja inteira a acolheu com reverência e amor.',
        fonte: guerangerPentecostes6('64-65'),
      },
      {
        texto:
          'Nos países católicos acendem-se velas nas sepulturas no Dia de Finados e também em Todos os Santos, sinal da fé e das orações pelos mortos, costume que vem desde as catacumbas.',
        fonte: cascudo('Alumiação', '44'),
      },
    ],
    finados: [
      {
        texto:
          'A comemoração de todos os fiéis defuntos no dia seguinte a Todos os Santos foi instituída em 998 por Santo Odilão, abade de Cluny, para todos os mosteiros sob sua autoridade. O mundo cristão aplaudiu o decreto.',
        fonte: guerangerPentecostes6('102-103'),
      },
      {
        texto:
          'No Brasil, as sepulturas são cobertas de flores e de velas acesas, e o povo visita os cemitérios. Em Manaus chama-se "alumiação" a exposição de milhares de velas ao redor dos túmulos no dia 2 de novembro. Em muitos lugares, até hoje, não se caça nem se pesca no Dia dos Mortos.',
        fonte: `${cascudo('Finados', '329-330')}; ${cascudo('Alumiação', '44')}`,
      },
      {
        texto:
          'A piedade popular para com os mortos inclui a novena em preparação para o dia 2 de novembro e a oitava que o prolonga, a visita aos cemitérios para cuidar dos túmulos da família e enfeitá-los com flores e lâmpadas, e os sufrágios: esmolas, obras de misericórdia, jejum, indulgências e sobretudo orações, como o De profundis e o "Requiem aeternam", o "Dai-lhes, Senhor, o descanso eterno".',
        fonte: diretorio('260'),
      },
      {
        texto:
          'A Igreja concede indulgência plenária, aplicável somente às almas do purgatório, a quem visita devotamente um cemitério e reza pelos defuntos, ainda que só mentalmente, em cada um dos dias de 1.º a 8 de novembro; e também a quem, no dia de Finados, visita piedosamente uma igreja ou oratório e ali reza o Pai-Nosso e o Creio.',
        fonte: enchiridion('29, § 1'),
      },
    ],
    'sao-martinho': [
      {
        texto:
          'O dia 11 de novembro foi por séculos dia santo de guarda e trazia consigo o breve retorno do bom tempo chamado "verão de São Martinho"; na cristandade latina, rivalizava com o dia de São João nas festas que provocava.',
        fonte: guerangerPentecostes6('277'),
      },
      {
        texto:
          'Ainda catecúmeno e soldado, Martinho encontrou em Amiens um pobre nu que lhe pedia esmola em nome de Cristo e, não tendo mais nada, deu-lhe metade da sua capa militar. Na noite seguinte, Cristo apareceu-lhe vestido com aquela metade e disse: "Martinho, ainda catecúmeno, cobriu-me com esta veste".',
        fonte: guerangerPentecostes6('278'),
      },
      {
        texto:
          'Em Portugal, no fim do outono, o dia de São Martinho é festejado com o magusto: castanhas assadas acompanhadas de vinho ou água-pé.',
        fonte: cascudo('Mangusta', '464'),
      },
    ],
    'apresentacao-de-nossa-senhora': [
      {
        texto:
          'O Oriente celebrava havia ao menos sete séculos a entrada da Mãe de Deus no Templo de Jerusalém quando, em 1372, Gregório XI permitiu pela primeira vez que a festa fosse celebrada pela corte pontifícia em Avinhão.',
        fonte: guerangerPentecostes6('345'),
      },
      {
        texto:
          'Depois que Sisto V restituiu a festa ao Breviário, em 1585, o clero e os religiosos adotaram o costume de renovar seus santos votos neste dia, em que Nossa Senhora abriu diante deles o caminho da consagração a Deus.',
        fonte: guerangerPentecostes6('347'),
      },
    ],
    'santa-cecilia': [
      {
        texto:
          'As antífonas do Ofício de Santa Cecília vêm de suas Atas antigas. Uma delas a mostra cantando a Deus no coração enquanto soavam os instrumentos da festa de núpcias, "Cantantibus organis". Dessa melodia silenciosa nasceu a ideia de representá-la como rainha da harmonia e padroeira da música.',
        fonte: guerangerPentecostes6('366'),
      },
    ],
    'santa-catarina-de-alexandria': [
      {
        texto:
          'Diz o Martirológio Romano que Catarina, depois do cárcere e dos açoites em Alexandria, foi decapitada sob o imperador Maximino, e que seu corpo foi levado milagrosamente pelos anjos ao monte Sinai, onde muitos cristãos vinham venerá-lo.',
        fonte: martirologio('25 de novembro', '363'),
        lenda: true,
      },
      {
        texto:
          'Uma antiga sequência de sua festa canta que Catarina, nobre e estudiosa desde a juventude, levada diante do imperador, reduziu ao silêncio cinquenta filósofos com sua eloquência.',
        fonte: guerangerPentecostes6('400'),
        lenda: true,
      },
    ],
    'cristo-rei': [
      {
        texto:
          'Pio XI instituiu a festa de Cristo Rei em 1925, no último domingo de outubro, logo antes de Todos os Santos, e mandou que nesse dia se renovasse todos os anos a consagração do gênero humano ao Sagrado Coração de Jesus.',
        fonte: quasPrimas('28-29'),
      },
      {
        texto:
          'A Igreja concede indulgência plenária a quem, na solenidade de Cristo Rei, reza publicamente o ato de consagração do gênero humano a Jesus Cristo Rei, que começa "Iesu dulcissime, Redemptor humani generis", "Dulcíssimo Jesus, Redentor do gênero humano"; nos demais dias, a indulgência é parcial.',
        fonte: enchiridion('2'),
      },
    ],
  },
  dias: {},
}
