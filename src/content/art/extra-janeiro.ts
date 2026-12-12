import type { ArtImage } from '../images'

const DOMINIO_PUBLICO = 'Domínio público'

export const ART_EXTRA_JANEIRO: Readonly<Record<string, ArtImage>> = {
  'sao-raimundo-de-penyafort': {
    arquivo: '/imagens/sao-raimundo-de-penyafort.jpg',
    titulo: 'São Raimundo de Penyafort atravessando o mar sobre o manto',
    autor: 'Tommaso Dolabella',
    data: '1627',
    fonte: 'https://commons.wikimedia.org/wiki/File:Dolabella_St._Raymond_of_Penyafort.jpg',
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 30%',
  },
  'santo-hilario': {
    arquivo: '/imagens/santo-hilario.jpg',
    titulo: 'Ordenação de Santo Hilário (iluminura)',
    autor: 'Richard de Montbaston e colaboradores',
    data: 'século XIV',
    fonte: 'https://commons.wikimedia.org/wiki/File:Hilaryofpoitiers.jpg',
    licenca: DOMINIO_PUBLICO,
    posicao: '48% 30%',
  },
  'santo-amaro': {
    arquivo: '/imagens/santo-amaro.jpg',
    titulo: 'São Bento manda São Mauro salvar São Plácido',
    autor: 'Filippo Lippi',
    data: 'c. 1445–1450',
    fonte: 'https://commons.wikimedia.org/wiki/File:Lippi,_Saint_Benedict_Orders_Saint_Maurus_to_the_Rescue_of_Saint_Placidius.jpg',
    licenca: DOMINIO_PUBLICO,
    posicao: '70% 40%',
  },
  'sao-fabiano': {
    arquivo: '/imagens/sao-fabiano.jpg',
    titulo: 'São Fabiano',
    autor: 'Giovanni di Paolo',
    data: 'meados do século XV',
    fonte: 'https://commons.wikimedia.org/wiki/File:Saint_Fabian.jpg',
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 15%',
  },
  'sao-vicente-diacono': {
    arquivo: '/imagens/sao-vicente-diacono.jpg',
    titulo: 'A glória de São Vicente de Saragoça',
    autor: 'Carlo Innocenzo Carlone',
    data: '1745',
    fonte: 'https://commons.wikimedia.org/wiki/File:Carlo_Innocenzo_Carlone_(1686-1775)_-_The_Apotheosis_of_Saint_Vincent_of_Saragossa_-_FA000064_-_Brighton_Museum_%5E_Art_Gallery.jpg',
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 25%',
  },
}
