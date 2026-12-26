import { NOVENA_ART } from '../art'
import type { Novena } from '../types'

export const NOVENA_SAO_JUDAS: Novena = {
  id: 'novena-sao-judas',
  titulo: 'Novena de São Judas Tadeu',
  santos: ['simao-e-judas'],
  dias: 9,
  cor: '#2f7a5a',
  simbolo: 'chama',
  gancho: 'O apóstolo que muitos esqueceram por causa do nome, e que o povo procura quando nada mais resolve.',
  resumo: 'Três vezes o Pai-Nosso, a Ave-Maria e o Glória, e a oração ao padroeiro das causas sem remédio.',
  epoca: { tipo: 'fixa', inicio: '10-19', festa: '10-28' },
  quando: 'De 19 a 27 de outubro, véspera da festa. Muita gente também a reza para chegar ao dia 28 de cada mês.',
  motivo: 'Costume tradicional: a novena ao padroeiro das causas difíceis, espalhada pelo mundo a partir de 1929.',
  historia: [
    { quando: 'Século XIV', texto: 'Conta-se que Jesus disse a Santa Brígida, da Suécia, que recorresse a São Judas com confiança, porque ele gosta de acudir.' },
    { quando: '1929', texto: 'Em Chicago, o padre James Tort começa a novena com operários das siderúrgicas. Na festa, mais de mil pessoas ficam do lado de fora da Igreja.' },
    { quando: '1940 e 1941', texto: 'Nasce em São Paulo a paróquia do Jabaquara, hoje santuário. No ano seguinte, a festa de São Judas passa a ser feita todo dia 28.' },
    { quando: '1951', texto: 'No Porto, em Portugal, sai com aprovação da Igreja a folhinha com a oração e o modo de fazer a novena que você reza aqui.' },
    { quando: '1956', texto: 'Num momento difícil do Flamengo, um jornal do Rio publica a mesma prece, em outra tradução, para a torcida rezar.' },
  ],
  sinal: {
    titulo: 'A chama',
    texto: 'A chama sobre a cabeça lembra Pentecostes, quando o Espírito Santo desceu sobre os apóstolos. A medalha lembra uma tradição antiga: conta-se que São Judas levou ao rei Abgar, de Edessa, um pano com o rosto de Jesus, e o rei ficou curado.',
  },
  imagens: NOVENA_ART['novena-sao-judas'],
  passos: [
    { tipo: 'conhecida', oracao: 'sinal-da-cruz' },
    { tipo: 'conhecida', oracao: 'pai-nosso', seguidas: ['ave-maria', 'gloria-ao-pai'], vezes: 3 },
    {
      tipo: 'oracao',
      titulo: 'A São Judas Tadeu',
      texto: [
        'São Judas Tadeu, glorioso Apóstolo, fiel servo e amigo de Jesus, o nome do traidor é causa de serdes esquecido por muitos, mas a Santa Igreja honra-vos e invoca-vos universalmente, como padroeiro de casos desesperados e sem remédio. Intercedei por mim, que sou tão miserável, ponde em prática, eu vo-lo rogo, o privilégio particular que vos é concedido, a fim de trazer ajuda pronta e visível onde isso é quase impossível. Vinde valer-me nesta grande aflição, para que eu possa receber as consolações e socorros do Céu em todas as minhas necessidades e sofrimentos, particularmente',
        '(Diga aqui a graça que você pede.)',
        'e que eu possa bendizer a Deus convosco e todos os eleitos, por toda a eternidade.',
        'Eu vos prometo, bem-aventurado São Judas Tadeu, ter sempre presente esta grande graça e não cessar de honrar-vos, como meu especial e poderoso Padroeiro, fazendo quanto possa para espalhar a devoção para convosco. Assim seja.',
      ],
      arte: 'cena',
    },
    {
      tipo: 'oracao',
      titulo: 'Invocação',
      texto: [
        'São Judas Tadeu, rogai por nós e por todos os que vos honram e vos invocam!',
      ],
      arte: 'simbolo',
    },
    { tipo: 'conhecida', oracao: 'sinal-da-cruz' },
  ],
  fontes: [
    'Folhinha São Judas Tadeu, com "Pode imprimir-se" da diocese do Porto, 7 de dezembro de 1951 (archive.org/details/sao-judas-tadeu). Só a grafia foi atualizada.',
    'Ficaram de fora as versões que mandam publicar ou deixar cópias, e as que garantem o resultado.',
  ],
}
