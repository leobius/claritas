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
    titulo: 'A aparição a Santa Francisca Romana',
    autor: 'Alessandro Tiarini',
    data: 'século XVII',
    fonte: 'https://commons.wikimedia.org/wiki/File:L%E2%80%99apparizione_a_san_Francesca_Romana.jpg',
    licenca: DOMINIO_PUBLICO,
    posicao: '48% 23%',
  },
  'sao-cirilo-de-jerusalem': {
    arquivo: '/imagens/sao-cirilo-de-jerusalem.jpg',
    titulo: 'São Cirilo de Jerusalém',
    autor: 'Pintor não identificado, Basílica de Santa Maria de Kevelaer, Alemanha',
    data: 'século XIX (data aproximada)',
    fonte: 'https://commons.wikimedia.org/wiki/File:Syrillus_fan_Jeruzalim_(Marijebasilyk,_Kevelaer).jpg',
    licenca: 'CC BY-SA 4.0, foto de RomkeHoekstra',
    posicao: '52% 33%',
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
