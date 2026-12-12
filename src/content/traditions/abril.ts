import { type MonthTraditions, cascudo, diretorio } from './fontes'
import { guerangerPascoa2, ritualTitulo } from './fontes-fev-abr'

export const ABRIL: MonthTraditions = {
  celebracoes: {
    'sao-jorge': [
      {
        texto:
          'Dom João I fez de São Jorge o padroeiro de Portugal e mandou que sua imagem, a cavalo, saísse na procissão de Corpus Christi, o que aconteceu pela primeira vez em 1387. O costume veio para o Brasil: no Rio de Janeiro, em São Paulo e na Bahia, São Jorge montado num cavalo branco, cercado de aparato militar, era o maior centro de interesse da procissão. Em Salvador saiu até 1865, e em São Paulo até 1872.',
        fonte: cascudo('Jorge', '414-415'),
      },
      {
        texto:
          'No populário brasileiro, São Jorge é invocado como defensor das almas contra o demônio, as tentações e os feitiços, rivalizando com o próprio São Miguel.',
        fonte: cascudo('Jorge', '415'),
      },
      {
        texto:
          'São Jorge costuma ser pintado matando um dragão para salvar uma princesa. A cena é simbólica e de origem bizantina: o dragão é o demônio vencido pela confissão de fé do mártir, e a princesa seria Alexandra, convertida ao ver a sua paciência nos tormentos. A fábula do dragão só se espalhou no Ocidente depois do século XIV, quando se tomaram ao pé da letra os emblemas com que os gregos honravam o santo, trazidos pelos cruzados.',
        fonte: guerangerPascoa2('374-376'),
        lenda: true,
      },
    ],
    'sao-marcos': [
      {
        texto:
          'No rito romano tradicional, em 25 de abril sai a procissão das Ladainhas Maiores, chamada procissão de São Marcos, embora seja mais antiga que a festa do evangelista. São Gregório Magno fixou-a nesse dia, com estação na Basílica de São Pedro. O clero, de roxo, sai cantando a Ladainha de Todos os Santos, e não se cantam hinos de alegria.',
        fonte: `${guerangerPascoa2('392-394')}; ${ritualTitulo('Titulus IX, caput IV', 'De processione in Litaniis majoribus in festo S. Marci Evangelistae', '322-324')}`,
      },
      {
        texto:
          'Em plena alegria da Páscoa, as Ladainhas Maiores são um dia de penitência: pede-se a Deus que afaste os flagelos, dê saúde aos corpos e conserve os frutos da terra. Em Roma sempre se guardou nesse dia a abstinência de carne.',
        fonte: guerangerPascoa2('394-395'),
      },
      {
        texto:
          'As procissões de rogações são ao mesmo tempo súplica pública pela bênção de Deus sobre os campos e o trabalho humano e ato de penitência.',
        fonte: diretorio('245'),
      },
    ],
  },
  dias: {},
}
