import type { ArtImage } from '../images'

const COMMONS = 'https://commons.wikimedia.org/wiki/File:'
const DOMINIO_PUBLICO = 'Domínio público'

export const ART_EXTRA_DEZEMBRO: Readonly<Record<string, ArtImage>> = {
  'sao-joao-damasceno': {
    arquivo: '/imagens/sao-joao-damasceno.jpg',
    titulo: 'São João Damasceno (afresco da Igreja do Protaton, Monte Athos)',
    autor: 'Autor desconhecido',
    data: 'séculos XIV-XV',
    fonte: 'https://commons.wikimedia.org/wiki/File:Athonite_Fresco_Icon_of_Saint_John_of_Damascus_2.jpg',
    licenca: DOMINIO_PUBLICO,
    posicao: '51% 16%',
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
    titulo: 'São Dâmaso I, iluminura da Segunda Bíblia de São Marcial de Limoges',
    autor: 'Autor desconhecido',
    data: 'século XI',
    fonte: 'https://commons.wikimedia.org/wiki/File:Saint_Jerome_and_Pope_Damasus_-_Biblia_Sancti_Martialis_Lemovicensis,_Folio_4v.png',
    licenca: DOMINIO_PUBLICO,
    posicao: '41% 32%',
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
    titulo: 'São Tomás Becket no trono (detalhe)',
    autor: 'Girolamo da Santacroce',
    data: 'primeira metade do século XVI',
    fonte: 'https://commons.wikimedia.org/wiki/File:(Venice)_San_Tommaso_Becket_by_Girolamo_da_Santacroce_in_San_Silvestro.jpg',
    licenca: 'CC BY-SA 4.0, foto de Didier Descouens',
    posicao: '52% 34%',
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
