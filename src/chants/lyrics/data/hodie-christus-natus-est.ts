import type { ChantLyrics } from '../types'

const lyrics: ChantLyrics = {
  slug: 'hodie-christus-natus-est',
  palavra: {
    latim: 'hodie',
    sentido: 'Hoje. O canto diz quatro vezes. Na Missa e nas orações do dia, a Igreja não lembra só o passado: ela canta o que Deus faz agora.',
  },
  estrofes: [
    [
      { la: 'Hodie Christus natus est,', pt: 'Hoje Cristo nasceu,' },
      { la: 'hodie Salvator apparuit:', pt: 'hoje o Salvador apareceu:' },
    ],
    [
      { la: 'hodie in terra canunt Angeli,', pt: 'hoje na terra cantam os Anjos,' },
      { la: 'laetantur Archangeli:', pt: 'alegram-se os Arcanjos:' },
    ],
    [
      { la: 'hodie exsultant iusti, dicentes:', pt: 'hoje os justos exultam, dizendo:' },
      { la: 'Gloria in excelsis Deo, alleluia.', pt: 'Glória a Deus nas alturas, aleluia.' },
    ],
  ],
  fonte: 'Liber Usualis (Solesmes, 1961), p. 413, em archive.org. Tradução nossa, literal.',
  nota: 'É o verso que se canta com o Magnificat, na oração da tarde do dia de Natal.',
}

export default lyrics
