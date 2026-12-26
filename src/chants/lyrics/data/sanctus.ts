import type { ChantLyrics } from '../types'

const lyrics: ChantLyrics = {
  slug: 'sanctus',
  palavra: {
    latim: 'Sabaoth',
    sentido: '"Dos exércitos", em hebraico: os exércitos do céu, os anjos. O profeta Isaías ouviu os serafins cantarem assim diante de Deus (Is 6,3).',
  },
  estrofes: [
    [
      { la: 'Sanctus, sanctus, sanctus', pt: 'Santo, Santo, Santo' },
      { la: 'Dominus Deus Sabaoth.', pt: 'Senhor, Deus do universo.' },
    ],
    [
      { la: 'Pleni sunt caeli et terra gloria tua.', pt: 'O céu e a terra proclamam a vossa glória.' },
      { la: 'Hosanna in excelsis.', pt: 'Hosana nas alturas.' },
    ],
  ],
  fonte: 'Ordinário da Missa, no Missal Romano. O português é o que se reza na Missa.',
  nota: 'Está no Réquiem de Gabriel Fauré, uma Missa pelos falecidos escrita sem medo. O compositor dizia que via a morte como uma libertação feliz.',
}

export default lyrics
