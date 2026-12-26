import { NOVENA_ART } from '../art'
import type { Novena } from '../types'

export const NOVENA_PERPETUO_SOCORRO: Novena = {
  id: 'novena-perpetuo-socorro',
  titulo: 'Novena de Nossa Senhora do Perpétuo Socorro',
  santos: ['nossa-senhora-do-perpetuo-socorro'],
  dias: 9,
  cor: '#a3202e',
  simbolo: 'sandalia',
  gancho: 'O Menino se assusta, corre para a Mãe e perde a sandália. Ela o segura e olha para você.',
  resumo: 'Nove Ave-Marias e três orações curtas diante do ícone de Maria. Em muitas Igrejas ela não para nunca: reza-se toda semana, o ano inteiro.',
  epoca: { tipo: 'fixa', inicio: '06-18', festa: '06-27' },
  quando: 'De 18 a 26 de junho, antes da festa, dia 27. Nas Igrejas onde ela é perpétua, uma vez por semana, o ano inteiro.',
  motivo: 'Costume tradicional: a novena perpétua, rezada toda semana nas Igrejas dos redentoristas e em muitas outras desde 1922.',
  historia: [
    { quando: 'Fim do século XV', texto: 'Um ícone de Maria passa a ser venerado na Igreja de São Mateus, em Roma. Conta-se que um negociante o tirou de Creta e o levou escondido num navio.' },
    { quando: '1866', texto: 'Confiado por Pio IX aos redentoristas, o ícone volta ao culto público em Roma, na Igreja de Santo Afonso, em 26 de abril.' },
    { quando: '1922', texto: 'Em St. Louis, nos Estados Unidos, o padre Andrew Brown reza em 11 de julho a primeira novena que se repete toda semana. O nome "perpétua" vem em 1928.' },
    { quando: '1930', texto: 'Em junho, o padre Afonso, vindo da vice-província de São Paulo, reza a novena em Aquidauana. Foi a primeira no atual Mato Grosso do Sul.' },
    { quando: '1947', texto: 'A novena começa em Belém, toda terça-feira. Em 2026, ela é reconhecida por lei como patrimônio cultural do Pará.' },
  ],
  sinal: {
    titulo: 'A sandália solta',
    texto: 'Os anjos mostram ao Menino a cruz e a lança. Ele se assusta, corre para o colo da Mãe, e a sandália se desamarra. Ela o segura e olha para quem reza.',
  },
  imagens: NOVENA_ART['novena-perpetuo-socorro'],
  passos: [
    { tipo: 'conhecida', oracao: 'sinal-da-cruz' },
    { tipo: 'conhecida', oracao: 'ave-maria', vezes: 9 },
    { tipo: 'pedido', texto: 'Pense na graça que você vem pedir.', arte: 'simbolo' },
    {
      tipo: 'oracao',
      titulo: 'A Nossa Senhora do Perpétuo Socorro',
      texto: [
        'Ó Senhora do Perpétuo Socorro, mostrai-nos que sois verdadeiramente nossa Mãe, e obtende-me',
        '(Diga aqui a graça que você pede.)',
        'e a graça de usar dela para a glória de Deus e salvação de minha alma.',
      ],
    },
    { tipo: 'oracao', titulo: 'A Santo Afonso', texto: [
      'Ó glorioso Santo Afonso, que, pela vossa confiança na bem-aventurada Virgem, conseguistes tantos favores, e tão perfeitamente provastes, nos vossos admiráveis escritos, que todas as graças nos vêm de Deus pela intercessão de Maria, alcançai-me a mais terna confiança para com a nossa boa Mãe do Perpétuo Socorro, e rogai-lhe com instância me conceda o favor que reclamo do seu poder e bondade maternal.',
    ], arte: 'cena' },
    { tipo: 'oracao', titulo: 'Ao Pai Eterno', texto: [
      'Eterno Pai, em nome de Jesus, e pela intercessão da nossa Mãe do Perpétuo Socorro e de Santo Afonso, peço-vos me atendais para a vossa maior glória e maior bem da minha alma. Assim seja.',
    ] },
    { tipo: 'conhecida', oracao: 'sinal-da-cruz' },
  ],
  fontes: [
    'As mais belas orações de Santo Afonso, coordenadas pelo Pe. Saint-Omer, C.Ss.R., traduzidas por D. Joaquim Silvério de Sousa, Petrópolis, Vozes, 1961, p. 500 e 501. Só a grafia foi atualizada.',
    'O Sinal da Cruz, no começo e no fim, não está no livro.',
  ],
}
