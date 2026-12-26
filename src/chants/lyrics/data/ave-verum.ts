import type { ChantLyrics } from '../types'

const lyrics: ChantLyrics = {
  slug: 'ave-verum',
  palavra: {
    latim: 'verum',
    sentido: 'Verdadeiro. O canto saúda a Hóstia: é o mesmo Jesus que nasceu de Maria e morreu na cruz, e não uma lembrança dele.',
  },
  estrofes: [
    [
      { la: 'Ave, verum corpus natum', pt: 'Salve, verdadeiro corpo, nascido' },
      { la: 'de Maria Virgine,', pt: 'da Virgem Maria,' },
    ],
    [
      { la: 'vere passum, immolatum', pt: 'que de verdade sofreu e foi imolado' },
      { la: 'in cruce pro homine,', pt: 'na cruz, pelo ser humano,' },
    ],
    [
      { la: 'cuius latus perforatum', pt: 'de cujo lado, aberto pela lança,' },
      { la: 'unda fluxit et sanguine:', pt: 'correram água e sangue:' },
    ],
    [
      { la: 'esto nobis praegustatum', pt: 'sede para nós alimento já provado' },
      { la: 'in mortis examine.', pt: 'na hora da morte.' },
    ],
  ],
  fonte: 'Hino do século XIV, cantado diante do Santíssimo Sacramento, na forma posta em música por Mozart (KV 618). Tradução nossa, literal.',
  nota: 'Mozart escreveu esta música em 1791, o ano em que morreu, para a festa de Corpus Christi numa Igreja de Baden, perto de Viena.',
}

export default lyrics
