import type { ArtImage } from '../images'

const DOMINIO_PUBLICO = 'Domínio público'

export const ART_MARCO: Readonly<Record<string, ArtImage>> = {
  'sao-patricio': {
    arquivo: '/imagens/sao-patricio.jpg',
    titulo: 'São Patrício, bispo da Irlanda',
    autor: 'Giovanni Battista Tiepolo',
    data: '1746',
    fonte: 'https://commons.wikimedia.org/wiki/File:Tiepolo-s.patrizio.jpg',
    licenca: DOMINIO_PUBLICO,
    posicao: '45% 25%',
  },
}
