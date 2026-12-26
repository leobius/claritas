import type { ChantLyrics } from '../types'

const lyrics: ChantLyrics = {
  slug: 'pie-jesu',
  palavra: {
    latim: 'requiem',
    sentido: 'Descanso. É por isso que a Missa pelos falecidos se chama Réquiem: ela pede a Deus que eles descansem.',
  },
  estrofes: [
    [
      { la: 'Pie Iesu Domine,', pt: 'Senhor Jesus, cheio de bondade,' },
      { la: 'dona eis requiem,', pt: 'dai-lhes o descanso,' },
      { la: 'dona eis sempiternam requiem.', pt: 'dai-lhes o descanso eterno.' },
    ],
  ],
  fonte: 'Últimos versos do Dies irae, no Liber Usualis (Solesmes, 1961), p. 1813, em archive.org. Tradução nossa, literal.',
  nota: 'Canta uma voz sozinha, sem o coro. É do Réquiem de Gabriel Fauré, e a gravação foi feita num concerto.',
}

export default lyrics
