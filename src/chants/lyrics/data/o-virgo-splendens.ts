import type { ChantLyrics } from '../types'

const lyrics: ChantLyrics = {
  slug: 'o-virgo-splendens',
  palavra: {
    latim: 'monte celso',
    sentido: '"Monte alto": é Montserrat, na Catalunha, uma serra de pedra onde se venera uma imagem escura de Maria. O canto é dos peregrinos que passavam a noite lá.',
  },
  estrofes: [
    [
      { la: 'O Virgo splendens hic in monte celso', pt: 'Ó Virgem que brilhais aqui, no alto monte' },
      { la: 'miraculis serrato, fulgentibus ubique,', pt: 'recortado, onde por toda parte resplandecem milagres,' },
      { la: 'quem fideles conscendunt universi.', pt: 'e aonde sobem todos os fiéis.' },
    ],
    [
      { la: 'Eia, pietatis oculo placato', pt: 'Eia, com olhar bondoso e sereno' },
      { la: 'cerne ligatos fune peccatorum,', pt: 'olhai os que estão presos nas cordas do pecado,' },
    ],
    [
      { la: 'ne infernorum ictibus graventur,', pt: 'para que não os firam os golpes do inferno,' },
      { la: 'sed cum beatis tua prece vocentur.', pt: 'mas, pela vossa prece, sejam chamados com os santos.' },
    ],
  ],
  fonte: 'Llibre Vermell de Montserrat, manuscrito do fim do século XIV, folhas 21v e 22. Tradução nossa, literal.',
  nota: 'O "Livro Vermelho" guarda os cantos que os peregrinos podiam cantar na praça e na Igreja durante a vigília. As vozes cantam a mesma melodia, uma atrás da outra.',
}

export default lyrics
