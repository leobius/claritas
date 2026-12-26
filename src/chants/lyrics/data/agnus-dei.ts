import type { ChantLyrics } from '../types'

const lyrics: ChantLyrics = {
  slug: 'agnus-dei',
  palavra: {
    latim: 'agnus',
    sentido: 'Cordeiro. João Batista apontou para Jesus com essa palavra: "Eis o Cordeiro de Deus" (Jo 1,29).',
  },
  estrofes: [
    [
      { la: 'Agnus Dei, qui tollis peccata mundi,', pt: 'Cordeiro de Deus, que tirais o pecado do mundo,' },
      { la: 'miserere nobis.', pt: 'tende piedade de nós.' },
    ],
    [
      { la: 'Agnus Dei, qui tollis peccata mundi,', pt: 'Cordeiro de Deus, que tirais o pecado do mundo,' },
      { la: 'dona nobis pacem.', pt: 'dai-nos a paz.' },
    ],
  ],
  fonte: 'Ordinário da Missa, no Missal Romano. O português é o que se reza na Missa.',
  nota: 'Na Missa se canta enquanto o padre parte a Hóstia: duas vezes "tende piedade" e, no fim, "dai-nos a paz". A gravação traz só uma dessas partes, da Missa de Animuccia.',
}

export default lyrics
