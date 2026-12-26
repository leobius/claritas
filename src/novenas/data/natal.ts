import { NOVENA_ART } from '../art'
import type { Novena, NovenaDay } from '../types'
import { NOVENAS } from '../../prayers/data/novenas'

const GOSPELS = [
  'Is 9,1-6: o povo que andava nas trevas viu uma grande luz.',
  'Mt 1,1-17: a família de Jesus, de Abraão até José.',
  'Mt 1,18-24: o anjo fala a José em sonho.',
  'Lc 1,5-25: o anjo anuncia a Zacarias o nascimento de João.',
  'Lc 1,26-38: o anjo Gabriel é enviado a Maria.',
  'Lc 1,39-45: Maria visita Isabel.',
  'Lc 1,46-56: Maria canta o Magnificat.',
  'Lc 1,57-66: nasce João Batista.',
  'Lc 1,67-79: Zacarias bendiz o Senhor.',
] as const

const TITLES = ['Uma luz nas trevas', 'Ó Sabedoria', 'Ó Adonai', 'Ó Raiz de Jessé', 'Ó Chave de Davi', 'Ó Oriente', 'Ó Rei das nações', 'Ó Emanuel', 'Hoje é a véspera'] as const

const PRAYER = NOVENAS.find(({ id }) => id === 'novena-de-natal')

function antiphonOf(index: number): readonly string[] {
  const line = PRAYER?.texto[index - 1]
  return line ? [line.slice(line.indexOf(': ') + 2)] : []
}

const DAYS: readonly NovenaDay[] = TITLES.map((titulo, index) => ({ titulo, texto: [`Leia na Bíblia ${GOSPELS[index]}`, ...antiphonOf(index)] }))

export const NOVENA_NATAL: Novena = {
  id: 'novena-de-natal',
  titulo: 'Novena de Natal',
  dias: 9,
  cor: '#b9832a',
  simbolo: 'estrela',
  gancho: 'Nove noites diante do presépio, até a noite em que o Menino chega.',
  resumo: PRAYER?.resumo ?? '',
  soNaEpoca: true,
  epoca: { tipo: 'fixa', inicio: '12-16', festa: '12-25' },
  quando: PRAYER?.quando ?? '',
  motivo: 'Costume tradicional: a novena de Natal, de 16 a 24 de dezembro; de 17 a 23, a Igreja canta nas Vésperas as antífonas do Ó (Diretório sobre a piedade popular e a liturgia, n. 103).',
  historia: [
    { quando: 'Século XI', texto: 'Manuscritos desse tempo já trazem as sete antífonas do Ó, cantadas nos dias antes do Natal. São elas que esta novena reza.' },
    { quando: '1223', texto: 'São Francisco faz um presépio em Greccio, na Itália. Depois disso se espalha o costume de montar o presépio em casa.' },
    { quando: '1784', texto: 'Em Bogotá sai impressa a novena do frei franciscano Fernando de Larrea. É a que as famílias da Colômbia rezam até hoje.' },
    { quando: '1870', texto: 'No Recife, uma livraria vende o livro Guia Devota, com a Novena do Menino Deus. O povo brasileiro já rezava antes do Natal.' },
    { quando: '1984', texto: 'Dom Luís Fernandes conta de um bairro onde a novena ia de rua em rua, nas casas das famílias. Dali nasceu uma comunidade.' },
  ],
  sinal: {
    titulo: 'A estrela',
    texto: 'Os magos não sabiam o caminho. Seguiram uma estrela até parar sobre a casa onde estava o Menino, e "a aparição daquela estrela os encheu de profunda alegria" (Mt 2,10). Cada noite desta novena acende uma.',
  },
  imagens: NOVENA_ART['novena-de-natal'],
  passos: [
    { tipo: 'conhecida', oracao: 'sinal-da-cruz' },
    { tipo: 'conhecida', oracao: 'vinde-espirito-santo' },
    { tipo: 'do-dia', arte: 'cena' },
    { tipo: 'conhecida', oracao: 'pai-nosso', arte: 'cena' },
    { tipo: 'conhecida', oracao: 'ave-maria', vezes: 10, arte: 'cena' },
    { tipo: 'conhecida', oracao: 'gloria-ao-pai' },
    { tipo: 'conhecida', oracao: 'salve-rainha' },
    { tipo: 'conhecida', oracao: 'sinal-da-cruz' },
  ],
  porDia: DAYS,
  emCasa: 'Em casa, reze diante do presépio com uma vela acesa. O Menino só se coloca na noite de Natal.',
  ...(PRAYER && { bilingue: { titulo: 'As antífonas do Ó, em português e latim', oracao: PRAYER } }),
  fontes: PRAYER ? [PRAYER.fonte] : [],
}
