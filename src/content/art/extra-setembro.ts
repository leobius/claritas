import type { ArtImage } from '../images'

const COMMONS = 'https://commons.wikimedia.org/wiki/File:'
const DOMINIO_PUBLICO = 'Domínio público'

export const ART_EXTRA_SETEMBRO: Readonly<Record<string, ArtImage>> = {
  'sao-gregorio-magno': {
    arquivo: '/imagens/sao-gregorio-magno.jpg',
    titulo: 'São Gregório Magno',
    autor: 'Jacopo Vignali',
    data: 'c. 1630',
    fonte: `${COMMONS}Jacopo_Vignali_-_Saint_Gregory_the_Great_-_Walters_372530.jpg`,
    licenca: DOMINIO_PUBLICO,
  },
  'sao-pedro-claver': {
    arquivo: '/imagens/sao-pedro-claver.jpg',
    titulo: 'São Pedro Claver',
    autor: 'Bartolomé Maura',
    data: '1887',
    fonte: 'https://commons.wikimedia.org/wiki/File:San_Pedro_Claver%2C_PA00624.jpg',
    licenca: DOMINIO_PUBLICO,
    posicao: '51% 38%',
  },
  'santa-vicenta-maria-poloni': {
    arquivo: '/imagens/santa-vicenta-maria-poloni.jpg',
    titulo: 'Retrato de Vicenta Maria Poloni',
    autor: 'Autor desconhecido',
    data: 'século XIX',
    fonte: `${COMMONS}Vincenza_Maria_Poloni_2.jpg`,
    licenca: DOMINIO_PUBLICO,
  },
  'sao-joao-crisostomo': {
    arquivo: '/imagens/sao-joao-crisostomo.jpg',
    titulo: 'São João Crisóstomo, mosaico de Santa Sofia, em Constantinopla',
    autor: 'Autor desconhecido',
    data: 'séculos IX a X',
    fonte: 'https://commons.wikimedia.org/wiki/File:Johnchrysostom.jpg',
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 19%',
  },
  'sao-roberto-belarmino': {
    arquivo: '/imagens/sao-roberto-belarmino.jpg',
    titulo: 'Roberto Belarmino, cardeal',
    autor: 'Étienne-Jehandier Desrochers (gravura)',
    data: 'século XVIII',
    fonte: `${COMMONS}Robert_Bellarmain_Cardinal_Archev%C3%AAque_de_Capoue_J%C3%A9suite_n%C3%A9_%C3%A0_Montepulciano_en_Toscane_d%C3%A9c%C3%A9d%C3%A9_%C3%A0_Rome_en_le_17me_7bre_1621_ag%C3%A9_de_79_ans._Grav%C3%A9_par_E._Desrochers.png`,
    licenca: 'CC0',
    posicao: '50% 30%',
  },
  'sao-januario': {
    arquivo: '/imagens/sao-januario.jpg',
    titulo: 'São Januário',
    autor: 'Louis Finson',
    data: 'c. 1610-1612',
    fonte: `${COMMONS}Saint_Januarius.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 20%',
  },
  'sao-venceslau': {
    arquivo: '/imagens/sao-venceslau.jpg',
    titulo: 'São Venceslau, ícone de estilo russo',
    autor: 'Autor desconhecido',
    data: 'sem data',
    fonte: `${COMMONS}Svat%C3%BD_V%C3%A1clav_%C4%8Cesky.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 25%',
  },
  'lourenco-ruiz-e-companheiros': {
    arquivo: '/imagens/lourenco-ruiz-e-companheiros.jpg',
    titulo: 'Estátua de São Lourenço Ruiz na Igreja de Orani, Filipinas',
    autor: 'Fotografia de Judgefloro',
    data: '2015',
    fonte: `${COMMONS}Saint_Lorenzo_Ruiz_statue_(Orani_Church)_-_1.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 15%',
  },
}
