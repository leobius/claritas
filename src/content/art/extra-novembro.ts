import type { ArtImage } from '../images'

const COMMONS = 'https://commons.wikimedia.org/wiki/File:'
const DOMINIO_PUBLICO = 'Domínio público'

export const ART_EXTRA_NOVEMBRO: Readonly<Record<string, ArtImage>> = {
  'sao-josafa': {
    arquivo: '/imagens/sao-josafa.jpg',
    titulo: 'O martírio de São Josafá',
    autor: 'Józef Simmler',
    data: 'c. 1861',
    fonte: `${COMMONS}Simmler_Martyrdom_of_Josaphat_Kuntsevych.jpg`,
    licenca: DOMINIO_PUBLICO,
  },
  'santo-alberto-magno': {
    arquivo: '/imagens/santo-alberto-magno.jpg',
    titulo: 'Santo Alberto Magno à mesa de estudo (afresco da sala do capítulo de San Nicolò, Treviso)',
    autor: 'Tommaso da Modena',
    data: '1352',
    fonte: 'https://commons.wikimedia.org/wiki/File:Tommaso_da_modena,_ritratti_di_domenicani_(vescovo)_1352_150cm,_treviso,_ex_convento_di_san_niccol%C3%B2,_sala_del_capitolo.jpg',
    licenca: DOMINIO_PUBLICO,
    posicao: '52% 27%',
  },
  'santa-margarida-da-escocia': {
    arquivo: '/imagens/santa-margarida-da-escocia.jpg',
    titulo: 'Santa Margarida, rainha da Escócia',
    autor: 'Nicolas de Largillière',
    data: '1692',
    fonte: 'https://commons.wikimedia.org/wiki/File:Nicolas_de_Largilli%C3%A8re_%281656-1746%29_-_Saint_Margaret_%28c.1045%E2%80%931093%29%2C_Queen_of_Scotland_-_998409_-_National_Trust.jpg',
    licenca: DOMINIO_PUBLICO,
    posicao: '41% 28%',
  },
  'santa-gertrudes': {
    arquivo: '/imagens/santa-gertrudes.jpg',
    titulo: 'Santa Gertrudes',
    autor: 'Miguel Cabrera',
    data: '1763',
    fonte: `${COMMONS}Miguel_Cabrera,_Santa_Gertrudis,_1763_Mexico.jpg`,
    licenca: DOMINIO_PUBLICO,
  },
  'roque-gonzalez-e-companheiros': {
    arquivo: '/imagens/roque-gonzalez-e-companheiros.jpg',
    titulo: 'São Roque González de Santa Cruz',
    autor: 'Autor desconhecido',
    data: 'sem data',
    fonte: `${COMMONS}Roque_Gonz%C3%A1lez_de_Santa_Cruz.jpg`,
    licenca: DOMINIO_PUBLICO,
  },
  'sao-clemente-i': {
    arquivo: '/imagens/sao-clemente-i.jpg',
    titulo: 'São Clemente de Roma (afresco de Santa Maria Antiqua, Roma)',
    autor: 'Autor desconhecido',
    data: 'c. 757–767',
    fonte: `${COMMONS}Clement_of_Rome,_Santa_Maria_Antiqua.jpg`,
    licenca: 'CC0',
  },
  'sao-columbano': {
    arquivo: '/imagens/sao-columbano.jpg',
    titulo: 'São Columbano (vitral da abadia de Bobbio)',
    autor: 'Autor desconhecido',
    data: 'século XIX',
    fonte: `${COMMONS}San_Colombano.jpg`,
    licenca: DOMINIO_PUBLICO,
  },
  'andre-dung-lac-e-companheiros': {
    arquivo: '/imagens/andre-dung-lac-e-companheiros.jpg',
    titulo: 'Prisão de três mártires vietnamitas levados a Ninh Bình',
    autor: 'Autor desconhecido',
    data: 'c. 1838',
    fonte: `${COMMONS}Arrest_of_three_martyrs,_Ninh_B%C3%ACnh.png`,
    licenca: DOMINIO_PUBLICO,
  },
}
