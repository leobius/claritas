import { NOVENA_ART } from '../art'
import type { Novena, NovenaStep } from '../types'

const ASK = '(Diga aqui a graça que você pede.)'
const TRUST: NovenaStep = { tipo: 'conhecida', oracao: 'pai-nosso', seguidas: ['ave-maria', 'gloria-ao-pai'], entre: 'Sagrado Coração de Jesus, confio e espero em vós.', arte: 'simbolo' }

export const NOVENA_SAGRADO_CORACAO: Novena = {
  id: 'novena-sagrado-coracao',
  titulo: 'Novena ao Sagrado Coração de Jesus',
  santos: ['santa-margarida-maria-alacoque', 'padre-pio'],
  dias: 9,
  cor: '#b3322b',
  simbolo: 'coracao',
  gancho: 'Pedi, buscai, batei. Três frases de Jesus que o Padre Pio repetia todos os dias.',
  resumo: 'Três palavras de Jesus no Evangelho, e a graça pedida em cada uma. É a oração que o Padre Pio rezava por quem se recomendava a ele.',
  epoca: { tipo: 'movel', festa: 'sagrado-coracao' },
  quando: 'Nos nove dias antes da festa do Sagrado Coração, numa sexta-feira de junho. O Padre Pio a rezava todos os dias.',
  motivo: 'Costume tradicional: a novena antes da festa do Sagrado Coração, na sexta-feira da semana depois de Corpus Christi.',
  historia: [
    { quando: 'Fim de 1673', texto: 'Num convento de Paray-le-Monial, na França, a irmã Margarida Maria conta que Jesus lhe mostrou o seu Coração, ardendo de amor por todos.' },
    { quando: '23 de agosto de 1856', texto: 'A pedido de bispos de quase todo o mundo, o Papa Pio IX estende a festa do Sagrado Coração a toda a Igreja.' },
    { quando: '1867 e 1871', texto: 'O Apostolado da Oração começa no Recife e depois em Itu, em São Paulo. Em 1913 já tem 1.390 centros no Brasil e mantém viva a devoção.' },
    { quando: '20 de novembro de 1916', texto: 'Uma carta ao Padre Pio diz que uma devota fará por ele "uma novena irresistível ao Coração de Jesus". A oração já existia, e não se sabe quem a escreveu.' },
    { quando: 'Nos anos seguintes', texto: 'Em San Giovanni Rotondo, na Itália, o Padre Pio a reza por muitos anos com os frades, depois do terço, por todos os que lhe pediam orações.' },
  ],
  sinal: {
    titulo: 'O Coração em chamas',
    texto: 'Santa Margarida Maria contou que viu o Coração de Jesus em chamas, com a ferida aberta, uma coroa de espinhos em volta e uma cruz em cima. As chamas são o amor. Os espinhos são os nossos pecados.',
  },
  imagens: NOVENA_ART['novena-sagrado-coracao'],
  passos: [
    { tipo: 'conhecida', oracao: 'sinal-da-cruz' },
    {
      tipo: 'oracao',
      titulo: 'Pedi e recebereis',
      texto: ['Ó meu Jesus, que dissestes: "Em verdade vos digo, pedi e recebereis, buscai e achareis, batei e vos será aberto", eis que eu bato, eu busco, eu peço a graça', ASK],
    },
    TRUST,
    {
      tipo: 'oracao',
      titulo: 'Em meu nome',
      texto: ['Ó meu Jesus, que dissestes: "Em verdade vos digo, tudo o que pedirdes a meu Pai em meu nome, ele vos concederá", eis que ao vosso Pai, em vosso nome, eu peço a graça', ASK],
    },
    TRUST,
    {
      tipo: 'oracao',
      titulo: 'As minhas palavras não passarão',
      texto: ['Ó meu Jesus, que dissestes: "Em verdade vos digo, o céu e a terra passarão, mas as minhas palavras não passarão", eis que, apoiado na firmeza infalível das vossas santas palavras, eu peço a graça', ASK],
    },
    TRUST,
    {
      tipo: 'oracao',
      titulo: 'Ao Coração de Jesus',
      texto: [
        'Ó Sagrado Coração de Jesus, a quem é impossível não ter compaixão dos infelizes, tende piedade de nós, pobres pecadores, e concedei-nos a graça que vos pedimos por intercessão do Coração Imaculado de Maria, vossa e nossa terna Mãe.',
        'São José, pai adotivo do Sagrado Coração de Jesus, rogai por nós.',
      ],
      arte: 'cena',
    },
    { tipo: 'conhecida', oracao: 'salve-rainha', arte: 'cena' },
    { tipo: 'conhecida', oracao: 'sinal-da-cruz' },
  ],
  fontes: [
    'Oração italiana sem autor conhecido, rezada todos os dias pelo Padre Pio, traduzida para o app (sanpiodapietrelcina.org/novena.htm). A ordem é a dos Grupos de Oração do Padre Pio, San Giovanni Rotondo, junho de 2025.',
    'O Sinal da Cruz, no começo e no fim, não está no texto italiano.',
  ],
}
