import type { ChantLyrics } from '../types'

const lyrics: ChantLyrics = {
  slug: 'kyrie-orbis-factor',
  palavra: {
    latim: 'eleison',
    sentido: '"Tende piedade", em grego. Foi assim que um pai pediu ajuda a Jesus para o filho doente (Mt 17,15). O canto guardou as palavras sem traduzir.',
  },
  estrofes: [
    [
      { la: 'Kyrie, eleison.', pt: 'Senhor, tende piedade de nós.' },
      { la: 'Christe, eleison.', pt: 'Cristo, tende piedade de nós.' },
      { la: 'Kyrie, eleison.', pt: 'Senhor, tende piedade de nós.' },
    ],
  ],
  fonte: 'Liber Usualis (Solesmes, 1961), p. 46, Missa XI, em archive.org. O texto é grego, escrito em letras latinas.',
  nota: 'Na gravação, cada frase vem uma vez. Na Missa, em geral, são duas: alguém canta e todos repetem. "Orbis factor" quer dizer "Criador do mundo".',
}

export default lyrics
