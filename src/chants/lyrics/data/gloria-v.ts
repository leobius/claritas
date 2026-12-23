import type { ChantLyrics } from '../types'

const lyrics: ChantLyrics = {
  slug: 'gloria-v',
  palavra: {
    latim: 'bonae voluntatis',
    sentido: 'De boa vontade. Primeiro vem a de Deus, que quer bem a cada um de nós; a nossa é a resposta. A Missa em português diz "aos homens por Ele amados".',
  },
  estrofes: [
    [
      { la: 'Gloria in excelsis Deo,', pt: 'Glória a Deus nas alturas,' },
      { la: 'et in terra pax', pt: 'e paz na terra' },
      { la: 'hominibus bonae voluntatis.', pt: 'aos homens de boa vontade.' },
    ],
    [
      { la: 'Laudamus te.', pt: 'Nós vos louvamos.' },
      { la: 'Benedicimus te.', pt: 'Nós vos bendizemos.' },
      { la: 'Adoramus te.', pt: 'Nós vos adoramos.' },
      { la: 'Glorificamus te.', pt: 'Nós vos glorificamos.' },
    ],
    [
      { la: 'Gratias agimus tibi', pt: 'Nós vos damos graças' },
      { la: 'propter magnam gloriam tuam.', pt: 'por vossa grande glória.' },
    ],
  ],
  fonte: 'Liber Usualis (Solesmes, 1961), p. 28 e 29, Missa V, em archive.org. Sobre a "boa vontade": Bento XVI, homilia da noite de Natal de 2010 (vatican.va). Tradução nossa, literal.',
  nota: 'O Glória inteiro é mais comprido: louva o Pai e o Filho e vai até o Amém. A gravação canta só o começo.',
}

export default lyrics
