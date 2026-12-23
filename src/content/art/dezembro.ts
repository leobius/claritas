import type { ArtImage } from '../images'

const COMMONS = 'https://commons.wikimedia.org/wiki/File:'
const DOMINIO_PUBLICO = 'Domínio público'

export const ART_DEZEMBRO: Readonly<Record<string, ArtImage>> = {
  'santa-barbara': {
    arquivo: '/imagens/santa-barbara.jpg',
    titulo: 'Santa Bárbara',
    autor: 'Giovanni Antonio Boltraffio',
    data: '1502',
    fonte: 'https://commons.wikimedia.org/wiki/File:Giovanni_Antonio_Boltraffio_-_Saint_Barbara,_1502_-_Gem%C3%A4ldegalerie,_Berlin.jpg',
    licenca: DOMINIO_PUBLICO,
    posicao: '53% 11%',
  },
  'sao-juan-diego': {
    arquivo: '/imagens/sao-juan-diego.jpg',
    titulo: 'Verdadeiro retrato do venerável Juan Diego',
    autor: 'Miguel Cabrera',
    data: '1752',
    fonte: `${COMMONS}MIguel_Cabrera_-_Fiel_retrato_do_vener%C3%A1vel_Juan_Diego.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '45% 20%',
  },
}
