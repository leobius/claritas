import type { ArtImage } from '../images'

const DOMINIO_PUBLICO = 'Domínio público'

export const ART_ABRIL: Readonly<Record<string, ArtImage>> = {
  'sao-vicente-ferrer': {
    arquivo: '/imagens/sao-vicente-ferrer.jpg',
    titulo: 'São Vicente Ferrer (Políptico Griffoni)',
    autor: 'Francesco del Cossa',
    data: 'c. 1473',
    fonte: 'https://commons.wikimedia.org/wiki/File:Francesco_del_Cossa,_St._Vincent_Ferrer,_1470-73,_National_Gallery_London.jpg',
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 25%',
  },
  'santa-bernadete': {
    arquivo: '/imagens/santa-bernadete.jpg',
    titulo: 'Bernadete Soubirous (fotografia)',
    autor: 'Abbé P. Bernadou',
    data: 'c. 1861–1862',
    fonte: 'https://commons.wikimedia.org/wiki/File:Bernadette_Soubirous.jpg',
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 20%',
  },
  'sao-expedito': {
    arquivo: '/imagens/sao-expedito.jpg',
    titulo: 'Santo Expedito',
    autor: 'Pintor de Palermo não identificado',
    data: 'século XIX',
    fonte: 'https://commons.wikimedia.org/wiki/File:San_Expedito_siglo_XIX.jpg',
    licenca: 'CC BY 4.0, Wellcome Collection',
    posicao: '45% 16%',
  },
  'sao-jorge': {
    arquivo: '/imagens/sao-jorge.jpg',
    titulo: 'São Jorge e o dragão',
    autor: 'Rafael',
    data: 'c. 1506',
    fonte: 'https://commons.wikimedia.org/wiki/File:Raphael_-_Saint_George_and_the_Dragon_-_Google_Art_Project.jpg',
    licenca: DOMINIO_PUBLICO,
    posicao: '55% 25%',
  },
  'sao-marcos': {
    arquivo: '/imagens/sao-marcos.jpg',
    titulo: 'São Marcos Evangelista',
    autor: 'Emmanuel Tzanes',
    data: '1657',
    fonte: 'https://commons.wikimedia.org/wiki/File:Tzanes_Emmanuel_-_St_Mark_the_Evangelist_-_Google_Art_Project.jpg',
    licenca: DOMINIO_PUBLICO,
    posicao: '55% 25%',
  },
  'santa-gianna-beretta-molla': {
    arquivo: '/imagens/santa-gianna-beretta-molla.jpg',
    titulo: 'Santa Gianna Beretta Molla com um dos filhos (fotografia)',
    autor: 'Fotógrafo desconhecido',
    data: '1957',
    fonte: 'https://commons.wikimedia.org/wiki/File:GiannaBerettaMolla-2.jpg',
    licenca: DOMINIO_PUBLICO,
    posicao: '60% 30%',
  },
  'santa-catarina-de-sena': {
    arquivo: '/imagens/santa-catarina-de-sena.jpg',
    titulo: 'Santa Catarina de Sena',
    autor: 'Giovanni Battista Tiepolo',
    data: 'c. 1746',
    fonte: 'https://commons.wikimedia.org/wiki/File:Giambattista_Tiepolo,_Kunsthistorisches_Museum_Wien,_Gem%C3%A4ldegalerie_-_Hl._Katharina_von_Siena_-_GG_348_-_Kunsthistorisches_Museum.jpg',
    licenca: DOMINIO_PUBLICO,
    posicao: '45% 30%',
  },
}
