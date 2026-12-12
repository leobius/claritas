import type { ArtImage } from '../images'

const COMMONS = 'https://commons.wikimedia.org/wiki/File:'
const DOMINIO_PUBLICO = 'Domínio público'

export const ART_EXTRA_DEZEMBRO: Readonly<Record<string, ArtImage>> = {
  'sao-joao-damasceno': {
    arquivo: '/imagens/sao-joao-damasceno.jpg',
    titulo: 'Ícone de São João Damasceno',
    autor: 'Emmanuel Tzanes',
    data: 'século XVII',
    fonte: `${COMMONS}Icon_of_Saint_John_of_Damascus_-_Emmanouel_Tzanes.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 20%',
  },
  'nossa-senhora-de-loreto': {
    arquivo: '/imagens/nossa-senhora-de-loreto.jpg',
    titulo: 'Nossa Senhora de Loreto (Madona dos Peregrinos)',
    autor: 'Caravaggio',
    data: 'c. 1604–1606',
    fonte: `${COMMONS}Madonna_di_Loreto-Caravaggio_(c.1604-6).jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 20%',
  },
  'sao-damaso-i': {
    arquivo: '/imagens/sao-damaso-i.jpg',
    titulo: 'Papa São Dâmaso I',
    autor: 'Artaud de Montor (Histoire des souverains pontifes romains)',
    data: 'século XIX',
    fonte: `${COMMONS}Pope_Damasus_I.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 25%',
  },
  'sao-pedro-canisio': {
    arquivo: '/imagens/sao-pedro-canisio.jpg',
    titulo: 'Retrato de Pedro Canísio',
    autor: 'Dominicus Custos',
    data: 'c. 1600',
    fonte: `${COMMONS}Petrus_Canisius_1600.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 30%',
  },
  'sao-tomas-becket': {
    arquivo: '/imagens/sao-tomas-becket.jpg',
    titulo: 'São Tomás Becket (iluminura da Crônica de Pedro de Langtoft)',
    autor: 'Iluminador anônimo',
    data: 'c. 1307–1327',
    fonte: `${COMMONS}BecketHenryII_(Thomas_Becket).jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 15%',
  },
  'sao-silvestre-i': {
    arquivo: '/imagens/sao-silvestre-i.jpg',
    titulo: 'Milagre do papa São Silvestre (detalhe)',
    autor: 'Maso di Banco',
    data: 'c. 1340',
    fonte: `${COMMONS}Maso_di_Banco_-_Pope_St_Sylvester%27s_Miracle_(detail)_-_WGA14227.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '25% 30%',
  },
}
