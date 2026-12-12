import type { ArtImage } from '../images'

const COMMONS = 'https://commons.wikimedia.org/wiki/File:'
const DOMINIO_PUBLICO = 'Domínio público'

export const ART_DEZEMBRO: Readonly<Record<string, ArtImage>> = {
  'santa-barbara': {
    arquivo: '/imagens/santa-barbara.jpg',
    titulo: 'Santa Bárbara (painel central do Políptico de Santa Bárbara)',
    autor: 'Palma, o Velho',
    data: 'c. 1524–1525',
    fonte: `${COMMONS}Palma_il_Vecchio_-_Polyptych_of_St_Barbara_(central_panel)_-_WGA16932.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 15%',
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
