import type { ChantLyrics } from '../types'

const lyrics: ChantLyrics = {
  slug: 'puer-natus-est',
  palavra: {
    latim: 'Angelus',
    sentido: 'Mensageiro. A palavra deu "anjo" em português, mas aqui é o Menino quem traz a notícia do "grande conselho", o plano de Deus. E a notícia é Ele mesmo.',
  },
  estrofes: [
    [
      { la: 'Puer natus est nobis,', pt: 'Um menino nasceu para nós,' },
      { la: 'et filius datus est nobis:', pt: 'e um filho nos foi dado:' },
      { la: 'cuius imperium super humerum eius:', pt: 'o poder está sobre os seus ombros,' },
      { la: 'et vocabitur nomen eius,', pt: 'e o seu nome será' },
      { la: 'magni consilii Angelus.', pt: 'Mensageiro do grande conselho.' },
    ],
    [
      { la: 'Cantate Domino canticum novum,', pt: 'Cantai ao Senhor um canto novo,' },
      { la: 'quia mirabilia fecit.', pt: 'porque ele fez maravilhas.' },
    ],
  ],
  fonte: 'Liber Usualis (Solesmes, 1961), p. 408, em archive.org. As palavras vêm de Isaías 9,5 e do Salmo 97(98),1. Tradução nossa, literal.',
  nota: 'É o canto de entrada da Missa do dia de Natal. Depois do verso do Salmo 97, o começo volta. A música é de William Byrd, católico na Inglaterra quando a Missa era proibida lá.',
}

export default lyrics
