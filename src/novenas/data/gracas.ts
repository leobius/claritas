import { NOVENA_ART } from '../art'
import type { Novena } from '../types'

export const NOVENA_GRACAS: Novena = {
  id: 'novena-gracas',
  titulo: 'Novena de Nossa Senhora das Graças',
  santos: ['nossa-senhora-das-gracas', 'santa-catarina-laboure'],
  dias: 9,
  cor: '#3f73ab',
  simbolo: 'medalha',
  gancho: 'Uma noviça, uma capela de Paris e uma medalha que correu o mundo.',
  resumo: 'A novena curta da capela das aparições, em Paris, com a oração que está escrita em volta da medalha.',
  epoca: { tipo: 'fixa', inicio: '11-18', festa: '11-27' },
  quando: 'De 18 a 26 de novembro. No dia 27 a Igreja lembra o dia em que Nossa Senhora mostrou a medalha a Santa Catarina Labouré.',
  motivo: 'Costume tradicional: a novena da Medalha Milagrosa, rezada na capela da rue du Bac, em Paris, antes de 27 de novembro.',
  historia: [
    { quando: '1830', texto: 'Na capela da rue du Bac, em Paris, a noviça Catarina Labouré vê Nossa Senhora. Em 27 de novembro, raios de luz descem das mãos dela até a terra.' },
    { quando: '1832', texto: 'As primeiras medalhas são cunhadas e distribuídas em Paris, durante uma epidemia de cólera. O povo passa a chamá-la de Medalha Milagrosa.' },
    { quando: '1842', texto: 'A 8ª edição do livro que conta a história da medalha traz uma novena de meditações e diz que as das edições anteriores já estavam "muito espalhadas".' },
    { quando: '1849', texto: 'Em Monte Sião, sul de Minas, é autorizada uma capela de Nossa Senhora da Medalha Milagrosa. É tida como a primeira Igreja do mundo com esse nome.' },
    { quando: '1930', texto: 'No centenário das aparições, o padre Joseph Skelly começa na Filadélfia a novena perpétua da medalha, rezada toda segunda-feira.' },
  ],
  sinal: {
    titulo: 'A medalha',
    texto: 'Os raios são as graças que Deus dá a quem pede. No verso, a cruz e o M lembram Maria aos pés de Jesus. A medalha não é amuleto: é um jeito de lembrar e de rezar.',
  },
  imagens: NOVENA_ART['novena-gracas'],
  passos: [
    { tipo: 'conhecida', oracao: 'sinal-da-cruz' },
    { tipo: 'conhecida', oracao: 'pai-nosso' },
    { tipo: 'conhecida', oracao: 'ave-maria' },
    {
      tipo: 'oracao',
      titulo: 'A oração da medalha',
      texto: [
        'Ó Maria, concebida sem pecado, rogai por nós que recorremos a vós.',
      ],
      arte: 'simbolo',
    },
    {
      tipo: 'oracao',
      titulo: 'À Virgem Imaculada',
      texto: [
        'Ó Virgem Imaculada, Mãe de Deus e nossa Mãe, com a mais viva confiança no vosso poder de intercessão, tantas vezes manifestado por meio da Medalha, nós, humildemente vos suplicamos, alcançar-nos as graças que vos pedimos através desta novena.',
      ],
    },
    { tipo: 'pedido', texto: 'Diga aqui a graça que você pede.', arte: 'cena' },
    {
      tipo: 'oracao',
      titulo: 'À Virgem da Medalha Milagrosa',
      texto: [
        'Ó Virgem da Medalha Milagrosa que aparecestes a Santa Catarina Labouré, na atitude de medianeira do mundo inteiro e de cada alma em particular, colocamos entre vossas mãos e confiamos ao vosso Coração nossas súplicas.',
        'Dignai-vos apresentá-las ao vosso Divino Filho e no-las conceder se forem conformes à sua Vontade Divina e para o bem de nossas almas.',
        'Depois de ter elevado a Deus vossas mãos suplicantes, descei-as sobre nós e cobri-nos com os raios de vossas graças, iluminando nossos espíritos, purificando nossos corações, a fim de que, sob vossa proteção, cheguemos um dia à bem-aventurada eternidade. Amém.',
      ],
      arte: 'cena',
    },
    { tipo: 'conhecida', oracao: 'sinal-da-cruz' },
  ],
  fontes: [
    'Novena da capela de Nossa Senhora da Medalha Milagrosa, rue du Bac, Paris, na tradução portuguesa do próprio site da capela.',
    'Conferida no Devocionário a Nossa Senhora das Graças, Editora Canção Nova, p. 49 e 50.',
  ],
}
