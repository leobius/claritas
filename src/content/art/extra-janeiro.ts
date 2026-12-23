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
    titulo: 'Santo Hilário de Poitiers, afresco de São João Evangelista, em Parma',
    autor: 'Atribuído a Parmigianino',
    data: '1523',
    fonte: 'https://commons.wikimedia.org/wiki/File:Parmigianino_%28attr.%29%2C_sant%27ilario_di_poiters%2C_1523%2C_01.jpg',
    licenca: 'CC BY 3.0, foto de Sailko',
    posicao: '53% 28%',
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
    titulo: 'São Vicente Mártir',
    autor: 'Urbano Fos',
    data: 'século XVII',
    fonte: 'https://commons.wikimedia.org/wiki/File:San_Vicente_M%C3%A1rtir,_de_Urbano_Fos_(Museo_del_Prado).jpg',
    licenca: DOMINIO_PUBLICO,
    posicao: '53% 20%',
  },
}
