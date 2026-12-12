import type { ArtImage } from '../images'

const COMMONS = 'https://commons.wikimedia.org/wiki/File:'
const DOMINIO_PUBLICO = 'Domínio público'

export const ART_EXTRA_OUTUBRO: Readonly<Record<string, ArtImage>> = {
  'sao-bruno': {
    arquivo: '/imagens/sao-bruno.jpg',
    titulo: 'Paisagem com São Bruno em êxtase',
    autor: 'Pier Francesco Mola',
    data: 'século XVII',
    fonte: `${COMMONS}Pier_Francesco_Mola_(1612-1666)_-_Landscape_with_Saint_Bruno_in_Ecstasy_-_1960P47_-_Birmingham_Museums_Trust.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '55% 75%',
  },
  'dionisio-e-companheiros': {
    arquivo: '/imagens/dionisio-e-companheiros.jpg',
    titulo: 'São Dionísio com a cabeça nas mãos',
    autor: 'Pintor anônimo',
    data: 'século XVII',
    fonte: `${COMMONS}Saint_Dionysius_Beheaded_-_c._17th-century.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 40%',
  },
  'sao-joao-leonardi': {
    arquivo: '/imagens/sao-joao-leonardi.jpg',
    titulo: 'São João Leonardi diante de Nossa Senhora',
    autor: 'Autor desconhecido',
    data: 'sem data',
    fonte: `${COMMONS}SaintJeanLeonardi02.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 45%',
  },
  'sao-john-henry-newman': {
    arquivo: '/imagens/sao-john-henry-newman.jpg',
    titulo: 'Retrato do cardeal John Henry Newman',
    autor: 'John Everett Millais',
    data: '1881',
    fonte: `${COMMONS}John_Henry_Newman_by_Sir_John_Everett_Millais,_1st_Bt.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 15%',
  },
  'sao-joao-xxiii': {
    arquivo: '/imagens/sao-joao-xxiii.jpg',
    titulo: 'O papa João XXIII',
    autor: 'Fotógrafo desconhecido',
    data: '1959',
    fonte: `${COMMONS}Pope_John_XXIII_-_1959.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 25%',
  },
}
