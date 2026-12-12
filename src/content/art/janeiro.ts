import type { ArtImage } from '../images'

const DOMINIO_PUBLICO = 'Domínio público'

export const ART_JANEIRO: Readonly<Record<string, ArtImage>> = {
  'basilio-e-gregorio': {
    arquivo: '/imagens/basilio-e-gregorio.jpg',
    titulo: 'São Basílio e São Gregório, o Teólogo (afresco da Igreja da Panagia tou Arakos, Lagoudera, Chipre)',
    autor: 'Pintor bizantino anônimo',
    data: '1192',
    fonte: 'https://commons.wikimedia.org/wiki/File:Church_of_Panagia_tou_Arakos,_sanctuary,_apse,_wall_paintings,_Lagoudera,_Cyprus_-_Apse_wall,_south_side,_lower_zone,_Sts._Basil_and_Gregory_the_Theologian_-_MSBZ004_BF_T_Lag_B_3_3_-_Dumbarton_Oaks.jpg',
    licenca: DOMINIO_PUBLICO,
    posicao: '35% 20%',
  },
  'timoteo-e-tito': {
    arquivo: '/imagens/timoteo-e-tito.jpg',
    titulo: 'Martírio de São Timóteo (menológio bizantino)',
    autor: 'Iluminador bizantino anônimo',
    data: 'c. 1025–1050',
    fonte: 'https://commons.wikimedia.org/wiki/File:Byzantine_-_The_Martyrdom_of_Saint_Timothy_-_Walters_W521203V_-_Obverse_Detail.jpg',
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 50%',
  },
}
