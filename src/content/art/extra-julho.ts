import type { ArtImage } from '../images'

const COMMONS = 'https://commons.wikimedia.org/wiki/File:'
const DOMINIO_PUBLICO = 'Domínio público'

export const ART_EXTRA_JULHO: Readonly<Record<string, ArtImage>> = {
  'santa-isabel-de-portugal': {
    arquivo: '/imagens/santa-isabel-de-portugal.jpg',
    titulo: 'Santa Isabel de Portugal',
    autor: 'Francisco de Zurbarán',
    data: 'c. 1635',
    fonte: `${COMMONS}Francisco_de_Zurbar%C3%A1n_037.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 12%',
  },
  'sao-pier-giorgio-frassati': {
    arquivo: '/imagens/sao-pier-giorgio-frassati.jpg',
    titulo: 'Pier Giorgio Frassati nos anos de universidade',
    autor: 'Fotógrafo não identificado (publicada pela Società Editrice Internazionale, Turim)',
    data: 'c. 1920–1925',
    fonte: `${COMMONS}Pier_Giorgio_Frassati_during_his_university_years.png`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 15%',
  },
  'santa-maria-goretti': {
    arquivo: '/imagens/santa-maria-goretti.jpg',
    titulo: 'Santa Maria Goretti',
    autor: 'Giuseppe Brovelli-Soffredini',
    data: '1929',
    fonte: `${COMMONS}Maria_Goretti.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 15%',
  },
  'agostinho-zhao-rong': {
    arquivo: '/imagens/agostinho-zhao-rong.jpg',
    titulo: 'Missionários e fiéis de Shanxi, entre os mártires de 1900',
    autor: 'Fotógrafo não identificado',
    data: 'c. 1898–1900',
    fonte: `${COMMONS}Shanxi_martyrs_taken_in_maybe_1898.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 30%',
  },
  'sao-boaventura': {
    arquivo: '/imagens/sao-boaventura.jpg',
    titulo: 'A exposição do corpo de São Boaventura',
    autor: 'Francisco de Zurbarán',
    data: '1629',
    fonte: `${COMMONS}L%27Exposition_du_corps_de_saint_Bonaventure_-_Francisco_de_Zurbar%C3%A1n_-_Mus%C3%A9e_du_Louvre_Peintures_MI_205.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 40%',
  },
}
