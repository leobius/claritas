import type { ChantLyrics } from '../types'

const lyrics: ChantLyrics = {
  slug: 'regina-caeli',
  palavra: {
    latim: 'alleluia',
    sentido: 'Em hebraico, "louvai o Senhor". Na Quaresma, o tempo de preparação para a Páscoa, a Igreja não canta essa palavra. Depois ela volta, e aqui fecha cada verso.',
  },
  estrofes: [
    [
      { la: 'Regina caeli, laetare, alleluia.', pt: 'Rainha do céu, alegrai-vos, aleluia.' },
      { la: 'Quia quem meruisti portare, alleluia.', pt: 'Porque aquele que merecestes trazer em vosso seio, aleluia.' },
      { la: 'Resurrexit, sicut dixit, alleluia.', pt: 'Ressuscitou como disse, aleluia.' },
      { la: 'Ora pro nobis Deum, alleluia.', pt: 'Rogai a Deus por nós, aleluia.' },
    ],
  ],
  fonte: 'Liber Usualis (Solesmes, 1961), p. 278, em archive.org, e preces-latinae.org. O português é o da oração que já está em Orações.',
}

export default lyrics
