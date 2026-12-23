import type { ChantLyrics, LyricLine } from '../types'

const REFRAO: readonly LyricLine[] = [
  { la: 'Gaude, gaude! Emmanuel', pt: 'Alegra-te, alegra-te! O Emanuel' },
  { la: 'nascetur pro te, Israel.', pt: 'nascerá por ti, Israel.' },
]

const lyrics: ChantLyrics = {
  slug: 'veni-veni-emmanuel',
  palavra: {
    latim: 'Emmanuel',
    sentido: 'Em hebraico, "Deus conosco". O Evangelho dá esse nome a Jesus (Mt 1,23): em vez de olhar de longe, Deus veio morar com a gente.',
  },
  estrofes: [
    [
      { la: 'Veni, veni, Emmanuel,', pt: 'Vinde, vinde, Emanuel,' },
      { la: 'captivum solve Israel,', pt: 'libertai Israel cativo,' },
      { la: 'qui gemit in exsilio,', pt: 'que geme no exílio,' },
      { la: 'privatus Dei Filio.', pt: 'privado do Filho de Deus.' },
      ...REFRAO,
    ],
    [
      { la: 'Veni, veni, Rex gentium,', pt: 'Vinde, vinde, Rei das nações,' },
      { la: 'veni, Redemptor omnium,', pt: 'vinde, Redentor de todos,' },
      { la: 'ut salves tuos famulos', pt: 'para salvar os vossos servos,' },
      { la: 'peccati sibi conscios.', pt: 'que reconhecem o seu pecado.' },
      ...REFRAO,
    ],
    [
      { la: 'Veni, veni, o Oriens,', pt: 'Vinde, vinde, ó Sol nascente,' },
      { la: 'solare nos adveniens,', pt: 'consolai-nos com a vossa chegada,' },
      { la: 'noctis depelle nebulas,', pt: 'afastai as névoas da noite' },
      { la: 'dirasque noctis tenebras.', pt: 'e a sua terrível escuridão.' },
      ...REFRAO,
    ],
    [
      { la: 'Veni, clavis Davidica,', pt: 'Vinde, Chave de Davi,' },
      { la: 'regna reclude caelica,', pt: 'abri os reinos do céu,' },
      { la: 'fac iter tutum superum,', pt: 'tornai seguro o caminho do alto' },
      { la: 'et claude vias inferum.', pt: 'e fechai os caminhos do inferno.' },
      ...REFRAO,
    ],
    [
      { la: 'Veni, o Iesse virgula,', pt: 'Vinde, ó pequeno ramo de Jessé,' },
      { la: 'ex hostis tuos ungula,', pt: 'livrai os vossos das garras do inimigo,' },
      { la: 'de specu tuos tartari', pt: 'e da caverna da morte,' },
      { la: 'educ et antro barathri.', pt: 'do fundo do abismo, fazei-os sair.' },
      ...REFRAO,
    ],
    [
      { la: 'Veni, veni, Adonai,', pt: 'Vinde, vinde, Adonai,' },
      { la: 'qui populo in Sinai', pt: 'que ao povo, no Sinai,' },
      { la: 'legem dedisti vertice', pt: 'destes a Lei do alto do monte,' },
      { la: 'in maiestate gloriae.', pt: 'na majestade da glória.' },
      ...REFRAO,
    ],
  ],
  fonte: 'Psalteriolum Cantionum Catholicarum (Colônia, 1710) e, para a estrofe do Rei das nações e o refrão de hoje, Cantiones Sacrae (1878), em hymnologyarchive.com. Conferido em preces-latinae.org. Tradução nossa, literal.',
  nota: 'A gravação canta seis das sete estrofes: falta a da Sabedoria (O Sapientia). Jessé é o pai do rei Davi, e Jesus nasceu dessa família. "Adonai", em hebraico, quer dizer "meu Senhor".',
}

export default lyrics
