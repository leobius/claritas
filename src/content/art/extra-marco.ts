import type { ArtImage } from '../images'

const DOMINIO_PUBLICO = 'Domínio público'

export const ART_EXTRA_MARCO: Readonly<Record<string, ArtImage>> = {
  'sao-casimiro': {
    arquivo: '/imagens/sao-casimiro.jpg',
    titulo: 'São Casimiro',
    autor: 'Pintor anônimo',
    data: 'c. 1520',
    fonte: 'https://commons.wikimedia.org/wiki/File:%C5%A0ventasis_Kazimieras,_1520_cropped.jpg',
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 20%',
  },
  'perpetua-e-felicidade': {
    arquivo: '/imagens/perpetua-e-felicidade.jpg',
    titulo: 'Martírio de Perpétua, Felicidade e companheiros (Menológio de Basílio II)',
    autor: 'Iluminador bizantino',
    data: 'c. 985',
    fonte: 'https://commons.wikimedia.org/wiki/File:Perpetua,_Felicitas,_Revocatus,_Saturninus_and_Secundulus_(Menologion_of_Basil_II).jpg',
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 50%',
  },
  'sao-joao-de-deus': {
    arquivo: '/imagens/sao-joao-de-deus.jpg',
    titulo: 'São João de Deus',
    autor: 'Bartolomé Esteban Murillo',
    data: 'c. 1672',
    fonte: 'https://commons.wikimedia.org/wiki/File:John_of_god_murillo.jpg',
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 30%',
  },
  'santa-francisca-romana': {
    arquivo: '/imagens/santa-francisca-romana.jpg',
    titulo: 'Santa Francisca Romana com o anjo',
    autor: 'Giovanni Antonio Galli, dito Spadarino',
    data: 'século XVII',
    fonte: 'https://commons.wikimedia.org/wiki/File:Giovanni_Antonio_Galli_-_Santa_Francesca_Romana_con_l%E2%80%99angelo.jpg',
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 25%',
  },
  'sao-cirilo-de-jerusalem': {
    arquivo: '/imagens/sao-cirilo-de-jerusalem.jpg',
    titulo: 'São Cirilo de Jerusalém (ícone)',
    autor: 'Óssip Tchirikov',
    data: 'século XIX',
    fonte: 'https://commons.wikimedia.org/wiki/File:Cyril_of_Jerusalem_by_O.Chirikov_(Muz.ist.relig).jpg',
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 25%',
  },
  'sao-turibio-de-mogrovejo': {
    arquivo: '/imagens/sao-turibio-de-mogrovejo.jpg',
    titulo: 'São Turíbio de Mogrovejo ajoelhado diante de um altar (gravura, Rijksmuseum)',
    autor: 'Gravador anônimo, segundo desenho de Carlo Maratta',
    data: 'século XVII',
    fonte: 'https://commons.wikimedia.org/wiki/File:Turibius_de_Mogrovejo_knielend_voor_een_altaar_Leven_van_de_heilige_Turibius_de_Mogrovejo_(serietitel),_RP-P-OB-38.645.jpg',
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 30%',
  },
}
