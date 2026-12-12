import { type MonthTraditions, cascudo, diretorio, guerangerNatal2, ritual } from './fontes'
import { guerangerSeptuagesima, ritualTitulo } from './fontes-fev-abr'

export const FEVEREIRO: MonthTraditions = {
  celebracoes: {
    'apresentacao-do-senhor': [
      {
        texto:
          'Hoje se benzem as velas: é uma das três grandes bênçãos do ano, ao lado da bênção das cinzas e da bênção dos ramos. Depois da bênção, o clero e o povo saem em procissão com as velas acesas nas mãos, cantando "Adorna o teu tálamo, Sião, e recebe o Cristo Rei".',
        fonte: `${guerangerNatal2('532-533')}; ${ritualTitulo('Titulus IX, caput II', 'De processione in festo Purificationis B. M. V.', '310-313')}`,
      },
      {
        texto:
          'Os liturgistas antigos viam na vela benta uma imagem do próprio Cristo: a cera, feita pela abelha, é a carne virginal do Menino; o pavio, a sua alma; a chama, a sua divindade, luz que veio clarear as nossas trevas.',
        fonte: guerangerNatal2('534'),
      },
      {
        texto:
          'Antigamente, era uma honra para os fiéis levar as próprias velas à Igreja na Candelária, para serem bentas junto com as do clero. A Igreja as benze também para o uso dos fiéis em casa, e elas devem ser acesas junto ao leito dos moribundos, sinal da imortalidade que Cristo nos mereceu e da proteção de Nossa Senhora.',
        fonte: guerangerNatal2('534-535'),
      },
      {
        texto:
          'A Igreja pede que as velas guardadas nas casas sejam vistas como sinal de Cristo, luz do mundo, e expressão de fé, e que a festa popular de 2 de fevereiro não esqueça que ela é, antes de tudo, festa do Senhor apresentado no Templo.',
        fonte: diretorio('123'),
      },
      {
        texto:
          'No dia de Nossa Senhora das Candeias, as velas são bentas e levadas em procissão, dentro ou fora das Igrejas. E a folia de Reis, feita a festa de 6 de janeiro, reúne-se para uma ceia no dia das Candeias.',
        fonte: `${cascudo('Vela', '786')}; ${cascudo('Folia', '336')}`,
      },
    ],
    'sao-bras': [
      {
        texto:
          'Na festa de São Brás, o Ritual Romano manda benzer velas. O sacerdote encosta duas velas cruzadas na garganta de cada fiel, ajoelhado diante do altar, e diz: "Pela intercessão de São Brás, bispo e mártir, Deus te livre do mal da garganta e de qualquer outro mal".',
        fonte: ritual('Benedictio candelarum in festo S. Blasii Episcopi et Martyris', '436-437'),
      },
      {
        texto:
          'O Breviário conta que, quando Brás estava preso em Sebaste, levaram até ele um menino desenganado pelos médicos, com uma espinha atravessada na garganta, e o santo o curou. Daí vem a devoção a São Brás contra os males da garganta.',
        fonte: `${guerangerSeptuagesima('235-236')}; ${cascudo('Brás', '144')}`,
        lenda: true,
      },
      {
        texto:
          'No Brasil, quando alguém se engasga, o gesto mais comum é bater-lhe nas costas dizendo "São Brás! São Brás!" até o incômodo passar. Em Portugal se diz: "No 1.º jejuarás, o 2.º guardarás e no 3.º irás a São Brás".',
        fonte: cascudo('Brás', '144'),
      },
    ],
    'santa-agueda': [
      {
        texto:
          'Na Sicília, conta-se que mais de uma vez o véu de Santa Águeda, levado diante da lava do Etna, deteve a torrente de fogo que descia sobre Catânia, a cidade do seu martírio.',
        fonte: guerangerSeptuagesima('245'),
        lenda: true,
      },
    ],
  },
  dias: {},
}
