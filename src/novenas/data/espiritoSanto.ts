import { NOVENA_ART } from '../art'
import { NOVENAS } from '../../prayers/data/novenas'
import type { Novena, NovenaDay } from '../types'

const DAYS: readonly NovenaDay[] = [
  { titulo: 'O próprio Espírito Santo', texto: ['Hoje se pede o próprio Espírito Santo.', '"Todos eles perseveravam unânimes na oração, com Maria, a mãe de Jesus" (At 1,14).'] },
  { titulo: 'O dom da sabedoria', texto: ['Hoje se pede o dom da sabedoria, para achar gosto nas coisas de Deus.'] },
  { titulo: 'O dom do entendimento', texto: ['Hoje se pede o dom do entendimento, para ver mais fundo no que a fé ensina.'] },
  { titulo: 'O dom do conselho', texto: ['Hoje se pede o dom do conselho, para saber o que fazer quando o caminho não está claro.'] },
  { titulo: 'O dom da fortaleza', texto: ['Hoje se pede o dom da fortaleza, para fazer o bem mesmo com medo.'] },
  { titulo: 'O dom da ciência', texto: ['Hoje se pede o dom da ciência, para enxergar as coisas criadas à luz de quem as fez.'] },
  { titulo: 'O dom da piedade', texto: ['Hoje se pede o dom da piedade, para tratar Deus como Pai e os outros como irmãos.'] },
  { titulo: 'O dom do temor de Deus', texto: ['Hoje se pede o dom do temor de Deus: não o medo dele, mas o de se afastar dele.'] },
  { titulo: 'Os frutos do Espírito', texto: ['Hoje se pedem os frutos do Espírito: "caridade, alegria, paz, paciência, bondade, benevolência, fidelidade, mansidão, domínio de si" (Gl 5,22-23).'] },
]

const PRAYER = NOVENAS.find(({ id }) => id === 'novena-espirito-santo')

export const NOVENA_ESPIRITO_SANTO: Novena = {
  id: 'novena-espirito-santo',
  titulo: 'Novena ao Espírito Santo',
  dias: 9,
  cor: '#b8452f',
  simbolo: 'chama',
  gancho: 'A primeira de todas: os apóstolos juntos numa sala, rezando com Maria, até o fogo descer.',
  resumo: PRAYER?.resumo ?? '',
  epoca: { tipo: 'movel', festa: 'pentecostes' },
  quando: PRAYER?.quando ?? '',
  motivo: 'Costume tradicional: os nove dias de oração antes de Pentecostes, pedidos por Leão XIII na encíclica Divinum illud munus (1897).',
  historia: [
    { quando: 'Século I', texto: 'Entre a Ascensão e Pentecostes, os apóstolos rezam juntos com Maria. Foram nove dias. Todas as novenas olham para esta.' },
    { quando: '1895', texto: 'A Irmã Elena Guerra, de Lucca, escreve ao Papa. Leão XIII pede aos bispos do mundo inteiro a novena antes de Pentecostes.' },
    { quando: '1897', texto: 'Leão XIII manda que ela seja rezada todos os anos, em todas as Igrejas paroquiais do mundo.' },
    { quando: '1934', texto: 'O devocionário popular Chave do Céu, de Porto Alegre, traz a Novena ao Divino Espírito Santo em português.' },
    { quando: '2024', texto: 'Elena Guerra é declarada santa pelo Papa Francisco.' },
  ],
  sinal: {
    titulo: 'A chama',
    texto: '"Apareceu-lhes então uma espécie de línguas de fogo, que se repartiram e pousaram sobre cada um deles" (At 2,3). Cada dia desta novena acende uma.',
  },
  imagens: NOVENA_ART['novena-espirito-santo'],
  passos: [
    { tipo: 'conhecida', oracao: 'sinal-da-cruz' },
    { tipo: 'conhecida', oracao: 'veni-creator' },
    { tipo: 'do-dia', arte: 'cena' },
    { tipo: 'pedido', texto: 'Peça com as suas palavras.', arte: 'cena' },
    { tipo: 'conhecida', oracao: 'pai-nosso' },
    { tipo: 'conhecida', oracao: 'ave-maria' },
    { tipo: 'conhecida', oracao: 'gloria-ao-pai' },
    { tipo: 'conhecida', oracao: 'vinde-espirito-santo', arte: 'simbolo' },
    { tipo: 'conhecida', oracao: 'sinal-da-cruz' },
  ],
  porDia: DAYS,
  ...(PRAYER && { bilingue: { titulo: 'O Veni Creator, em português e latim', oracao: PRAYER } }),
  fontes: PRAYER ? [PRAYER.fonte] : [],
}
